
const CryptoJS = require("crypto-js");
const db_connect = require("./Db_connect");
const { fee_due_month_wise_modal } = require("../Modals/fee_due_month_wise");
const admin = require("./firebase");
const fs = require("fs");
const path = require("path");

const secretKey = "schoolmantra"; // Keep this key secure
const sendPushNotification = async (token, title, body, data = {}) => {
  try {
    const message = {
      token,
      notification: {
        title,
        body,
      },
      data, // Optional key-value pairs (must be strings)
      android: {
        priority: 'high',
      },
    };

    const response = await admin.messaging().send(message);
    console.log("✅ Notification sent successfully:", response);
  } catch (error) {
    console.error("❌ Error sending notification:", error);
  }
};

// const token = "fbp0Q0WITjWbyXYdlA83Tf:APA91bFzo2GgSpIL2URijFK0_zJpnHae4-gJKsGWPuusFk90SfkwHioyOWwlnT6jrDAFlNW2ommtCHlE53QnBILD-YQWd3uLy1sUYwhfkQKfPLg9zL8WalI"; // Your FCM token
// sendPushNotification(token, "New Message", "You have a new message.", {
//   type: "chat",
//   id: "12345"
// });
// Function to encrypt data
const encryptData = (data) => {
  return CryptoJS.AES.encrypt(JSON.stringify(data), secretKey).toString();
};
const decryptData = (ciphertext) => {
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, secretKey);
    return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
  } catch (error) {
    console.error("Decryption error:", error);
    return null;
  }
};
const getStudentFeeDetails = async (params) => {
  try {
    const {
      reg_no,
      months = [],
      class_id,
      transport_opt,
      paid_subject,
      s_type = '',
      promotion_id,
      session_data,
      student_type_2 = 0,
      fee_setting_data,
      is_new,
      session_start_month = 4
    } = params;
    // = [
    //         {
    //           "fee_type": "Transport",
    //           "particulars": "6"
    //         },
    //         {
    //           "fee_type": "RTE",
    //           "particulars": "450"
    //         }
    //       ],
    const { session_year, db_name } = session_data;
    const new_conn = db_connect(db_name);
    const s_type_condition = !is_new ? `student_type != 1` : `student_type != 2`;



    const parsed_fee_settings = Array.isArray(fee_setting_data) ? fee_setting_data : [];

    const exemptMonths = parsed_fee_settings
      .find(item => item.fee_type === "Transport")
      ?.particulars?.split(",") || [];

    const rte_data = parsed_fee_settings.find(item => item.fee_type === "RTE") || {};

    const filteredMonths = months.filter(m => m !== "");

    if (filteredMonths.length === 0) return [];

    // Helper to build base fee query per month
    // const getDefaultFeeQuery = (month) => {
    //   return `
    //     SELECT 
    //       SUM(mf.amount) AS amount,
    //       (SELECT concat(fee_header,'~',fee_serial) FROM fee_headers WHERE id = mf.fee_head) AS fee_head_name,
    //       mf.fee_head,
    //       COALESCE(
    //         (SELECT exemption FROM fee_exemptions WHERE promotion_id = ${promotion_id} AND deleted = false AND fee_header_id = mf.fee_head),
    //         0
    //       ) AS exemption
    //     FROM 
    //       m_fees mf
    //     INNER JOIN m_fee_months mfm ON mfm.fee_id = mf.id AND mf.class_id = ${class_id}
    //     WHERE 
    //       mf.session = '${session_year}' 
    //       AND ${s_type_condition} 
    //       AND mf.extra_fee = false 
    //       AND mf.deleted = false 
    //       AND mfm.month = '${month}'
    //     GROUP BY mf.fee_head
    //   `;
    // };
    const getDefaultFeeQuery = (month) => {
      return `
    SELECT 
      SUM(mf.amount) AS amount,
      CONCAT(fh.fee_header, '~', fh.fee_serial) AS fee_head_name,
      mf.fee_head,
      COALESCE(
        (SELECT exemption 
         FROM fee_exemptions 
         WHERE promotion_id = ${promotion_id} 
           AND deleted = false 
           AND fee_header_id = mf.fee_head 
         LIMIT 1),
        0
      ) AS exemption
    FROM 
      m_fees mf
    INNER JOIN m_fee_months mfm ON mfm.fee_id = mf.id AND mf.class_id = ${class_id}
    LEFT JOIN fee_headers fh ON fh.id = mf.fee_head
    WHERE 
      mf.session = '${session_year}' 
      AND ${s_type_condition} 
      AND mf.extra_fee = false 
      AND mf.deleted = false 
      AND mfm.month = '${month}'
    GROUP BY mf.fee_head, fh.fee_header, fh.fee_serial
  `;
    };

    // Loop through each month and run queries separately
    const finalResult = [];

    for (const month of filteredMonths) {
      const monthData = [];


      // Default base fee query

      if (student_type_2 !== 2) {

        const [baseFees] = await new_conn.query(getDefaultFeeQuery(month));
        // console.log("baseFees", baseFees);
        monthData.push(...(baseFees || []));
      }
      if (transport_opt && !exemptMonths.includes(month)) {
        const transportQuery = `
      SELECT 
        st.charge AS amount,
        'Transport' AS fee_head_name,
        '-2' AS fee_head,
        st.exemption
      FROM student_transports st
      JOIN routes_tables rt ON st.route_id = rt.id
      WHERE st.promotion_id = ${promotion_id}
        AND st.deleted = false
        AND (
          -- Wrap months before session start as 12+month
          CASE 
            WHEN ${month} < ${session_start_month} THEN ${month} + 12
            ELSE ${month}
          END
          >=
          CASE 
            WHEN st.start_month < ${session_start_month} THEN st.start_month + 12
            ELSE st.start_month
          END
        )
    `;

        const [transportFee] = await new_conn.query(transportQuery);
        monthData.push(...(transportFee || []));
      }

      // Paid subject fee query
      if (paid_subject) {
        const subjectQuery = `
          SELECT 
            (st.price) AS amount, 
            st.subject AS fee_head_name, 
            '-5' AS fee_head, 
            exemption 
          FROM student_subjects ss 
          INNER JOIN m_subject_tables st ON st.id = ss.subject_id 
          WHERE promotion_id = ${promotion_id} 
            AND st.deleted = false 
            AND ss.deleted = false
        `;
        const [subjectFee] = await new_conn.query(subjectQuery);
        monthData.push(...(subjectFee || []));
      }

      // RTE condition
      if (student_type_2 == 2 && rte_data.particulars) {
        monthData.push({
          amount: parseInt(rte_data.particulars),
          fee_head_name: "RTE",
          fee_head: "0",
          exemption: "0"
        });
      }
      const uniqueMonthData = [];
      const seen = new Set();

      for (const fee of monthData) {
        const key = fee.fee_head_name + "|" + fee.fee_head;
        if (!seen.has(key)) {
          seen.add(key);
          uniqueMonthData.push(fee);
        }
      }

      finalResult.push({
        month,
        data: uniqueMonthData
      });
    }

    return finalResult;

  } catch (error) {
    console.error("Error in getStudentFeeDetails:", error);
    throw error;
  }
};

const addFeeDueMonthWise = async (new_conn, feeData) => {
  try {
    const fee_due_month_wise_modals = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);

    const {
      p_id,
      amount_due,
      month,
      exempt,
      paid_subject,
      transport,
      rct_no,
      session,
      is_paid,
      paid_subject_exempt,
      transport_exempt,
    } = feeData;
    // Step 3: Insert new record
    const createdRow = await fee_due_month_wise_modals.create({
      p_id,
      fee_month: month,
      amount_due,
      exempt,
      paid_subject,
      transport,
      rct_no,
      session,
      is_paid,
      paid_subject_exempt: paid_subject_exempt || 0,
      transport_exempt: transport_exempt || 0
    });

    return {
      status: 1,
      message: "Success",
      data: createdRow
    };

  } catch (err) {
    console.error("addFeeDueMonthWise error:", err);
    return {
      status: 0,
      error: err.message
    };
  }
};

// const addFeeDueMonthWise = async (new_conn, feeData) => {
//   try {
//     const fee_due_month_wise_modals = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);

//     const {
//       p_id,
//       amount_due,
//       month,
//       exempt,
//       paid_subject,
//       transport,
//       rct_no,
//       session,
//       is_paid
//     } = feeData;

//     const createdRow = await fee_due_month_wise_modals.create({
//       p_id,
//       month,
//       amount_due,
//       exempt,
//       paid_subject,
//       transport,
//       rct_no,
//       session,
//       is_paid
//     });

//     return {
//       status: 1,
//       message: "Success",
//       data: createdRow
//     };

//   } catch (err) {
//     console.error("addFeeDueMonthWise error:", err);
//     return {
//       status: 0,
//       error: err.message
//     };
//   }
// };
const fetchFeeCollectionReport = async (
  new_conn,
  {
    session_data,
    search_query = "",
    class_id = [],
    start_date,
    end_date,
    limit = 10,
    offset = 0,
    fee_head_id, // dynamic fee_head_id (-2 for transport, -5 for subject)
  }
) => {
  let sql = `
    SELECT 
      CONCAT(s.st_id, ' / ', s.scholar_no) AS regno,
      s.scholar_no,
      s.id,
      s.name,
      s.father_name,
      CONCAT(pt.class_name, ' / ', pt.section_name) AS class_name,
      tt.rct_id AS reciept_no,
      (tdt.amount - ((tdt.amount * tdt.exemption) / 100)) AS amount_paid,
      ((tdt.amount * tdt.exemption) / 100) AS exemption,
      CONCAT_WS(',',
        CASE WHEN '1' = ANY(string_to_array(installment_months, ',')) THEN 'Jan' ELSE NULL END,
        CASE WHEN '2' = ANY(string_to_array(installment_months, ',')) THEN 'Feb' ELSE NULL END,
        CASE WHEN '3' = ANY(string_to_array(installment_months, ',')) THEN 'Mar' ELSE NULL END,
        CASE WHEN '4' = ANY(string_to_array(installment_months, ',')) THEN 'Apr' ELSE NULL END,
        CASE WHEN '5' = ANY(string_to_array(installment_months, ',')) THEN 'May' ELSE NULL END,
        CASE WHEN '6' = ANY(string_to_array(installment_months, ',')) THEN 'Jun' ELSE NULL END,
        CASE WHEN '7' = ANY(string_to_array(installment_months, ',')) THEN 'Jul' ELSE NULL END,
        CASE WHEN '8' = ANY(string_to_array(installment_months, ',')) THEN 'Aug' ELSE NULL END,
        CASE WHEN '9' = ANY(string_to_array(installment_months, ',')) THEN 'Sep' ELSE NULL END,
        CASE WHEN '10' = ANY(string_to_array(installment_months, ',')) THEN 'Oct' ELSE NULL END,
        CASE WHEN '11' = ANY(string_to_array(installment_months, ',')) THEN 'Nov' ELSE NULL END,
        CASE WHEN '12' = ANY(string_to_array(installment_months, ',')) THEN 'Dec' ELSE NULL END
      ) AS months
    FROM transaction_tables tt
    INNER JOIN promotion_tables pt ON tt.p_id = pt.id
    INNER JOIN students s ON pt.s_reg_no = s.id
    INNER JOIN transaction_detail_tables tdt ON tt.id = tdt.fee_collection_id
    WHERE pt.session = '${session_data.session_year}'
      AND tdt.fee_head_id = ${fee_head_id} AND tt.cancel_status = 0
  `;
  const formatDateRange = (dateStr) => {
    // Extract YYYY-MM-DD from the date string regardless of time or timezone
    const onlyDate = dateStr.slice(0, 10); // Safe: works even if "2025-07-10T18:30:00.000Z"
    return {
      start: `${onlyDate} 00:00:00`,
      end: `${onlyDate} 23:59:59`
    };
  };

  // Optional filters
  if (start_date && end_date) {
    const { start: formattedStart } = formatDateRange(start_date);
    const { end: formattedEnd } = formatDateRange(end_date);
    sql += ` AND tt.txn_date BETWEEN '${formattedStart}' AND '${formattedEnd}'`;
  }


  if (search_query) {
    const lower = search_query.toLowerCase();
    sql += ` AND (
      LOWER(CONCAT(s.st_id, ' / ', s.scholar_no)) LIKE '%${lower}%' OR
      LOWER(s.name) LIKE '%${lower}%' OR
      LOWER(s.father_name) LIKE '%${lower}%'
    )`;
  }

  if (class_id.length > 0) {
    const classList = class_id.map((id) => `'${id}'`).join(", ");
    sql += ` AND pt.class_id IN (${classList})`;
  }

  // Add ordering and pagination
  sql += ` ORDER BY tt.rct_id  DESC LIMIT ${limit} OFFSET ${offset}`;

  // Count query
  let countSql = `
    SELECT COUNT(*) as total_count
    FROM transaction_tables tt
    INNER JOIN promotion_tables pt ON tt.p_id = pt.id
    INNER JOIN students s ON pt.s_reg_no = s.id
    INNER JOIN transaction_detail_tables tdt ON tt.id = tdt.fee_collection_id
    WHERE pt.session = '${session_data.session_year}'
      AND tdt.fee_head_id = ${fee_head_id} AND tt.cancel_status = 0
  `;


  // Optional filters
  if (start_date && end_date) {
    const { start: formattedStart } = formatDateRange(start_date);
    const { end: formattedEnd } = formatDateRange(end_date);
    countSql += ` AND tt.txn_date BETWEEN '${formattedStart}' AND '${formattedEnd}'`;
  }
  if (search_query) {
    const lower = search_query.toLowerCase();
    countSql += ` AND (
      LOWER(CONCAT(s.st_id, ' / ', s.scholar_no)) LIKE '%${lower}%' OR
      LOWER(s.name) LIKE '%${lower}%' OR
      LOWER(s.father_name) LIKE '%${lower}%'
    )`;
  }

  if (class_id.length > 0) {
    const classList = class_id.map((id) => `'${id}'`).join(", ");
    countSql += ` AND pt.class_id IN (${classList})`;
  }

  // Execute both queries
  const [dataRes, countRes] = await Promise.all([
    new_conn.query(sql),
    new_conn.query(countSql),
  ]);

  return {
    data: dataRes[0],
    total_count: countRes[0][0].total_count,
  };
};

function logErrorToFile(databse_name, errorCode, req, funcName, errorMessage) {
  const routeName = req.route?.path || req.originalUrl || "unknown-route";
  const { session_data } = req.body || {};
  const { db_name, id, userName } = session_data || {};

  try {
    // Use project root instead of __dirname
    const logDir = path.join(
      process.cwd(),
      "Files",
      "Schools",
      db_name || "unknown_db",
      "error_logs"
    );

    // Create directory if it doesn't exist
    fs.mkdirSync(logDir, { recursive: true });

    const logFile = path.join(logDir, "error.log");

    const now = new Date();
    const timestamp = now
      .toISOString()
      .replace("T", " ")
      .replace(/\..+/, ""); // YYYY-MM-DD HH:mm:ss

    // Build log entry with user details + db_name
    const logEntry = `${timestamp}  EC:${errorCode}, R:${routeName}, F:${funcName}, DB:${db_name}, UID:${id}, UN:${userName}\n         ERROR:${errorMessage}\n\n`;

    fs.appendFileSync(logFile, logEntry, "utf8");

    console.log(`✅ Error log written to: ${logFile}`);
  } catch (err) {
    console.error("❌ Failed to write error log:", err);
  }
}


module.exports = { logErrorToFile, encryptData, decryptData, getStudentFeeDetails, addFeeDueMonthWise, fetchFeeCollectionReport, sendPushNotification };
