const { promotion_Modal } = require("../Modals/Promotion_table");
const { fee_exemption_modal } = require("../Modals/fee_exemption");
const { fee_headers_modal } = require("../Modals/fee_headers");
const { fee_installments_modal } = require("../Modals/fee_installments_schema");
const { m_fee_months_modal } = require("../Modals/m_fee_months");
const { m_fee_modal } = require("../Modals/m_fee_schema");
const { m_school_classes_modal } = require("../Modals/m_school_classes");

const create_fee_header_func = (new_conn, req, res) => {
  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
  console.log(req.body);
  const {
    fee_header,
    classes,
    extra_fee,
    class_names,
    session_data,
    header_array,
  } = req.body;
  const { session_year } = session_data;
  if (header_array) {
    fee_headers
      .bulkCreate(header_array)
      .then((response) => {
        console.log(response);
        return res.send({ response: response });
      })
      .catch((err) => {
        console.log(err);
      });
  } else {
    fee_headers
      .create({
        fee_header,
        classes,
        class_names,
        extra_fee,
        session: session_year,
      })
      .then((response) => {
        console.log(response);
        return res.send({ response: response });
      })
      .catch((err) => {
        console.log(err);
      });
  }
};

const update_fee_header_func = (new_conn, req, res) => {
  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
  const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
  const {
    fee_header,
    classes,
    class_names,
    extra_fee,
    id,
    deleted,
    class_id,
    fee_head,
    enable_classes,
    delete_class_headers,
  } = req.body;
  const deleted_query = deleted ? { deleted } : {};

  const class_query = class_id
    ? { class_id }
    : {
        class_id: {
          [Op.in]: delete_class_headers,
        },
      };

  fee_headers
    .update(
      {
        fee_header,
        classes,
        class_names,
        extra_fee,
      },
      {
        where: {
          id: id,
        },
      }
    )
    .then((response) => {
      console.log(response);
      if (deleted) {
        fee_profile_table
          .update(
            {
              deleted: true,
            },
            {
              where: {
                ...class_query,
                fee_head: id || fee_head,
              },
            }
          )
          .then((resp) => {
            // return res.send({ response: response })
          })
          .catch((err) => {
            console.log(err);
          });
      }
      if (enable_classes && enable_classes.length > 0) {
        fee_profile_table
          .update(
            {
              deleted: false,
            },
            {
              where: {
                class_id: {
                  [Op.in]: enable_classes,
                },
                fee_head: id,
              },
            }
          )
          .then((resp) => {
            // return res.send({ response: response })
          })
          .catch((err) => {
            console.log(err);
          });
      }
      fee_profile_table
        .update(
          {
            extra_fee,
          },
          {
            where: {
              fee_head: id,
            },
          }
        )
        .then((resp) => {})
        .catch((err) => {
          console.log(err);
        });
      return res.send({ response: response });
    })
    .catch((err) => {
      console.log(err);
    });
};

const delete_fee_header_func = (new_conn, req, res) => {
  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
  const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
  const { fee_header, id } = req.body;
  fee_headers
    .update(
      {
        deleted: true,
      },
      {
        where: {
          id: id,
        },
      }
    )
    .then((response) => {
      console.log(response);
      fee_profile_table
        .update(
          {
            deleted: true,
          },
          {
            where: {
              fee_head: id,
            },
          }
        )
        .then((resp) => {
          // return res.send({ response: response })
        })
        .catch((err) => {
          console.log(err);
        });
      return res.send({ response: response });
    })
    .catch((err) => {
      console.log(err);
    });
};

const get_fee_header_func = (new_conn, req, res) => {
  const { class_id, no_extra, session_data, p_session_year } = req.body;
  const { session_year } = session_data;
  const query_session = p_session_year || session_year;
  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
  const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
  fee_headers.hasMany(fee_profile_table, { foreignKey: "fee_head" });

  const class_condition = class_id
    ? {
        [Op.or]: [
          {
            classes: {
              [Op.like]: `%${class_id}%`,
            },
          },
          { classes: "0" },
        ],
      }
    : {};

  const class_fee_cond = class_id ? { class_id } : {};
  const extra_fee_query = no_extra ? { extra_fee: false } : {};

  fee_headers
    .findAll({
      where: {
        deleted: {
          [Op.eq]: false,
        },
        ...class_condition,
        ...extra_fee_query,
        session: query_session,
      },
      include: [
        {
          model: fee_profile_table,
          where: {
            ...class_fee_cond,
          },
          required: false,
        },
      ],
      order: new_conn.literal("id DESC"),
    })
    .then((response) => {
      // console.log(response);
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};
const create_fee_profile_func = async (new_conn, req, res) => {
  const transaction = await new_conn.transaction();

  const {
    month_arr,
    class_id,
    fee_head,
    amount,
    extra_fee,
    student_type,
    session_data,
  } = req.body;
  const { session_year } = session_data;
  const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
  const fee_months_schema = new_conn.define("m_fee_months", m_fee_months_modal);
  try {
    const fee_p_response = await fee_profile_table.create(
      {
        class_id: class_id,
        fee_head: fee_head,
        amount: amount,
        session: session_year,
        student_type: student_type ? student_type : 0,
        extra_fee,
      },
      { transaction }
    );
    if (month_arr && month_arr.length > 0) {
      const fee_months = month_arr.map((item) => {
        return {
          fee_id: fee_p_response.id,
          month: parseInt(item),
        };
      });
      await fee_months_schema.bulkCreate(fee_months, { transaction });
    }

    await transaction.commit();
    return res.send({ fee_p_response });
  } catch (error) {
    console.log(error);
    await transaction.rollback();
    return res.status(500).send("Some error occured");
  }
};

const update_fee_profile_func = async (new_conn, req, res) => {
  const transaction = await new_conn.transaction();
  const {
    id,
    new_months,
    delete_months,
    class_id,
    fee_head,
    amount,
    student_type,
    session_data,
  } = req.body;
  const { session_year } = session_data;
  const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
  const fee_months_schema = new_conn.define("m_fee_months", m_fee_months_modal);
  try {
    const fee_p_response = await fee_profile_table.update(
      {
        class_id: class_id,
        fee_head: fee_head,
        amount: amount,
        session: session_year,
        student_type: student_type,
      },
      {
        where: {
          id: id,
        },
      },
      { transaction }
    );

    const fee_months = new_months.map((item) => {
      return {
        fee_id: id,
        month: parseInt(item),
      };
    });

    const fee_months_response =
      fee_months.length > 0 &&
      (await fee_months_schema.bulkCreate(fee_months, { transaction }));
    const del_fee_months_response =
      delete_months.length > 0 &&
      (await fee_months_schema.destroy(
        {
          where: {
            id: {
              [Op.in]: delete_months,
            },
          },
        },
        { transaction }
      ));
    await transaction.commit();
    return res.send({
      fee_p_response,
      fee_months_response,
      del_fee_months_response,
    });
  } catch (error) {
    console.log(error);
    await transaction.rollback();
    return res.status(500).send("Some error occured");
  }
};

const get_fee_profile_func = (new_conn, req, res) => {
  const { class_id, session_data, p_session_year } = req.body;
  const { session_year } = session_data;
  const query_session = p_session_year || session_year;
  const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
  const fee_months_schema = new_conn.define("m_fee_months", m_fee_months_modal);
  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
  const class_schema = new_conn.define("m_classes", m_school_classes_modal);
  fee_profile_table.belongsTo(class_schema, { foreignKey: "class_id" });
  fee_profile_table.hasMany(fee_months_schema, { foreignKey: "fee_id" });
  fee_headers.hasMany(fee_profile_table, { foreignKey: "fee_head" });
  const class_condition = class_id
    ? {
        [Op.or]: [
          {
            classes: {
              [Op.like]: `%${class_id}%`,
            },
          },
          {
            classes: "0",
          },
        ],
      }
    : {};

  const m_fee_class_cond = class_id
    ? {
        class_id: class_id,
      }
    : {};

  fee_headers
    .findAll({
      where: {
        deleted: false,
        ...class_condition,
        session: query_session,
      },
      order: new_conn.literal("fee_header ASC"),
      include: [
        {
          model: fee_profile_table,
          where: {
            ...m_fee_class_cond,
          },
          include: [
            {
              model: fee_months_schema,
              attributes: [
                "id",
                "fee_id",
                "month",
                [new_conn.literal("'false'"), "is_deleted"],
              ],
              required: false,
            },
            {
              model: class_schema,
              required: true,
            },
          ],
          required: false,
        },
      ],
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const delete_fee_profile_func = (new_conn, req, res) => {
  const { id, classes, class_names } = req.body;
  const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
  fee_profile_table
    .update(
      {
        deleted: true,
      },
      {
        where: {
          id: id,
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

const insert_fee_installments_func = async (new_conn, req, res) => {
  console.log(req.body);
  const transaction = await new_conn.transaction();
  const { insert_data, installment_upd_data, all_months_flag } = req.body;
  const m_classes = new_conn.define("m_classes", m_school_classes_modal);
  const fee_installments_table = new_conn.define(
    "fee_installment",
    fee_installments_modal
  );
  try {
    const fee_installments_response = await fee_installments_table.bulkCreate(
      insert_data.map((el) => {
        return {
          ...el,
          deposit_month: parseInt(el.deposit_month),
        };
      }),
      { transaction }
    );

    if (all_months_flag) {
      for (const li of installment_upd_data) {
        await m_classes.update(
          {
            fee_installment: 1,
          },
          {
            where: {
              id: li.value,
            },
          }
        );
      }
    }
    await transaction.commit();
    res.send({ fee_installments_response });
  } catch (error) {
    console.log(error);
    await transaction.rollback();
    res.status(500).send("Some error occured");
  }
};

const update_fee_installments_func = async (new_conn, req, res) => {
  const transaction = await new_conn.transaction();
  const {
    id,
    month_arr,
    class_id,
    deposit_month,
    all_months_flag,
    installment_upd_data,
  } = req.body;
  const m_classes = new_conn.define("m_classes", m_school_classes_modal);
  const fee_installments_table = new_conn.define(
    "fee_installment",
    fee_installments_modal
  );
  try {
    const fee_installments_response = await fee_installments_table.update(
      {
        class_id: class_id,
        deposit_month: parseInt(deposit_month),
        installment_months: month_arr.toString(),
      },
      {
        where: {
          id: id,
        },
      },
      { transaction }
    );

    if (all_months_flag) {
      await m_classes.update(
        {
          fee_installment: 1,
        },
        {
          where: {
            id: class_id,
          },
        }
      );
    }
    await transaction.commit();
    return res.send({ fee_installments_response });
  } catch (error) {
    console.log(error);
    await transaction.rollback();
    return res.status(500).send("Some error occured");
  }
};

const get_fee_installments_func = (new_conn, req, res) => {
  const { classes, session_data, p_session_year } = req.body;
  const { session_year } = session_data;
  const query_session = p_session_year || session_year;
  const fee_installments_table = new_conn.define(
    "fee_installment",
    fee_installments_modal
  );
  const class_schema = new_conn.define("m_classes", m_school_classes_modal);
  fee_installments_table.belongsTo(class_schema, { foreignKey: "class_id" });

  const class_condition =
    classes && classes.length > 0
      ? {
          class_id: {
            [Op.in]: classes,
          },
        }
      : {};

  fee_installments_table
    .findAll({
      where: {
        deleted: false,
        ...class_condition,
        session: query_session,
      },
      order: new_conn.literal("id DESC"),
      include: [
        {
          model: class_schema,
          required: true,
        },
      ],
    })
    .then((response) => {
      // Grouping installments by class_name
      const groupedInstallments = response.reduce((acc, current) => {
        const className = current.m_class.class_name;
        if (!acc[className]) {
          acc[className] = [];
        }
        acc[className].push(current);
        return acc;
      }, {});

      // Sorting each class's installments by installment_no
      for (const className in groupedInstallments) {
        groupedInstallments[className].sort(
          (a, b) => a.installment_no - b.installment_no
        );
      }

      // Convert grouped object back to array
      const sortedResult = Object.values(groupedInstallments).flat();

      return res.send(sortedResult);
    })
    .catch((err) => {
      console.log(err);
      res
        .status(500)
        .send({ error: "An error occurred while fetching fee installments." });
    });
};

const get_fee_installment_count_func = (new_conn, req, res) => {
  const { classes, session_data, whole_School } = req.body;
  const { session_year } = session_data;
  const fee_installments_table = new_conn.define(
    "fee_installment",
    fee_installments_modal
  );

  const class_query = whole_School
    ? {}
    : {
        class_id: {
          [Op.in]: classes,
        },
      };

  fee_installments_table
    .count({
      where: {
        deleted: false,
        ...class_query,
        session: session_year,
      },
    })
    .then((response) => {
      console.log(response);
      return res.send({ count: response });
    })
    .catch((err) => {
      console.log(err);
    });
};

const delete_fee_installments_func = (new_conn, req, res) => {
  const { id } = req.body;
  const fee_installments_table = new_conn.define(
    "fee_installment",
    fee_installments_modal
  );
  fee_installments_table
    .destroy({
      where: {
        id: id,
      },
    })
    .then((response) => {
      return res.send({ response });
    })
    .catch((err) => {
      console.log(err);
    });
};

const insert_student_fee_exemption_func = async (new_conn, req, res) => {
  const { exemptions, promotion_id } = req.body;
  const transaction = await new_conn.transaction();
  const exemption_table = new_conn.define("fee_exemption", fee_exemption_modal);
  const promotion_table = new_conn.define("promotion_table", promotion_Modal);

  exemption_table
    .bulkCreate(exemptions, { transaction })
    .then(async (response) => {
      promotion_table.update(
        { exempted: true },
        {
          where: {
            id: promotion_id,
          },
        },
        { transaction }
      );
      await transaction.commit();
      return res.send({ status: 1, response });
    })
    .catch(async (err) => {
      await transaction.rollback();
      console.log(err);
      return res.send({ status: 0 });
    });
};
const delete_student_fee_exemption_func = async (new_conn, req, res) => {
  const { id, promotion_id, status } = req.body;
  const exemption_table = new_conn.define("fee_exemption", fee_exemption_modal);
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);

  try {
    // First, update the Promotion_table
    const promotionResponse = await Promotion_table.update(
      {
        exempted: status,
      },
      {
        where: {
          s_reg_no: promotion_id,
        },
      }
    );
    let exemptionResponse;
    // Then, update the exemption_table
    if (status == true) {
      exemptionResponse = await exemption_table
        .destroy({
          where: {
            id: id, //this will be your id that you want to delete
          },
        })
        .then(
          function (rowDeleted) {
            // rowDeleted will return number of rows deleted

            if (rowDeleted === 1) {
              console.log("Deleted successfully");
            }
          },
          function (err) {
            console.log("err=====>", err);
          }
        );
    } else {
      exemptionResponse = await exemption_table
        .destroy({
          where: {
            promotion_id: promotion_id, //this will be your id that you want to delete
          },
        })
        .then(
          function (rowDeleted) {
            // rowDeleted will return number of rows deleted
            if (rowDeleted === 1) {
              console.log("Deleted successfully");
            }
          },
          function (err) {
            console.log(err);
          }
        );
    }

    // Send the combined response
    return res.send({ promotionResponse, exemptionResponse });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .send("An error occurred while deleting the student fee exemption.");
  }
};
