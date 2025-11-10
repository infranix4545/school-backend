const storeAllStudentsFeeDueMonthWiseFunc = async (new_conn, req, res) => {
  const { session_data, fee_setting_data } = req.body;
  const { session_year } = session_data;

  const Student_schema = new_conn.define("students", student_modal);
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const fee_due_month_wise_schema = new_conn.define("fee_due_month_wises", fee_due_month_wise_modal);

  // Define association
  Student_schema.hasOne(Promotion_table, { foreignKey: "s_reg_no", sourceKey: "id" });

  const transaction = await new_conn.transaction();

  try {
    // Step 1: Get all students with their promotion record for the session
    const all_students = await Student_schema.findAll({
      attributes: ["id", "name", "student_type"],
      include: [
        {
          model: Promotion_table,
          required: true,
          where: {
            session: session_year,
            s_reg_no: 982
          },
        }
      ],
      order: [
        [Promotion_table, 'id', 'ASC'], // Order by promotion ID
        ['id', 'ASC']                   // Then order by student ID
      ],
      // limit: 20,
      transaction
    });


    if (all_students.length === 0) {
      console.warn("❗ No students with promotion records found.");
      return { status: 0, msg: "No students to process." };
    }

    for (const student of all_students) {
      const student_id = student.id;
      const s_type = student.student_type;

      const promotion = student.promotion_table;
      const promotion_id = promotion.id;
      const class_id = promotion.class_id;
      const student_type_2 = promotion.student_type_2;
      const fee_result = await getStudentFeeDetails({
        reg_no: student_id,
        months: ["4", "5", "6", "7", "8", "9", "10", "11", "12", "1", "2", "3"],
        class_id,
        transport_opt: promotion?.transport_opt,
        paid_subject: promotion?.paid_subject,
        s_type,
        promotion_id,
        session_data,
        student_type_2,
        fee_setting_data,
        is_new: promotion?.is_new
      });

      if (!fee_result || fee_result.length === 0) {
        console.warn(`⚠️ No fee data for student_id=${student_id}`);
        continue;
      }
      for (const feeItem of fee_result) {
        let finalTotalAmount = 0;
        let exemptTotal = 0;

        let transportAmount = 0;
        let transportExempt = 0;

        let paidSubjectAmount = 0;
        let paidSubjectExempt = 0;

        for (const fee of feeItem.data) {
          const feeAmount = parseFloat(fee.amount || 0);
          const exemption = parseFloat(fee.exemption || 0);
          const feeHead = parseInt(fee.fee_head);
          if (feeHead != -2 && feeHead != -5) {
            finalTotalAmount += feeAmount;
            exemptTotal += (feeAmount * (exemption / 100));
          }
          if (feeHead === -2) {
            transportAmount += feeAmount;
            transportExempt += exemption;
          }

          if (feeHead === -5) {
            paidSubjectAmount += feeAmount;
            paidSubjectExempt += (feeAmount * (exemption / 100));
          }
        }
        const exemptedAmount = exemptTotal; //(exemptTotal / 100) * finalTotalAmount;      
        const paidSubjectExemptAmount = paidSubjectExempt
        const transportExemptAmount = (transportExempt / 100) * transportAmount;
        await fee_due_month_wise_schema.create({
          p_id: promotion_id,
          amount_due: finalTotalAmount || 0,
          exempt: exemptedAmount || 0,
          paid_subject: paidSubjectAmount || 0,
          paid_subject_exempt: parseInt(paidSubjectExemptAmount) || 0,
          transport: transportAmount || 0,
          transport_exempt: parseInt(transportExemptAmount) || 0,
          rct_no: null,
          session: session_year,
          is_paid: false,
          fee_month: feeItem.month
        }, { transaction });
      }


    }

    await transaction.commit();
    res.status(200).json({ status: 1, msg: "Fee dues inserted for all students." });

  } catch (error) {
    if (transaction) await transaction.rollback();
    console.error("❌ Error inserting fee dues:", error);
    res.status(500).json({ status: 0, msg: "Failed to insert fee dues", error });
  }
};