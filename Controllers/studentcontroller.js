const makeOTP = require("../Utilities/Make_otp");
const bcrypt = require("bcrypt");
const { student_modal } = require("../Modals/student_schema");
const {
  paid_student_installments_modal,
} = require("../Modals/paid_student_installments");
const { student_documents_modal } = require("../Modals/students_documents");
const { promotion_Modal } = require("../Modals/Promotion_table");
const generatePassword = require("../Utilities/Generate_password");
const sendEmail = require("../Utilities/Send_email");
const { fee_headers_modal } = require("../Modals/fee_headers");
const { fee_exemption_modal } = require("../Modals/fee_exemption");
const { m_fee_modal } = require("../Modals/m_fee_schema");
const { m_school_classes_modal } = require("../Modals/m_school_classes");
const { section_Modal } = require("../Modals/class_sections");
const { student_subject_modal } = require("../Modals/student_subject");
const { m_school_subject_modal } = require("../Modals/m_school_subjects");
const fs = require("fs").promises;
const SECRET = "secret";
const register_student_func = async (conn, req, res) => {
  const transaction = await conn.transaction();
  const Student_schema = conn.define("students", student_modal, {
    initialAutoIncrement: 1000,
  });
  const Paid_students_installments = conn.define(
    "paid_student_installments",
    paid_student_installments_modal
  );
  const Promotion_table = conn.define("promotion_table", promotion_Modal);
  const {
    st_prefix,
    house,
    session_data,
    class_name,
    section_name,
    email,
    starting_installment,
    max_installments,
    scholar_no,
    form_no,
    student_type,
    class_id,
    section_id,
    name,
    dob,
    doa,
    gender,
    blood_group,
    nationality,
    religion,
    adhaar,
    category,
    prev_school,
    prev_class,
    profile,
    management,
    select_type,
  } = req.body;
  const { session_year, db_name } = session_data;

  const profile_pic = profile ? name.split(" ")[0] + makeOTP(8) + ".png" : "";
  const insert_student_data = {
    scholar_no,
    name,
    form_no,
    student_type,
    dob: new Date(dob),
    doa: new Date(doa),
    gender,
    blood_group,
    nationality,
    religion,
    adhaar,
    category,
    prev_school,
    prev_class,
    profile_pic,
    father_email: email,
    house,
  };

  try {
    const student_response = await Student_schema.create(insert_student_data, {
      transaction,
    });

    if (profile) {
      const pic_path = "./Files/" + db_name + "/Students/" + profile_pic;
      fs.writeFile(pic_path, profile.split(",")[1], "base64", function (err) {
        if (err) {
          console.log(err);
        }
      });
    }

    const st_id =
      (st_prefix?.prefix ? st_prefix?.prefix + "-" : "") +
      createNumber(student_response.id, st_prefix?.digits);

    await Student_schema.update(
      { st_id },
      {
        where: { id: student_response.id },
        transaction,
      }
    );

    const promotion_data = {
      s_reg_no: student_response.id,
      class_id,
      section_id: parseInt(section_id),
      session: session_year,
      roll_num: makeOTP(4),
      class_name,
      section_name,
      // management,
      student_type_2: select_type,
    };
    const promotion_response = await Promotion_table.create(promotion_data, {
      transaction,
    });

    const paid_installments = {
      max_installments,
      paid_installments: 0,
      next_due_month: parseInt(starting_installment),
      promotion_id: promotion_response.id,
    };

    const paid_installments_response = await Paid_students_installments.create(
      paid_installments,
      { transaction }
    );

    await transaction.commit();

    return res.send({
      status: 1,
      student_response: student_response,
      paid_installments_response: paid_installments_response,
      promotion_response: promotion_response,
    });
  } catch (error) {
    console.error("Error during transaction:", error);
    console.error("Error stack:", error.stack);
    console.error("Transaction status before rollback:", transaction.state);
    await transaction.rollback();

    return res.send({
      status: 0,
      error: error.message,
    });
  }
};
const update_student_personal_details = async (new_conn, req, res) => {
  const Promotion_table = await new_conn.define(
    "promotion_table",
    promotion_Modal
  );
  const Student_schema = await new_conn.define("students", student_modal);
  const {
    house,
    session_data,
    reg_no,
    class_name,
    section_name,
    scholar_no,
    email,
    primary_contact,
    form_no,
    student_type,
    profile_pic,
    class_id,
    section_id,
    name,
    dob,
    doa,
    gender,
    blood_group,
    nationality,
    religion,
    adhaar,
    category,
    prev_school,
    prev_class,
    profile,
    select_type,
  } = req.body;
  const { session_year, db_name } = session_data;
  const promotion_data = {
    class_id,
    section_id: parseInt(section_id),
    class_name,
    section_name,
    student_type_2: select_type,
  };

  const parent_email_update =
    primary_contact == 1
      ? { father_email: email }
      : primary_contact == 2
      ? { mother_email: email }
      : { guardian_email: email };

  const profile_pic_name =
    !profile_pic && profile && JSON.stringify(profile).includes("base64")
      ? name.split(" ")[0] + makeOTP(8) + ".png"
      : profile_pic;

  const update_student_data = {
    scholar_no,
    form_no,
    student_type,
    name,
    dob: new Date(dob),
    doa: new Date(doa),
    gender,
    blood_group,
    nationality,
    religion,
    adhaar,
    category,
    prev_school,
    prev_class,
    profile_pic: profile_pic_name,
    class_id,
    section_id,
    ...parent_email_update,
    house,
  };

  if (profile && JSON.stringify(profile).includes("base64")) {
    const pic_path = "./Files/" + db_name + "/Students/" + profile_pic_name;
    fs.writeFile(pic_path, profile.split(",")[1], "base64", function (err) {
      if (err) {
        console.log(err);
      }
    });
  }
  try {
    const student_response = await Student_schema.update(update_student_data, {
      where: {
        id: reg_no,
      },
    });
    const promotion_response = await Promotion_table.update(promotion_data, {
      where: {
        s_reg_no: reg_no,
        session: session_year,
      },
    });
    console.log(student_response);
    return res.send({
      status: 1,
      student_response: {
        ...student_response,
        profile_pic: profile_pic_name,
      },
      promotion_response: promotion_response,
    });
  } catch (error) {
    console.log(error);
    return res.send({
      status: 0,
    });
  }
};
const update_student_contact_details_func = (new_conn, req, res) => {
  const Student_schema = new_conn.define("students", student_modal);
  const { step } = req.body;
  const st_data = req.body;
  Student_schema.update(
    {
      father_name: st_data.father_name,
      father_proff: st_data.father_proff,
      father_qual: st_data.father_qual,
      father_phone:
        st_data.father_phone > 0 ? parseInt(st_data.father_phone) : 0,
      father_email: st_data.father_email,
      mother_name: st_data.mother_name,
      mother_proff: st_data.mother_proff,
      mother_qual: st_data.mother_qual,
      mother_phone:
        st_data.father_phone > 0 ? parseInt(st_data.mother_phone) : 0,
      mother_email: st_data.mother_email,
      guardian_name: st_data.guardian_name,
      guardian_phone:
        st_data.father_phone > 0 && st_data.guardian_phone > 0
          ? parseInt(st_data.guardian_phone)
          : 0,
      guardian_email: st_data.guardian_email,
      guardian_relation: st_data.guardian_relation,
      primary_contact: st_data.primary_contact,
    },
    {
      where: {
        id: st_data.reg_no,
      },
    }
  )
    .then((response) => {
      // sendEmail(password)
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};
const update_student_address_details_func = (new_conn, req, res) => {
  const Student_schema = new_conn.define("students", student_modal);
  const { step } = req.body;
  const st_data = req.body;
  Student_schema.update(
    {
      local_address: st_data.local_address,
      local_state: st_data.local_state,
      local_city: st_data.local_city,
      permanent_city: st_data.permanent_city,
      permanent_state: st_data.permanent_state,
      permanent_address: st_data.permanent_address,
    },
    {
      where: {
        id: st_data.reg_no,
      },
    }
  )
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};
const insert_student_documents = async (new_conn, req, res) => {
  const {
    first_time,
    documents,
    del_documents,
    reg_no,
    session_data,
    father_email,
    mother_email,
    guardian_email,
    primary_contact,
  } = req.body;

  const { db_name } = session_data;
  const old_docs = documents.filter((item) => {
    return item.src.includes("/files");
  });

  const old_doc_arr =
    old_docs.length > 0
      ? old_docs.map((item) => {
          return {
            id: item.id,
            type: item.type,
            doc_file: item.src.split("/")[6],
          };
        })
      : [];

  const new_docs = documents.filter((item) => {
    return !item.src.includes("/files");
  });
  // console.log(req.body);
  // console.log({ doc: documents[0].type, reg_no });
  const Documents_schema = new_conn.define(
    "student_documents",
    student_documents_modal
  );
  const img_array = [];
  if (first_time == true) {
    const user_name = db_name + ".S" + reg_no;
    const password = generatePassword(8);

    const html_body =
      `<!DOCTYPE html>
  <html lang="en">
  <head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
  <style>
  * {
  margin: 0px;
  padding: 0px;
  }
  </style>
  </head>
  <body>
  <h1>` +
      user_name +
      `</h1><br/>
  <h1>` +
      password +
      `</h1>
  </body>
  </html>`;
    const email =
      primary_contact == 1
        ? father_email
        : primary_contact == 2
        ? mother_email
        : guardian_email;
    const Student_schema = await new_conn.define("students", student_modal);
    const salt = await bcrypt.genSalt(10);
    const hashNew = await bcrypt.hash(password, salt);

    Student_schema.update(
      {
        password: hashNew,
        // temp_password: password
      },
      {
        where: {
          id: reg_no,
        },
      }
    )
      .then((resp) => {
        sendEmail(html_body, email);
      })
      .catch((err) => {
        console.log(err);
      });
  }
  if (del_documents.length > 0) {
    Documents_schema.destroy({
      where: {
        id: {
          [Op.in]: del_documents,
        },
      },
    })
      .then((affectedRows) => {
        console.log(`Deleted ${affectedRows} documents`);
      })
      .catch((error) => {
        console.error("Error deleting documents:", error);
      });
  }
  if (new_docs.length > 0) {
    new_docs.map((item) => {
      const img_pic_name =
        reg_no + "_" + makeOTP(8) + "_" + item.label.split(" ")[0] + ".png";
      const img_path = "./Files/Student_Documents/" + img_pic_name;
      fs.writeFile(img_path, item.src.split(",")[1], "base64", function (err) {
        if (err) {
          console.log(err);
        }
      });
      img_array.push({
        reg_no: reg_no,
        type: item.type,
        doc_file: img_pic_name,
      });
      if (img_array.length == new_docs.length) {
        console.log(img_array);
        Documents_schema.bulkCreate(img_array)
          .then(async (response) => {
            console.log(response);
            if (
              new_docs.length > 0 &&
              old_docs.length == 0 &&
              del_documents.length == 0
            ) {
              res.send({
                response: [...response, ...old_doc_arr],
                status: "new",
              });
            } else {
              res.send({
                response: [...response, ...old_doc_arr],
                status: "new",
              });
            }
          })
          .catch((err) => {
            console.log(err);
          });
      }
    });
  } else {
    return res.send({ status: "old" });
  }
};
const delete_student_func = (new_conn, req, res) => {
  const { students } = req.body;
  const Student_schema = new_conn.define("students", student_modal);
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
  Promotion_table.update(
    { status: 0 },
    {
      where: {
        s_reg_no: {
          [Op.in]: students,
        },
      },
    }
  )
    .then((response) => {
      console.log(response);
    })
    .catch((err) => {
      console.log(err);
    });
  Student_schema.update(
    { deleted: true },
    {
      where: {
        id: {
          [Op.in]: students,
        },
      },
    }
  )
    .then((response) => {
      return res.send({ response: response });
    })
    .catch((err) => {
      console.log(err);
      return res.status(500).send({ error: "An error occurred" });
    });
};
const get_st_paid_exemptions_func = (new_conn, req, res) => {
  const { class_id, promotion_id } = req.body;
  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
  const exemption_table = new_conn.define("fee_exemption", fee_exemption_modal);
  const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);

  exemption_table.belongsTo(fee_headers, { foreignKey: "fee_header_id" });
  exemption_table.belongsTo(fee_profile_table, {
    foreignKey: "fee_header_id",
    targetKey: "fee_head",
  });
  exemption_table.belongsTo(Promotion_table, { foreignKey: "promotion_id" });
  exemption_table
    .findAll({
      where: {
        deleted: {
          [Op.eq]: false,
        },
        promotion_id,
      },
      include: [
        {
          model: fee_headers,
          required: true,
        },
        {
          model: fee_profile_table,
          where: {
            class_id,
          },
          required: true,
        },
        {
          model: Promotion_table,
          attributes: ["exempt_reason"],
          required: true,
        },
      ],
      order: new_conn.literal("id DESC"),
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};
const get_students_func = (new_conn, req, res) => {
  const Student_schema = new_conn.define("students", student_modal);
  const class_schema = new_conn.define("m_classes", m_school_classes_modal);
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const Section_schema = new_conn.define("class_sections_table", section_Modal);
  Student_schema.belongsTo(Promotion_table, {
    foreignKey: "id",
    targetKey: "s_reg_no",
  });
  Promotion_table.belongsTo(class_schema, {
    foreignKey: "class_id",
    targetKey: "id",
  });
  Promotion_table.belongsTo(Section_schema, { foreignKey: "section_id" });

  const {
    session_data,
    pageSize,
    pageIndex,
    sort,
    query,
    class_text,
    classes,
    section_text,
    date_range,
    student_type = "-1",
  } = req.body;
  const { session_year } = session_data;
  const offset = pageSize * pageIndex - pageSize;
  const text_where = !query
    ? {}
    : {
        [Op.or]: [
          client.literal(`LOWER("father_name") LIKE '%${query}%'`),
          client.literal(`LOWER("father_email") LIKE '%${query}%'`),
          client.literal(`CAST("father_phone" AS TEXT) LIKE '%${query}%'`),
          client.literal(`LOWER("name") LIKE '%${query}%'`),
          client.literal(`CAST("students"."id" AS TEXT) LIKE '%${query}%'`),
          client.literal(
            `CAST("students"."scholar_no" AS TEXT) LIKE '%${query}%'`
          ),
        ],
      };

  const class_query =
    classes && classes.length
      ? {
          class_id: {
            [Op.in]: classes,
          },
        }
      : !class_text
      ? {}
      : {
          class_id: class_text,
        };

  const section_query = !section_text
    ? {}
    : {
        section_id: section_text,
      };
  const student_type_query =
    student_type != "-1"
      ? student_type == "3"
        ? { status: 0 }
        : student_type == "4"
        ? { status: 1 }
        : { student_type_2: student_type, status: 1 }
      : { status: 1 };

  const modifications_query =
    pageSize > 0
      ? {
          limit: pageSize,
          offset: offset || 0,
        }
      : {};

  const start_date =
    date_range && date_range.length > 0
      ? new Date(new Date(date_range[0]))
      : "";
  const end_date =
    date_range && date_range.length > 0
      ? new Date(new Date(date_range[1]))
      : "";
  const date_range_query =
    date_range &&
    date_range.length > 0 &&
    date_range[0] != null &&
    date_range[1] != null
      ? {
          doa: {
            [Op.and]: [
              {
                [Op.gte]: start_date,
              },
              {
                [Op.lt]: end_date,
              },
            ],
          },
        }
      : {};

  const student_type_1_query = student_type == "4" ? { student_type: "1" } : {};

  Student_schema.findAndCountAll({
    attributes: [
      "id",
      "scholar_no",
      "st_id",
      "name",
      "profile_pic",
      "status",
      "primary_contact",
      "father_name",
      "mother_name",
      "category",
      "gender",
      "dob",
      "doa",
      "father_phone",
      "mother_phone",
      "guardian_phone",
      "permanent_address",
      "student_type",
    ],
    where: {
      ...text_where,
      ...date_range_query,
      ...student_type_1_query,
      deleted: false,
    },
    include: [
      {
        model: Promotion_table,
        where: {
          ...class_query,
          ...section_query,
          ...student_type_query,
          session: session_year,
        },
        attributes: [
          "class_id",
          "section_id",
          "class_name",
          "status",
          "section_name",
          "id",
          "student_type_2",
        ],
        required: true,
      },
    ],
    ...modifications_query,
    order: [
      [Promotion_table, "class_id", "ASC"],
      [sort?.key ? sort.key : "name", sort?.order ? sort.order : "ASC"],
    ],
  })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};
const getStudentsWithBirthdayToday_func = async (new_conn, req, res) => {
  try {
    // Extract month and day from the given date or use today's date
    const b_date = req.body.b_date ? new Date(req.body.b_date) : new Date();
    const month = b_date.getMonth() + 1; // getMonth() returns 0-11
    const day = b_date.getDate();

    const Student_schema = new_conn.define("students", student_modal);
    const Promotion_table = new_conn.define("promotion_table", promotion_Modal);

    Student_schema.hasOne(Promotion_table, {
      foreignKey: "s_reg_no",
      as: "promotion",
    });

    const students = await Student_schema.findAll({
      where: {
        status: 1,
        [Op.and]: [
          Sequelize.where(
            Sequelize.literal(`EXTRACT(MONTH FROM "dob")`),
            month
          ),
          Sequelize.where(Sequelize.literal(`EXTRACT(DAY FROM "dob")`), day),
        ],
      },
      attributes: ["name", "profile_pic"],
      include: [
        {
          model: Promotion_table,
          as: "promotion",
          attributes: ["class_name", "section_name"],
        },
      ],
    });

    return res.send({ students, status: 1 });
  } catch (error) {
    console.error("Error fetching students with birthday today:", error);
    return res.send({ error, status: 0 });
  }
};
const student_subjects_func = async (new_conn, req, res) => {
  const { reg_no, subjects, promotion_id, session_data } = req.body;
  const { session_year } = session_data;
  const transaction = await new_conn.transaction();
  const student_subjects = new_conn.define(
    "student_subjects",
    student_subject_modal
  );
  try {
    const student_subject_data = subjects.map((item) => {
      return {
        reg_no: 0,
        promotion_id,
        subject_id: item,
        session: session_year,
      };
    });
    const resp = await student_subjects.bulkCreate(student_subject_data, {
      transaction,
    });
    await transaction.commit();
    return res.send({ status: 1, resp: resp });
  } catch (error) {
    console.log(err);
    await transaction.rollback();
    return res.send({ status: 0 });
  }
};

const get_student_subjects_func = (new_conn, req, res) => {
  const { class_id, reg_no, paid } = req.body;
  const subject_table = new_conn.define(
    "m_subject_table",
    m_school_subject_modal
  );
  const student_subjects = new_conn.define(
    "student_subjects",
    student_subject_modal
  );
  const is_paid = paid ? { is_paid: paid } : {};

  subject_table
    .findAndCountAll({
      where: {
        deleted: {
          [Op.eq]: false,
        },
        class_id: class_id,
        ...is_paid,
      },
      include: [
        {
          model: student_subjects,
          required: false,
        },
      ],
      order: new_conn.literal("id" + " " + "DESC"),
    })
    .then((response) => {
      console.log(response);
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const get_paid_student_subjects_func = (new_conn, req, res) => {
  const { class_id, paid, promotion_id } = req.body;
  const subject_table = new_conn.define(
    "m_subject_table",
    m_school_subject_modal
  );
  const student_subjects = new_conn.define(
    "student_subjects",
    student_subject_modal
  );
  const is_paid = paid ? { is_paid: paid } : {};
  subject_table.hasMany(student_subjects, { foreignKey: "subject_id" });

  subject_table
    .findAndCountAll({
      where: {
        deleted: {
          [Op.eq]: false,
        },
        class_id: class_id,
        is_paid: true,
      },
      include: [
        {
          model: student_subjects,
          where: {
            promotion_id,
            deleted: false,
          },
          required: true,
        },
      ],
      order: new_conn.literal("id" + " " + "DESC"),
    })
    .then((response) => {
      console.log(response);
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const create_st_paid_subjects_func = async (new_conn, req, res) => {
  const { selected_subjects, promotion_id } = req.body;
  const transaction = await new_conn.transaction();
  const student_subjects = new_conn.define(
    "student_subjects",
    student_subject_modal
  );
  const st_promotion_table = new_conn.define(
    "promotion_table",
    promotion_Modal
  );
  try {
    const student_subject_data = selected_subjects.map((item) => {
      return {
        subject_id: item.id,
        deleted: false,
        exemption: item.exemption,
        promotion_id,
      };
    });
    const prom_resp = await st_promotion_table.update(
      {
        paid_subject: true,
      },
      {
        where: {
          id: promotion_id,
        },
      },
      { transaction }
    );
    const resp = await student_subjects.bulkCreate(student_subject_data, {
      transaction,
    });
    await transaction.commit();
    return res.send({ status: 1, resp: resp, prom_resp });
  } catch (error) {
    console.log(error);
    await transaction.rollback();
    return res.send({ status: 0 });
  }
};
const get_student_details_func = (new_conn, req, res) => {
  const { reg_no } = req.body;
  const student_table = new_conn.define("students", student_modal);
  const m_classes = new_conn.define("m_classes", m_school_classes_modal);
  const promotion_table = new_conn.define("promotion_table", promotion_Modal);
  student_table.belongsTo(promotion_table, {
    foreignKey: "id",
    targetKey: "s_reg_no",
  });
  promotion_table.belongsTo(m_classes, { foreignKey: "class_id" });

  student_table
    .findAll({
      where: {
        id: reg_no,
        deleted: false,
      },
      attributes: ["id", "name", "father_name", "profile_pic"],
      include: {
        model: promotion_table,
        attributes: ["class_id", "class_name", "id"],
      },
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};
const get_student_docs_func = (new_conn, req, res) => {
  const { reg_no } = req.body;
  const student_doc_table = new_conn.define(
    "student_documents",
    student_documents_modal
  );
  student_doc_table
    .findAll({
      where: {
        reg_no: reg_no,
        deleted: false,
      },
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};
