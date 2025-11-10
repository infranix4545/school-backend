const { section_Modal } = require("../Modals/class_sections");
const { m_chapters_modal } = require("../Modals/m_chapters_schema");
const { m_school_classes_modal } = require("../Modals/m_school_classes");
const { m_school_subject_modal } = require("../Modals/m_school_subjects");
const { m_topics_modal } = require("../Modals/m_topics_schema");
const { teacher_subjects_modal } = require("../Modals/teacher_subjects");

const createClass_func = async (new_conn, req, res) => {
  const transaction = await new_conn.transaction();
  const Class_schema = new_conn.define("m_classes", m_school_classes_modal);
  const Section_schema = new_conn.define("class_sections_table", section_Modal);
  const { class_name, sections } = req.body;
  let section_response = [];
  try {
    const class_response = await Class_schema.create(
      { class_name: class_name },
      { transaction }
    );
    const section_input = sections.map((item) => {
      return {
        section: item,
        class_id: class_response.id,
      };
    });
    if (sections.length > 0) {
      section_response = await Section_schema.bulkCreate(section_input, {
        transaction,
      });
    }
    await transaction.commit();
    return res.status(200).send({ class_response, section_response });
  } catch (error) {
    console.log(error);
    await transaction.rollback();
    return res.status(500).send("An error occurred");
  }
};

const update_class_func = async (new_conn, req, res) => {
  const transaction = await new_conn.transaction();
  const Class_schema = new_conn.define("m_classes", m_school_classes_modal);
  const Section_schema = new_conn.define("class_sections_table", section_Modal);
  const { id, class_name, new_sections, del_sections } = req.body;
  let section_response = [];
  let del_section_response = [];
  try {
    const class_response = await Class_schema.update(
      { class_name: class_name },
      {
        where: {
          id: id,
        },
      },
      { transaction }
    );
    const new_section_input = new_sections.map((item) => {
      return {
        section: item,
        class_id: id,
      };
    });

    if (new_sections.length > 0) {
      section_response = await Section_schema.bulkCreate(new_section_input, {
        transaction,
      });
    }

    if (del_sections.length > 0) {
      del_section_response = await Section_schema.update(
        {
          deleted: true,
        },
        {
          where: {
            id: {
              [Op.in]: del_sections,
            },
          },
        },
        { transaction }
      );
    }

    await transaction.commit();
    return res.status(200).send({ class_response, section_response });
  } catch (error) {
    console.log(error);
    await transaction.rollback();
    return res.status(500).send("An error occurred");
  }
};

const get_classes_func = (new_conn, req, res) => {
  const { session_data, session_y } = req.body;
  const { session_year } = session_data;
  const session_ = session_y || session_year;
  const class_schema = new_conn.define("m_classes", m_school_classes_modal);
  const Section_schema = new_conn.define("class_sections_table", section_Modal);
  class_schema.hasMany(Section_schema, { foreignKey: "class_id" });
  class_schema
    .findAll({
      where: {
        deleted: {
          [Op.eq]: false,
        },
        session_year: session_,
      },
      include: [
        {
          model: Section_schema,
          where: {
            deleted: false,
          },
          attributes: ["id", "class_id", "section"],
          required: false,
        },
      ],
      order: client.literal("class_serial" + " " + "ASC"),
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const delete_classes_func = (new_conn, req, res) => {
  const class_schema = new_conn.define("m_classes", m_school_classes_modal);
  const { id } = req.body;
  class_schema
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

const create_subjects_func = (new_conn, req, res) => {
  const { class_id, subject, subject_code, is_paid, price, id } = req.body;
  const subject_table = new_conn.define(
    "m_subject_table",
    m_school_subject_modal
  );
  subject_table
    .create({ class_id, subject, subject_code, is_paid, price, subject_id: -1 })
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const update_subjects_func = async (new_conn, req, res) => {
  console.log(req.body);
  const { subject, subject_code, is_paid, price, id } = req.body;
  const subject_table = new_conn.define(
    "m_subject_table",
    m_school_subject_modal
  );
  try {
    // if (old_classes?.length > 0) {
    //     old_classes.map((li) => {
    await subject_table.update(
      {
        subject,
        subject_code,
        is_paid,
        price,
        // deleted
      },
      {
        where: {
          id,
        },
      }
    );
    return res.send({ status: 1 });
  } catch (error) {
    console.log(error);
    return res.send({ status: 0 });
  }

  //
};

const delete_subjects_func = (new_conn, req, res) => {
  console.log(req.body);
  const { id } = req.body;
  const subject_table = new_conn.define(
    "m_subject_table",
    m_school_subject_modal
  );
  subject_table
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
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const create_chapters_func = async (new_conn, req, res) => {
  console.log(req.body);
  const {
    subject_id,
    chapter_name,
    img_file,
    chapter_img,
    class_id,
    topic,
    description,
  } = req.body;
  const subject_chapters = new_conn.define(
    "m_chapters_table",
    m_chapters_modal
  );
  const topics_table = new_conn.define("m_topics_table", m_topics_modal);
  try {
    const subject_chapters_response = await subject_chapters.create({
      class_id,
      subject_id: subject_id,
      chapter_name: chapter_name,
      chapter_img,
    });
    if (img_file) {
      fs.writeFile(
        "./Files/Chapters/" + chapter_img,
        img_file.split(",")[1],
        "base64",
        function (err) {
          if (err) {
            console.log(err);
          }
        }
      );
    }
    if (topic) {
      const topic_chapters_response = await topics_table.create({
        chapter_id: subject_chapters_response?.id,
        topic,
        description,
      });
      return res.send({
        status: 1,
        subject_chapters_response,
        topic_chapters_response,
      });
    } else {
      return res.send({
        status: 1,
        subject_chapters_response,
      });
    }
  } catch (error) {
    console.log(error);
    return res.send({ status: 0 });
  }
};

const update_chapters_func = async (new_conn, req, res) => {
  console.log(req.body);
  const { chapter, chapter_img, img_file, id } = req.body;
  const subject_chapters = new_conn.define(
    "m_chapters_table",
    m_chapters_modal
  );
  try {
    const subject_chapters_response = await subject_chapters.update(
      {
        chapter_name: chapter,
      },
      {
        where: {
          id: id,
        },
      }
    );

    if (img_file) {
      fs.writeFile(
        "./Files/Chapters/" + chapter_img,
        img_file.split(",")[1],
        "base64",
        function (err) {
          if (err) {
            console.log(err);
          }
        }
      );
    }
    return res.send({
      status: 1,
      subject_chapters_response,
    });
  } catch (error) {
    console.log(error);
    return res.send({ status: 0 });
  }
};

const delete_chapters_func = async (new_conn, req, res) => {
  console.log(req.body);
  const { id } = req.body;
  const subject_chapters = new_conn.define(
    "m_chapters_table",
    m_chapters_modal
  );
  try {
    const subject_chapters_response = await subject_chapters.update(
      {
        deleted: true,
      },
      {
        where: {
          id: id,
        },
      }
    );
    return res.send({
      status: 1,
      subject_chapters_response,
    });
  } catch (error) {
    console.log(error);
    return res.send({ status: 0 });
  }
};

const create_chapter_topics_func = (new_conn, req, res) => {
  console.log(req.body);
  const topics_table = new_conn.define("m_topics_table", m_topics_modal);
  topics_table
    .create(req.body)
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const update_chapter_topics_func = (new_conn, req, res) => {
  console.log(req.body);
  const { topic, description, id } = req.body;
  const topics_table = new_conn.define("m_topics_table", m_topics_modal);
  topics_table
    .update(
      {
        topic: topic,
        description: description,
      },
      {
        where: {
          id: id,
        },
      }
    )
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const delete_chapter_topics_func = (new_conn, req, res) => {
  console.log(req.body);
  const { id } = req.body;
  const topics_table = new_conn.define("m_topics_table", m_topics_modal);
  topics_table
    .destroy({
      where: {
        id: id,
      },
    })
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_subjects_func = (new_conn, req, res) => {
  console.log(req.body);
  const subject_table = new_conn.define(
    "m_subject_table",
    m_school_subject_modal
  );
  const subject_chapters = new_conn.define(
    "m_chapters_table",
    m_chapters_modal
  );
  const topics_table = new_conn.define("m_topics_table", m_topics_modal);
  const teacher_subjects_schema = new_conn.define(
    "teacher_subjects",
    teacher_subjects_modal
  );
  const staff_schema = new_conn.define("staff", staff_modal);
  subject_table.hasMany(subject_chapters, {
    foreignKey: "subject_id",
    targetKey: "subject_id",
  });
  subject_chapters.hasMany(topics_table, { foreignKey: "chapter_id" });
  subject_table.hasMany(teacher_subjects_schema, { foreignKey: "subject_id" });
  teacher_subjects_schema.belongsTo(staff_schema, { foreignKey: "teacher_id" });

  const { only_subjects, class_id, paid, assignments_call } = req.body;
  const is_paid = paid ? { is_paid: paid } : {};

  const teachers_query = assignments_call
    ? {
        include: [
          {
            model: teacher_subjects_schema,
            attributes: ["id"],
            include: [
              {
                model: staff_schema,
                attributes: ["id", "name"],
              },
            ],
          },
        ],
      }
    : {};

  const include_query = only_subjects
    ? {}
    : {
        include: [
          {
            model: subject_chapters,
            where: {
              deleted: false,
              class_id,
            },
            include: [
              {
                model: topics_table,
                required: false,
              },
            ],
            required: false,
          },
        ],
      };

  subject_table
    .findAndCountAll({
      where: {
        deleted: {
          [Op.eq]: false,
        },
        class_id: class_id,
        ...is_paid,
      },
      ...include_query,
      ...teachers_query,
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
