// const { ObjectId } = require("mongodb");
// const { Jimp } = require("jimp");
// const { createCanvas, loadImage } = require("canvas");
const resizeImg = require("resize-img");
const makeOTP = require("../Utilities/Make_otp");
const { sync_db, table_array } = require("../Utilities/Sync_db");
const fs = require("fs");
const Modal = require("../Modals/index");
const db_connect = require("../Utilities/Db_connect");
const { school_modal } = require("../Modals/school_data_schema");
const { Op, Sequelize, DataTypes, where, literal, fn, col, QueryTypes } = require("sequelize");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const client = require("../db_config");
const multer = require("multer");
const { exec } = require("child_process");
const { shifts_modal } = require("../Modals/school_shifts");
const { school_contacts_modal } = require("../Modals/school_contact_schema");
const { student_modal } = require("../Modals/student_schema");
const {
  paid_student_installments_modal,
} = require("../Modals/paid_student_installments");
const crypto = require('crypto');
const { m_fee_modal } = require("../Modals/m_fee_schema");
const { fee_installments_modal } = require("../Modals/fee_installments_schema");
const { student_documents_modal } = require("../Modals/students_documents");
// const { m_classes_modal } = require("../Modals/class_schema");
const { section_Modal } = require("../Modals/class_sections");
const { m_fee_months_modal } = require("../Modals/m_fee_months");
const { parent_feedback_modal } = require("../Modals/parent_feedback");

// const { m_fee_installments_months_modal } = require("../Modals/fee_installments_months");
// const { subject_modal } = require("../Modals/subject_schema");
// const { m_topics_modal } = require("../Modals/chapter_topics");
// const { m_chapters_modal } = require("../Modals/subject_chapters");
const moment = require("moment");
const { assignment_submission_modal } = require("../Modals/assignment_submission");
const { loginHistoryModal } = require("../Modals/login_history");
const { promotion_Modal } = require("../Modals/Promotion_table");
const { student_subject_modal } = require("../Modals/student_subject");
const { student_transport_modal } = require("../Modals/student_transport");
const { pickup_modal } = require("../Modals/pickUp_schema");
const { transport_modal } = require("../Modals/transport_schema");
const { routes_modal } = require("../Modals/routes_schema");
const { fee_exemption_modal } = require("../Modals/fee_exemption");
const { fee_headers_modal } = require("../Modals/fee_headers");
const generatePassword = require("../Utilities/Generate_password");
const { transaction_modal } = require("../Modals/transaction_table");
const { fine_modal } = require("../Modals/fine_modal");
const { fine_late_modal } = require("../Modals/fine_late_fee");
const { fine_other_modal } = require("../Modals/fine_other");
const sendEmail = require("../Utilities/Send_email");
const sendPassword = require("../Utilities/send_password");

const db_conn_name = require("../Utilities/DB_Name");
const { school_sessions_modal } = require("../Modals/school_sessions");
const { st_leaves_modal } = require("../Modals/st_leaves");
const { school_activities_modal } = require("../Modals/school_activity");
const { event_gallery_modal } = require("../Modals/event_gallery");
const { event_media_modal } = require("../Modals/event_media");
const { assignments_modal } = require("../Modals/assignments");
const path = require("path");
const libre = require("libreoffice-convert");
const { promisify, is } = require("bluebird");
const { my_fav_media_modal } = require("../Modals/my_fav_media");
const { staff_modal } = require("../Modals/staff_modal");
const { staff_documents_modal } = require("../Modals/staff_documents");
const { create_folder } = require("../Utilities/Create_folder");
const { exams_modal } = require("../Modals/exam_schema");
const { time_table_modal } = require("../Modals/time_table");
const { m_chapters_modal } = require("../Modals/m_chapters_schema");
const { m_topics_modal } = require("../Modals/m_topics_schema");
const { m_classes_modal } = require("../Modals/m_classes");
const { m_subject_modal } = require("../Modals/m_subject_schema");
const { m_school_subject_modal } = require("../Modals/m_school_subjects");
const {
  time_table_description_modal,
} = require("../Modals/time_table_description");
const { teacher_subjects_modal } = require("../Modals/teacher_subjects");
const { exam_schedule_modal } = require("../Modals/exam_schedule");
const { student_marks_modal } = require("../Modals/student_marks");
const { attendance_modal } = require("../Modals/attendance");
const {
  notification_template_modal,
} = require("../Modals/notification_template");
const { notification_master_modal } = require("../Modals/notification_master");
const { notification_user_modal } = require("../Modals/notification_user");
const SendNotification = require("../Utilities/Send_notification");
// const fs = require("fs").promises;
// const { promisify } = require('bluebird');
let lib_convert = promisify(libre.convert);
var FCM = require("fcm-node");
const { event_participants_modal } = require("../Modals/Event_participants");
const { house_modal } = require("../Modals/Houses");
const { prospectus_Modal } = require("../Modals/prospectus");
const { m_school_classes_modal } = require("../Modals/m_school_classes");
const {
  transaction_detail_modal,
} = require("../Modals/transaction_detail_schema");
const { marks_weightage_modal } = require("../Modals/Marks_weightage");
const { createNumber } = require("../Utilities/Create_num_suffix");
const { get_value, get_trimmed_value } = require("../Utilities/Get_value");
const { m_prospectus_Modal } = require("../Modals/m_prospectus");
const { m_banner_modal } = require("../Modals/m_banners");
const { m_news_modal } = require("../Modals/m_news");
const { m_facilities_modal } = require("../Modals/m_facilities");
const { social_links_modal } = require("../Modals/social_links");
const { m_locations_modal } = require("../Modals/m_locations");
const { m_academics_modal } = require("../Modals/m_academics");
const { web_configuration_modal } = require("../Modals/Web_configuration");
const { log, error } = require("console");
const { m_subscriber_modal } = require("../Modals/m_subscriber");
const { m_designations_modal } = require("../Modals/m_designation");
const {
  m_school_modal,
  m_school_modal_details,
} = require("../Modals/m_school_details");
const { m_school_prefix_modal } = require("../Modals/m_school_prefix");
const { exempt_options_modal } = require("../Modals/exempt_options");
const { m_enquiry_modal } = require("../Modals/m_enquiry");
const { announcement_modal } = require("../Modals/announcement");
const { facility_media_modal } = require("../Modals/facility_media");
const { fee_settings_modal } = require("../Modals/fee_settings");
const { encryptData, decryptData, getStudentFeeDetails, addFeeDueMonthWise, fetchFeeCollectionReport, sendPushNotification, logErrorToFile } = require("../Utilities/commonfunction");
const { drivers_location_modal } = require("../Modals/drivers_location");
const { m_question_Modal } = require("../Modals/m_questions");
const { m_answer_Modal } = require("../Modals/m_answer");
const { users_access_role_modal } = require("../Modals/users_access_role");
const { menus_modal } = require("../Modals/menus");
const { user_exam_question_modal } = require("../Modals/user_exam_question");
const { user_exam_modal } = require("../Modals/user_exam");
const { system_roles_modal } = require("../Modals/system_roles");
const { system_access_roles_modal } = require("../Modals/system_access_roles");
const { prospectus_followup_Modal } = require("../Modals/prospectus_followup");
const { master_subjects_modal } = require("../Modals/master_subjects");
const { staff_m_classes_modal } = require("../Modals/staff_m_classes");
const { staff_m_subjects_modal } = require("../Modals/staff_m_subjects");
const { fee_due_month_wise_modal } = require("../Modals/fee_due_month_wise");
const { ledger_payhead_modal } = require("../Modals/ledger_payhead");
const { account_ledger_modal } = require("../Modals/account_ledger");
const { visitor_model } = require("../Modals/visitorschema");
const { staff_attendance_modal } = require("../Modals/staff_attendance")
// const sharp = require("sharp");

const sharp = require("sharp");
const SECRET = "dimora@7000";
const insertSubscriberfunc = async (new_conn, req, res) => {
  const { email } = req.body;
  const subscriber = new_conn.define("subscriber", m_subscriber_modal);
  try {
    const newSubscriber = await subscriber.create({ email });
    if (newSubscriber)
      return res.send({ status: 1, message: "Thank you for subscribing" });
    else res.send({ status: 0, message: "Some Error Occured" });
  } catch (error) {
    // Handle unique constraint or other errors
    if (error.name === "SequelizeUniqueConstraintError") {
      res.send({ status: 1, message: "This email is already subscribed." });
      throw new Error("This email is already subscribed.");
    }
    return res.send(error);
  }
};
const updateExemptedReason = async (new_conn, req, res) => {
  const { exemp_id, st_id } = req.body;
  const promotions = new_conn.define("promotion_table", promotion_Modal);

  try {
    const result = await promotions.update(
      { exempt_reason: exemp_id },
      { where: { id: st_id } }
    );

    if (result[0] > 0) {
      return res.send({
        status: 1,
        message: "Exempted reason updated successfully",
      });
    } else {
      return res.send({
        status: 0,
        message: "Record not found or not updated",
      });
    }
  } catch (error) {
    return res.send({
      status: 0,
      message: "Error updating exempted reason",
      error,
    });
  }
};

const insertexemptoptionfunc = async (new_conn, req, res) => {
  const { id, option } = req.body;
  const exempt_option = new_conn.define("exempt_option", exempt_options_modal);

  try {
    let result;
    if (id) {
      // Update existing record
      result = await exempt_option.update({ option }, { where: { id } });

      if (result[0] > 0) {
        return res.send({ status: 1, message: "Record updated successfully" });
      } else {
        return res.send({
          status: 0,
          message: "Record not found or not updated",
        });
      }
    } else {
      // Create new record
      const new_option = await exempt_option.create({ option });
      if (new_option)
        return res.send({ status: 1, message: "Record created successfully" });
      else return res.send({ status: 0, message: "Some Error Occurred" });
    }
  } catch (error) {
    return res.send(error);
  }
};
const deleteexemptoptionfunc = async (new_conn, req, res) => {
  const { id } = req.body;
  const exempt_option = new_conn.define("exempt_option", exempt_options_modal);

  try {
    let result;
    if (id) {
      // Update existing record
      result = await exempt_option.destroy({ where: { id } });

      if (result) {
        return res.send({ status: 1, message: "Record deleted successfully" });
      } else {
        return res.send({
          status: 0,
          message: "Record not found or not updated",
        });
      }
    }
  } catch (error) {
    return res.send(error);
  }
};

const getexemptoptionptfunc = async (new_conn, req, res) => {
  try {
    const exempt_option = new_conn.define(
      "exempt_option",
      exempt_options_modal
    );
    const options = await exempt_option.findAll({
      attributes: ['id', 'option'] // Only fetch id and option
    })
    if (options) return res.send(options);
    else res.send([]);
  } catch (error) {
    console.log(error);
    return res.send(error);
  }
};
const getSubscribersfunc = async (new_conn, req, res) => {
  try {
    const subscriber = new_conn.define("subscriber", m_subscriber_modal);

    const subscribers = await subscriber.findAll();
    if (subscribers) return res.send(subscribers);
    else res.send([]);
  } catch (error) {
    console.log(error);
    return res.send(error);
  }
};
const get_user_role_function = async (new_conn, user_id) => {
  try {
    // Define models dynamically within the function
    const users_access_role = await new_conn.define("users_access_role", users_access_role_modal);
    const menu_schema = await new_conn.define("menus", menus_modal);

    // Set up associations
    users_access_role.belongsTo(menu_schema, { foreignKey: "menu_id", as: "Menu" });
    menu_schema.belongsTo(menu_schema, { foreignKey: "parent_id", as: "ParentMenu" });

    // Fetch data including parent-child relationships
    const result = await users_access_role.findAll({
      where: { user_id },
      include: [
        {
          model: menu_schema,
          as: "Menu",
          attributes: ["id", "menu_name", "parent_id", "path", "icon"],
          include: [
            {
              model: menu_schema,
              as: "ParentMenu",
              attributes: ["id", "menu_name", "parent_id", "path", "icon"],
              include: [
                {
                  model: menu_schema,
                  as: "ParentMenu",
                  attributes: ["id", "menu_name", "parent_id", "path", "icon"]
                }
              ]
            }
          ]
        }
      ]
    });

    const menuMap = new Map();
    const NAV_ITEM_TYPE_COLLAPSE = "collapse";
    const NAV_ITEM_TYPE_ITEM = "item";

    result.forEach((role) => {
      console.log("role", role);

      const menu = role.Menu;
      if (!menu) return;

      let parent = menu.ParentMenu;
      let grandparent = parent?.ParentMenu;

      let menuEntry = {
        key: `menu_${menu.id}`,
        path: `/${menu.path || ""}`,
        title: menu.menu_name,
        translateKey: `nav.menu_${menu.id}`,
        icon: menu?.icon,
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: [],
        permission: role?.permissions == null ? "" : role?.permissions
      };

      if (grandparent) {
        const studentKey = `menu_${grandparent.id}`;
        if (!menuMap.has(studentKey)) {
          menuMap.set(studentKey, {
            key: studentKey,
            path: `/${grandparent.path || ""}`,
            title: grandparent.menu_name,
            translateKey: `nav.menu_${grandparent.id}`,
            icon: grandparent?.icon,
            type: NAV_ITEM_TYPE_COLLAPSE,
            permission: role?.permissions == null ? "" : role?.permissions,
            authority: [],
            subMenu: []
          });
        }
        if (!menuMap.has(`menu_${parent.id}`)) {
          menuMap.set(`menu_${parent.id}`, {
            key: `menu_${parent.id}`,
            path: `/${parent.path || ""}`,
            title: parent.menu_name,
            translateKey: `nav.menu_${parent.id}`,
            icon: parent?.icon,
            type: NAV_ITEM_TYPE_COLLAPSE,
            permission: role?.permissions == null ? "" : role?.permissions,
            authority: [],
            subMenu: []
          });
          menuMap.get(studentKey).subMenu.push(menuMap.get(`menu_${parent.id}`));
        }
        menuMap.get(`menu_${parent.id}`).subMenu.push(menuEntry);
      } else if (parent) {
        const parentKey = `menu_${parent.id}`;
        if (!menuMap.has(parentKey)) {
          menuMap.set(parentKey, {
            key: parentKey,
            path: `/${parent.path || ""}`,
            title: parent.menu_name,
            translateKey: `nav.menu_${parent.id}`,
            icon: parent?.icon,
            type: NAV_ITEM_TYPE_COLLAPSE,
            permission: role?.permissions == null ? "" : role?.permissions,
            authority: [],
            subMenu: []
          });
        }
        menuMap.get(parentKey).subMenu.push(menuEntry);
      } else {
        menuMap.set(`menu_${menu.id}`, menuEntry);
      }
    });
    const organizeMenu = (menuData) => {
      const menuMap = new Map(); // Stores menu items by key
      const nestedKeys = new Set(); // Stores keys of menus that exist as submenus

      // Step 1: Build a map of all menu items
      menuData.forEach(item => {
        menuMap.set(item.key, { ...item, subMenu: [...(item.subMenu || [])] });
      });

      // Step 2: Identify menu items that exist inside other menus
      menuData.forEach(item => {
        if (item.subMenu) {
          item.subMenu.forEach(subItem => nestedKeys.add(subItem.key));
        }
      });

      // Step 3: Remove top-level menus if they are already inside another menu
      nestedKeys.forEach(key => {
        if (menuMap.has(key)) {
          menuMap.delete(key);
        }
      });

      return Array.from(menuMap.values())
    };

    return { status: 1, msg: "Fetched Successfully", result: organizeMenu(Array.from(menuMap.values())) };
  } catch (error) {
    console.error("Error:", error);
    return { status: 0, msg: "Fetching Failed", error: error.message };
  }
};




const school_login_func = async (req, res) => {
  const { user_name, password, admin, db_name } = req.body;

  if (admin == 1) {
    if (user_name == "admin") {
      const session_data = {
        token: "admin123jshdt89e78e",
        name: "admin",
        db_name: "admin",
        id: 1,
        authority: ["Admin"],
      };
      return res.send({ status: 1, session_data: encryptData(session_data) });
    } else {
      return res.send({ status: 0, error: "User doesn't exist" });
    }
  } else {
    try {
      if (!db_name) {
        return res.send({ status: 0, error: "Database not specified." });
      }
      const new_conn = db_connect(db_name);


      const users_access_role = await new_conn.define("users_access_role", users_access_role_modal);
      const menu_schema = await new_conn.define("menus", menus_modal);
      const staff_schema = await new_conn.define("staff", staff_modal);

      // Set up associations
      users_access_role.belongsTo(menu_schema, { foreignKey: "menu_id", as: "Menu" });
      menu_schema.belongsTo(menu_schema, { foreignKey: "parent_id", as: "ParentMenu" });
      users_access_role.belongsTo(staff_schema, { foreignKey: "user_id", as: "Staff" });

      // Fetch data in a single query
      const result = await users_access_role.findAll({
        include: [
          {
            model: staff_schema,
            as: "Staff",
            attributes: ["id", "name", "email", "password", "profile_pic"],
            where: { email: user_name }, // Filter by email directly in the query
          },
          {
            model: menu_schema,
            as: "Menu",
            attributes: ["id", "menu_name", "parent_id", "path", "icon", "sequence", "parent_sequence", "is_visible", "status"],
            where: {
              status: true, // Include menus where status is true              
            },

            include: [
              {
                model: menu_schema,
                as: "ParentMenu",
                attributes: ["id", "menu_name", "parent_id", "path", "icon", "sequence", "parent_sequence", "is_visible", "status"],


                include: [
                  {
                    model: menu_schema,
                    as: "ParentMenu",
                    attributes: ["id", "menu_name", "parent_id", "path", "icon", "sequence", "parent_sequence", "is_visible", "status"],

                  }

                ]
              }
            ],
            order: [
              ["parent_sequence", "ASC"],
              ["sequence", "ASC"]
            ]
          }
        ]
      });

      // Compare password
      if (!result?.[0]?.Staff) {
        return res.json({ status: 0, error: "Invalid User" });
      }
      const passwordMatch = await bcrypt.compare(password, result[0]?.Staff?.password);
      if (!passwordMatch) {
        return res.json({ status: 0, error: "Invalid email or password" });
      }
      if (!result?.[0]?.Menu) {
        return res.json({ status: 0, error: "Access Not Given" });

      }

      //  Initialize lastActiveAt after successful login
      const now = Math.floor(Date.now() / 1000);
      await staff_schema.update(
        { lastActiveAt: now },
        { where: { id: result[0].Staff.id } }
      );



      // Generate JWT token
      const token = jwt.sign({ user_name }, SECRET, { expiresIn: "20h", });

      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // true on HTTPS only
        sameSite: "none",                              // required for cross-origin
        maxAge: 20 * 60 * 60 * 1000,                   // 1 day
        path: "/",
      });

      const session_data = {
        token: token,
        name: result[0].Staff.name,
        db_name: db_name,
        id: result[0].Staff.id,
        authority: ["School"],
      };

      // Get session years
      const session_table = new_conn.define("school_sessions", school_sessions_modal);

      // const session_years = await session_table.findAll({
      //   order: new_conn.literal("id DESC"),
      // });

      // Get shifts
      const [shift_data] = await new_conn.query(`
  SELECT 
    (SELECT json_agg(s.* ORDER BY s.id DESC) 
     FROM school_sessions s) AS session_years,
    (SELECT json_agg(sh.session_from) 
     FROM shifts_tables sh 
     WHERE sh.deleted = false 
     LIMIT 1) AS shift_data
`);

      // Extract **staff_data**
      const staff_data = result[0]?.Staff
        ? {
          id: result[0].Staff.id,
          name: result[0].Staff.name,
          email: result[0].Staff.email,
        }
        : null;

      // **Process User Menu Data**
      const menuMap = new Map();
      const NAV_ITEM_TYPE_COLLAPSE = "collapse";
      const NAV_ITEM_TYPE_ITEM = "item";
      // console.log("result",result);

      result.forEach((role) => {
        const menu = role.Menu;
        if (!menu) return;

        let parent = menu.ParentMenu;
        let grandparent = parent?.ParentMenu;

        let menuEntry = {
          key: `menu_${menu.id}`,
          path: `/${menu.path || ""}`,
          title: menu.menu_name,
          translateKey: `nav.menu_${menu.id}`,
          icon: menu?.icon,
          type: NAV_ITEM_TYPE_ITEM,
          authority: [],
          subMenu: [],
          permission: role?.permissions ?? "",
          sequence: menu.sequence ?? 0,  // Ensure sequence is added
          is_visible: menu?.is_visible,
          parent_sequence: menu?.parent_sequence,
          status: menu?.status
        };


        if (grandparent) {
          const grandparentKey = `menu_${grandparent.id}`;
          if (!menuMap.has(grandparentKey)) {
            menuMap.set(grandparentKey, {
              key: grandparentKey,
              path: `/${grandparent.path || ""}`,
              title: grandparent.menu_name,
              translateKey: `nav.menu_${grandparent.id}`,
              icon: grandparent?.icon,
              type: NAV_ITEM_TYPE_COLLAPSE,
              permission: role?.permissions ?? "",
              is_visible: grandparent?.is_visible,
              parent_sequence: parent?.parent_sequence || grandparent?.parent_sequence,
              status: parent?.status || grandparent?.status,

              // sequence: true,
              authority: [],
              subMenu: [],
            });
          }
          if (!menuMap.has(`menu_${parent.id}`)) {
            menuMap.set(`menu_${parent.id}`, {
              key: `menu_${parent.id}`,
              path: `/${parent.path || ""}`,
              title: parent.menu_name,
              translateKey: `nav.menu_${parent.id}`,
              icon: parent?.icon,
              type: NAV_ITEM_TYPE_COLLAPSE,
              permission: role?.permissions ?? "",
              is_visible: grandparent?.is_visible,
              parent_sequence: parent?.parent_sequence || grandparent?.parent_sequence,
              status: parent?.status || grandparent?.status,


              // sequence: true,
              authority: [],
              subMenu: [],
            });
            menuMap.get(grandparentKey).subMenu.push(menuMap.get(`menu_${parent.id}`));
          }
          menuMap.get(`menu_${parent.id}`).subMenu.push(menuEntry);
        } else if (parent) {
          const parentKey = `menu_${parent.id}`;
          if (!menuMap.has(parentKey)) {
            menuMap.set(parentKey, {
              key: parentKey,
              path: `/${parent.path || ""}`,
              title: parent.menu_name,
              translateKey: `nav.menu_${parent.id}`,
              icon: parent?.icon,
              type: NAV_ITEM_TYPE_COLLAPSE,
              permission: role?.permissions ?? "",
              sequence: grandparent?.sequence,
              is_visible: grandparent?.is_visible,
              parent_sequence: parent?.parent_sequence || grandparent?.parent_sequence,
              status: parent?.status || grandparent?.status,

              // sequence: true,
              authority: [],
              subMenu: [],
            });
          }
          menuMap.get(parentKey).subMenu.push(menuEntry);
        } else {
          menuMap.set(`menu_${menu.id}`, menuEntry);
        }
      });

      // Organize the menu structure
      const organizeMenu = (menuData) => {
        const menuMap = new Map();
        const nestedKeys = new Set();

        // Step 1: Build a map of all menu items
        menuData.forEach(item => {
          menuMap.set(item.key, { ...item, subMenu: [...(item.subMenu || [])] });
        });

        // Step 2: Identify menu items that exist inside other menus
        menuData.forEach(item => {
          if (item.subMenu) {
            item.subMenu.forEach(subItem => nestedKeys.add(subItem.key));
          }
        });

        // Step 3: Remove top-level menus if they are already inside another menu
        nestedKeys.forEach(key => {
          if (menuMap.has(key)) {
            menuMap.delete(key);
          }
        });

        return Array.from(menuMap.values());
      };

      function sortMenus(menus) {
        // Sort main menus based on parent_sequence
        menus.sort((a, b) => a.parent_sequence - b.parent_sequence);

        // Sort submenus recursively based on sequence
        const sortSubMenus = (menu) => {
          if (menu.subMenu && menu.subMenu.length > 0) {
            menu.subMenu.sort((a, b) => a.sequence - b.sequence);
            menu.subMenu.forEach(sortSubMenus);
          }
        };

        menus.forEach(sortSubMenus);
        return menus;
      }
      const LoginHistory = new_conn.define("login_histories", loginHistoryModal);
      // const houses = await new_conn.define("house_table", house_modal);
      // const house_arr = await houses.findAll({
      //   attributes: ["id", "house_name", "status"],
      // });
      const { location, request_ip, platform } = req.body;

      const login_data = await LoginHistory.create({
        user_id: result[0].Staff.id,
        login_date_time: new Date(), // current timestamp
        logout_date_time: null,
        location,
        request_ip,
        platform,
      });

      // **Final response**
      let uniqueArray = shift_data?.[0]?.shift_data.filter(function (item, pos) {
        return shift_data?.[0]?.shift_data.indexOf(item) == pos;
      })
      res.send({
        status: 1,
        staff_data,
        user_menu: { result: sortMenus(organizeMenu(Array.from(menuMap.values()))) },
        session_data: encryptData(session_data),
        session_years: shift_data?.[0]?.session_years,
        shift_data: uniqueArray,
        login_session_id: login_data?.id,

      });



    } catch (err) {
      console.log(err);
      logErrorToFile('', 1, req, 'school_login_func', err)
      return res.send({ status: 0, error: "Something went wrong" });
    }
  }
};


// const school_login_func = async (req, res) => {
//   const { user_name, password, admin, db_name } = req.body;

//   if (admin == 1) {
//     if (user_name == "admin") {
//       const session_data = {
//         token: "admin123jshdt89e78e",
//         name: "admin",
//         db_name: "admin",
//         id: 1,
//         authority: ["Admin"],
//       };
//       return res.send({ status: 1, session_data: encryptData(session_data) });
//     } else {
//       return res.send({ status: 0, error: "User doesn't exist" });
//     }
//   } else {
//     try {
//       if (!db_name) {
//         return res.send({ status: 0, error: "Database not specified." });
//       }
//       const new_conn = db_connect(db_name);


//       const users_access_role = await new_conn.define("users_access_role", users_access_role_modal);
//       const menu_schema = await new_conn.define("menus", menus_modal);
//       const staff_schema = await new_conn.define("staff", staff_modal);

//       // Set up associations
//       users_access_role.belongsTo(menu_schema, { foreignKey: "menu_id", as: "Menu" });
//       menu_schema.belongsTo(menu_schema, { foreignKey: "parent_id", as: "ParentMenu" });
//       users_access_role.belongsTo(staff_schema, { foreignKey: "user_id", as: "Staff" });

//       // Fetch data in a single query
//       const result = await users_access_role.findAll({
//         include: [
//           {
//             model: staff_schema,
//             as: "Staff",
//             attributes: ["id", "name", "email", "password", "profile_pic"],
//             where: { email: user_name }, // Filter by email directly in the query
//           },
//           {
//             model: menu_schema,
//             as: "Menu",
//             attributes: ["id", "menu_name", "parent_id", "path", "icon", "sequence", "parent_sequence", "is_visible", "status"],
//             where: {
//               status: true, // Include menus where status is true              
//             },

//             include: [
//               {
//                 model: menu_schema,
//                 as: "ParentMenu",
//                 attributes: ["id", "menu_name", "parent_id", "path", "icon", "sequence", "parent_sequence", "is_visible", "status"],


//                 include: [
//                   {
//                     model: menu_schema,
//                     as: "ParentMenu",
//                     attributes: ["id", "menu_name", "parent_id", "path", "icon", "sequence", "parent_sequence", "is_visible", "status"],

//                   }

//                 ]
//               }
//             ],
//             order: [
//               ["parent_sequence", "ASC"],
//               ["sequence", "ASC"]
//             ]
//           }
//         ]
//       });

//       // Compare password
//       if (!result?.[0]?.Staff) {
//         return res.json({ status: 0, error: "Invalid User" });
//       }
//       const passwordMatch = await bcrypt.compare(password, result[0]?.Staff?.password);
//       if (!passwordMatch) {
//         return res.json({ status: 0, error: "Invalid email or password" });
//       }
//       if (!result?.[0]?.Menu) {
//         return res.json({ status: 0, error: "Access Not Given" });

//       }
//       // Generate JWT token
//       const token = jwt.sign({ user_name }, SECRET);
//       // const { user_nameTest } = jwt.verify(token, SECRET);
//       // if (user_nameTest !== user_name) {
//       //   throw new Error();
//       // }

//       // Prepare session data
//       const session_data = {
//         token: token,
//         name: result[0].Staff.name,
//         db_name: db_name,
//         id: result[0].Staff.id,
//         authority: ["School"],
//       };

//       // Get session years
//       const session_table = new_conn.define("school_sessions", school_sessions_modal);

//       // const session_years = await session_table.findAll({
//       //   order: new_conn.literal("id DESC"),
//       // });

//       // Get shifts
//       const [shift_data] = await new_conn.query(`
//   SELECT 
//     (SELECT json_agg(s.* ORDER BY s.id DESC) 
//      FROM school_sessions s) AS session_years,
//     (SELECT json_agg(sh.session_from) 
//      FROM shifts_tables sh 
//      WHERE sh.deleted = false 
//      LIMIT 1) AS shift_data
// `);

//       // Extract **staff_data**
//       const staff_data = result[0]?.Staff
//         ? {
//           id: result[0].Staff.id,
//           name: result[0].Staff.name,
//           email: result[0].Staff.email,
//         }
//         : null;

//       // **Process User Menu Data**
//       const menuMap = new Map();
//       const NAV_ITEM_TYPE_COLLAPSE = "collapse";
//       const NAV_ITEM_TYPE_ITEM = "item";
//       // console.log("result",result);

//       result.forEach((role) => {
//         const menu = role.Menu;
//         if (!menu) return;

//         let parent = menu.ParentMenu;
//         let grandparent = parent?.ParentMenu;

//         let menuEntry = {
//           key: `menu_${menu.id}`,
//           path: `/${menu.path || ""}`,
//           title: menu.menu_name,
//           translateKey: `nav.menu_${menu.id}`,
//           icon: menu?.icon,
//           type: NAV_ITEM_TYPE_ITEM,
//           authority: [],
//           subMenu: [],
//           permission: role?.permissions ?? "",
//           sequence: menu.sequence ?? 0,  // Ensure sequence is added
//           is_visible: menu?.is_visible,
//           parent_sequence: menu?.parent_sequence,
//           status: menu?.status
//         };


//         if (grandparent) {
//           const grandparentKey = `menu_${grandparent.id}`;
//           if (!menuMap.has(grandparentKey)) {
//             menuMap.set(grandparentKey, {
//               key: grandparentKey,
//               path: `/${grandparent.path || ""}`,
//               title: grandparent.menu_name,
//               translateKey: `nav.menu_${grandparent.id}`,
//               icon: grandparent?.icon,
//               type: NAV_ITEM_TYPE_COLLAPSE,
//               permission: role?.permissions ?? "",
//               is_visible: grandparent?.is_visible,
//               parent_sequence: parent?.parent_sequence || grandparent?.parent_sequence,
//               status: parent?.status || grandparent?.status,

//               // sequence: true,
//               authority: [],
//               subMenu: [],
//             });
//           }
//           if (!menuMap.has(`menu_${parent.id}`)) {
//             menuMap.set(`menu_${parent.id}`, {
//               key: `menu_${parent.id}`,
//               path: `/${parent.path || ""}`,
//               title: parent.menu_name,
//               translateKey: `nav.menu_${parent.id}`,
//               icon: parent?.icon,
//               type: NAV_ITEM_TYPE_COLLAPSE,
//               permission: role?.permissions ?? "",
//               is_visible: grandparent?.is_visible,
//               parent_sequence: parent?.parent_sequence || grandparent?.parent_sequence,
//               status: parent?.status || grandparent?.status,


//               // sequence: true,
//               authority: [],
//               subMenu: [],
//             });
//             menuMap.get(grandparentKey).subMenu.push(menuMap.get(`menu_${parent.id}`));
//           }
//           menuMap.get(`menu_${parent.id}`).subMenu.push(menuEntry);
//         } else if (parent) {
//           const parentKey = `menu_${parent.id}`;
//           if (!menuMap.has(parentKey)) {
//             menuMap.set(parentKey, {
//               key: parentKey,
//               path: `/${parent.path || ""}`,
//               title: parent.menu_name,
//               translateKey: `nav.menu_${parent.id}`,
//               icon: parent?.icon,
//               type: NAV_ITEM_TYPE_COLLAPSE,
//               permission: role?.permissions ?? "",
//               sequence: grandparent?.sequence,
//               is_visible: grandparent?.is_visible,
//               parent_sequence: parent?.parent_sequence || grandparent?.parent_sequence,
//               status: parent?.status || grandparent?.status,

//               // sequence: true,
//               authority: [],
//               subMenu: [],
//             });
//           }
//           menuMap.get(parentKey).subMenu.push(menuEntry);
//         } else {
//           menuMap.set(`menu_${menu.id}`, menuEntry);
//         }
//       });

//       // Organize the menu structure
//       const organizeMenu = (menuData) => {
//         const menuMap = new Map();
//         const nestedKeys = new Set();

//         // Step 1: Build a map of all menu items
//         menuData.forEach(item => {
//           menuMap.set(item.key, { ...item, subMenu: [...(item.subMenu || [])] });
//         });

//         // Step 2: Identify menu items that exist inside other menus
//         menuData.forEach(item => {
//           if (item.subMenu) {
//             item.subMenu.forEach(subItem => nestedKeys.add(subItem.key));
//           }
//         });

//         // Step 3: Remove top-level menus if they are already inside another menu
//         nestedKeys.forEach(key => {
//           if (menuMap.has(key)) {
//             menuMap.delete(key);
//           }
//         });

//         return Array.from(menuMap.values());
//       };

//       function sortMenus(menus) {
//         // Sort main menus based on parent_sequence
//         menus.sort((a, b) => a.parent_sequence - b.parent_sequence);

//         // Sort submenus recursively based on sequence
//         const sortSubMenus = (menu) => {
//           if (menu.subMenu && menu.subMenu.length > 0) {
//             menu.subMenu.sort((a, b) => a.sequence - b.sequence);
//             menu.subMenu.forEach(sortSubMenus);
//           }
//         };

//         menus.forEach(sortSubMenus);
//         return menus;
//       }
//       const LoginHistory = new_conn.define("login_histories", loginHistoryModal);
//       // const houses = await new_conn.define("house_table", house_modal);
//       // const house_arr = await houses.findAll({
//       //   attributes: ["id", "house_name", "status"],
//       // });
//       const { location, request_ip, platform } = req.body;

//       const login_data = await LoginHistory.create({
//         user_id: result[0].Staff.id,
//         login_date_time: new Date(), // current timestamp
//         logout_date_time: null,
//         location,
//         request_ip,
//         platform,
//       });

//       // **Final response**
//       let uniqueArray = shift_data?.[0]?.shift_data.filter(function (item, pos) {
//         return shift_data?.[0]?.shift_data.indexOf(item) == pos;
//       })
//       res.send({
//         status: 1,
//         staff_data,
//         user_menu: { result: sortMenus(organizeMenu(Array.from(menuMap.values()))) },
//         session_data: encryptData(session_data),
//         session_years: shift_data?.[0]?.session_years,
//         shift_data: uniqueArray,
//         login_session_id: login_data?.id,

//       });



//     } catch (err) {
//       console.log(err);
//       logErrorToFile('', 1, req, 'school_login_func', err)
//       return res.send({ status: 0, error: "Something went wrong" });
//     }
//   }
// };


const get_login_data_func = (req, res) => {
  const data = req.session;
  return res.send(data);
};

const insert_school_details_functions = (
  conn,
  req,
  res,
  database,
  m_id,
  school_table
) => {
  // console.log(req.body);
  const {
    name,
    website,
    affiliation_no,
    reg_db_name,
    board,
    short_name,
    branch_code,
    desc,
    address,
    state,
    city,
    lat,
    long,
    logo,
    cover,
    board_name,
  } = req.body;
  const logo_img_name = name.split(" ")[0] + "_logo" + makeOTP(6) + ".png";
  const cover_img_name = name.split(" ")[0] + "_cover" + makeOTP(6) + ".png";
  // const School_table = conn.model('school_tables', school_modal);
  const lt = lat ? lat : 0;
  const lg = long ? long : 0;
  school_table
    .create({
      name,
      website,
      board,
      short_name,
      branch_code,
      desc,
      address,
      affiliation_no: affiliation_no > 0 ? parseInt(affiliation_no) : 0,
      state,
      city,
      lat: lt,
      long: lg,
      logo_name: logo_img_name,
      cover_name: cover_img_name,
      board_name: board_name,
    })
    .then((response) => {
      // console.log(response.dataValues);
      sync_db(conn);
      const logo_path = "./Files/Schools/" + database + "/" + logo_img_name;
      fs.writeFile(logo_path, logo.split(",")[1], "base64", function (err) {
        if (err) {
          console.log(err);
        }
      });
      const cover_path = "./Files/Schools/" + database + "/" + cover_img_name;
      fs.writeFile(cover_path, cover.split(",")[1], "base64", function (err) {
        if (err) {
          console.log(err);
        }
      });
      const json_path =
        "./Files/Schools/" + database + "/" + database + ".json";
      fs.writeFile(
        json_path,
        JSON.stringify(response.dataValues, null, 2),
        "utf8",
        function (err) {
          if (err) {
            console.log(err);
          }
        }
      );

      return res.send({
        data: response,
        db_name: database,
        logo: logo_img_name,
        cover: cover_img_name,
        m_id: m_id,
      });
    })
    .catch((err) => {
      console.log(err);
    });
};

const update_school_details_func = async (new_conn, req, res) => {
  // const { data } = req.body;

  const {
    reg_db_name,
    affiliation_no,
    m_id,
    step,
    short_name,
    name,
    website,
    board,
    branch_code,
    desc,
    address,
    state,
    city,
    lat,
    long,
    logo,
    cover,
    logo_name,
    cover_name,
    week_off_from,
    week_off_to,
    shift_settings,
    admin_url,
    contact_info,
    id,
    m_school_id,
    session_data,
    board_name,
    phone,
    email,
    login_img,
    login_image,
    sub_area
  } = req.body;
  const { db_name } = session_data;
  if (db_name == "admin") {
    const updateData = {
      affiliation_no: affiliation_no > 0 ? parseInt(affiliation_no) : 0,
      name: name,
      website: website,
      board: board,
      branch_code: branch_code,
      desc: desc,
      short_name: short_name,
      address: address,
      state: state,
      city: city,
      lat: lat ? lat : 0,
      long: long ? long : 0,
      week_off_from: week_off_from ? week_off_from : "-",
      week_off_to: week_off_to ? week_off_to : "-",
      admin_url: admin_url,
      phone: phone,
      email: email,
      board_name: board_name,
      sub_area
    };

    Modal.m_school_database
      .update(updateData, {
        where: { id: id },
      })
      .then((response) => {
        let n = 1;
        if (logo) {
          const logo_path = "./Files/Schools/" + reg_db_name + "/" + logo_name;
          fs.writeFile(logo_path, logo.split(",")[1], "base64", function (err) {
            if (err) {
              console.log(err);
            }
          });
        }
        if (cover) {
          const cover_path =
            "./Files/Schools/" + reg_db_name + "/" + cover_name;
          fs.writeFile(
            cover_path,
            cover.split(",")[1],
            "base64",
            function (err) {
              if (err) {
                console.log(err);
              }
            }
          );
        }
        if (login_image) {
          const login_path = "./Files/Schools/" + db_name + "/" + login_img;
          fs.writeFile(
            login_path,
            login_image.split(",")[1],
            "base64",
            function (err) {
              if (err) {
                console.log(err);
              }
            }
          );
        }
        // const json_path =
        //   "./Files/Schools/" + reg_db_name + "/" + reg_db_name + ".json";
        // const jsonData = {
        //   ...req.body,
        //   ...updateData,
        //   logo: "",
        //   cover: "",
        //   contact_info:
        //     req.body.contact_info && req.body.contact_info.length > 0
        //       ? req.body.contact_info.map((el) => {
        //         return {
        //           ...el,
        //           pic_file: "",
        //         };
        //       })
        //       : [],
        // };
        // fs.writeFile(
        //   json_path,
        //   JSON.stringify(jsonData, null, 2),
        //   "utf8",
        //   function (err) {
        //     if (err) {
        //       console.log(err);
        //     }
        //   }
        // );

        return res.send({ data: response });
      })
      .catch((err) => {
        console.log(err);
      });
  } else {
    const updateData = {
      affiliation_no: affiliation_no > 0 ? parseInt(affiliation_no) : 0,
      name: name,
      website: website,
      board: board,
      boardname: board_name || 'CBSE',
      branch_code: branch_code,
      desc: desc,
      short_name: short_name,
      address: address,
      state: state,
      city: city,
      lat: lat ? lat : 0,
      long: long ? long : 0,
      week_off_from: week_off_from ? week_off_from : "-",
      week_off_to: week_off_to ? week_off_to : "-",
      admin_url: admin_url,
      phone: phone,
      email: email,
      sub_area: sub_area
    };

    const school_schema = await new_conn.define(
      "m_school_details",
      m_school_modal_details
    );

    school_schema
      .update(updateData, {
        where: { m_school_id: m_school_id },
      })
      .then((response) => {
        let n = 1;
        if (logo) {
          const logo_path = "./Files/Schools/" + reg_db_name + "/" + logo_name;
          fs.writeFile(logo_path, logo.split(",")[1], "base64", function (err) {
            if (err) {
              console.log(err);
            }
          });
        }
        if (cover) {
          const cover_path =
            "./Files/Schools/" + reg_db_name + "/" + cover_name;
          fs.writeFile(
            cover_path,
            cover.split(",")[1],
            "base64",
            function (err) {
              if (err) {
                console.log(err);
              }
            }
          );
        }

        const json_path =
          "./Files/Schools/" + reg_db_name + "/" + reg_db_name + ".json";
        const jsonData = {
          ...req.body,
          ...updateData,
          logo: "",
          cover: "",
          contact_info:
            req.body.contact_info && req.body.contact_info.length > 0
              ? req.body.contact_info.map((el) => {
                return {
                  ...el,
                  pic_file: "",
                };
              })
              : [],
        };
        fs.writeFile(
          json_path,
          JSON.stringify(jsonData, null, 2),
          "utf8",
          function (err) {
            if (err) {
              console.log(err);
            }
          }
        );

        return res.send({ data: response });
      })
      .catch((err) => {
        console.log(err);
      });
  }
};

const update_school_contacts_func = async (req, res) => {
  const { reg_db_name, contact_info, id, m_id, short_name, board, admin_url } = req.body;
  // console.log(req.body);

  const db_name = short_name.split(" ")[0].toLowerCase() + m_id;
  const updated_contactData = contact_info.map((item) => {
    const img_name = item.profile
      ? item.profile
      : item.name + makeOTP(6) + ".png";
    const item_id = item.id ? item.id : 0;
    return {
      id: item_id,
      type: item.type,
      name: item.name,
      email: item.email,
      phone: item.phone ? item.phone : 0,
      qualification: item.qualification,
      primary: item.primary,
      pic_file: item.pic_file,
      deleted: item.deleted,
      profile: img_name,
    };
  });

  const contact_info_array = updated_contactData.map((item) => {
    return {
      id: item.id,
      school_id: id,
      type: item.type,
      name: item.name,
      email: item.email,
      phone: item.phone,
      qualification: item.qualification,
      primary: item.primary,
      profile: item.profile,
      deleted: item.deleted,
    };
  });

  const new_contacts = contact_info_array
    .filter((item) => {
      return item.id == 0 && item.deleted == false;
    })
    .map((item) => {
      return {
        school_id: id,
        type: item.type,
        name: item.name,
        email: item.email,
        phone: item.phone,
        qualification: item.qualification,
        primary: item.primary,
        profile: item.profile,
      };
    });
  const update_contacts = contact_info_array
    .filter((item) => {
      return item.id != 0;
    })
    .map((item) => {
      return {
        id: item.id,
        school_id: id,
        type: item.type,
        name: item.name,
        email: item.email,
        phone: item.phone,
        qualification: item.qualification,
        primary: item.primary,
        profile: item.profile,
        deleted: item.deleted,
      };
    });

  try {
    if (new_contacts.length > 0 && update_contacts.length == 0) {
      const user_name = reg_db_name + ".S" + id;
      const contact = contact_info.filter((el) => {
        return el.primary == true;
      });

      const password = generatePassword(8);
      const salt = await bcrypt.genSalt(10);
      const hashNew = await bcrypt.hash(password, salt);

      const html_body = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta http-equiv="X-UA-Compatible" content="IE=edge">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Login Credentials</title>
          <style>
              body {
                  font-family: Arial, sans-serif;
                  background-color: #f7f8fa;
                  padding: 40px;
                  color: #333;
              }
              .container {
                  max-width: 500px;
                  margin: auto;
                  background: white;
                  border-radius: 8px;
                  padding: 30px;
                  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
              }
              h2 {
                  color: #5046E3;
                  margin-bottom: 20px;
              }
              .info {
                  margin: 10px 0;
                  font-size: 16px;
              }
              .label {
                  font-weight: bold;
              }
              a.button {
                  display: inline-block;
                  margin-top: 20px;
                  padding: 10px 16px;
                  background-color: #5046E3;
                  color: #fff;
                  text-decoration: none;
                  border-radius: 4px;
              }
              a.button:hover {
                  background-color: #3c38b1;
              }
          </style>
      </head>
      <body>
          <div class="container">
              <h2>Your Dashboard Access</h2>
              <div class="info"><span class="label">Email:</span> ${contact[0]?.email}</div>
              <div class="info"><span class="label">Password:</span> ${password}</div>
              <a href="${admin_url}" class="button" target="_blank">Login to Dashboard</a>
          </div>
      </body>
      </html>
      `;

      await client.query("CREATE DATABASE " + db_name);
      const new_conn = db_connect(db_name);
      let n = 1;
      for (const item of table_array) {
        try {
          await new_conn.define(item.table_name, item.modal);
          if (n == table_array.length) {
            const students = new_conn.define("students", student_modal);
            const promotions = new_conn.define(
              "promotion_table",
              promotion_Modal
            );
            students.hasMany(promotions, { foreignKey: "s_reg_no" });
            promotions.belongsTo(students, { foreignKey: "s_reg_no" });
            new_conn
              .sync({ force: true })
              .then(async (resp) => {
                const contact_table = new_conn.define(
                  "school_contacts",
                  school_contacts_modal
                );
                const session_table = new_conn.define(
                  "school_sessions",
                  school_sessions_modal
                );
                const staff_schema = new_conn.define("staff", staff_modal);
                console.log("updated_contactData", updated_contactData);

                const primaryContact = updated_contactData.find(item => item.primary == true);

                const insert_staff_data = {
                  staff_type: 3,
                  department: 1,
                  name: primaryContact[0]?.name || primaryContact?.name,
                  password: hashNew,
                  gender: 1,
                  doj: new Date(),
                  dob: new Date(),
                  blood_group: "B+",
                  nationality: "INDIAN",
                  adhaar: "-",
                  pan: "-",
                  email: primaryContact[0]?.email || primaryContact?.email,
                  religion: "-",
                  category: "-",
                  profile_pic: primaryContact[0]?.profile || primaryContact?.profile,
                  father_name: "-",
                };
                console.log("primaryContact", primaryContact);

                const staff_response = await staff_schema.create(insert_staff_data);
                const staff_id = staff_response?.id;
                const folderPath = `./Files/Schools/${db_name}/Staff/St${staff_id}`;
                console.log("folderPath", folderPath);

                const imageFileName = primaryContact?.profile; // you can change to .jpg if needed
                const fullImagePath = path.join(folderPath, imageFileName);
                console.log("primaryContact", primaryContact);

                // Ensure directory existaff
                fs.mkdirSync(folderPath, { recursive: true });

                // Save image (base64 decoding)
                const base64Image = primaryContact?.pic_file || primaryContact[0]?.pic_file?.split(",")[1];
                console.log("base64Image", base64Image);


                if (base64Image) {
                  fs.writeFile(fullImagePath, base64Image, "base64", function (err) {
                    if (err) {
                      console.log("Error saving image:", err);
                    } else {
                      console.log("Image saved to:", fullImagePath);
                    }
                  });
                } else {
                  console.log("No valid base64 image data found.");
                }
                const base64Image2 = primaryContact?.pic_file || primaryContact[0]?.pic_file;


                create_folder(folderPath, () => {
                  if (base64Image) {
                    fs.writeFile(
                      fullImagePath,
                      base64Image2.split(",")[1],
                      "base64",
                      function (err) {
                        if (err) {
                          console.log(err);
                        }
                      }
                    );
                  }
                });
                const currentDate = new Date();

                const currentYear = currentDate.getFullYear();

                // Calculate the next session based on the current year
                const nextSessionStartYear = currentYear;
                const nextSessionEndYear = (currentYear % 100) + 1; // Extract the last two digits and add 1

                // Format the next session as "YY-YY"
                const nextSession =
                  nextSessionStartYear + "-" + nextSessionEndYear;

                copy_board_data(board, new_conn, req, nextSession)
                  .then(async (resp) => {
                    if ((resp.status = 1)) {
                      const contact_resp = await contact_table.bulkCreate(
                        new_contacts
                      );
                      await session_table.create({
                        session_year: nextSession,
                      });

                      Modal.m_school_database
                        .update(
                          {
                            password: hashNew,
                            email: contact[0].email,
                            contact_person: contact[0].name,
                            phone: parseInt(contact[0].phone),
                            db_name: db_name,
                          },
                          {
                            where: {
                              id: m_id,
                            },
                          }
                        )
                        .then(async (response) => {
                          console.log("email and phone updated");

                          const contact_pics = updated_contactData.filter(
                            (el) => {
                              return JSON.stringify(
                                el.pic_file ? el.pic_file : ""
                              ).includes("base64");
                            }
                          );

                          // const json_path =
                          //   "./Files/Schools/" +
                          //   db_name +
                          //   "/" +
                          //   db_name +
                          //   ".json";
                          const jsonData = {
                            ...req.body,
                            logo: "",
                            cover: "",
                            contact_info: req.body.contact_info.map((el) => {
                              return {
                                ...el,
                                pic_file: "",
                              };
                            }),
                          };
                          // fs.writeFile(
                          //   json_path,
                          //   JSON.stringify(jsonData, null, 2),
                          //   "utf8",
                          //   function (err) {
                          //     if (err) {
                          //       console.log(err);
                          //     }
                          //   }
                          // );
                          // console.log({ contact_pics });

                          if (contact_pics.length > 0) {
                            contact_pics.map((el) => {
                              const img =
                                "./Files/Schools/" + db_name + "/" + el.profile;
                              fs.writeFile(
                                img,
                                el.pic_file.split(",")[1],
                                "base64",
                                function (err) {
                                  if (err) {
                                    console.log(err);
                                  }
                                }
                              );
                            });
                          }
                          sendEmail(html_body, contact[0].email);
                          res.send({
                            data: { success: true },
                            contact_info: contact_resp,
                          });
                        })
                        .catch((err) => {
                          console.log(err);
                        });
                    } else {
                      console.log("error");
                    }
                  })
                  .catch((err) => {
                    return res.send({ status: 0 });
                  });

                // return res.send({ data: result.dataValues, db_name, logo: logo_img_name, cover: cover_img_name, m_id: result.dataValues.id });
              })
              .catch((err) => {
                console.log(err);
              });
            // }, 200);
          } else {
            n = parseInt(n) + 1;
          }
        } catch (error) {
          console.log({ error, item });
        }
      }
    } else {
      if (new_contacts.length > 0) {
        const new_conn = db_connect(reg_db_name);
        const contact_table = new_conn.define(
          "school_contacts",
          school_contacts_modal
        );
        await contact_table.bulkCreate(new_contacts);
      }

      if (update_contacts.length > 0) {
        const new_conn = db_connect(reg_db_name);
        const contact_table = new_conn.define(
          "school_contacts",
          school_contacts_modal
        );
        for (const item of update_contacts) {
          await contact_table.update(
            {
              type: item.type,
              name: item.name,
              email: item.email,
              phone: item.phone,
              qualification: item.qualification,
              primary: item.primary,
              profile: item.profile,
              deleted: item.deleted,
            },
            {
              where: { id: item.id }, // Specify the condition for updating
            }
          );
        }
      }

      let n = 1;
      const contact = contact_info.filter((item) => {
        return item.primary == true;
      });

      Modal.m_school_database
        .update(
          {
            email: contact[0].email,
            contact_person: contact[0].name,
            phone: parseInt(contact[0].phone),
          },
          {
            where: {
              id: m_id,
            },
          }
        )
        .then(async (response) => {
          const contact_pics = updated_contactData.filter((item) => {
            return JSON.stringify(item.pic_file ? item.pic_file : "").includes(
              "base64"
            );
          });

          const json_path =
            "./Files/Schools/" + reg_db_name + "/" + reg_db_name + ".json";
          const jsonData = {
            ...req.body,
            logo: "",
            cover: "",
            contact_info: req.body.contact_info.map((el) => {
              return {
                ...el,
                pic_file: "",
              };
            }),
          };
          fs.writeFile(
            json_path,
            JSON.stringify(jsonData, null, 2),
            "utf8",
            function (err) {
              if (err) {
                console.log(err);
              }
            }
          );

          // if (contact_pics.length > 0) {
          //   contact_pics.map(async (item) => {
          //     const img = "./Files/Schools/" + reg_db_name + "/" + item.profile;

          //     await fs.writeFile(
          //       img,
          //       item.pic_file.split(",")[1],
          //       "base64",
          //       function (err) {
          //         if (err) {
          //           console.log(err);
          //         }
          //       }
          //     );
          //   });
          // }
          if (contact_pics.length > 0) {
            try {
              const fileWritePromises = contact_pics.map(async (item) => {
                const imgPath = `./Files/Schools/${reg_db_name}/${item.profile}`;

                await fs.promises.writeFile(
                  imgPath,
                  item.pic_file.split(",")[1],
                  "base64"
                );
                console.log(`File saved successfully: ${imgPath}`);
              });

              // Wait for all file operations to complete
              await Promise.all(fileWritePromises);

              console.log("All files uploaded successfully!");
            } catch (error) {
              console.error("Error uploading files:", error);
            }
          }

          // else {
          res.send({
            data: { success: true },
            contact_info: contact_info_array,
          });
          // }
        })
        .catch((err) => {
          console.log(err);
        });
    }
  } catch (error) {
    console.log(error);
  }
};

// const copy_board_data = async (board, db_conn, req, nextSession) => {
//   const { session_data } = req.body;
//   const { session_year } = session_data;
//   const m_classes = Modal.m_classes_table;
//   const m_subjects = Modal.m_subject_schema;
//   const m_chapters = Modal.m_chapters_schema;
//   const m_topics = Modal.m_topics_schema;
//   const m_designations = Modal.m_designations_databse;

//   const m_school_classes = await db_conn.define(
//     "m_classes",
//     m_school_classes_modal
//   );
//   const Section_schema = await db_conn.define(
//     "class_sections_table",
//     section_Modal
//   );
//   const m_school_subjects = await db_conn.define(
//     "m_subject_table",
//     m_school_subject_modal
//   );
//   const m_school_chapters = await db_conn.define(
//     "m_chapters_table",
//     m_chapters_modal
//   );
//   const m_school_topics = await db_conn.define(
//     "m_topics_table",
//     m_topics_modal
//   );
//   const m_designation_schema = new_conn.define(
//     "m_designation",
//     m_designations_modal
//   );

//   // const
//   try {
//     const m_classes_resp = await m_classes.findAll({
//       where: {
//         board_id: board,
//         deleted: false,
//       },
//     });

//     const school_classes_resp = await m_school_classes.bulkCreate(
//       m_classes_resp.map((li) => {
//         return {
//           // id: li.id,
//           m_class_id: li.id,
//           class_name: li.class_name,
//           class_serial: li.class_serial,
//           board_id: li.board_id,
//           session_year: nextSession,
//         };
//       })
//     );

//     const class_ids = m_classes_resp.map((el) => {
//       return el.id;
//     });

//     const class_section_data = school_classes_resp.map((el) => {
//       return {
//         class_id: el.id,
//         section: "A",
//       };
//     });

//     const m_subjects_resp = await m_subjects.findAll({
//       where: {
//         board_id: board,
//         deleted: false,
//       },
//     });

//     const m_chapters_resp = await m_chapters.findAll({
//       where: {
//         class_id: {
//           [Op.in]: class_ids,
//         },
//         deleted: false,
//       },
//     });

//     const chapter_ids = m_chapters_resp.map((el) => {
//       return el.id;
//     });

//     const m_topics_resp = await m_topics.findAll({
//       where: {
//         chapter_id: {
//           [Op.in]: chapter_ids,
//         },
//         deleted: false,
//       },
//     });

//     await Section_schema.bulkCreate(class_section_data);

//     const m_subject_i_resp = await m_school_subjects.bulkCreate(
//       m_subjects_resp.flatMap((li) => {
//         const classIds = li.classes.split(",").map(Number); // Split and convert to numbers
//         return classIds.map((class_id) => ({
//           // id: li.id,
//           subject_id: li.id,
//           // classes: li.classes,
//           board_id: li.board_id,
//           subject: li.subject,
//           subject_code: li.subject_code,
//           deleted: li.deleted,
//           class_id: school_classes_resp.filter((li) => {
//             return li.m_class_id == class_id;
//           })[0]?.id,
//         }));
//       })
//     );

//     await m_school_chapters.bulkCreate(
//       m_chapters_resp.map((li) => {
//         const c_id = school_classes_resp.filter((el) => {
//           return el.m_class_id == li.class_id;
//         })[0]?.id;
//         const s_id = m_subject_i_resp.filter((ele) => {
//           return ele.subject_id == li.subject_id && ele.class_id == c_id;
//         })[0]?.id;
//         return {
//           id: li.id,
//           class_id: c_id,
//           subject_id: s_id,
//           chapter_name: li.chapter_name,
//           chapter_img: li.chapter_img,
//           deleted: li.deleted,
//         };
//       })
//     );

//     await m_school_topics.bulkCreate(
//       m_topics_resp.map((li) => {
//         return {
//           id: li.id,
//           chapter_id: li.chapter_id,
//           topic: li.topic,
//           description: li.description,
//           status: li.status,
//           deleted: li.deleted,
//         };
//       })
//     );
//     // console.log({ m_classes_resp, m_subjects_resp, m_chapters_resp, m_topics_resp, board, class_ids });
//     return { status: 1 };
//   } catch (error) {
//     console.log(error);
//     return { status: 0 };
//   }
// };

// -----------------------------------------------------------
// const copy_board_data = async (board, db_conn, req, nextSession) => {
//   const { session_data } = req.body;
//   const { session_year } = session_data;
//   const m_classes = Modal.m_classes_table;
//   const m_subjects = Modal.m_subject_schema;
//   const m_chapters = Modal.m_chapters_schema;
//   const m_topics = Modal.m_topics_schema;
//   const m_designations = Modal.m_designations_databse;
//   const fine_settings = db_conn.define("fee_settings", fee_settings_modal);

//   const insertFeeSettings = async () => {
//     try {
//       await fine_settings.bulkCreate([
//         {
//           fee_type: "Transport",
//           particulars: "1",
//           createdAt: new Date(),
//           updatedAt: new Date(),
//         },
//         {
//           fee_type: "RTE",
//           particulars: "0",
//           createdAt: new Date(),
//           updatedAt: new Date(),
//         },
//       ]);

//       console.log("Fee settings inserted successfully!");
//     } catch (error) {
//       console.error("Error inserting fee settings:", error);
//     }
//   };

//   insertFeeSettings();

//   const m_school_classes = await db_conn.define(
//     "m_classes",
//     m_school_classes_modal
//   );
//   const Section_schema = await db_conn.define(
//     "class_sections_table",
//     section_Modal
//   );
//   const m_school_subjects = await db_conn.define(
//     "m_subject_table",
//     m_school_subject_modal
//   );
//   const m_school_chapters = await db_conn.define(
//     "m_chapters_table",
//     m_chapters_modal
//   );
//   const m_school_topics = await db_conn.define(
//     "m_topics_table",
//     m_topics_modal
//   );
//   const m_designation_schema = await db_conn.define(
//     "m_designation",
//     m_designations_modal
//   );

//   try {
//     const m_classes_resp = await m_classes.findAll({
//       where: {
//         board_id: board,
//         deleted: false,
//       },
//     });

//     const school_classes_resp = await m_school_classes.bulkCreate(
//       m_classes_resp.map((li) => ({
//         m_class_id: li.id,
//         class_name: li.class_name,
//         class_serial: li.class_serial,
//         board_id: li.board_id,
//         session_year: nextSession,
//       }))
//     );

//     const class_ids = m_classes_resp.map((el) => el.id);

//     const class_section_data = school_classes_resp.map((el) => ({
//       class_id: el.id,
//       section: "A",
//     }));

//     const m_subjects_resp = await m_subjects.findAll({
//       where: {
//         board_id: board,
//         deleted: false,
//       },
//     });

//     const m_chapters_resp = await m_chapters.findAll({
//       where: {
//         class_id: {
//           [Op.in]: class_ids,
//         },
//         deleted: false,
//       },
//     });

//     const chapter_ids = m_chapters_resp.map((el) => el.id);

//     const m_topics_resp = await m_topics.findAll({
//       where: {
//         chapter_id: {
//           [Op.in]: chapter_ids,
//         },
//         deleted: false,
//       },
//     });

//     await Section_schema.bulkCreate(class_section_data);

//     const m_subject_i_resp = await m_school_subjects.bulkCreate(
//       m_subjects_resp.flatMap((li) => {
//         const classIds = li.classes.split(",").map(Number);
//         return classIds.map((class_id) => ({
//           subject_id: li.id,
//           board_id: li.board_id,
//           subject: li.subject,
//           subject_code: li.subject_code,
//           deleted: li.deleted,
//           class_id: school_classes_resp.find(
//             (cls) => cls.m_class_id === class_id
//           )?.id,
//         }));
//       })
//     );

//     await m_school_chapters.bulkCreate(
//       m_chapters_resp.map((li) => {
//         const c_id = school_classes_resp.find(
//           (cls) => cls.m_class_id === li.class_id
//         )?.id;
//         const s_id = m_subject_i_resp.find(
//           (subj) => subj.subject_id === li.subject_id && subj.class_id === c_id
//         )?.id;
//         return {
//           id: li.id,
//           class_id: c_id,
//           subject_id: s_id,
//           chapter_name: li.chapter_name,
//           chapter_img: li.chapter_img,
//           deleted: li.deleted,
//         };
//       })
//     );

//     await m_school_topics.bulkCreate(
//       m_topics_resp.map((li) => ({
//         id: li.id,
//         chapter_id: li.chapter_id,
//         topic: li.topic,
//         description: li.description,
//         status: li.status,
//         deleted: li.deleted,
//       }))
//     );

//     // Copy m_designations to m_designation_schema
//     const m_designations_resp = await m_designations.findAll({});

//     await m_designation_schema.bulkCreate(
//       m_designations_resp.map((li) => ({
//         id: li?.id,
//         designation: li.designation,
//         desig_type: li.desig_type,
//         other_skill: li.other_skill,
//       }))
//     );

//     return { status: 1 };
//   } catch (error) {
//     console.error(error);
//     return { status: 0 };
//   }
// };
//--------------------------------------------
const copy_board_data = async (board, db_conn, req, nextSession) => {
  const { session_data } = req.body;
  const { session_year } = session_data;
  const m_classes = Modal.m_classes_table;
  const m_subjects = Modal.m_subject_schema;
  const m_chapters = Modal.m_chapters_schema;
  const m_topics = Modal.m_topics_schema;
  const m_designations = Modal.m_designations_databse;
  const master_menus = Modal.menus_modal_schema
  const system_roles = Modal.system_roles_schema
  const system_access_roles = Modal.system_access_role_schema
  const exempt_options_master = Modal.exempt_options
  const master_school_activity = Modal.school_activities



  const fine_settings = db_conn.define("fee_settings", fee_settings_modal);
  const school_menus = db_conn.define("menus", menus_modal)
  // Manage transport and RTE
  const insertFeeSettings = async () => {
    try {
      await fine_settings.bulkCreate([
        {
          fee_type: "Transport",
          particulars: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          fee_type: "RTE",
          particulars: "0",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]);

      console.log("Fee settings inserted successfully!");
    } catch (error) {
      console.error("Error inserting fee settings:", error);
    }
  };

  insertFeeSettings();

  const m_school_classes = await db_conn.define(
    "m_classes",
    m_school_classes_modal
  );
  const Section_schema = await db_conn.define(
    "class_sections_table",
    section_Modal
  );
  const m_school_subjects = await db_conn.define(
    "m_subject_table",
    m_school_subject_modal
  );
  const m_school_chapters = await db_conn.define(
    "m_chapters_table",
    m_chapters_modal
  );
  const m_school_topics = await db_conn.define(
    "m_topics_table",
    m_topics_modal
  );
  const m_designation_schema = await db_conn.define(
    "m_designation",
    m_designations_modal
  );
  const school_activities = db_conn.define(
    "school_calenders",
    school_activities_modal
  );

  const user_system_roles = await db_conn.define(
    "system_roles",
    system_roles_modal
  );
  const user_system_access_roles = await db_conn.define(
    "system_access_roles",
    system_access_roles_modal
  );

  try {
    const m_classes_resp = await m_classes.findAll({
      where: {
        board_id: board,
        deleted: false,
      },
    });

    const school_classes_resp = await m_school_classes.bulkCreate(
      m_classes_resp.map((li) => ({
        m_class_id: li.id,
        class_name: li.class_name,
        class_serial: li.class_serial,
        board_id: li.board_id,
        session_year: nextSession,
      }))
    );

    const class_ids = m_classes_resp.map((el) => el.id);

    const class_section_data = school_classes_resp.map((el) => ({
      class_id: el.id,
      section: "A",
    }));

    const m_subjects_resp = await m_subjects.findAll({
      where: {
        board_id: board,
        deleted: false,
      },
    });

    const m_chapters_resp = await m_chapters.findAll({
      where: {
        class_id: {
          [Op.in]: class_ids,
        },
        deleted: false,
      },
    });

    const chapter_ids = m_chapters_resp.map((el) => el.id);

    const m_topics_resp = await m_topics.findAll({
      where: {
        chapter_id: {
          [Op.in]: chapter_ids,
        },
        deleted: false,
      },
    });

    await Section_schema.bulkCreate(class_section_data);

    const m_subject_i_resp = await m_school_subjects.bulkCreate(
      m_subjects_resp.flatMap((li) => {
        const classIds = li.classes.split(",").map(Number);
        return classIds.map((class_id) => ({
          subject_id: li.id,
          board_id: li.board_id,
          subject: li.subject,
          subject_code: li.subject_code,
          deleted: li.deleted,
          class_id: school_classes_resp.find(
            (cls) => cls.m_class_id === class_id
          )?.id,
        }));
      })
    );

    await m_school_chapters.bulkCreate(
      m_chapters_resp.map((li) => {
        const c_id = school_classes_resp.find(
          (cls) => cls.m_class_id === li.class_id
        )?.id;
        const s_id = m_subject_i_resp.find(
          (subj) => subj.subject_id === li.subject_id && subj.class_id === c_id
        )?.id;
        return {
          id: li.id,
          class_id: c_id,
          subject_id: s_id,
          chapter_name: li.chapter_name,
          chapter_img: li.chapter_img,
          deleted: li.deleted,
        };
      })
    );

    await m_school_topics.bulkCreate(
      m_topics_resp.map((li) => ({
        id: li.id,
        chapter_id: li.chapter_id,
        topic: li.topic,
        description: li.description,
        status: li.status,
        deleted: li.deleted,
      }))
    );

    // Copy m_designations to m_designation_schema
    const m_designations_resp = await m_designations.findAll({});

    await m_designation_schema.bulkCreate(
      m_designations_resp.map((li) => ({
        // id: li?.id,
        designation: li.designation,
        desig_type: li.desig_type,
        other_skill: li.other_skill,
      }))
    );
    const master_school_activity_resp = await master_school_activity.findAll({});
    await school_activities.bulkCreate(
      master_school_activity_resp.map((li) => ({

        title: li.title,
        start_date: li.start_date,
        end_date: li.end_date,
        activity_time: li.activity_time,
        school_activity: li?.school_activity,
        session: li?.session,
        class_ids: li?.class_ids
      }))
    );
    const master_menus_resp = await master_menus.findAll({});

    for (const li of master_menus_resp) {
      const dataToInsert = {
        id: li?.id,
        parent_id: li.parent_id || 0,
        menu_name: li.menu_name,
        permissions: li.permissions,
        path: li.path,
        icon: li.icon,
        status: li.status,
        is_visible: li.is_visible,
        sequence: li?.sequence,
        parent_sequence: li?.parent_sequence,
        createdAt: li?.createdAt,
        updatedAt: li?.updatedAt,
      };

      try {
        await school_menus.create(dataToInsert);
      } catch (err) {
        console.error("❌ Error inserting record:", dataToInsert);
        console.error("📛 Sequelize Error:", err.message);
        break; // stop loop after error
      }
    }



    const syst_roles = await system_roles.findAll({});
    const sys_access_roles = await system_access_roles.findAll({});
    const exempt_options_master_data = await exempt_options_master.findAll({})
    const exempt_option = await db_conn.define("exempt_option", exempt_options_modal);

    const optionData = exempt_options_master_data.map(item => ({ option: item.option }));



    // Bulk insert the option data into the exempt_option table
    await exempt_option.bulkCreate(optionData, {
      ignoreDuplicates: true
    });
    // Define new connection models
    const users_role = db_conn.define("system_access_roles", system_access_roles_modal);
    const users_access_role = db_conn.define("system_roles", system_roles_modal);
    const admin_access_role = db_conn.define('users_access_role', users_access_role_modal)
    const validRoles = sys_access_roles
      .filter(accessRole => accessRole?.menu_id) // skip if menu_id or role_id is null/undefined
      .map(accessRole => ({
        menu_id: accessRole.menu_id,
        user_id: accessRole.user_id,
        permissions: accessRole.permissions,
        createdAt: new Date(),
        updatedAt: new Date()
      }));

    if (validRoles.length > 0) {
      await admin_access_role.bulkCreate(validRoles, {
        ignoreDuplicates: true
      });
    }


    if (syst_roles.length > 0) {
      await users_access_role.bulkCreate(syst_roles.map(role => role.toJSON()));
    }

    // if (sys_access_roles.length > 0) {
    //   await users_role.bulkCreate(sys_access_roles.map(accessRole => accessRole.toJSON()));
    // }
    // const sys_access_roles = await system_access_roles.findAll({});

    if (sys_access_roles.length > 0) {
      const filteredRoles = sys_access_roles
        .filter(accessRole => accessRole?.menu_id) // skip nulls
        .map(accessRole => ({
          menu_id: accessRole.menu_id,
          user_id: accessRole.user_id,
          permissions: accessRole.permissions,
          createdAt: new Date(),
          updatedAt: new Date()
        }));

      if (filteredRoles.length > 0) {
        await users_role.bulkCreate(filteredRoles, {
          ignoreDuplicates: true
        });
      }
    }


    return { status: 1 };
  } catch (error) {
    console.error(error);
    return { status: 0 };
  }
};



const update_school_settings_func = async (req, res, settings_table, new_conn) => {
  const {
    shift_settings,
    id,
    reg_db_name,
    week_off_from,
    week_off_to,
    session_to,
    session_from,
  } = req.body;
  const currentDate = new Date();

  const currentYear = currentDate.getFullYear();
  const session_table = new_conn.define(
    "school_sessions",
    school_sessions_modal
  );
  // Calculate the next session based on the current year
  const nextSessionStartYear = currentYear;
  const nextSessionEndYear = (currentYear % 100) + 1; // Extract the last two digits and add 1

  // Format the next session as "YY-YY"
  const nextSession =
    nextSessionStartYear + "-" + nextSessionEndYear;
  const new_shifts = shift_settings
    .filter((item) => {
      const item_id = item.id ? item.id : 0;
      return item_id == 0 && item.deleted == false;
    })
    .map((item) => {
      return {
        school_id: id,
        shift_from: item.shift_from,
        shift_to: item.shift_to,
        period: item.period,
        interval: item.interval,
        break_after: item.break_after,
        week_off_from: week_off_from || "-",
        week_off_to: week_off_to || "-",
        session_from,
        session_to,
        session_year: nextSession
      };
    });
  const existingSession = await session_table.findOne({
    where: { session_year: nextSession },
  });


  if (existingSession) {
    // Update session_from and session_to
    await existingSession.update({
      session_from: session_from,
      session_to: session_to,
    });
    console.log('Session updated:', existingSession);
  }
  const update_shifts = shift_settings.filter((item) => {
    const item_id = item.id ? item.id : 0;
    return item_id != 0;
  });

  const json_path =
    "./Files/Schools/" + reg_db_name + "/" + reg_db_name + ".json";
  const jsonData = {
    ...req.body,
    logo: "",
    cover: "",
    shift_settings: shift_settings.filter((el) => {
      return !el.deleted;
    }),
  };

  let new_shifts_response;
  if (new_shifts.length > 0) {
    new_shifts_response = await settings_table.bulkCreate(new_shifts);
    // .then((response) => {
    //     console.log(response);
    // }).catch((err) => {
    //     console.log(err);
    // });
  }
  if (update_shifts.length > 0) {
    update_shifts.map((item) => {
      settings_table
        .update(
          {
            school_id: item.school_id,
            shift_from: item.shift_from,
            shift_to: item.shift_to,
            period: item.period,
            interval: item.interval,
            break_after: item.break_after,
            deleted: item.deleted,
            week_off_from: week_off_from || "-",
            week_off_to: week_off_to || "-",
            session_to,
            session_from,

          },
          {
            where: {
              id: item.id,
            },
          }
        )
        .then((response) => {
          console.log("Settings updated");
          res.send({ success: true, new_shifts_response });
          fs.writeFile(
            json_path,
            JSON.stringify(jsonData, null, 2),
            "utf8",
            function (err) {
              if (err) {
                console.log(err);
              }
            }
          );
        })
        .catch((err) => {
          console.log(err);
        });
    });
  } else {
    return res.send({ success: true, new_shifts_response });
  }
};

const get_schools_func = (req, res) => {
  const { pageSize, pageIndex, sort, query } = req.body;
  const offset = pageSize * pageIndex - pageSize;
  const text_where =
    query == ""
      ? {}
      : {
        [Op.or]: [
          client.literal(`CAST("phone" AS TEXT) LIKE '%${query}%'`),
          client.literal(`LOWER(name) LIKE '%${query}%'`),
          client.literal(`LOWER(email) LIKE '%${query}%'`),
          client.literal(`LOWER(contact_person) LIKE '%${query}%'`),
          client.literal(`LOWER(city) LIKE '%${query}%'`),
          client.literal(`CAST("id" AS TEXT) LIKE '%${query}%'`),
        ],
      };

  // const

  // const where_query = query == '' ? `` : `("m_schools"."name" LIKE '%` + query + `%' OR "m_schools"."email" LIKE '%` + query + `%') AND`;
  Modal.m_school_database
    .findAndCountAll({
      where: {
        deleted: {
          [Op.eq]: false,
        },
        ...text_where,
      },
      limit: pageSize,
      offset: offset,
      order: client.literal(
        (sort.key ? sort.key : "id") + " " + (sort.order ? sort.order : "DESC")
      ),
      attributes: [
        "id",
        "name",
        "email",
        "phone",
        "deleted",
        "status",
        "db_name",
        "contact_person",
        "city",
        "state",
        "logo_name",
        "board",
      ],
    })
    .then(async (response) => {
      // const new_conn = db_connect(response)
      // const contact_table = await new_conn.define('school_contacts', school_contacts_modal);
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};
const get_schools_masterDesig_func = (req, res) => {
  const { types } = req.body;

  // const where_query = query == '' ? `` : `("m_schools"."name" LIKE '%` + query + `%' OR "m_schools"."email" LIKE '%` + query + `%') AND`;
  Modal.m_designations_databse
    .findAll({
      where: {
        desig_type: 3,
      },
      attributes: ['id', 'designation'], // Only select id and designation
    })
    .then(async (response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      res.status(500).send({ error: 'Internal Server Error' });
    });

};

const get_school_details_func = async (req, res, new_conn) => {
  // const school_table = new_conn.define('school_table', school_modal);

  const { m_id, session_data } = req.body;
  const { db_name } = session_data;
  if (new_conn) {
    const shifts_table = new_conn.define("shifts_table", shifts_modal);
    const contact_table = new_conn.define(
      "school_contacts",
      school_contacts_modal
    );
    const designation_schema = await new_conn.define(
      "m_designation",
      m_designations_modal
    );
    const school_schema = await new_conn
      .define("m_school_details", m_school_modal_details)
      .findAll({
        where: {
          m_school_id: m_id,
        },
      });

    // Setup the association between school_contacts and m_designation
    contact_table.belongsTo(designation_schema, {
      foreignKey: "type",
      targetKey: "id",
    });

    // Fetch contacts details with designations included
    const contacts_details = await contact_table.findAll({
      where: {
        deleted: false,
      },
      include: [
        {
          model: designation_schema,
          attributes: ["designation"],
        },
      ],
    });

    try {
      const school_data_response = await Modal.m_school_database.findAll({
        where: {
          id: m_id,
        },
      });
      const school_shifts = await shifts_table.findAll({
        where: {
          deleted: { [Op.eq]: false },
        },
      });
      const school_contacts = await contact_table.findAll({
        where: {
          deleted: { [Op.eq]: false },
        },
      });
      if (db_name == "admin") {
        const data = [
          {
            ...school_data_response[0].dataValues,
            // ...school_schema[0].dataValues,
            contact_info: contacts_details,
            shift_settings: [...school_shifts],
          },
        ];
        return res.send(data);
      } else {
        const data = [
          {
            // ...school_data_response[0].dataValues,
            ...school_schema[0].dataValues,
            contact_info: contacts_details,
            shift_settings: [...school_shifts],
          },
        ];
        return res.send(data);
      }
    } catch (error) {
      return res.send(error);
    }
  } else {
    try {
      const school_data_response = await Modal.m_school_database.findAll({
        where: {
          id: m_id,
        },
      });
      const data = [
        {
          ...school_data_response[0].dataValues,
          contact_info: [],
          shift_settings: [],
        },
      ];
      return res.send(data);
    } catch (error) {
      console.log(error);
      return res.send(error);
    }
  }
};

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

  const extractFormNumber = (form_no) => {
    if (!form_no) return null; // handle null/undefined

    // Remove all non-digit characters, then parse to integer
    const numeric = form_no.replace(/\D/g, "");
    return numeric ? parseInt(numeric, 10) : null;
  };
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
    // below are additional fee-related fields (from getStudentFeeDetails)
    reg_no,
    months = ["4", "6", "5", "7", "8", "9", "11", "12", "10", "1", "2", "3"],
    transport_opt,
    paid_subject,
    s_type,

    student_type_2 = 2,
    fee_setting_data = [],
    prosp_flag,
    prosp_id,
    pen
  } = req.body;

  const { session_year, db_name } = session_data;


  const profile_pic = profile ? name.split(" ")[0] + makeOTP(8) + ".png" : "";
  const insert_student_data = {
    scholar_no,
    name,
    form_no: extractFormNumber(form_no),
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
    pen
  };
  const prospectus = await conn.define("prospectus", prospectus_Modal);
  try {
    const student_response = await Student_schema.create(insert_student_data, {
      transaction,
    });

    if (profile) {
      const pic_path =
        "./Files/Schools/" + db_name + "/Students/" + profile_pic;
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
      is_new: student_type == 1 ? true : false
    };
    const promotion_response = await Promotion_table.create(promotion_data, {
      transaction,
    });

    const paid_installments = {
      max_installments,
      paid_installments: 0,
      next_due_month: parseInt(starting_installment),
      promotion_id: promotion_response.id,
      session: session_year,

    };


    const result = await getStudentFeeDetails({
      reg_no,
      months,
      class_id,
      transport_opt,
      paid_subject,
      s_type,
      promotion_id: promotion_response.id,
      session_data,
      student_type_2: select_type,
      fee_setting_data,
      is_new: student_type
    });
    result?.map(async (item) => {
      await addFeeDueMonthWise(conn, {
        p_id: promotion_response.id,
        amount_due: item?.data?.reduce((sum, item) => sum + parseFloat(item.amount), 0),
        month: item?.month,
        exempt: 0,
        paid_subject: 0,
        transport: 0,
        rct_no: null,
        session: session_year,
        is_paid: false
      });
    })

    const paid_installments_response = await Paid_students_installments.create(
      paid_installments,
      { transaction }
    );
    if (prosp_flag) {
      await prospectus
        .update(
          {
            status: 2
          },
          {
            where: {
              id: prosp_id,
            },
          }
        )

    }
    await transaction.commit();

    return res.send({
      status: 1,
      student_response: student_response,
      paid_installments_response: paid_installments_response,
      promotion_response: promotion_response,
    });
  } catch (error) {
    logErrorToFile('', 1, req, 'register_student_func', error)
    await transaction.rollback();

    return res.send({
      status: 0,
      error: error.message,
    });
  }
};


const reset_student_password = async (new_conn, req, res) => {
  const transaction = await new_conn.transaction();
  const { reg_no, name, email, fcm_id } = req.body;

  const password = generatePassword(8);

  try {
    const Student_schema = await new_conn.define("students", student_modal);
    const salt = await bcrypt.genSalt(10);
    const hashNew = await bcrypt.hash(password, salt);

    const html_body = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Password Reset</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                margin: 0;
                padding: 0;
            }
            .container {
                max-width: 600px;
                margin: 20px auto;
                background: #ffffff;
                padding: 20px;
                border-radius: 8px;
                box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                text-align: center;
            }
            .header {
                background-color: #007bff;
                color: #ffffff;
                padding: 15px;
                font-size: 20px;
                border-top-left-radius: 8px;
                border-top-right-radius: 8px;
            }
            .content {
                font-size: 16px;
                color: #333;
                padding: 20px;
                text-align: left;
            }
            .password-box {
                font-size: 18px;
                font-weight: bold;
                background: #f8d7da;
                color: #721c24;
                padding: 12px;
                margin: 20px auto;
                border-radius: 5px;
                display: inline-block;
            }
            .button {
                background-color: #007bff;
                color: #ffffff;
                padding: 12px 20px;
                text-decoration: none;
                font-size: 16px;
                border-radius: 5px;
                display: inline-block;
                margin-top: 20px;
            }
            .footer {
                font-size: 14px;
                color: #777;
                margin-top: 20px;
                padding-top: 10px;
                border-top: 1px solid #ddd;
            }
        </style>
    </head>
    <body>
    
        <div class="container">
            <div class="header">
                Password Reset Request
            </div>
    
            <div class="content">
                <p>Dear <strong>${name}</strong>,</p>
                <p>We received a request to reset your password for your <strong>[Your Platform Name]</strong> account.</p>
    
                <p>Your temporary password is:</p>
                <div class="password-box">${password}</div>
    
                <p>For security reasons, we recommend that you log in and change your password immediately.</p>
    
                <a href="[LOGIN_URL]" class="button">Login & Change Password</a>
    
                <p>If you did not request this, please ignore this email or contact our support team.</p>
            </div>
    
            <div class="footer">
                Need help? Contact us at <a href="mailto:[Support Email]">[Support Email]</a><br/>
                &copy; [Year] [Your Platform Name]. All rights reserved.
            </div>
        </div>
    
    </body>
    </html>`;


    Student_schema.update(
      {
        password: hashNew,
      },
      {
        where: {
          id: reg_no,
        },
      }
    )
      .then((resp) => {
        if (!email) {
          logErrorToFile('', 1, req, 'reset_student_password', "Email is missing, cannot send email")
        } else {
          sendEmail(html_body, email);
        }

        if (fcm_id) {
          sendPushNotification(
            fcm_id,
            "Password Reset",
            `Your password has been successfully reset. Please check your email (${email}) for the new credentials.`,
            {}
          );
        }

        return res.send({
          status: 1,
          password: password,
        });
      })
      .catch((err) => {
        return res.send({
          status: 0,
        });
      });
  } catch (error) {
    await transaction.rollback();

    return res.send({
      status: 0,
      error: error.message,
    });
  }
};
const send_student_otp_func = async (new_conn, req, res) => {
  const transaction = await new_conn.transaction();
  const { reg_no } = req.body;

  try {
    const Student_schema = new_conn.define("students", student_modal);

    // Fetch student's primary contact information
    const student = await Student_schema.findOne({
      where: { id: reg_no },
      attributes: [
        "name",
        "father_email",
        "mother_email",
        "guardian_email",
        "primary_contact",
      ],
      transaction, // Ensure this query is part of the transaction
    });

    if (!student) {
      await transaction.rollback();
      return res.status(404).send({
        status: 0,
        error: "Student not found",
      });
    }

    // Determine which email to use
    let email;
    switch (student.primary_contact) {
      case 1:
        email = student.father_email;
        break;
      case 2:
        email = student.mother_email;
        break;
      case 3:
        email = student.guardian_email;
        break;
      default:
        email = student.father_email; // Default to father's email if not specified
    }

    if (!email) {
      await transaction.rollback();
      return res.status(400).send({
        status: 0,
        error: "No valid email found for the primary contact",
      });
    }

    // Generate a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000);

    // Email body
    const html_body = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>OTP Verification</title>
        <style>
          * {
            margin: 0px;
            padding: 0px;
          }
        </style>
      </head>
      <body>
        <h1>Hello ${student.name},</h1>
        <p>Your One-Time Password (OTP) for verification is:</p>
        <h2>${otp}</h2>
        <p>Please use this OTP to proceed. The OTP is valid for a limited time.</p>
      </body>
      </html>
    `;

    // Send the OTP email
    sendEmail(html_body, email);

    // Commit the transaction
    await transaction.commit();

    return res.send({
      status: 1,
      message: "OTP sent successfully",
      otp, // Return OTP for development/debugging (remove in production)
    });
  } catch (error) {
    if (transaction) {
      await transaction.rollback();
    }

    console.error("Error sending student OTP:", error.message);
    return res.status(500).send({
      status: 0,
      error: error.message,
    });
  }
};


const update_student_password_func = async (new_conn, req, res) => {
  const transaction = await new_conn.transaction();
  const { reg_no, new_password } = req.body;

  try {
    if (!new_password) {
      return res.status(400).send({
        status: 0,
        error: "Password must be at least 8 characters long.",
      });
    }

    const Student_schema = new_conn.define("students", student_modal);

    // Hash the new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(new_password, salt);

    // Update the password in the database
    const updateResult = await Student_schema.update(
      { password: hashedPassword },
      {
        where: { id: reg_no },
        transaction, // Ensure this query is part of the transaction
      }
    );

    if (updateResult[0] === 0) {
      // No rows updated, student not found
      await transaction.rollback();
      return res.status(404).send({
        status: 0,
        error: "Student not found or password update failed.",
      });
    }

    // Commit the transaction
    await transaction.commit();

    return res.send({
      status: 1,
      message: "Password updated successfully.",
    });
  } catch (error) {
    if (transaction) {
      await transaction.rollback();
    }

    console.error("Error updating student password:", error.message);
    return res.status(500).send({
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
  // const class_id = req.body.class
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
    update_fee_due_month_wise,
    fee_setting_data
  } = req.body;
  const { session_year, db_name } = session_data;
  const promotion_data = {
    class_id,
    section_id: parseInt(section_id),
    class_name,
    section_name,
    student_type_2: select_type,
    is_new: student_type == 1 ? true : false,
  };
  // console.log("update_fee_due_month_wise",update_fee_due_month_wise);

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
    const pic_path =
      "./Files/Schools/" + db_name + "/Students/" + profile_pic_name;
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
    const updatedPromotion = await Promotion_table.findOne({
      where: {
        s_reg_no: reg_no,
        session: session_year,
      },
    });

    const promotion_id = updatedPromotion?.id;



    if (update_fee_due_month_wise) {
      const FeeDueModal = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);

      // 1. Get all existing fee months for this student
      const allMonths = ["4", "5", "6", "7", "8", "9", "11", "12", "10", "1", "2", "3"];

      const existingMonthData = await FeeDueModal.findAll({
        where: {
          p_id: promotion_id,
          session: session_year,
          is_paid: true
        },
        attributes: ["fee_month"],
        raw: true,
      });

      const ttt = existingMonthData?.map((item) => item?.fee_month)

      const paidMonthsSet = new Set(ttt); // ✅ convert to Set

      // Convert allMonths items to number before checking in the Set
      const monthsToProcess = allMonths.filter(m => !paidMonthsSet.has(Number(m)));

      // 2. Get new fee structure
      const result = await getStudentFeeDetails({
        reg_no,
        months: monthsToProcess,
        class_id,
        transport_opt: updatedPromotion?.transport_opt === true,
        paid_subject: updatedPromotion?.paid_subject === true,
        s_type: student_type,
        promotion_id,
        session_data,
        student_type_2: select_type,
        fee_setting_data,
        is_new: student_type,
      });



      await FeeDueModal.destroy({
        where: { p_id: promotion_id, session: session_year, is_paid: false }
      });
      const feeDueBulkData = (result || []).map((item) => {
        const data = item.data || [];
        const month = item.month;

        let total_amount = 0;
        let paidSubjectFeeAmount = 0;
        let paidSubjectExempt = 0;
        let transportFeeAmount = 0;
        let transportExempt = 0;

        for (const fee of data) {
          const amount = parseFloat(fee.amount || 0);
          const exemption = parseFloat(fee.exemption || 0);


          if (fee.fee_head != '-2' && fee.fee_head != '-5') {
            total_amount += amount;
          }
          if (fee.fee_head == '-5') {
            paidSubjectFeeAmount = amount;
            paidSubjectExempt = Math.round((amount * exemption) / 100);
          }

          if (fee.fee_head == '-2') {
            transportFeeAmount = amount;
            transportExempt = Math.round((amount * exemption) / 100);
          }
        }

        return {
          p_id: promotion_id,
          amount_due: total_amount,
          fee_month: month,
          exempt: 0,
          paid_subject: paidSubjectFeeAmount,
          transport: transportFeeAmount,
          paid_subject_exempt: paidSubjectExempt,
          transport_exempt: transportExempt,
          rct_no: null,
          session: session_year,
          is_paid: false,
        };
      });
      console.log("feeDueBulkData", feeDueBulkData);

      // 4. Bulk insert only new and unpaid months
      if (feeDueBulkData.length > 0) {
        await FeeDueModal.bulkCreate(feeDueBulkData);
      }
    }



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
    logErrorToFile('', 1, req, 'update_student_personal_details', error)


    return res.send({
      status: 0,
    });
  }
};

const update_student_contact_details_func = (new_conn, req, res) => {
  const Student_schema = new_conn.define("students", student_modal);
  const { step } = req.body;
  const st_data = req.body;
  console.log(step);
  // const f_phone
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
  console.log(step);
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
      logErrorToFile('', 1, req, 'update_student_contact_details_func', err)
    });
};

const insert_student_documents = async (new_conn, req, res) => {
  console.log("======>");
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
    const img_array = [];

    // Create folder if not existaff
    const base_folder = `./Files/Schools/${db_name}/Student_Documents/ST_${reg_no}/`;
    if (!fs.existaffSync(base_folder)) {
      fs.mkdirSync(base_folder, { recursive: true });
    }

    new_docs.map((item) => {
      const img_pic_name =
        reg_no + "_" + makeOTP(8) + "_" + item.label.split(" ")[0] + ".png";
      const img_path = path.join(base_folder, img_pic_name);

      fs.writeFile(img_path, item.src.split(",")[1], "base64", function (err) {
        if (err) {
          console.log("File Write Error:", err);
        }
      });

      img_array.push({
        reg_no: reg_no,
        type: item.type,
        doc_file: img_pic_name,
      });

      if (img_array.length === new_docs.length) {
        console.log("Image Array:", img_array);

        Documents_schema.bulkCreate(img_array)
          .then(async (response) => {
            console.log("Bulk Create Response:", response);
            res.send({
              response: [...response, ...old_doc_arr],
              status: "new",
            });
          })
          .catch((err) => {
            console.log("Bulk Create Error:", err);
            res.status(500).send({ error: "Failed to save documents" });
          });
      }
    });
  } else {
    return res.send({ status: "old" });
  }
};

const delete_student_func = async (new_conn, req, res) => {
  const { students } = req.body;
  const Student_schema = new_conn.define("students", student_modal);
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);

  const t = await new_conn.transaction();

  try {
    // Step 1: Update promotion table (status = 0)
    await Promotion_table.update(
      { status: 0 },
      {
        where: {
          s_reg_no: { [Op.in]: students },
        },
        transaction: t,
      }
    );

    // Step 2: Mark students as deleted
    const studentUpdateResponse = await Student_schema.update(
      { deleted: true },
      {
        where: {
          id: { [Op.in]: students },
        },
        transaction: t,
      }
    );

    // Commit the transaction
    await t.commit();

    return res.send({
      success: true,
      message: "Students deleted successfully",
      updatedCount: studentUpdateResponse[0], // number of rows updated
    });
  } catch (err) {
    await t.rollback();
    console.error("Error deleting students:", err);
    logErrorToFile('', 1, req, 'delete_student_func', err)
    return res.status(500).send({
      success: false,
      error: "An error occurred while deleting students",
    });
  }
};


const create_fee_header_func = (new_conn, req, res) => {
  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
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
const update_fee_header_prospectus = async (new_conn, req, res) => {
  try {
    const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
    const { id, is_prospectus } = req.body; // Get ID and new value from request

    if (id === undefined || is_prospectus === undefined) {
      return res
        .status(400)
        .send({ error: "ID and is_prospectus are required" });
    }

    // If setting is_prospectus to true, update all others with extra_fee = 1 to false
    if (is_prospectus) {
      await fee_headers.update(
        { is_prospectus: false },
        { where: { extra_fee: 1 } }
      );
    }

    // Update the selected record
    const updatedRows = await fee_headers.update(
      { is_prospectus },
      { where: { id } }
    );

    if (updatedRows[0] === 0) {
      return res.status(404).send({ error: "No record found to update" });
    }

    return res.send({
      message: "is_prospectus updated successfully",
      status: 1,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ error: "Internal Server Error" });
  }
};
const get_fee_header_prospectus = async (new_conn, req, res) => {
  try {
    const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
    const m_fees = new_conn.define("m_fees", m_fee_modal);

    // Find the prospectus fee header and join with m_fees to get the amount
    const findRow = await fee_headers.findOne({
      where: { is_prospectus: true },
      include: [
        {
          model: m_fees,
          as: "fee_amount",
          attributes: ["amount"],
          required: false,
          foreignKey: "fee_head",
        },
      ],
    });

    return res.send({
      result: findRow,
      status: 1,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ error: "Internal Server Error" });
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
        .then((resp) => { })
        .catch((err) => {
          console.log(err);
        });
      return res.send({ response: response });
    })
    .catch((err) => {
      logErrorToFile('', 1, req, 'update_fee_header_func', err);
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
      logErrorToFile('', 1, req, 'delete_fee_header_func', err);
      console.log(err);
    });
};

const get_fee_header_func = (new_conn, req, res) => {
  const { class_id, no_extra, session_data, p_session_year } = req.body;
  const { session_year } = session_data;
  const query_session = p_session_year || session_year;

  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
  const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
  const fee_months_schema = new_conn.define("m_fee_months", m_fee_months_modal);

  // Set associations
  fee_headers.hasMany(fee_profile_table, { foreignKey: "fee_head" });
  fee_profile_table.hasMany(fee_months_schema, { foreignKey: "fee_id" });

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
        deleted: false,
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
          include: [
            {
              model: fee_months_schema,
              attributes: [
                "month",
              ],
              required: false,
            },
          ],
        },
      ],
      order: new_conn.literal("fee_serial ASC"),
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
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
            [Op.or]: [
              { [Op.eq]: class_id.toString() }, // Exact match
              { [Op.like]: `${class_id},%` }, // Matches "6,..." (at the start)
              { [Op.like]: `%,${class_id},%` }, // Matches "...,6,..."
              { [Op.like]: `%,${class_id}` }, // Matches "...6" (at the end)
            ]
          }
        },
        {
          classes: "0",
        }
      ]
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
    }, {
      log: console.log
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });

  // console.log(req.body);
  // const { class_id } = req.body;
  // const fee_profile_table = new_conn.define('m_fee', m_fee_modal);
  // const fee_months_schema = new_conn.define('m_fee_months', m_fee_months_modal);
  // const fee_headers = new_conn.define('fee_headers', fee_headers_modal);
  // const class_schema = new_conn.define('m_classes', m_classes_modal);
  // fee_profile_table.belongsTo(class_schema, { foreignKey: 'class_id' });
  // fee_profile_table.hasMany(fee_months_schema, { foreignKey: 'fee_id' });
  // fee_profile_table.belongsTo(fee_headers, { foreignKey: 'fee_head' });
  // const class_condition = class_id ? { class_id: class_id } : {};

  // fee_profile_table.findAll({
  //     where: {
  //         deleted: false,
  //         ...class_condition
  //     },
  //     order: new_conn.literal('id DESC'),
  //     include: [
  //         {
  //             model: fee_months_schema,
  //             required: true
  //         },
  //         {
  //             model: class_schema,
  //             required: true
  //         },
  //         {
  //             model: fee_headers,
  //             required: true
  //         }
  //     ]
  // }).then((response) => {
  //     return res.send(response)
  // }).catch((err) => {
  //     console.log(err);
  // })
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
  const transaction = await new_conn.transaction();
  const { insert_data, installment_upd_data, all_months_flag } = req.body;
  // console.log(insert_data[0].month_arr);
  const m_classes = new_conn.define("m_classes", m_school_classes_modal);
  const fee_installments_table = new_conn.define(
    "fee_installment",
    fee_installments_modal
  );
  // const fee_installments_months_schema = new_conn.define('m_fee_installments_months', m_fee_installments_months_modal);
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
    logErrorToFile('', 1, req, 'insert_fee_installment_func', error)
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
  // const fee_installments_months_schema = new_conn.define('m_fee_installments_months', m_fee_installments_months_modal);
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
    logErrorToFile('', 1, req, 'update_fee_installments_func', error)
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
      attributes: { exclude: ["createdAt", "updatedAt", "deleted", "session"] },
      order: new_conn.literal("id DESC"),
      include: [
        {
          model: class_schema,
          attributes: {
            exclude: [
              "createdAt",
              "updatedAt",
              "session_year",
              "deleted",
              "board_id",
            ],
          },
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
    cat_filter,
    religion_filter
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
          ? { is_new: true, status: 1 }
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
      // "status",
      // "primary_contact",
      "father_name",
      "mother_name",
      // "category",
      "gender",
      "dob",
      "doa",
      // "father_phone",
      // "mother_phone",
      // "guardian_phone",
      [
        new_conn.literal(`
      CASE 
        WHEN "primary_contact" = 1 THEN "father_phone"
        WHEN "primary_contact" = 2 THEN "mother_phone"
        WHEN "primary_contact" = 3 THEN "guardian_phone"
        ELSE NULL
      END
    `),
        "primary_phone"
      ],
      // "permanent_address",
      // "student_type",
      // "religion",
      // "house",
      // "adhaar",
      // "blood_group",
      "fcm_id",
      [
        client.literal(`
        CASE 
          WHEN "primary_contact" = 1 THEN "father_email" 
          WHEN "primary_contact" = 2 THEN "mother_email" 
          WHEN "primary_contact" = 3 THEN "guardian_email" 
          ELSE NULL 
        END
      `),
        "primary_email",
      ],
    ],
    where: {
      ...text_where,
      ...date_range_query,
      ...student_type_1_query,
      ...(cat_filter ? { category: cat_filter } : {}),
      ...(religion_filter ? { religion: religion_filter } : {}),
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
          deleted: false,
        },
        attributes: [
          // "class_id",
          // "section_id",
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
    // order: [
    //   [Promotion_table, "id", "DESC"],

    //   [Promotion_table, "class_id", "ASC"],
    //   [sort?.key ? sort.key : "name", sort?.order ? sort.order : "ASC"],
    // ],
    order: [
      [client.col("promotion_table.class_name"), "ASC"],
      ["name", "ASC"],
      [Promotion_table, "id", "DESC"],
    ],

  })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const get_students_table_list_func = (new_conn, req, res) => {
  const Student_schema = new_conn.define("students", student_modal);
  const class_schema = new_conn.define("m_classes", m_school_classes_modal);
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const Section_schema = new_conn.define("class_sections_table", section_Modal);
  const subject_table = new_conn.define(
    "m_subject_table",
    m_school_subject_modal
  );
  const student_subjects = new_conn.define(
    "student_subjects",
    student_subject_modal
  );
  subject_table.hasMany(student_subjects, { foreignKey: "subject_id" });
  Student_schema.belongsTo(Promotion_table, {
    foreignKey: "id",
    targetKey: "s_reg_no",
  });
  Promotion_table.belongsTo(class_schema, {
    foreignKey: "class_id",
    targetKey: "id",
  });
  Promotion_table.belongsTo(Section_schema, { foreignKey: "section_id" });
  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
  const exemption_table = new_conn.define("fee_exemption", fee_exemption_modal);
  const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
  exemption_table.belongsTo(fee_headers, { foreignKey: "fee_header_id" });
  exemption_table.belongsTo(fee_profile_table, {
    foreignKey: "fee_header_id",
    targetKey: "fee_head",
  });
  exemption_table.belongsTo(Promotion_table, { foreignKey: "promotion_id" });
  const m_fee_months_table = new_conn.define("m_fee_months", m_fee_months_modal);
  fee_profile_table.hasMany(m_fee_months_table, {
    foreignKey: "fee_id",
  });
  const student_transports = new_conn.define("student_transports", student_transport_modal);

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
    reg_flag,
    setting_data
  } = req.body;
  const { session_year } = session_data;
  const offset = pageSize * pageIndex - pageSize;
  const text_where = !query
    ? {}
    : reg_flag
      ? {
        [Op.or]: [
          client.literal(`CAST("students"."id" AS TEXT) = '${query}'`)
        ],
      }
      : {
        [Op.or]: [
          client.literal(`LOWER("father_name") LIKE '%${query.toLowerCase()}%'`),
          client.literal(`LOWER("father_email") LIKE '%${query.toLowerCase()}%'`),
          client.literal(`CAST("father_phone" AS TEXT) LIKE '%${query}%'`),
          client.literal(`LOWER("name") LIKE '%${query.toLowerCase()}%'`),
          client.literal(`CAST("students"."id" AS TEXT) LIKE '%${query}%'`),
          client.literal(`CAST("students"."scholar_no" AS TEXT) LIKE '%${query}%'`),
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

  const hasFilters =
    query || class_text || (classes && classes.length) || section_text;

  const modifications_query = hasFilters
    ? {}
    : pageSize > 0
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
  const pickup_schema = new_conn.define("pickups_table", pickup_modal);
  const routes_schema = new_conn.define("routes_table", routes_modal);
  const transport_schema = new_conn.define("transports_table", transport_modal);
  Student_schema.findAndCountAll({
    attributes: [
      "id",
      "scholar_no",
      "st_id",
      "name",
      "father_name",
      // "deleted",
      "profile_pic"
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
          deleted: false,
          status: 1,
          session: session_year,
        },
        attributes: [
          "class_id",
          "section_id",
          "class_name",
          "section_name",
          "student_type_2",
          "status",
          "id",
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
    .then(async (response) => {
      let res_subject
      let res_transport
      let res_stpaidexemp
      if (setting_data) {
        const student = response?.rows?.[0];
        if (student) {
          const studentId = student?.promotion_table?.id;
          const classId = student?.promotion_table?.class_id;
          res_subject = await subject_table
            .findAndCountAll({
              where: {
                deleted: false,
                class_id: classId,
                // is_paid: true,
              },
              attributes: ["id", "class_id", "subject", "price"],
              include: [
                {
                  model: student_subjects,
                  attributes: [
                    "id",
                    "exemption",
                  ],
                  where: {
                    promotion_id: studentId,
                    deleted: false,
                  },
                  required: true,
                },
              ],
              order: new_conn.literal("id DESC"),
            })
          const student_transports = new_conn.define(
            "student_transports",
            student_transport_modal
          );
          const pickup_schema = new_conn.define("pickups_table", pickup_modal);
          const routes_schema = new_conn.define("routes_table", routes_modal);
          const transport_schema = new_conn.define("transports_table", transport_modal);
          // Define associations
          student_transports.belongsTo(routes_schema, { foreignKey: "route_id" });
          routes_schema.belongsTo(pickup_schema, { foreignKey: "pickup_id" });
          routes_schema.belongsTo(transport_schema, { foreignKey: "vehicle_id" });
          console.log("studentId", studentId);

          res_transport = await student_transports.findAll({
            where: {
              deleted: false,
              session: session_year,
              promotion_id: studentId,
            },
            include: [
              {
                model: routes_schema,
                // required: true,
                where: {
                  session: session_year,
                },
                include: [
                  {
                    model: pickup_schema,
                    required: true,
                  },
                  {
                    model: transport_schema,
                  },
                ],
              },
            ],
          });

          res_stpaidexemp = await exemption_table.findAll({
            where: {
              deleted: false,
              promotion_id: studentId,
            },
            include: [
              {
                model: fee_headers,
                required: true,
              },
              {
                model: fee_profile_table,
                where: {
                  class_id: classId,
                },
                required: true,
                include: [
                  {
                    model: m_fee_months_table,
                    attributes: ["month"],
                    required: false,
                  },
                ],
              },
              {
                model: Promotion_table,
                attributes: ["exempt_reason"],
                required: true,
              },
            ],
            order: new_conn.literal('"fee_exemption"."id" DESC'),
          });

        } else {
          console.log("No student found.");
        }
      }
      return res.send({ ...response, res_subject, res_transport, res_stpaidexemp });
    })
    .catch((err) => {
      console.log(err);
    });

  // student_transports.belongsTo(Promotion_table, {
  //   foreignKey: 'promotion_id',
  // });

  // Student_schema.findAndCountAll({
  //   attributes: [
  //     "id",
  //     "scholar_no",
  //     "st_id",
  //     "name",
  //     "father_name",
  //     "deleted"
  //   ],
  //   where: {
  //     ...text_where,
  //     ...date_range_query,
  //     ...student_type_1_query,
  //     deleted: false,
  //   },
  //   include: [
  //     {
  //       model: Promotion_table,
  //       where: {
  //         ...class_query,
  //         ...section_query,
  //         ...student_type_query,
  //         deleted: false,
  //         status: 1,
  //         session: session_year,
  //       },
  //       attributes: [
  //         "class_id",
  //         "section_id",
  //         "class_name",
  //         "section_name",
  //         "student_type_2",
  //         "status",
  //         "id",
  //         "exempt_reason"
  //       ],
  //       required: true,

  //       include: [
  //         // Student Transports
  //         {
  //           model: student_transports,
  //           required: false,
  //           where: {
  //             deleted: false,
  //             session: session_year,
  //           },
  //           include: [
  //             {
  //               model: routes_schema,
  //               where: { session: session_year },
  //               required: false,
  //               include: [
  //                 {
  //                   model: pickup_schema,
  //                   required: true,
  //                 },
  //                 {
  //                   model: transport_schema,
  //                   required: false,
  //                 },
  //               ]
  //             }
  //           ]
  //         },

  //         // // Fee Exemptions
  //         // {
  //         //   model: exemption_table,
  //         //   as: "fee_exemptions", // alias if defined
  //         //   where: {
  //         //     deleted: false,
  //         //   },
  //         //   required: false,
  //         //   include: [
  //         //     {
  //         //       model: fee_headers,
  //         //       required: true,
  //         //     },
  //         //     {
  //         //       model: fee_profile_table,
  //         //       where: {
  //         //         deleted: false,
  //         //       },
  //         //       required: true,
  //         //       include: [
  //         //         {
  //         //           model: m_fee_months_table,
  //         //           attributes: ["month"],
  //         //           required: false,
  //         //         }
  //         //       ]
  //         //     }
  //         //   ]
  //         // },

  //         // // Subjects with join logic
  //         // {
  //         //   model: subject_table,
  //         //   required: false,
  //         //   attributes: ["id", "class_id", "subject", "price"],
  //         //   where: {
  //         //     deleted: false,
  //         //     is_paid: true,
  //         //   },
  //         //   // simulate JOIN ON subject_table.class_id = promotion_table.class_id
  //         //   on: {
  //         //     '$promotion_table.class_id$': { [Op.col]: 'promotion_table->subjects.class_id' }
  //         //   },
  //         //   include: [
  //         //     {
  //         //       model: student_subjects,
  //         //       required: false,
  //         //       attributes: ["id", "exemption"],
  //         //       where: {
  //         //         deleted: false,
  //         //       },
  //         //       on: {
  //         //         '$promotion_table.id$': { [Op.col]: 'promotion_table->subjects->student_subjects.promotion_id' }
  //         //       }
  //         //     }
  //         //   ]
  //         // }

  //       ]
  //     }
  //   ],
  //   ...modifications_query,
  //   order: [
  //     [Promotion_table, "class_id", "ASC"],
  //     [sort?.key ? sort.key : "name", sort?.order ? sort.order : "ASC"]
  //   ],
  // })
  //   .then((response) => {
  //     return res.send(response);
  //   })
  //   .catch((err) => {
  //     console.log(err);
  //     res.status(500).send({ error: "Something went wrong" });
  //   });


};
const getStudentDetailedInfoById = async (new_conn, req, res) => {
  const { student_id, session_data } = req.body;
  const { session_year } = session_data;

  if (!student_id || !session_year) {
    return res.status(400).json({ error: "student_id and session_year are required." });
  }

  const Student_schema = new_conn.define("students", student_modal);
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const subject_table = new_conn.define("m_subject_table", m_school_subject_modal);
  const student_subjects = new_conn.define("student_subjects", student_subject_modal);

  const exemption_table = new_conn.define("fee_exemption", fee_exemption_modal);
  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
  const fee_profile_table = new_conn.define("m_fee", m_fee_modal);

  const pickup_schema = new_conn.define("pickups_table", pickup_modal);
  const routes_schema = new_conn.define("routes_table", routes_modal);
  const transport_schema = new_conn.define("transports_table", transport_modal);
  const student_transports = new_conn.define("student_transports", student_transport_modal);
  subject_table.hasMany(student_subjects, { foreignKey: "subject_id" });
  Student_schema.belongsTo(Promotion_table, {
    foreignKey: "id",
    targetKey: "s_reg_no",
  });

  exemption_table.belongsTo(fee_headers, { foreignKey: "fee_header_id" });
  exemption_table.belongsTo(fee_profile_table, {
    foreignKey: "fee_header_id",
    targetKey: "fee_head",
  });
  exemption_table.belongsTo(Promotion_table, { foreignKey: "promotion_id" });

  try {
    const student = await Student_schema.findOne({
      where: { id: student_id, deleted: false },
      include: [
        {
          model: Promotion_table,
          where: {
            deleted: false,
            session: session_year,
          },
          required: true,
        },
      ],
    });

    if (!student) return res.status(404).json({ error: "Student not found." });

    const promotion_id = student?.promotion_table?.id;
    const class_id = student?.promotion_table?.class_id;
    console.log("promotion_id", promotion_id);

    // 1. Fetch res_subject
    const res_subject = await subject_table.findAndCountAll({
      where: {
        deleted: false,
        class_id,
        is_paid: true,
      },
      attributes: ["id", "class_id", "subject", "price"],
      include: [
        {
          model: student_subjects,
          attributes: ["id", "exemption"],
          where: {
            promotion_id,
            deleted: false,
          },
          required: true,
        },
      ],
      order: [["id", "DESC"]],
    });

    // 2. Fetch res_transport
    student_transports.belongsTo(routes_schema, { foreignKey: "route_id" });
    routes_schema.belongsTo(pickup_schema, { foreignKey: "pickup_id" });
    routes_schema.belongsTo(transport_schema, { foreignKey: "vehicle_id" });

    const res_transport = await student_transports.findAll({
      where: {
        deleted: false,
        session: session_year,
        promotion_id,
      },
      include: [
        {
          model: routes_schema,
          include: [
            { model: pickup_schema, required: true },
            { model: transport_schema, required: true },
          ],
          required: true,
        },
      ],
    });

    // 3. Fetch res_stpaidexemp
    exemption_table.belongsTo(fee_headers, { foreignKey: "fee_header_id" });
    exemption_table.belongsTo(fee_profile_table, {
      foreignKey: "fee_header_id",
      targetKey: "fee_head",
    });
    exemption_table.belongsTo(Promotion_table, { foreignKey: "promotion_id" });

    const res_stpaidexemp = await exemption_table.findAll({
      where: {
        deleted: false,
        promotion_id,
      },
      include: [
        { model: fee_headers, required: true },
        {
          model: fee_profile_table,
          where: { class_id },
          required: true,
        },
        {
          model: Promotion_table,
          attributes: ["exempt_reason"],
          required: true,
        },
      ],
      order: [["id", "DESC"]],
    });

    return res.json({ res_subject, res_transport, res_stpaidexemp });
  } catch (error) {
    console.error("Error in getStudentDetailedInfoById:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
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

const createParentFeedbackfunc = async (new_conn, req, res) => {
  try {
    // Extract data from the request body
    const { name, img, feedback } = req.body;


    // Insert data into the parent_feedback table
    const parent_feedback = new_conn.define(
      "parent_feedback",
      parent_feedback_modal
    );

    const newFeedback = await parent_feedback.create({
      name,
      img,
      feedback,
    });

    // Respond with the newly created feedback
    res.status(200).json({ status: 1, msg: "Thank you for your feedback" });
  } catch (error) {
    // Handle any errors
    console.error("Error inserting feedback:", error);
    res.status(500).json({ error: "Failed to insert feedback" });
  }
};
const createnewDesignationfunc = async (new_conn, req, res) => {
  try {
    // Extract data from the request body
    const { designation, desig_type, other_skill } = req.body;
    // Insert data into the parent_feedback table
    if (new_conn == "admin") {
      const newDesignation = await Modal.m_designations_databse.create({
        designation,
        desig_type,
        other_skill,
      });
      res.status(200).json({
        message: "Designation added successfully",
        data: newDesignation,
      });
      return;
    }

    const m_designation = new_conn.define(
      "m_designation",
      m_designations_modal
    );
    const newDesignation = await m_designation.create({
      designation,
      desig_type,
      other_skill,
    });

    // Respond with the newly created feedback
    res.status(200).json({
      message: "Designation added successfully",
      data: newDesignation,
    });
  } catch (error) {
    // Handle any errors
    console.error("Error inserting Data:", error);
    res.status(500).json({ error: "Failed to insert feedback" });
  }
};
const updateDesignationFunc = async (new_conn, req, res) => {
  try {
    // Extract data from the request body
    const { id, designation, desig_type, other_skill } = req.body;
    console.log("req.body", req.body);
    // Validate the input
    if (!id) {
      return res.status(400).json({
        message: "Designation ID is required",
      });
    }
    if (new_conn == "admin") {
      // Prepare the updated data
      const updateData = {};
      if (designation) updateData.designation = designation;
      if (desig_type) updateData.desig_type = desig_type;
      if (other_skill) updateData.other_skill = other_skill;

      // Perform the update on Modal.m_designations_databse
      const result = await Modal.m_designations_databse.update(updateData, {
        where: { id },
      });

      // Check if any rows were updated
      if (result[0] === 0) {
        return res.status(404).json({
          message: "Designation not found or no changes made",
        });
      }
      // Respond with a success message
      res.status(200).json({
        message: "Designation updated successfully",
      });
      return;
    }
    // Define the model
    const m_designation = new_conn.define(
      "m_designation",
      m_designations_modal
    );

    // Prepare the updated data
    const updateData = {};
    if (designation) updateData.designation = designation;
    if (desig_type) updateData.desig_type = desig_type;
    if (other_skill) updateData.other_skill = other_skill;

    // Perform the update
    const result = await m_designation.update(updateData, {
      where: { id },
    });

    // Check if any rows were updated
    if (result[0] === 0) {
      return res.status(404).json({
        message: "Designation not found or no changes made",
      });
    }

    // Respond with a success message
    res.status(200).json({
      message: "Designation updated successfully",
    });
  } catch (error) {
    // Handle any errors
    console.error("Error updating designation:", error);
    res.status(500).json({ error: "Failed to update designation" });
  }
};

const getDesignationfunc = async (new_conn, req, res) => {
  try {
    // Extract data from the request body
    const { desig_type } = req.body;
    let result;

    if (new_conn != "admin") {
      const m_designation = new_conn.define(
        "m_designation",
        m_designations_modal
      );
      if (Array.isArray(desig_type) && desig_type.length > 0) {
        result = await m_designation.findAll({
          where: {
            desig_type: {
              [Op.in]: desig_type,
            },
          },
          attributes: {
            exclude: ["createdAt", "updatedAt", "status"], // Exclude these columns
          },
        });
      } else if (desig_type == 0 || !desig_type) {
        result = await m_designation.findAll({
          attributes: {
            exclude: ["createdAt", "updatedAt", "status"], // Exclude these columns
          },
        });
      } else {
        result = await m_designation.findAll({
          where: {
            desig_type: desig_type,
          },
          attributes: {
            exclude: ["createdAt", "updatedAt", "status"], // Exclude these columns
          },
        });
      }
      res.status(200).json(result);
    } else {
      result = await Modal.m_designations_databse.findAll({
        where: {
          desig_type: desig_type || [1, 2, 3],
        },
        attributes: {
          exclude: ["createdAt", "updatedAt", "status"], // Exclude these columns
        },
      });
      res.status(200).json(result);
    }
  } catch (error) {
    // Handle any errors
    console.error("Error :", error);
    res.status(500).json({ error: "Error" });
  }
};

const getParentFeedbackfunc = async (new_conn, req, res) => {
  try {
    const parent_feedback = new_conn.define(
      "parent_feedback",
      parent_feedback_modal
    );

    // Fetching data from the database and excluding specific fields
    const feedbackResults = await parent_feedback.findAll({
      attributes: {
        exclude: ["id", "createdAt", "updatedAt", "status"],
      },
    });

    // Return the fetched data as a response
    res.status(200).json(feedbackResults);
  } catch (error) {
    // Handle any errors
    console.error(error);
    res.status(500).json({ error: "Failed to fetch parent feedback" });
  }
};

const createClass_func = async (new_conn, req, res) => {
  const transaction = await new_conn.transaction();
  const Class_schema = new_conn.define("m_classes", m_school_classes_modal);
  const Section_schema = new_conn.define("class_sections_table", section_Modal);
  const { class_name, sections } = req.body;
  let section_response = [];

  try {
    // Fetch the latest class by ID
    const latestClass = await Class_schema.findOne({
      order: [['id', 'DESC']],
      where: { deleted: false },
      transaction,
    });
    // Set default values or use from latest class
    const board_id = latestClass?.board_id || null;
    const session_year = latestClass?.session_year || null;
    const class_serial = (parseInt(latestClass?.class_serial) || 0) + 1;
    const m_class_id = (latestClass?.m_class_id || 0) + 1;


    // Create the new class
    const class_response = await Class_schema.create(
      {
        class_name: class_name,
        board_id: board_id,
        m_class_id: m_class_id,
        session_year: session_year,
        class_serial: class_serial,
      },
      { transaction }
    );

    // Create sections if provided
    if (sections.length > 0) {
      const section_input = sections.map((item) => ({
        section: item,
        class_id: class_response.id,
      }));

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
      attributes: {
        exclude: [
          "class_serial",
          // "fee_profile",
          "session_year",
          "deleted",
          "createdAt",
          "updatedAt",
        ],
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
        "./Files/Schools/Chapters/" + chapter_img,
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
        "./Files/Schools/Chapters/" + chapter_img,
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
      attributes: {
        exclude: ["createdAt", "updatedAt"],
      },
      where: {
        deleted: {
          [Op.eq]: false,
        },
        class_id: class_id,
        ...is_paid,
      },
      ...include_query,
      ...teachers_query,
      order: new_conn.literal("id DESC"),
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });

};


const get_all_subjects_func = (new_conn, req, res) => {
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

  const { only_subjects, paid, assignments_call } = req.body;
  const is_paid = paid ? { is_paid: paid } : {};



  subject_table
    .findAll({
      attributes: ['subject', [new_conn.fn('MIN', new_conn.col('id')), 'id']],
      where: {
        deleted: {
          [Op.eq]: false,
        },
        ...is_paid,
      },
      group: ['subject'],
      order: new_conn.literal("id DESC"),
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });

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

// const get_paid_student_subjects_func = (new_conn, req, res) => {
//   const { class_id, paid, promotion_id } = req.body;
//   const subject_table = new_conn.define(
//     "m_subject_table",
//     m_school_subject_modal
//   );
//   const student_subjects = new_conn.define(
//     "student_subjects",
//     student_subject_modal
//   );
//   const is_paid = paid ? { is_paid: paid } : {};
//   subject_table.hasMany(student_subjects, { foreignKey: "subject_id" });

//   subject_table
//     .findAndCountAll({
//       where: {
//         deleted: {
//           [Op.eq]: false,
//         },
//         class_id: class_id,
//         is_paid: true,
//       },
//       include: [
//         {
//           model: student_subjects,
//           where: {
//             promotion_id,
//             deleted: false,
//           },
//           required: true,
//         },
//       ],
//       order: new_conn.literal("id" + " " + "DESC"),
//     })
//     .then((response) => {
//       console.log(response);
//       return res.send(response);
//     })
//     .catch((err) => {
//       console.log(err);
//     });
// };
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
        deleted: false,
        class_id: class_id,
        is_paid: true,
      },
      attributes: ["id", "class_id", "subject", "price"],
      include: [
        {
          model: student_subjects,
          attributes: [
            "id", // Include only necessary attributes
            "exemption",
          ],
          where: {
            promotion_id,
            deleted: false,
          },
          required: true,
        },
      ],
      order: new_conn.literal("id DESC"),
    })
    .then((response) => {
      console.log(response);
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

// const create_st_paid_subjects_func = async (new_conn, req, res) => {
//   const { selected_subjects, promotion_id } = req.body;
//   const transaction = await new_conn.transaction();
//   const student_subjects = new_conn.define(
//     "student_subjects",
//     student_subject_modal
//   );
//   const st_promotion_table = new_conn.define(
//     "promotion_table",
//     promotion_Modal
//   );
//   try {
//     const student_subject_data = selected_subjects.map((item) => {
//       return {
//         subject_id: item.id,
//         deleted: false,
//         exemption: item.exemption,
//         promotion_id,
//       };
//     });
//     const prom_resp = await st_promotion_table.update(
//       {
//         paid_subject: true,
//       },
//       {
//         where: {
//           id: promotion_id,
//         },
//       },
//       { transaction }
//     );
//     const resp = await student_subjects.bulkCreate(student_subject_data, {
//       transaction,
//     });
//     await transaction.commit();
//     return res.send({ status: 1, resp: resp, prom_resp });
//   } catch (error) {
//     console.log(error);
//     await transaction.rollback();
//     return res.send({ status: 0 });
//   }
// };
const create_st_paid_subjects_func = async (new_conn, req, res) => {
  const { selected_subjects, promotion_id, session_data } = req.body;
  const transaction = await new_conn.transaction();
  const { session_year } = session_data
  const student_subjects = new_conn.define("student_subjects", student_subject_modal);
  const st_promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const fee_due_month_wise_table = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);

  try {
    // Step 1: Prepare data for student_subjects table
    const student_subject_data = selected_subjects.map((item) => ({
      subject_id: item.id,
      deleted: false,
      exemption: item.exemption || 0,
      promotion_id,
      subject_name: item?.subject,
      session: session_year,
      charge: item?.price
    }));

    // Step 2: Calculate total paid and exempted amounts
    let total_paid = 0;
    let total_exempt = 0;

    selected_subjects.forEach((item) => {
      const price = parseFloat(item.price || 0);
      const exemption_percent = parseFloat(item.exemption || 0);

      const exempt_amount = (price * exemption_percent) / 100;
      const paid_amount = price;

      total_paid += paid_amount;
      total_exempt += exempt_amount;
    });
    let prom_resp
    // Step 3: Update promotion table to mark subjects as paid
    if (student_subject_data?.some((item) => item?.charge > 0)) {
      prom_resp = await st_promotion_table.update(
        { paid_subject: true },
        { where: { id: promotion_id }, transaction }
      );
    }


    // Step 4: Save selected subjects into student_subjects table
    const resp = await student_subjects.bulkCreate(student_subject_data, { transaction });
    if (student_subject_data?.some((item) => item?.charge > 0)) {
      // Step 5: Update fee_due_month_wise by adding to existing values
      const existingFeeDue = await fee_due_month_wise_table.findOne({
        where: { p_id: promotion_id, is_paid: false },
        transaction,
      });

      if (existingFeeDue) {
        // Add new values to existing ones
        const updated_paid_subject_amount = parseFloat(existingFeeDue.paid_subject || 0) + total_paid;
        const updated_exempt_subject_amount = parseFloat(existingFeeDue.paid_subject_exempt || 0) + total_exempt;

        await fee_due_month_wise_table.update(
          {
            paid_subject: updated_paid_subject_amount,
            paid_subject_exempt: updated_exempt_subject_amount,
          },
          {
            where: { p_id: promotion_id, is_paid: false },
            transaction,
          }
        );
      }
    }

    await transaction.commit();

    return res.send({ status: 1, student_subjects: resp, prom_resp });
  } catch (error) {
    console.error(error);
    logErrorToFile('', 1, req, 'create_st_paid_subjects_func', error)
    await transaction.rollback();
    return res.send({ status: 0, error: error.message });
  }
};
const remove_st_paid_subjects_func = async (new_conn, req, res) => {
  const { id, flag_status, reg_no, exempt_amount, p_id, paid_amount } = req.body;
  const transaction = await new_conn.transaction();
  const st_promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const student_subjects = new_conn.define("student_subjects", student_subject_modal);
  const fee_due_month_wise_table = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);

  try {
    // Step 1: Delete the student subject entry
    const resp = await student_subjects.destroy(
      {
        where: { id },
      },
      { transaction }
    );

    // Step 2: Adjust the fee_due_month_wise table
    try {
      const existingFeeDue = await fee_due_month_wise_table.findOne({
        where: { p_id, is_paid: false },
        transaction,
      });
      if (flag_status) {
        st_promotion_table.update({
          paid_subject: false
        },
          {
            where: { id: p_id },
            transaction,
          })
      }

      if (existingFeeDue) {
        const exemptAmt = parseFloat(exempt_amount || 0);
        const currentPaid = parseFloat(existingFeeDue.paid_subject || 0);
        const currentExempt = parseFloat(existingFeeDue.paid_subject_exempt || 0);

        const updated_paid_subject_amount = Math.max(currentPaid - paid_amount, 0);
        const updated_exempt_subject_amount = Math.max(currentExempt - exemptAmt, 0);



        await fee_due_month_wise_table.update(
          {
            paid_subject: updated_paid_subject_amount,
            paid_subject_exempt: updated_exempt_subject_amount,
          },
          {
            where: { p_id, is_paid: false },
            transaction,
          }
        );
      } else {
        console.log("No unpaid fee_due_month_wise entry found for p_id:", p_id);
      }
    } catch (err) {
      console.error("Error in update paid_subject:", err);
    }


    await transaction.commit();
    return res.send({ status: 1, resp });
  } catch (error) {
    console.log(error);
    logErrorToFile('', 1, req, 'remove_st_paid_subjects_func', error)

    await transaction.rollback();
    return res.send({ status: 0 });
  }
};


// const get_st_pickups_func = async (new_conn, req, res) => {
const get_st_pickups_func = async (new_conn, req, res) => {
  const { transport_type, session_data } = req.body;
  const { session_year } = session_data;

  const pickup_schema = new_conn.define("pickups_table", pickup_modal);
  const transport_schema = new_conn.define("transports_table", transport_modal);
  const routes_schema = new_conn.define("routes_table", routes_modal);
  const staff_schema = new_conn.define("staff", staff_modal);

  // Set up associations
  transport_schema.belongsTo(staff_schema, { foreignKey: "driver" });
  routes_schema.belongsTo(transport_schema, { foreignKey: "vehicle_id" });
  routes_schema.belongsTo(pickup_schema, { foreignKey: "pickup_id" });

  const transport_type_where = transport_type ? { transport_type } : {};

  try {
    // Get all routes with transport and pickup info
    const all_routes = await routes_schema.findAll({
      where: {
        deleted: false,
        session: session_year,
      },
      include: [
        {
          model: transport_schema,
          where: {
            deleted: false,
            ...transport_type_where,
            session: session_year
          },
          attributes: {
            exclude: ["createdAt", "updatedAt"],
          },
          include: [
            {
              model: staff_schema,
              attributes: ["name"],
              where: {
                deleted: false,
                // session: session_year
              },
            },

          ],
        },
        {
          model: pickup_schema,
          where: {
            deleted: false,
            session: session_year
          },
          attributes: {
            exclude: ["createdAt", "updatedAt"],
          },
        },
      ],
      attributes: [
        "id",
        "vehicle_id",
        "pickup_id",
        "two_way_fare",
        "one_way_fare",
        "deleted",
        [
          new_conn.literal(
            "(SELECT COUNT(id) FROM student_transports WHERE vehicle_id = routes_table.vehicle_id)"
          ),
          "seats_taken",
        ],
      ],
      order: [["id", "DESC"]],
    });

    // Group routes by pickup
    // Group routes by pickup
    const grouped = {};

    for (const route of all_routes) {
      const pickup = route.pickups_table;

      if (!grouped[pickup.id]) {
        grouped[pickup.id] = {
          ...pickup.dataValues,
          transports: [],
          routes_tables: [],
        };
      }

      grouped[pickup.id].routes_tables.push({
        id: route.id,
        transports_table: {
          id: route.transports_table.id,
          transport_type: route.transports_table.transport_type,
        },
      });

      grouped[pickup.id].transports.push({
        route_id: route.id, // ✅ Add this line to include route ID
        vehicle_num: route.transports_table.vehicle_num,
        id: route.transports_table.id,
        capacity: route.transports_table.capacity,
        seats_taken: route.dataValues.seats_taken,
        one_way_fare: route.one_way_fare,
        two_way_fare: route.two_way_fare,
        driver_name: route.transports_table.staff?.name || null,
        vehicle_id: route?.vehicle_id,
        pickup_id: route?.pickup_id,
      });
    }


    return res.send(Object.values(grouped));
  } catch (err) {
    console.error("Error in get_pickups_with_transports_func:", err);
    return res.status(500).send({ error: "Server error occurred" });
  }
};

//   const { transport_type } = req.body;
//   const routes_schema = new_conn.define("routes_table", routes_modal);
//   const transport_schema = new_conn.define("transports_table", transport_modal);
//   const pickup_schema = new_conn.define("pickups_table", pickup_modal);
//   const transport_type_where = transport_type ? { transport_type } : {};
//   routes_schema.belongsTo(transport_schema, { foreignKey: "vehicle_id" });
//   pickup_schema.hasMany(routes_schema, { foreignKey: "pickup_id" });
//   transport_schema.hasMany(routes_schema, { foreignKey: "vehicle_id" });

//   const pickups = await pickup_schema.findAll({
//     where: {
//       deleted: false,
//       // ...transport_type_where
//     },
//     include: [
//       {
//         model: routes_schema,
//         attributes: ["id"],
//         include: [
//           {
//             model: transport_schema,
//             where: {
//               deleted: false,
//               // ...transport_type_where,
//             },
//             attributes: ["id", "transport_type"],
//             required: true,
//           },
//         ],
//         required: true,
//       },
//     ],
//     attributes: ["location_name", "distance", "id"],
//   });

//   return res.send({ pickups });
// };
const add_subject_func = async (new_conn, req, res) => {
  const { subject, board_id } = req.body;

  if (!subject) {
    return res.status(400).send({ message: 'Subject name is required' });
  }
  if (new_conn == "admin") {
    const newSubject = await Modal.master_subjects_schema.create({
      subject,
      board_id: board_id || null,
    });;
    return res.status(201).send({ message: 'Subject added successfully', data: newSubject });
  }

  const subject_schema = new_conn.define('master_subjects', master_subjects_modal, {
    timestamps: false
  });

  try {
    // Optional: Check if the subject already existaff (can be made case-insensitive)
    const existing = await subject_schema.findOne({
      where: {
        subject,
        board_id: board_id || null,
      },
    });

    if (existing) {
      return res.status(409).send({ message: 'Subject already existaff' });
    }

    const newSubject = await subject_schema.create({
      subject,
      board_id: board_id || null,
    });

    return res.status(201).send({ message: 'Subject added successfully', data: newSubject });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: 'Server error', error: err.message });
  }
};
const edit_subject_func = async (new_conn, req, res) => {
  const { subject_id, new_subject, board_id } = req.body;

  if (!subject_id || !new_subject) {
    return res.status(400).send({ message: 'subject_id and new_subject are required' });
  }

  try {
    const subject_schema = new_conn === 'admin'
      ? Modal.master_subjects_schema
      : new_conn.define('master_subjects', master_subjects_modal, { timestamps: false });

    const subjectRecord = await subject_schema.findByPk(subject_id);

    if (!subjectRecord) {
      return res.status(404).send({ message: 'Subject not found' });
    }





    subjectRecord.subject = new_subject;
    await subjectRecord.save();

    return res.status(200).send({ message: 'Subject updated successfully', data: subjectRecord });
  } catch (err) {
    console.error('Error editing subject:', err);
    return res.status(500).send({ message: 'Server error', error: err.message });
  }
};
const delete_subject_func = async (new_conn, req, res) => {
  const { subject_id } = req.body;

  if (!subject_id) {
    return res.status(400).send({ message: 'subject_id is required' });
  }

  try {
    const subject_schema = new_conn === 'admin'
      ? Modal.master_subjects_schema
      : new_conn.define('master_subjects', master_subjects_modal, { timestamps: false });

    const deletedCount = await subject_schema.destroy({ where: { id: subject_id } });

    if (deletedCount === 0) {
      return res.status(404).send({ message: 'Subject not found or already deleted' });
    }

    return res.status(200).send({ message: 'Subject deleted successfully' });
  } catch (err) {
    console.error('Error deleting subject:', err);
    return res.status(500).send({ message: 'Server error', error: err.message });
  }
};


const get_master_subject_func = async (new_conn, req, res) => {
  const { board_id } = req.body
  if (new_conn == "admin") {
    const newSubject = await Modal.master_subjects_schema.findAll({
      board_id
    });
    return res.status(201).send({ message: 'Subject added successfully', data: newSubject });
  }

  const subject_schema = new_conn.define('master_subjects', master_subjects_modal, {
    timestamps: false
  });

  try {
    // console.log("req.body",req.body);

    const newSubject = await subject_schema.findAll({
      board_id
    });

    return res.status(201).send({ message: 'Subject added successfully', data: newSubject });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: 'Server error', error: err.message });
  }
};
const get_st_vehicles_func = async (new_conn, req, res) => {
  const { transport_type, pickup_id } = req.body;
  const routes_schema = new_conn.define("routes_table", routes_modal);
  const transport_schema = new_conn.define("transports_table", transport_modal);
  const transport_type_where = transport_type ? { transport_type } : {};
  transport_schema.hasMany(routes_schema, { foreignKey: "vehicle_id" });

  const transports = await transport_schema.findAll({
    where: {
      deleted: false,
      ...transport_type_where,
      // ...transport_type_where
    },
    include: [
      {
        model: routes_schema,
        where: {
          pickup_id: pickup_id,
        },
        attributes: ["id", "one_way_fare", "two_way_fare"],
        required: true,
      },
    ],
    attributes: [
      "vehicle_num",
      "id",
      "capacity",
      [
        new_conn.literal(
          "(SELECT COUNT(id) FROM student_transports WHERE vehicle_id = transports_table.id)"
        ),
        "seats_taken",
      ],
    ],
  });

  return res.send({ transports });
};

const create_student_transport_func = async (new_conn, req, res) => {
  const {
    route_id,
    trip_type,
    charge,
    exemption,
    promotion_id,
    vehicle,
    location_name,
    session_data,
    months,
    start_month
  } = req.body;
  const transaction = await new_conn.transaction();
  const { session_year } = session_data;
  // console.log("session_year", session_year);
  const student_transports = new_conn.define(
    "student_transports",
    student_transport_modal
  );
  const student_promotion_table = new_conn.define(
    "promotion_table",
    promotion_Modal
  );
  const fee_due_month_wise_table = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);

  try {
    const student_transport_data = {
      route_id: route_id,
      trip_type: trip_type,
      exemption,
      charge,
      promotion_id,
      vehicle_id: vehicle,
      pickup_point: location_name,
      session: session_year,
      start_month: start_month
    };

    const resp = await student_transports.create(student_transport_data, {
      transaction,
    });

    const prom_resp = await student_promotion_table.update(
      {
        transport_opt: true,
      },
      {
        where: {
          id: promotion_id,
          // s_reg_no: reg_no,
          // session: '2023-24'
        },
      },
      { transaction }
    );
    // Step 5: Update fee_due_month_wise by adding to existing values
    console.log("months", months);

    const hasValidMonths = Array.isArray(months) && months.some(m => m && m.trim() !== "");

    const monthCondition = hasValidMonths
      ? { [Op.notIn]: months }
      : { [Op.ne]: null }; // all non-null months

    console.log("monthCondition", monthCondition);

    const existingFeeDue = await fee_due_month_wise_table.findOne({
      where: {
        p_id: promotion_id,
        is_paid: false,
        fee_month: monthCondition,
      },
      transaction,
    });

    if (existingFeeDue) {
      const chargeNum = parseFloat(charge || 0);
      const exemptionNum = parseFloat(exemption || 0);

      const total_exempt = (chargeNum * exemptionNum) / 100;

      const currentTransport = parseFloat(existingFeeDue.transport || 0);
      const currentExempt = parseFloat(existingFeeDue.transport_exempt || 0);

      const updated_transport_amount = currentTransport + chargeNum;
      const updated_exempt_amount = currentExempt + total_exempt;

      const hasValidMonths = Array.isArray(months) && months.some(m => m && m.trim() !== "");

      const monthCondition = hasValidMonths
        ? { [Op.notIn]: months }
        : { [Op.ne]: null }; // all non-null months

      await fee_due_month_wise_table.update(
        {
          transport: updated_transport_amount,
          transport_exempt: updated_exempt_amount,
        },
        {
          where: {
            p_id: promotion_id,
            is_paid: false,
            fee_month: monthCondition,
          },
          transaction,
        }
      );
    }



    await transaction.commit();
    return res.send({ status: 1, resp: resp, prom_resp });
  } catch (error) {
    console.log(error);
    logErrorToFile('', 1, req, 'create_student_transport_func', error)

    await transaction.rollback();
    return res.send({ status: 0 });
  }
};

const get_student_transport_details_func = (new_conn, req, res) => {
  const { reg_no, promotion_id, session_data } = req.body;
  const { session_year } = session_data;

  const student_transports = new_conn.define(
    "student_transports",
    student_transport_modal
  );
  const pickup_schema = new_conn.define("pickups_table", pickup_modal);
  const routes_schema = new_conn.define("routes_table", routes_modal);
  const transport_schema = new_conn.define("transports_table", transport_modal);

  // Define associations
  student_transports.belongsTo(routes_schema, { foreignKey: "route_id" });
  routes_schema.belongsTo(pickup_schema, { foreignKey: "pickup_id" });
  routes_schema.belongsTo(transport_schema, { foreignKey: "vehicle_id" });

  // Fetch data with nested includes
  student_transports
    .findAll({
      where: {
        deleted: false,
        session: session_year,
        promotion_id,
      },
      include: [
        {
          model: routes_schema,
          include: [
            {
              model: pickup_schema,
              required: true,
            },
            {
              model: transport_schema,
              required: true,
            },
          ],
          required: true,
        },
      ],
    })
    .then((response) => {
      console.log(response);
      return res.send(response);
    })
    .catch((err) => {
      console.error("Error fetching student transport details:", err);
      return res
        .status(500)
        .send("An error occurred while fetching student transport details.");
    });
};

const create_pickups_func = (new_conn, req, res) => {
  const { location_name, distance, session_data } = req.body;
  const { session_year } = session_data
  const pickup_schema = new_conn.define("pickups_table", pickup_modal);
  pickup_schema
    .create({
      location_name,
      distance,
      session: session_year
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      logErrorToFile('', 1, req, 'create_pickups_func', err)
      console.log(err);
    });
};

const update_pickups_func = (new_conn, req, res) => {
  const { id, location_name, distance } = req.body;
  const pickup_schema = new_conn.define("pickups_table", pickup_modal);
  pickup_schema
    .update(
      {
        location_name,
        distance,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((response) => {
      return res.send({ response });
    })
    .catch((err) => {
      console.log(err);
    });
};

const delete_pickups_func = (new_conn, req, res) => {
  const { id } = req.body;
  const pickup_schema = new_conn.define("pickups_table", pickup_modal);
  pickup_schema
    .update(
      { deleted: true }, // fields to update
      {
        where: { id }, // condition for the update
      }
    )
    .then((response) => {
      return res.send({ response });
    })
    .catch((err) => {
      console.log(err);
    });
};

const get_pickups_func = (new_conn, req, res) => {
  // const { vehicle_num } = req.body;
  const { session_data } = req.body;
  const { session_year } = session_data
  const pickup_schema = new_conn.define("pickups_table", pickup_modal);
  pickup_schema
    .findAll({
      where: {
        deleted: false,
        session: session_year
      },
      attributes: {
        exclude: ["createdAt", "updatedAt"], // Exclude these columns
      },
      order: new_conn.literal("location_name ASC"),
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const create_transports_func = (new_conn, req, res) => {
  const { transport_type, vehicle_num, driver, conductor, gps_id, capacity, session_data } =
    req.body;
  const { session_year } = session_data
  const transport_schema = new_conn.define("transports_table", transport_modal);
  transport_schema
    .create({
      transport_type,
      vehicle_num,
      driver,
      conductor,
      gps_id,
      capacity,
      session: session_year
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      logErrorToFile('', 1, req, 'create_transports_func', err)
      console.log(err);
    });
};

const update_transports_func = (new_conn, req, res) => {
  const {
    id,
    transport_type,
    vehicle_num,
    driver,
    conductor,
    gps_id,
    capacity,
  } = req.body;
  const transport_schema = new_conn.define("transports_table", transport_modal);
  transport_schema
    .update(
      {
        transport_type,
        vehicle_num,
        driver,
        conductor,
        gps_id,
        capacity,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((response) => {
      return res.send({ response });
    })
    .catch((err) => {
      logErrorToFile('', 1, req, 'update_transports_func', err)

      console.log(err);
    });
};

const delete_transports_func = (new_conn, req, res) => {
  const { id } = req.body;
  const transport_schema = new_conn.define("transports_table", transport_modal);
  transport_schema
    .update(
      { deleted: true },
      {
        where: { id },
      }
    )
    .then((response) => {
      return res.send({ response });
    })
    .catch((err) => {
      console.log(err);
      return res.status(500).send({ error: "Something went wrong" });
    });

};

const get_transports_func = (new_conn, req, res) => {
  const { transport_type, session_data } = req.body;
  const { session_year } = session_data
  const transport_schema = new_conn.define("transports_table", transport_modal);
  const staff_schema = new_conn.define("staff", staff_modal);
  transport_schema.belongsTo(staff_schema, { foreignKey: "driver" });
  const transport_type_where = transport_type ? { transport_type } : {};
  transport_schema
    .findAll({
      where: {
        deleted: false,
        session: session_year,
        ...transport_type_where,
      },
      order: new_conn.literal("id DESC"),
      include: [
        {
          model: staff_schema,
          attributes: ["name"], // Assuming 'name' is the column for staff name in staff_schema
        },
      ],
      attributes: {
        exclude: ["createdAt", "updatedAt"], // Exclude these columns
      },
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      return res
        .status(500)
        .send({ error: "An error occurred while fetching transports" });
    });
};

const create_routes_func = (new_conn, req, res) => {
  const { vehicle_id, pickup_id, two_way_fare, one_way_fare, session_data } =
    req.body;
  const { session_year } = session_data;
  const routes_schema = new_conn.define("routes_table", routes_modal);
  routes_schema
    .create({
      vehicle_id,
      pickup_id,
      two_way_fare,
      one_way_fare,
      session: session_year,
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      logErrorToFile('', 1, req, 'create_routes_func', err)
      console.log(err);
    });
};
const update_routes_func = async (new_conn, req, res) => {
  const { id, pickup_id, two_way_fare, one_way_fare, session_data, two_way_fare_changed, one_way_fare_changed } = req.body;
  const { session_year } = session_data;

  const routes_schema = new_conn.define("routes_table", routes_modal);
  const student_transports = new_conn.define("student_transports", student_transport_modal);

  const transaction = await new_conn.transaction();

  try {
    // Update the route record first
    const response = await routes_schema.update(
      {
        pickup_id,
        two_way_fare,
        one_way_fare,
      },
      {
        where: { id },
        transaction
      }
    );

    // If one way fare changed, update relevant students
    if (one_way_fare_changed) {
      await student_transports.update(
        {
          charge: one_way_fare
        },
        {
          where: {
            route_id: id,
            session: session_year,
            trip_type: 1
          },
          transaction
        }
      );
    }

    // If two way fare changed, update relevant students
    if (two_way_fare_changed) {
      await student_transports.update(
        {
          charge: two_way_fare
        },
        {
          where: {
            route_id: id,
            session: session_year,
            trip_type: 2
          },
          transaction
        }
      );
    }

    await transaction.commit();
    return res.send({ success: true, response });

  } catch (err) {
    logErrorToFile('', 1, req, 'update_routes_func', err)

    await transaction.rollback();
    console.error(err);
    return res.status(500).send({ success: false, message: "Update failed" });
  }
};


const delete_routes_func = (new_conn, req, res) => {
  const { id } = req.body;
  const routes_schema = new_conn.define("routes_table", routes_modal);
  routes_schema
    .update({ deleted: true },
      {
        where: { id },
      })
    .then((response) => {
      return res.send({ response });
    })
    .catch((err) => {
      logErrorToFile('', 1, req, 'delete_routes_func', err)

      console.log(err);
    });
};
const get_routes_func = (new_conn, req, res) => {
  const { transport_type, session_data } = req.body;
  const { session_year } = session_data;
  const routes_schema = new_conn.define("routes_table", routes_modal);
  const transport_schema = new_conn.define("transports_table", transport_modal);
  const pickup_schema = new_conn.define("pickups_table", pickup_modal);
  const staff_schema = new_conn.define("staff", staff_modal);

  // Define associations
  transport_schema.belongsTo(staff_schema, { foreignKey: "driver" });
  routes_schema.belongsTo(transport_schema, { foreignKey: "vehicle_id" });
  routes_schema.belongsTo(pickup_schema, { foreignKey: "pickup_id" });

  // Construct where condition based on transport_type
  const transport_type_where = transport_type ? { transport_type } : {};

  // Query the routes_schema with associations
  routes_schema
    .findAll({
      where: {
        deleted: false,
        session: session_year,
        ...transport_type_where,
      },
      include: [
        {
          model: transport_schema,
          where: {
            session: session_year,
          },
          attributes: {
            exclude: ["createdAt", "updatedAt"], // Exclude these columns
          },
          include: [
            {
              model: staff_schema,
              attributes: ["name"],
            },
          ],
        },
        {
          model: pickup_schema,
          attributes: {
            exclude: ["createdAt", "updatedAt"], // Exclude these columns
          },

        },
      ],
      attributes: [
        "id",
        "vehicle_id",
        "pickup_id",
        "two_way_fare",
        "one_way_fare",
        "deleted",
        [
          new_conn.literal(
            "(SELECT COUNT(id) FROM student_transports WHERE vehicle_id = transports_table.id)"
          ),
          "seats_taken",
        ],
      ],
      // order: new_conn.literal("id DESC"),

    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      return res
        .status(500)
        .send({ error: "An error occurred while fetching data" });
    });
};

// const insert_student_fee_exemption_func = async (new_conn, req, res) => {
//   const { exemptions, promotion_id, exemp_id, exempt_amount } = req.body;
//   const transaction = await new_conn.transaction();
//   const exemption_table = new_conn.define("fee_exemption", fee_exemption_modal);
//   const promotion_table = new_conn.define("promotion_table", promotion_Modal);
//   const fee_due_month_wise_table = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);

//   try {
//     // Step 1: Insert exemptions into the fee_exemption table
//     const response = await exemption_table.bulkCreate(exemptions, {
//       transaction,
//     });

//     // Step 2: Update the exempted flag in the promotion_table
//     await promotion_table.update(
//       { exempted: true },
//       { where: { id: promotion_id }, transaction }
//     );

//     // Step 3: Update the exempt_reason in the promotion_table
//     if (exemp_id) {
//       const updateResult = await promotion_table.update(
//         { exempt_reason: exemp_id },
//         { where: { id: promotion_id }, transaction }
//       );

//       if (updateResult[0] === 0) {
//         throw new Error("Failed to update exempt_reason. Record not found.");
//       }
//     }
//     // Step 5: Update fee_due_month_wise by adding to existing values
//     const existingFeeDue = await fee_due_month_wise_table.findOne({
//       where: { p_id: promotion_id, is_paid: false },
//       transaction,
//     });


//     const monthWiseExemptions = {};

//     exemptions.forEach((item) => {
//       const exemptionPercent = parseFloat(item.exemption);
//       const exemptionAmount = (item.amount * exemptionPercent) / 100;
//       item.fee_month.forEach(({ month }) => {
//         if (!monthWiseExemptions[month]) {
//           monthWiseExemptions[month] = 0;
//         }
//         monthWiseExemptions[month] += exemptionAmount;
//       });
//     });

//     if (existingFeeDue && exempt_amount && monthWiseExemptions) {
//       try {
//         for (const [monthStr, exemptAmount] of Object.entries(monthWiseExemptions)) {
//           const month = parseInt(monthStr);

//           // Find the existing record
//           const record = await fee_due_month_wise_table.findOne({
//             where: {
//               p_id: p_id,
//               is_paid: false,
//               fee_month: month,
//             },
//           });

//           if (record) {
//             const currentExempt = parseFloat(record.exempt || 0);
//             const newExempt = currentExempt + exemptAmount;

//             await fee_due_month_wise_table.update(
//               { exempt: newExempt },
//               {
//                 where: {
//                   id: record.id,
//                 },
//               }
//             );
//           }
//         }

//         console.log("✅ Exemption values added successfully.");
//       } catch (err) {
//         console.error("❌ Error updating exemptions:", err);
//       }
//     }

//     // Commit the transaction if all operations succeed
//     await transaction.commit();
//     return res.send({ status: 1, response });
//   } catch (err) {
//     // Rollback the transaction on error
//     await transaction.rollback();
//     console.log(err);
//     return res.send({
//       status: 0,
//       message: "Error occurred while processing the request.",
//       error: err.message,
//     });
//   }
// };

const insert_student_fee_exemption_func = async (new_conn, req, res) => {
  const { exemptions, promotion_id, exemp_id, exempt_amount } = req.body;
  const transaction = await new_conn.transaction();
  const exemption_table = new_conn.define("fee_exemption", fee_exemption_modal);
  const promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const fee_due_month_wise_table = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);

  try {
    // 1. Insert into fee_exemption
    const response = await exemption_table.bulkCreate(exemptions, { transaction });

    // 2. Update exempted flag
    await promotion_table.update(
      { exempted: true },
      { where: { id: promotion_id }, transaction }
    );

    // 3. Update exempt_reason if present
    if (exemp_id) {
      const updateResult = await promotion_table.update(
        { exempt_reason: exemp_id },
        { where: { id: promotion_id }, transaction }
      );
      if (updateResult[0] === 0) {
        throw new Error("Failed to update exempt_reason. Record not found.");
      }
    }

    // // 4. Prepare month-wise exemption calculation
    // const monthWiseExemptions = {};

    // for (const item of exemptions) {
    //   const exemptionPercent = parseFloat(item.exemption);
    //   const exemptionAmount = (parseFloat(item.amount) * exemptionPercent) / 100;

    //   for (const { month } of item.fee_month) {
    //     if (!monthWiseExemptions[month]) {
    //       monthWiseExemptions[month] = 0;
    //     }
    //     monthWiseExemptions[month] += exemptionAmount;
    //   }
    // }

    // const updateTargets = [];

    // for (const [monthStr, exemptAmount] of Object.entries(monthWiseExemptions)) {
    //   const month = parseInt(monthStr);

    //   const record = await fee_due_month_wise_table.findOne({
    //     where: {
    //       p_id: promotion_id,
    //       is_paid: false,
    //       fee_month: month,
    //     },
    //     transaction,
    //   });

    //   if (record) {
    //     const currentExempt = parseFloat(record.exempt || 0);
    //     const newExempt = currentExempt + exemptAmount;

    //     updateTargets.push({ id: record.id, newExempt });
    //   }
    // }
    // 4. Prepare month-wise exemption calculation
    const monthWiseExemptions = {};

    for (const item of exemptions) {
      const exemptionPercent = parseFloat(item.exemption);
      const exemptionAmount = (parseFloat(item.amount) * exemptionPercent) / 100;

      for (const { month } of item.fee_month) {
        if (!monthWiseExemptions[month]) {
          monthWiseExemptions[month] = 0;
        }
        monthWiseExemptions[month] += exemptionAmount;
      }
    }

    // Collect all months we need in one array
    const monthsNeeded = Object.keys(monthWiseExemptions).map((m) => parseInt(m));

    // Fetch all records for these months in a single query
    const records = await fee_due_month_wise_table.findAll({
      where: {
        p_id: promotion_id,
        is_paid: false,
        fee_month: monthsNeeded,
      },
      transaction,
    });

    // Prepare updates
    const updateTargets = [];

    for (const record of records) {
      const month = record.fee_month;
      const exemptAmount = monthWiseExemptions[month];

      if (exemptAmount) {
        const currentExempt = parseFloat(record.exempt || 0);
        const newExempt = currentExempt + exemptAmount;

        updateTargets.push({ id: record.id, newExempt });
      }
    }

    if (updateTargets.length > 0) {
      const ids = updateTargets.map((r) => r.id);
      const caseStatements = updateTargets.map(
        (r) => `WHEN ${r.id} THEN ${r.newExempt}`
      );

      const rawQuery = `
    UPDATE fee_due_month_wises
    SET exempt = CASE id
      ${caseStatements.join('\n')}
    END
    WHERE id IN (${ids.join(',')})
  `;

      await new_conn.query(rawQuery, { transaction });
    }

    await transaction.commit();
    return res.send({ status: 1, response });
  } catch (err) {
    await transaction.rollback();
    console.error("❌ Transaction failed:", err);
    logErrorToFile('', 1, req, 'insert_student_fee_exemption_func', err)
    return res.send({
      status: 0,
      message: "Error occurred while processing the request.",
      error: err.message,
    });
  }
};

// const delete_student_fee_exemption_func = async (new_conn, req, res) => {
//   const { id, promotion_id, status, exempt_amount, fee_month } = req.body;

//   const exemption_table = new_conn.define("fee_exemption", fee_exemption_modal);
//   const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
//   const fee_due_month_wise_table = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);

//   const transaction = await new_conn.transaction();

//   try {
//     // Step 1: Update promotion_table exempted status
//     const promotionResponse = await Promotion_table.update(
//       {
//         exempted: status,
//       },
//       {
//         where: { s_reg_no: promotion_id },
//         transaction,
//       }
//     );

//     // Step 2: Update fee_due_month_wise exempt column
//     const existingFeeDue = await fee_due_month_wise_table.findOne({
//       where: { p_id: promotion_id, is_paid: false, },
//       transaction,
//     });

//     if (existingFeeDue) {
//       const updatedExempt = Math.max(0, existingFeeDue?.exempt - parseFloat(exempt_amount || 0));

//       await fee_due_month_wise_table.update(
//         { exempt: updatedExempt },
//         {
//           where: {
//             p_id: promotion_id,
//             is_paid: false,
//             fee_month: { [Op.in]: fee_month },
//           },
//           transaction,
//         }
//       );
//     }

//     // Step 3: Delete exemption entry
//     let exemptionResponse;
//     if (status === true) {
//       exemptionResponse = await exemption_table.destroy({
//         where: { id },
//         transaction,
//       });
//     } else {
//       exemptionResponse = await exemption_table.destroy({
//         where: { promotion_id },
//         transaction,
//       });
//     }

//     await transaction.commit();

//     return res.send({
//       promotionResponse,
//       exemptionResponse,
//       message: "Student fee exemption updated and deleted successfully.",
//     });
//   } catch (err) {
//     await transaction.rollback();
//     console.error("Error in delete_student_fee_exemption_func:", err);
//     return res.status(500).send("An error occurred while deleting the student fee exemption.");
//   }
// };
const delete_student_fee_exemption_func = async (new_conn, req, res) => {
  const { id, promotion_id, status, exempt_amount, fee_month } = req.body;

  const exemption_table = new_conn.define("fee_exemption", fee_exemption_modal);
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const fee_due_month_wise_table = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);

  const transaction = await new_conn.transaction();

  try {

    // ✅ Step 1: Update promotion_table exempted status
    await Promotion_table.update(
      { exempted: status },
      {
        where: { id: promotion_id },
        transaction,
      }
    );
    console.log("✅ Updated promotion_table: exempted =", !!status);

    // ✅ Step 2: Fetch unpaid due records for specified months
    const feeDueRecords = await fee_due_month_wise_table.findAll({
      where: {
        p_id: promotion_id,
        is_paid: false,
        fee_month: { [Op.in]: fee_month },
      },
      order: [["fee_month", "ASC"]],
      transaction,
    });

    console.log("📋 Found fee_due_month_wise records:", feeDueRecords.length);

    // ✅ Step 3: Determine shared amount
    const isMonthWiseObject = typeof exempt_amount === "object" && exempt_amount !== null;
    let sharedAmountPerMonth = 0;

    if (!isMonthWiseObject && typeof exempt_amount === "number") {
      sharedAmountPerMonth = parseFloat(exempt_amount);
    }

    // ✅ Step 4: Update each record and build update summary
    const updateLogs = [];

    // for (const record of feeDueRecords) {
    //   const month = record.fee_month;
    //   const originalExempt = parseFloat(record.exempt || 0);

    //   const deductAmount = isMonthWiseObject
    //     ? parseFloat(exempt_amount[month] || 0)
    //     : sharedAmountPerMonth;

    //   const newExempt = Math.max(0, originalExempt - deductAmount);

    //   await fee_due_month_wise_table.update(
    //     { exempt: newExempt },
    //     {
    //       where: { id: record.id },
    //       transaction,
    //     }
    //   );

    //   updateLogs.push({
    //     record_id: record.id,
    //     fee_month: month,
    //     old_exempt: originalExempt,
    //     deduct: deductAmount,
    //     new_exempt: newExempt,
    //   });
    // }
    if (feeDueRecords.length > 0) {
      const ids = [];
      const caseStatements = [];

      for (const record of feeDueRecords) {
        const id = record.id;
        const month = record.fee_month;
        const originalExempt = parseFloat(record.exempt || 0);

        const deductAmount = isMonthWiseObject
          ? parseFloat(exempt_amount[month] || 0)
          : sharedAmountPerMonth;

        const newExempt = Math.max(0, originalExempt - deductAmount);

        updateLogs.push({
          record_id: id,
          fee_month: month,
          old_exempt: originalExempt,
          deduct: deductAmount,
          new_exempt: newExempt,
        });

        ids.push(id);
        caseStatements.push(`WHEN ${id} THEN ${newExempt}`);
      }

      const rawQuery = `
    UPDATE fee_due_month_wises
    SET exempt = CASE id
      ${caseStatements.join('\n')}
    END
    WHERE id IN (${ids.join(',')})
  `;

      await new_conn.query(rawQuery, { transaction });
    }


    // ✅ Step 5: Log updated records
    console.log("📦 Updated Records Summary:");
    console.table(updateLogs);

    // ✅ Step 6: Delete exemption record(s)
    if (status === true) {
      await exemption_table.destroy({
        where: { id },
        transaction,
      });
      console.log("🗑️ Deleted exemption record with id =", id);
    } else {
      await exemption_table.destroy({
        where: { promotion_id },
        transaction,
      });
      console.log("🗑️ Deleted all exemption records with promotion_id =", promotion_id);
    }

    await transaction.commit();

    return res.send({
      message: "✅ Exemption updates and deletions successfully completed.",
      updateLogs,
    });
  } catch (err) {
    await transaction.rollback();
    console.error("❌ Error in delete_student_fee_exemption_func:", err);
    logErrorToFile('', 1, req, 'delete_student_fee_exemption_func', err)

    return res.status(500).send({
      error: err?.message || err,
      message: "An error occurred during exemption deletion.",
    });
  }
};





const get_class_headers_func = (new_conn, req, res) => {
  const { class_id } = req.body;
  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);

  exemption_table
    .create({
      reg_no,
      fee_header,
      exemption,
      exempted_by,
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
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

const update_student_transport_func = async (new_conn, req, res) => {
  const {
    id,
    route_id,
    trip_type,
    charge,
    exemption,
    vehicle,
    location_name,
    promotion_id,
    months,
    start_month
  } = req.body;
  const transaction = await new_conn.transaction();
  const student_transports = new_conn.define(
    "student_transports",
    student_transport_modal
  );
  try {
    const student_transport_data = {
      route_id: route_id,
      charge,
      trip_type: trip_type,
      exemption,
      vehicle_id: vehicle,
      pickup_point: location_name,
      start_month: start_month
    };

    // const resp = await student_transports.update(
    //   student_transport_data,
    //   {
    //     where: {
    //       id,
    //     },
    //   },
    //   { transaction }
    // );
    const [rowsUpdated, updatedRows] = await student_transports.update(
      student_transport_data,
      {
        where: { id },
        returning: true,  // this gives back the updated rows
        transaction,
      }
    );

    // return res.send({
    //   status: 1,
    //   updated: updatedRows[0] || null,
    // });

    const fee_due_month_wise_table = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);


    const exemptAmount = (charge * exemption) / 100;

    // await fee_due_month_wise_table.update(
    //   {
    //     transport_exempt: parseInt(exemptAmount),
    //     transport: charge,
    //   },
    //   {
    //     where: {
    //       p_id: promotion_id,
    //       is_paid: false,
    //       fee_month: {
    //         [Op.notIn]: months,
    //       },
    //     },
    //     transaction,
    //   }
    // );
    const whereClause = {
      p_id: promotion_id,
      is_paid: false,
    };

    if (Array.isArray(months) && months.length > 0) {
      whereClause.fee_month = { [Op.notIn]: months };
    }

    await fee_due_month_wise_table.update(
      {
        transport_exempt: parseInt(exemptAmount),
        transport: charge,
      },
      {
        where: whereClause,
        transaction,
      }
    );

    await transaction.commit();
    return res.send({ status: 1, resp: updatedRows[0] });
  } catch (error) {
    logErrorToFile('', '1', req, 'update_student_transport_func', error)
    await transaction.rollback();
    return res.send({ status: 0 });
  }
};

// const delete_student_transport_func = async (new_conn, req, res) => {
//   const { id } = req.body;
//   const transaction = await new_conn.transaction();
//   const student_transports = new_conn.define(
//     "student_transports",
//     student_transport_modal
//   );
//   try {
//     const student_transport_data = {
//       deleted: true,
//     };
// const resp = await student_transports.update(
//   student_transport_data,
//   {
//     where: {
//       id,
//     },
//   },
//   { transaction }
// );
//     await transaction.commit();
//     return res.send({ status: 1, resp: resp });
//   } catch (error) {
//     await transaction.rollback();
//     return res.send({ status: 0 });
//   }
// };
const delete_student_transport_func = async (new_conn, req, res) => {
  const { id, st_id, exempt_amount } = req.body;
  const transaction = await new_conn.transaction();
  const student_transports = new_conn.define(
    "student_transports",
    student_transport_modal
  );
  const promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const fee_due_month_wise_table = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);

  try {
    const resp = await student_transports.destroy({
      where: { id },
      transaction, // Pass the transaction here
    });

    const resp2 = await promotion_table.update(
      { transport_opt: false },
      {
        where: {
          id: st_id,
        },
      },
      { transaction }
    );
    const existingFeeDue = await fee_due_month_wise_table.findOne({
      where: { p_id: st_id },
      transaction,
    });
    // const updated_exempt_amount = Number(existingFeeDue?.exempt || 0) - Number(exempt_amount || 0);

    await fee_due_month_wise_table.update(
      {
        transport_exempt: 0,
        transport: 0,
      },
      {
        where: {
          p_id: st_id,
          is_paid: false,
        },
        transaction,
      }
    );

    await transaction.commit();
    return res.send({ status: 1, resp: resp });
  } catch (error) {
    await transaction.rollback();
    return res.send({ status: 0, error: error.message });
  }
};

const get_count_installment_no_func = async (new_conn, req, res) => {
  const { class_id, session_data, promotion } = req.body;
  const { session_year } = session_data;

  const next_year = parseInt(session_year.split("-")[0]) + 1;
  const next_year_1 = parseInt(session_year.split("-")[1]) + 1;
  const next_session_year = next_year + "-" + next_year_1;

  const FeeInstallment = new_conn.define("fee_installment", fee_installments_modal);
  const Class = new_conn.define("m_classes", m_classes_modal);

  try {
    let effective_class_id = class_id;

    if (promotion) {
      const nextClass = await Class.findOne({
        where: {
          m_class_id: class_id,
          session_year: next_session_year,
        },
      });

      if (nextClass) {
        effective_class_id = nextClass.id; // or `nextClass.class_id` depending on your schema
      } else {
        return res.status(404).send({ message: "Promoted class not found." });
      }
    }

    const result = await FeeInstallment.findAndCountAll({
      where: {
        deleted: false,
        class_id: effective_class_id,
        session: promotion ? next_session_year : session_year,
      },
      order: new_conn.literal("id ASC"),
      attributes: {
        exclude: ["createdAt", "updatedAt"],
      },
    });

    return res.send(result);

  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: "Internal Server Error" });
  }
};


// const get_student_fee_history_func = (new_conn, req, res) => {
//   const { p_id, class_id, session_data } = req.body;
//   const { session_year } = session_data;

//   const sql = `
//                 SELECT tt.*, tt.id AS tt_id, fi.id AS fi_id
//                 FROM transaction_tables tt
//                 LEFT JOIN fee_installments fi
//                 ON fi.installment_no = ANY (string_to_array(tt.installments, ',')::int[])
//                 AND fi.session = :session_year
//                 WHERE tt.p_id = :p_id
//                 ORDER BY tt.id;
//             `;

//   new_conn
//     .query(sql, {
//       replacements: { session_year: session_year, p_id: p_id },
//       type: new_conn.QueryTypes.SELECT,
//     })
//     .then((results) => {
//       return res.send(results);
//     })
//     .catch((err) => {
//       console.error(err);
//     });
// };

const get_student_fee_history_func = (new_conn, req, res) => {
  const { p_id, session_data } = req.body;
  const { session_year } = session_data;

  // const sql = `
  //   SELECT DISTINCT ON (tt.id) 
  //       tt.id, 
  //       tt.rct_id, 
  //       tt.p_id, 
  //       tt.paid_amt, 
  //       tt.amt_due, 
  //       tt.rebate, 
  //       tt.exemption_amt, 
  //       tt.installments, 
  //       tt.installment_months, 
  //       tt.collection_exec_id, 
  //       tt.session, 
  //       tt.txn_no, 
  //       tt.balance, 
  //       tt.cancel_status, 
  //       tt.txn_date, 
  //       tt.fee_remark, 
  //       tt.pay_mode, 
  //       tt.cancelled_by_id, 
  //       tt.cancel_remark, 
  //       tt.cancel_date
  //   FROM transaction_tables tt
  //   LEFT JOIN fee_installments fi
  //   ON fi.installment_no = ANY (string_to_array(tt.installments, ',')::int[])
  //   AND fi.session = :session_year
  //   WHERE tt.p_id = :p_id
  //   ORDER BY tt.id DESC;
  // `;
  const sql = `
    SELECT
    tt.id, tt.rct_id, tt.p_id, tt.paid_amt, tt.amt_due, tt.rebate, tt.exemption_amt,
    tt.installments, tt.installment_months, tt.session, tt.txn_no, tt.balance,
    tt.cancel_status, tt.txn_date
FROM transaction_tables tt
WHERE tt.session = :session_year and tt.p_id = :p_id
ORDER BY tt.id DESC;
  `;

  new_conn
    .query(sql, {
      replacements: { session_year, p_id },
      type: new_conn.QueryTypes.SELECT,
    })
    .then((results) => {
      return res.send(results);
    })
    .catch((err) => {
      console.error(err);
      return res
        .status(500)
        .send({ message: "Error fetching student fee history" });
    });
};

const get_student_profile_func = (new_conn, req, res) => {
  const { reg_no, session_data } = req.body;
  const { session_year } = session_data
  const student_table = new_conn.define("students", student_modal);
  const m_classes = new_conn.define("m_classes", m_school_classes_modal);
  const section_schema = new_conn.define("class_sections_table", section_Modal);
  const promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const st_documents_schema = new_conn.define(
    "student_documents",
    student_documents_modal
  );

  student_table.belongsTo(promotion_table, {
    foreignKey: "id",
    targetKey: "s_reg_no",
  });
  student_table.hasMany(st_documents_schema, { foreignKey: "reg_no" });
  promotion_table.belongsTo(m_classes, { foreignKey: "class_id" });
  promotion_table.belongsTo(section_schema, { foreignKey: "section_id" });

  student_table
    .findAll({
      where: {
        id: reg_no,
        deleted: false,
      },
      // attributes: ['reg_no', 'name', 'father_name','profile_pic','doa'],
      attributes: {
        exclude: [
          "password",
          "createdAt",
          "updatedAt",
          "temp_password",
          "fcm_id",
          "device_token",
        ],
      },
      include: [
        {
          model: promotion_table,
          attributes: ["class_id", "class_name", "section_id", "section_name", "session"],
          where: {
            session: session_year,
          },
          include: [
            {
              model: m_classes,
              attributes: ["class_name"],
            },
            {
              model: section_schema,
              attributes: ["section"],
            },
          ],
        },
        {
          model: st_documents_schema,
          attributes: ["type", "doc_file"],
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

const add_fine_func = (new_conn, req, res) => {
  const { reg_no, purpose, amount, description } = req.body;
  const fine_table = new_conn.define("fine_table", fine_modal);
  fine_table
    .create({
      reg_no,
      purpose,
      amount,
      description,
    })
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const update_fine_func = (new_conn, req, res) => {
  const { id, amount } = req.body;
  const fine_table = new_conn.define("fine_table", fine_modal);
  fine_table
    .update(
      {
        amount,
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

const get_fee_structure_func = (new_conn, req, res) => {
  const { class_id, session_data } = req.body;
  const { session_year } = session_data;
  let sql =
    `select fh.fee_header,mf.amount,mfm.month from m_fees mf inner join m_fee_months mfm on mfm.fee_id = mf.id
inner join fee_headers fh on fh.id = mf.fee_head where mf.class_id = ` +
    class_id +
    ` and mf.session = '` +
    session_year +
    `'`;
  new_conn
    .query(sql)
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const add_late_fee_fine_func = (new_conn, req, res) => {
  const late_fine_modal = new_conn.define("fine_late_fee", fine_late_modal);
  const { deposite_date, fine_per_day, max_limit, fine_status } = req.body;
  late_fine_modal
    .create({
      deposite_date,
      fine_per_day,
      fine_status,
      max_limit,
    })
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const update_late_fee_fine_func = (new_conn, req, res) => {
  const late_fine_modal = new_conn.define("fine_late_fee", fine_late_modal);
  const { id, deposite_date, fine_per_day, max_limit, fine_status } = req.body;
  late_fine_modal
    .update(
      {
        deposite_date,
        fine_per_day,
        max_limit,
        fine_status,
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
const get_late_fee_fine_func = (new_conn, req, res) => {
  const late_fine_modal = new_conn.define("fine_late_fee", fine_late_modal);
  late_fine_modal
    .findAll({
      // where: {
      //     fine_status: true
      // }
    })
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};
const fee_exemption_student_list_func = async (new_conn, req, res) => {
  const {
    session_data,
    search_query = "",
    class_id = [],
    limit = 10,
    offset = 0,
  } = req.body;

  const lower_search_query = search_query.toLowerCase();

  const class_id_list = class_id.map((id) => `'${id}'`).join(", ");

  const limitClause = limit && limit > 0 ? `LIMIT ${limit} OFFSET ${offset}` : "";


  let baseSql = `
    SELECT 
      concat(s.st_id, ' / ', s.scholar_no) as regno,
      s.scholar_no,
      s.id,
      s.name,
      s.father_name,
      pt.class_id,
      pt.exempt_reason,
     UPPER(
  CONCAT(
    REPLACE(
      REPLACE(
        REPLACE(LOWER(pt.class_name), 'science', 'SCI.'),
        'commerce', 'COM.'
      ),
      'humanities', 'HUM.'
    ),
    ' / ',
    pt.section_name
  )
) AS class_name

,
      array_to_string(
        array_agg(
          concat(
            (SELECT fee_header FROM fee_headers WHERE id = fe.fee_header_id), 
            ' - ', fe.exemption, '%'
          )
        ), ', '
      ) AS exemptions,
      eo.option as exempt_options,
      COUNT(*) OVER() AS total_count
    FROM fee_exemptions fe
    INNER JOIN promotion_tables pt ON fe.promotion_id = pt.id
    INNER JOIN students s ON pt.s_reg_no = s.id
    LEFT JOIN exempt_options eo ON eo.id = pt.exempt_reason
    WHERE pt.session = '${session_data.session_year}'
      ${search_query ? `
        AND (
          lower(concat(s.st_id, ' / ', s.scholar_no)) LIKE '%${lower_search_query}%'
          OR lower(s.name) LIKE '%${lower_search_query}%'
          OR lower(s.father_name) LIKE '%${lower_search_query}%'
        )` : ''}
      ${class_id.length > 0 ? `AND pt.class_id IN (${class_id_list})` : ''}
    GROUP BY s.id, s.st_id, s.scholar_no, s.name, s.father_name, pt.class_id, 
             pt.exempt_reason, pt.class_name, pt.section_name, eo.option 
    ORDER BY pt.class_id, s.name 
    ${limitClause};
  `;

  try {
    console.log(baseSql);

    const [results] = await new_conn.query(baseSql);
    const totalCount = results[0]?.total_count || 0;

    return res.send({
      status: 1,
      data: results,
      total_count: totalCount,
    });
  } catch (err) {
    console.log(err);
    return res.send({ status: 0 });
  }
};


// const fee_exemption_student_list_func = async (new_conn, req, res) => {
//   try {
//     const {
//       session_data,
//       search_query = "",
//       class_id = [],
//       limit = 10,
//       offset = 0,
//     } = req.body;

//     if (!session_data?.session_year) {
//       return res.send({ status: 0, error: "Missing session_year" });
//     }

//     const lower_search_query = search_query.toLowerCase();

//     const classFilter = class_id.length > 0 
//       ? `AND pt.class_id IN (${class_id.map(() => "?").join(", ")})`
//       : "";

//     const applyLimit = limit > 0;
//     const limitClause = applyLimit ? "LIMIT ? OFFSET ?" : "";

//     let baseSql = `
//       SELECT 
//         concat(s.st_id, ' / ', s.scholar_no) as regno,
//         s.scholar_no,
//         s.id,
//         s.name,
//         s.father_name,
//         pt.class_id,
//         pt.exempt_reason,
//         UPPER(
//           CONCAT(
//             REPLACE(
//               REPLACE(
//                 REPLACE(LOWER(pt.class_name), 'science', 'SCI.'),
//                 'commerce', 'COM.'
//               ),
//               'humanities', 'HUM.'
//             ),
//             ' / ',
//             pt.section_name
//           )
//         ) AS class_name,
//         array_to_string(
//           array_agg(
//             concat(
//               (SELECT fee_header FROM fee_headers WHERE id = fe.fee_header_id), 
//               ' - ', fe.exemption, '%'
//             )
//           ), ', '
//         ) AS exemptions,
//         eo.option as exempt_options,
//         COUNT(*) OVER() AS total_count
//       FROM fee_exemptions fe
//       INNER JOIN promotion_tables pt ON fe.promotion_id = pt.id
//       INNER JOIN students s ON pt.s_reg_no = s.id
//       LEFT JOIN exempt_options eo ON eo.id = pt.exempt_reason
//       WHERE pt.session = ?
//       ${search_query ? `
//         AND (
//           lower(concat(s.st_id, ' / ', s.scholar_no)) LIKE ?
//           OR lower(s.name) LIKE ?
//           OR lower(s.father_name) LIKE ?
//         )` : ''}
//       ${classFilter}
//       GROUP BY s.id, s.st_id, s.scholar_no, s.name, s.father_name, pt.class_id, 
//                pt.exempt_reason, pt.class_name, pt.section_name, eo.option 
//       ORDER BY pt.class_id, s.name 
//       ${limitClause};
//     `;
//     const queryParams = [session_data.session_year];

//     if (search_query) {
//       const like = `%${lower_search_query}%`;
//       queryParams.push(like, like, like);
//     }

//     if (class_id.length > 0) {
//       queryParams.push(...class_id);
//     }

//     if (applyLimit) {
//       queryParams.push(limit, offset);
//     }

//     console.log("Running SQL:", baseSql);
//     console.log("Params:", queryParams);

//     const [results] = await new_conn.query(baseSql, queryParams);
//     const totalCount = results[0]?.total_count || 0;

//     return res.send({
//       status: 1,
//       data: results,
//       total_count: totalCount,
//     });

//   } catch (err) {
//     console.error("Error in fee_exemption_student_list_func:", err.message);
//     return res.send({ status: 0, error: err.message });
//   }
// };


const Transport_Opted_Student_Listfunc = async (new_conn, req, res) => {
  const {
    session_data,
    search_query = "",
    class_id = [],
    routes = [],
    limit = 10,
    offset = 0,
    route_flag = false,
  } = req.body;

  const lower_search_query = search_query.toLowerCase().trim();
  const hasSearch = lower_search_query.length > 0;
  const hasClassFilter = Array.isArray(class_id) && class_id.length > 0;
  const hasRouteFilter = Array.isArray(routes) && routes.length > 0;

  const whereClauses = [`pt.session = ? and pt.status =1 and pt.deleted=false and st.deleted= false`];
  const replacements = [session_data.session_year];

  if (hasSearch) {
    whereClauses.push(`(
      LOWER(CONCAT(s.st_id, ' / ', s.scholar_no)) LIKE ? OR
      LOWER(s.name) LIKE ? OR
      LOWER(s.father_name) LIKE ? OR
      LOWER(tt.vehicle_num) LIKE ? OR
      LOWER(st.pickup_point) LIKE ?
    )`);
    const likeValue = `%${lower_search_query}%`;
    replacements.push(likeValue, likeValue, likeValue, likeValue, likeValue);
  }

  if (hasClassFilter) {
    whereClauses.push(`pt.class_id IN (${class_id.map(() => '?').join(',')})`);
    replacements.push(...class_id);
  }

  if (hasRouteFilter) {
    whereClauses.push(`rt.pickup_id IN (${routes.map(() => '?').join(',')})`);
    replacements.push(...routes);
  }

  const whereClause = whereClauses.length ? `WHERE ${whereClauses.join(' AND ')}` : '';

  const limitClause = limit && limit > 0 ? `LIMIT ? OFFSET ?` : "";

  const finalQuery = `
    SELECT
      CONCAT(
  REGEXP_REPLACE(SPLIT_PART(s.st_id, '-', 2), '^0+', ''),
  ' / ',
  s.scholar_no
) AS regno
,
      s.name,
      s.father_name,
      UPPER(
  CONCAT(
    REPLACE(
      REPLACE(
        REPLACE(LOWER(pt.class_name), 'science', 'SCI.'),
        'commerce', 'COM.'
      ),
      'humanities', 'HUM.'
    ),
    ' / ',
    pt.section_name
  )
) AS class_name
,
  CONCAT(st.pickup_point, ' (', COALESCE(st.exemption, 0), '%)') AS location,
      st.pickup_point,
      st.start_month,
      tt.vehicle_num,
       round((st.charge - ((st.charge * COALESCE(st.exemption, 0)) / 100.0)),2) AS net_amount,
      COUNT(st.id) OVER() AS total_count,
      rt.pickup_id
    FROM student_transports st
    INNER JOIN promotion_tables pt ON st.promotion_id = pt.id
    INNER JOIN students s ON pt.s_reg_no = s.id
   INNER JOIN routes_tables rt on st.route_id = rt.id
    INNER JOIN transports_tables tt ON tt.id = st.vehicle_id
    
    ${whereClause}
    ORDER BY pt.class_id, s.name
 ${limitClause};  `;

  try {
    const rows = await new_conn.query(finalQuery, {
      replacements: [...replacements, limit, offset],
      type: new_conn.QueryTypes.SELECT,
    });

    const total_count = rows[0]?.total_count || 0;

    let routeData = [];

    if (route_flag) {
      const pickup_schema = new_conn.define("pickups_table", pickup_modal);
      const pickupResponse = await pickup_schema.findAll({
        where: { deleted: false, session: session_data.session_year },
        attributes: { exclude: ["createdAt", "updatedAt", "session", "deleted", "status", "distance"] },
        order: [["id", "DESC"]],
      });

      routeData = pickupResponse.map((pickup) => pickup.dataValues);
    }

    return res.send({
      status: 1,
      data: rows,
      total_count,
      route_data: route_flag ? routeData : [],
    });
  } catch (err) {
    console.error(err);
    return res.send({ status: 0 });
  }
};



const Fee_Balance_Report_func = async (new_conn, req, res) => {
  const {
    session_data,
    search_query = "",
    class_id = [],
    start_date,
    end_date,
    limit = 10,
    offset = 0,
  } = req.body;

  const formatDate = (dateStr) => {
    return dateStr?.slice(0, 10);
  };

  // Base query
  let dataSql = `
    SELECT 
      CONCAT(s.st_id, ' / ', s.scholar_no) AS regno,
      s.scholar_no,
      s.id,
      tt.id as reciept_id,
      s.name,
      s.father_name,
      CONCAT(pt.class_name, ' / ', pt.section_name) AS class_name,
      tt.rct_id AS reciept_no,
      psi.fee_balance,
      (CURRENT_DATE - TO_DATE(TO_CHAR(psi.last_paid, 'yyyy-mm-dd'), 'yyyy-mm-dd')) AS due_days,
      COUNT(*) OVER() AS total_count
    FROM 
      paid_student_installments psi
    INNER JOIN 
      promotion_tables pt ON psi.promotion_id = pt.id
    INNER JOIN 
      students s ON pt.s_reg_no = s.id
    INNER JOIN 
      transaction_tables tt ON psi.last_receipt_no = tt.id
    WHERE 
      pt.session = '${session_data.session_year}' 
      AND psi.fee_balance > 0 AND tt.cancel_status = 0 AND pt.status != 0
  `;

  // Date filter
  if (start_date && end_date) {
    const formattedStart = formatDate(start_date);
    const formattedEnd = formatDate(end_date);
    dataSql += ` AND psi."updatedAt"::DATE BETWEEN '${formattedStart}' AND '${formattedEnd}'`;
  }

  // Search filter
  if (search_query) {
    const lower_search_query = search_query.toLowerCase();
    dataSql += ` AND (
      LOWER(CONCAT(s.st_id, ' / ', s.scholar_no)) LIKE '%${lower_search_query}%' OR
      LOWER(s.name) LIKE '%${lower_search_query}%' OR
      LOWER(s.father_name) LIKE '%${lower_search_query}%'
    )`;
  }

  // Class filter
  if (class_id && class_id.length > 0) {
    const class_id_list = class_id.map((id) => `'${id}'`).join(", ");
    dataSql += ` AND pt.class_id IN (${class_id_list})`;
  }

  // Sorting and pagination
  dataSql += ` ORDER BY tt.rct_id DESC LIMIT ${limit} OFFSET ${offset}`;

  try {
    const [dataResponse] = await new_conn.query(dataSql);

    const totalCount = dataResponse.length > 0 ? Number(dataResponse[0].total_count) : 0;

    // remove total_count from each row if not needed
    const cleanedData = dataResponse.map(({ total_count, ...rest }) => rest);

    return res.send({
      status: 1,
      data: cleanedData,
      total_count: totalCount,
    });
  } catch (err) {
    console.error(err);
    return res.send({ status: 0, error: err.message });
  }
};

const Rebate_Report_Func = async (new_conn, req, res) => {
  const {
    session_data,
    search_query = "",
    class_id = [],
    start_date,
    end_date,
    limit = 10,
    offset = 0,
  } = req.body;

  let baseSql = `
    FROM transaction_tables tt
    INNER JOIN promotion_tables pt ON tt.p_id = pt.id
    INNER JOIN students s ON pt.s_reg_no = s.id
    WHERE pt.session = '${session_data.session_year}'
      AND tt.rebate > 0 AND tt.cancel_status = 0
  `;

  // Add date range filter
  if (start_date && end_date) {
    baseSql += ` AND tt.txn_date BETWEEN '${start_date}' AND '${end_date}'`;
  }

  // Add search filter
  if (search_query) {
    const lower_search_query = search_query.toLowerCase();
    baseSql += ` AND (
      LOWER(CONCAT(s.st_id, ' / ', s.scholar_no)) LIKE '%${lower_search_query}%' OR
      LOWER(s.name) LIKE '%${lower_search_query}%' OR
      LOWER(s.father_name) LIKE '%${lower_search_query}%'
    )`;
  }

  // Add class filter
  if (class_id.length > 0) {
    const class_id_list = class_id.map((id) => `'${id}'`).join(", ");
    baseSql += ` AND pt.class_id IN (${class_id_list})`;
  }

  // Main query with total_count using window function
  const dataSql = `
    SELECT 
      CONCAT(s.st_id, ' / ', s.scholar_no) AS regno,
      s.id,
      s.scholar_no,
      s.name,
      s.father_name,
      CONCAT(pt.class_name, ' / ', pt.section_name) AS class_name,
      tt.rct_id AS receipt_no,
      tt.rebate,
      COUNT(*) OVER() AS total_count
    ${baseSql}
    ORDER BY tt.id ASC
    LIMIT ${limit} OFFSET ${offset}
  `;

  try {
    const [dataResponse] = await new_conn.query(dataSql);
    const totalCount = dataResponse.length > 0 ? Number(dataResponse[0].total_count) : 0;

    // Optional: strip total_count from each row
    const cleanedData = dataResponse.map(({ total_count, ...rest }) => rest);

    return res.send({ status: 1, data: cleanedData, totalCount });
  } catch (err) {
    console.log(err);
    return res.send({ status: 0, error: err.message });
  }
};


const Exemption_Report_func = async (new_conn, req, res) => {
  const {
    session_data,
    search_query = "",
    class_id = [],
    start_date,
    end_date,
    limit = 10,
    offset = 0,
  } = req.body;

  // Base SQL query with filters
  let baseSql = `
    FROM transaction_tables tt
    INNER JOIN promotion_tables pt ON tt.p_id = pt.id
    INNER JOIN students s ON pt.s_reg_no = s.id
    WHERE pt.session = '${session_data.session_year}'
      AND tt.exemption_amt > 0 AND tt.cancel_status = 0
  `;

  // Date range filter
  if (start_date && end_date) {
    baseSql += ` AND tt.txn_date BETWEEN '${start_date}' AND '${end_date}'`;
  }

  // Search filter
  if (search_query) {
    const lower_search_query = search_query.toLowerCase();
    baseSql += ` AND (
      LOWER(CONCAT(s.st_id, ' / ', s.scholar_no)) LIKE '%${lower_search_query}%' OR
      LOWER(s.name) LIKE '%${lower_search_query}%' OR
      LOWER(s.father_name) LIKE '%${lower_search_query}%'
    )`;
  }

  // Class ID filter
  if (class_id.length > 0) {
    const class_id_list = class_id.map((id) => `'${id}'`).join(", ");
    baseSql += ` AND pt.class_id IN (${class_id_list})`;
  }

  // Final query with COUNT(*) OVER()
  const dataSql = `
    SELECT 
      CONCAT(s.st_id, ' / ', s.scholar_no) AS regno,
      s.scholar_no,
      s.id,
      s.name,
      s.father_name,
      CONCAT(pt.class_name, ' / ', pt.section_name) AS class_name,
      tt.rct_id AS reciept_no,
      tt.amt_due,
      tt.exemption_amt,
      COUNT(*) OVER() AS total_count
    ${baseSql}
    ORDER BY tt.rct_id DESC
    LIMIT ${limit} OFFSET ${offset}
  `;

  try {
    const [dataResponse] = await new_conn.query(dataSql);

    const totalCount = dataResponse.length > 0 ? Number(dataResponse[0].total_count) : 0;

    // Remove total_count from each row if needed
    const cleanedData = dataResponse.map(({ total_count, ...rest }) => rest);

    return res.send({ status: 1, data: cleanedData, totalCount });
  } catch (err) {
    console.log(err);
    return res.send({ status: 0, error: err.message });
  }
};


////////////////  LIMIT_QUERY  \\\\\\\\\\\\\\\\\

const Transport_Fee_Collection_Report_func = async (new_conn, req, res) => {
  try {
    const result = await fetchFeeCollectionReport(new_conn, {
      ...req.body,
      fee_head_id: -2,
    });

    return res.send({ status: 1, ...result });
  } catch (err) {
    console.log(err);
    return res.send({ status: 0 });
  }
};

const Subject_Fee_Collection_Report_func = async (new_conn, req, res) => {
  try {
    const result = await fetchFeeCollectionReport(new_conn, {
      ...req.body,
      fee_head_id: -5,
    });

    return res.send({ status: 1, ...result });
  } catch (err) {
    console.log(err);
    return res.send({ status: 0 });
  }
};

const getStudentTransactionByPID = async (new_conn, req, res) => {
  const { p_id } = req.body;

  const transaction_table = new_conn.define(
    "transaction_tables",
    transaction_modal
  );
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const Student_schema = new_conn.define("students", student_modal);

  transaction_table.belongsTo(Promotion_table, {
    foreignKey: "p_id",
    targetKey: "id",
  });
  Promotion_table.belongsTo(Student_schema, {
    foreignKey: "s_reg_no",
    targetKey: "id",
  });

  transaction_table
    .findAndCountAll({
      attributes: [
        "id",
        "rct_id",
        "p_id",
        "installments",
        "installment_months",
        "session",
        "paid_amt",
        "txn_no",
        "pay_mode",
        "balance",
        "createdAt",
        "cancel_status",
      ],
      where: {
        cancel_status: 0,
      },
      distinct: true,
      order: [
        ["rct_id", "DESC"], // Sorting by rct_id in descending order
      ],
      include: [
        {
          model: Promotion_table,
          attributes: [
            "class_id",
            "section_id",
            "class_name",
            "section_name",
            "s_reg_no",
          ],
          where: {
            s_reg_no: p_id,
          },
          include: [
            {
              model: Student_schema,
              attributes: ["id", "st_id", "name", "father_name"],
            },
          ],
        },
      ],
    })
    .then((result) => {
      res.send({ status: 1, result: result.rows });
    })
    .catch((err) => {
      console.log({ err });
      res.send({ status: 0 });
    });
};
const add_other_fine_func = async (new_conn, req, res) => {
  const other_fine_modal = new_conn.define("fine_other_fee", fine_other_modal);
  const transaction = await new_conn.transaction();
  const { new_fines, old_fines, deleted_fines, purpose, amount, fine_status } =
    req.body;

  let new_fines_response;
  let old_fines_response;
  let n = 1;
  try {
    if (deleted_fines.length > 0) {
      await other_fine_modal.destroy(
        {
          where: {
            id: {
              [Op.in]: deleted_fines,
            },
          },
        },
        transaction
      );
    }
    if (new_fines.length > 0 && old_fines.length > 0) {
      const new_fine_arr = new_fines.map((el) => {
        return {
          amount: el.amount,
          fine_head: el.fine_head,
          fine_status: el.fine_status,
        };
      });
      new_fines_response = await other_fine_modal.bulkCreate(new_fine_arr, {
        transaction,
      });
      old_fines.map((el) => {
        other_fine_modal
          .update(
            {
              amount: el.amount,
              fine_head: el.fine_head,
              fine_status: el.fine_status,
            },
            {
              where: {
                id: el.id,
              },
            },
            { transaction }
          )
          .then(async (response) => {
            if (n == old_fines.length) {
              await transaction.commit();
              return res.send({ status: 1 });
            } else {
              n = parseInt(n) + 1;
            }
            //
          });
      });
    } else if (old_fines.length > 0) {
      old_fines.map((el) => {
        other_fine_modal
          .update(
            {
              amount: el.amount,
              fine_head: el.fine_head,
              fine_status: el.fine_status,
            },
            {
              where: {
                id: el.id,
              },
            },
            { transaction }
          )
          .then(async (response) => {
            if (n == old_fines.length) {
              await transaction.commit();
              return res.send({ status: 1 });
            } else {
              n = parseInt(n) + 1;
            }
            //
          });
      });
    } else if (new_fines.length > 0) {
      new_fines_response = await other_fine_modal.bulkCreate(new_fines, {
        transaction,
      });
      await transaction.commit();
      return res.send({ status: 1 });
    }
  } catch (error) {
    await transaction.rollback();
    console.log(error);
    return res.send({ status: 0 });
  }
};

const update_other_fine_func = (new_conn, req, res) => {
  const other_fine_modal = new_conn.define("fine_other_fee", fine_other_modal);
  const { id } = req.body;
  other_fine_modal
    .update(
      {
        fine_status: false,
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

const get_other_fine_func = (new_conn, req, res) => {
  const other_fine_modal = new_conn.define("fine_other_fee", fine_other_modal);
  other_fine_modal
    .findAll({
      where: {
        fine_status: true,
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

const get_st_exemptions_func = (new_conn, req, res) => {
  const fee_exemption_table = new_conn.define(
    "fee_exemption",
    fee_exemption_modal
  );
  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
  const m_fee = new_conn.define("m_fee", m_fee_modal);
  fee_exemption_table.belongsTo(fee_headers, { foreignKey: "fee_header_id" });
  fee_headers.hasMany(m_fee, { foreignKey: "fee_head" });
  const { p_id, class_id, session_data } = req.body;
  // const { session_year } = session_data;
  fee_exemption_table
    .findAll({
      where: {
        deleted: false,
        // session: session_year,
        promotion_id: p_id,
      },
      attributes: ["exemption"],
      include: [
        {
          model: fee_headers,
          attributes: ["fee_header"],
          include: [
            {
              model: m_fee,
              where: {
                class_id,
              },
              attributes: ["amount"],
            },
          ],
          // attributes: ['class']
        },
      ],
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

// const save_fee_profile_func = async (new_conn, req, res) => {
//   // console.log(req.body);
//   // const transaction = await new_conn.transaction();
//   const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
//   const fee_months_schema = new_conn.define("m_fee_months", m_fee_months_modal);
//   const m_classes = new_conn.define("m_classes", m_school_classes_modal);

//   const { new_items, old_items, class_id, session_data } = req.body;
//   const { session_year } = session_data;
//   if (new_items.length > 0) {
//     new_items.map(async (el) => {
//       // console.log(item.m_fees);
//       const item = el.li;
//       const month_arr = item.m_fees[0].m_fee_months?.map((el) => {
//         return el.month;
//       });
//       // console.log(month_arr);
//       const student_type = parseInt(item.m_fees[0].student_type);
//       const amount = item.m_fees[0].amount;
//       const fee_head = parseInt(item.id);
//       const extra_fee = item.extra_fee;

//       try {
//         const fee_p_response = await fee_profile_table.create(
//           {
//             class_id: el.class_id,
//             fee_head: fee_head,
//             amount: amount,
//             session: session_year,
//             student_type: student_type ? student_type : 0,
//             extra_fee,
//             class_name: el.class_name,
//           }
//           // , { transaction }
//         );
//         if (month_arr && month_arr.length > 0) {
//           const fee_months = month_arr.map((li) => {
//             return {
//               fee_id: fee_p_response.id,
//               month: parseInt(li),
//             };
//           });
//           await fee_months_schema.bulkCreate(fee_months);
//         }

//         // if (el.fee_profile == 0) {
//         await m_classes.update(
//           {
//             fee_profile: 1,
//           },
//           {
//             where: {
//               id: el.class_id,
//             },
//           }
//         );
//         // }
//         // return res.send({ fee_p_response })
//       } catch (error) {
//         console.log(error);
//         // await transaction.rollback();
//         return res
//           .status(500)
//           .send({ message: "Some error occured", status: 0 });
//       }
//     });
//   }

//   if (old_items.length > 0) {
//     // const { id, new_months, delete_months, class_id, fee_head, amount, student_type } = old_items;
//     old_items.map(async (el) => {
//       const item = el.li;
//       const { id, fee_head, amount, student_type } = item.m_fees[0];
//       const new_months = item.m_fees[0].m_fee_months
//         .filter((el) => {
//           return el.new == "true" && el.is_deleted == "false";
//         })
//         .map((el) => {
//           return el.month;
//         });
//       const delete_months = item.m_fees[0].m_fee_months
//         .filter((el) => {
//           return el.is_deleted == "true" && el.id > 0;
//         })
//         .map((el) => {
//           return el.id;
//         });
//       const extra_fee = item.extra_fee;

//       try {
//         const fee_p_response = await fee_profile_table.update(
//           {
//             // class_id: class_id,
//             fee_head: fee_head,
//             amount: amount,
//             session: session_year,
//             student_type: student_type,
//           },
//           {
//             where: {
//               id: id,
//             },
//           }
//           // , { transaction }
//         );

//         const fee_months = new_months.map((li) => {
//           return {
//             fee_id: id,
//             month: li,
//           };
//         });

//         const fee_months_response =
//           fee_months.length > 0 &&
//           (await fee_months_schema.bulkCreate(
//             fee_months
//             // , { transaction }
//           ));
//         const del_fee_months_response =
//           delete_months.length > 0 &&
//           (await fee_months_schema.destroy(
//             {
//               where: {
//                 id: {
//                   [Op.in]: delete_months,
//                 },
//               },
//             }
//             // , { transaction }
//           ));

//       } catch (error) {
//         console.log(error);
//         // await transaction.rollback();
//         return res
//           .status(500)
//           .send({ message: "Some error occured", status: 0 });
//       }
//     });
//   }
//   // await transaction.commit();
//   res.send({ status: 1 });
// };
// const save_fee_profile_func = async (new_conn, req, res) => {
//   const transaction = await new_conn.transaction();
//   const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
//   const fee_months_schema = new_conn.define("m_fee_months", m_fee_months_modal);
//   const m_classes = new_conn.define("m_classes", m_school_classes_modal);

//   const { new_items, old_items, class_id, session_data } = req.body;
//   const { session_year } = session_data;

//   try {
//     // ✅ Handle New Items
//     if (new_items && new_items.length > 0) {
//       for (const el of new_items) {
//         const item = el.li;
//         const month_arr = item.m_fees[0].m_fee_months?.map(m => parseInt(m.month));
//         const student_type = parseInt(item.m_fees[0].student_type) || 0;
//         const amount = item.m_fees[0].amount;
//         const fee_head = parseInt(item.id);
//         const extra_fee = item.extra_fee;

//         // Insert Fee Profile
//         const fee_p_response = await fee_profile_table.create(
//           {
//             class_id: el.class_id,
//             fee_head,
//             amount,
//             session: session_year,
//             student_type,
//             extra_fee,
//             class_name: el.class_name,
//           },
//           { transaction }
//         );

//         // Insert Fee Months
//         if (month_arr && month_arr.length > 0) {
//           const fee_months = month_arr.map(month => ({
//             fee_id: fee_p_response.id,
//             month,
//           }));
//           await fee_months_schema.bulkCreate(fee_months, { transaction });
//         }

//         // Update Class Fee Profile
//         await m_classes.update(
//           { fee_profile: 1 },
//           { where: { id: el.class_id }, transaction }
//         );
//       }

//     }

//     if (old_items && old_items.length > 0) {
//       for (const el of old_items) {
//         const item = el.li;
//         const { id, fee_head, amount, student_type } = item.m_fees[0];
//         const extra_fee = item.extra_fee;

//         // ✅ Update Fee Profile
//         await fee_profile_table.update(
//           {
//             fee_head,
//             amount,
//             session: session_year,
//             student_type,
//             extra_fee,
//           },
//           { where: { id }, transaction }
//         );

//         // ✅ Delete all existing months for this fee_id
//         await fee_months_schema.destroy({
//           where: { fee_id: id },
//           transaction,
//         });

//         // ✅ Prepare new months (skip those with is_deleted = "true")
//         const incomingMonths = item.m_fees[0].m_fee_months
//           .filter(m => m.is_deleted === "false") // take only active months
//           .map(m => ({
//             fee_id: id,
//             month: parseInt(m.month),
//           }));

//         // ✅ Insert all incoming months (if any)
//         if (incomingMonths.length > 0) {
//           await fee_months_schema.bulkCreate(incomingMonths, { transaction });
//         }
//       }
//     }



//     // ✅ Commit Transaction
//     await transaction.commit();
//     res.send({ status: 1, message: "Fee profiles updated successfully" });

//   } catch (error) {
//     console.error(error);
//     await transaction.rollback();
//     res.status(500).send({ status: 0, message: "Some error occurred" });
//   }
// };
const save_fee_profile_func = async (new_conn, req, res) => {
  const transaction = await new_conn.transaction();
  const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
  const fee_months_schema = new_conn.define("m_fee_months", m_fee_months_modal);
  const m_classes = new_conn.define("m_classes", m_school_classes_modal);

  const { new_items, old_items, class_id, session_data } = req.body;
  const { session_year } = session_data;

  // ✅ Arrays to store inserted and updated data
  let insertedData = [];
  let updatedData = [];

  try {
    // ✅ Handle New Items
    // if (new_items && new_items.length > 0) {
    //   for (const el of new_items) {
    //     const item = el.li;
    //     const month_arr = item.m_fees[0].m_fee_months?.map(m => parseInt(m.month));
    //     const student_type = parseInt(item.m_fees[0].student_type) || 0;
    //     const amount = item.m_fees[0].amount;
    //     const fee_head = parseInt(item.id);
    //     const extra_fee = item.extra_fee;

    //     // ✅ Insert Fee Profile
    //     const fee_p_response = await fee_profile_table.create(
    //       {
    //         class_id: el.class_id,
    //         fee_head,
    //         amount,
    //         session: session_year,
    //         student_type,
    //         extra_fee,
    //         class_name: el.class_name,
    //       },
    //       { transaction }
    //     );

    //     let insertedMonths = [];
    //     if (month_arr && month_arr.length > 0) {
    //       const fee_months = month_arr.map(month => ({
    //         fee_id: fee_p_response.id,
    //         month,
    //       }));

    //       // ✅ Insert Fee Months
    //       insertedMonths = await fee_months_schema.bulkCreate(fee_months, {
    //         transaction,
    //         returning: true,
    //       });
    //     }

    //     // ✅ Update Class Fee Profile
    //     await m_classes.update(
    //       { fee_profile: 1 },
    //       { where: { id: el.class_id }, transaction }
    //     );

    //     // ✅ Push inserted data for response with reference
    //     insertedData.push({
    //       temp_fee_head: item.id, // Reference original fee header id from payload
    //       class_id: el.class_id,
    //       fee_profile: fee_p_response.toJSON(),
    //       fee_months: insertedMonths.map(m => m.toJSON()),
    //     });
    //   }
    // }
    if (new_items && new_items.length > 0) {
      for (const el of new_items) {
        const item = el.li;
        const month_arr = item.m_fees[0].m_fee_months?.map(m => parseInt(m.month));
        const student_type = parseInt(item.m_fees[0].student_type) || 0;
        const amount = item.m_fees[0].amount;
        const fee_head = parseInt(item.id);
        const extra_fee = item.extra_fee;

        let fee_p_response;

        // ✅ If m_fees[0].id existaff → existing fee profile
        if (item.m_fees[0].id) {
          const existing_fee_id = item.m_fees[0].id;

          // ✅ Destroy all old fee_months for this fee_id
          await fee_months_schema.destroy({
            where: { fee_id: existing_fee_id },
            transaction
          });

          // ✅ Update the existing fee_profile
          await fee_profile_table.update(
            {
              amount,
              student_type,
              extra_fee
            },
            {
              where: { id: existing_fee_id },
              transaction
            }
          );

          // ✅ Fetch the updated fee profile
          fee_p_response = await fee_profile_table.findOne({
            where: { id: existing_fee_id },
            transaction
          });
        } else {
          // ✅ Insert new Fee Profile
          fee_p_response = await fee_profile_table.create(
            {
              class_id: el.class_id,
              fee_head,
              amount,
              session: session_year,
              student_type,
              extra_fee,
              class_name: el.class_name,
            },
            { transaction }
          );
        }

        // ✅ Insert Fee Months
        let insertedMonths = [];
        if (month_arr && month_arr.length > 0) {
          const fee_months = month_arr.map(month => ({
            fee_id: fee_p_response.id,
            month,
          }));

          insertedMonths = await fee_months_schema.bulkCreate(fee_months, {
            transaction,
            returning: true,
          });
        }

        // ✅ Update Class Fee Profile
        await m_classes.update(
          { fee_profile: 1 },
          { where: { id: el.class_id }, transaction }
        );

        // ✅ Push inserted data for response
        insertedData.push({
          temp_fee_head: item.id, // Original reference ID
          class_id: el.class_id,
          fee_profile: fee_p_response.toJSON(),
          fee_months: insertedMonths.map(m => m.toJSON()),
        });
      }
    }

    // ✅ Handle Old Items (Update)
    if (old_items && old_items.length > 0) {
      for (const el of old_items) {
        const item = el.li;
        const { id, fee_head, amount, student_type } = item.m_fees[0];
        const extra_fee = item.extra_fee;

        // ✅ Update Fee Profile
        await fee_profile_table.update(
          {
            fee_head,
            amount,
            session: session_year,
            student_type,
            extra_fee,
          },
          { where: { id }, transaction }
        );

        // ✅ Delete old months
        await fee_months_schema.destroy({
          where: { fee_id: id },
          transaction,
        });

        // ✅ Add new months
        const incomingMonths = item.m_fees[0].m_fee_months
          .filter(m => m.is_deleted === "false")
          .map(m => ({
            fee_id: id,
            month: parseInt(m.month),
          }));

        let updatedMonths = [];
        if (incomingMonths.length > 0) {
          updatedMonths = await fee_months_schema.bulkCreate(incomingMonths, {
            transaction,
            returning: true,
          });
        }

        // ✅ Fetch updated fee profile for response
        const updatedFeeProfile = await fee_profile_table.findOne({
          where: { id },
          transaction,
        });

        updatedData.push({
          temp_fee_head: item.fee_head, // Reference original fee head
          fee_profile: updatedFeeProfile.toJSON(),
          fee_months: updatedMonths.map(m => m.toJSON()),
        });
      }
    }

    // ✅ Commit Transaction
    await transaction.commit();

    res.send({
      status: 1,
      message: "Fee profiles updated successfully",
      data: {
        inserted: insertedData,
        updated: updatedData,
      },
    });
  } catch (error) {
    console.error(error);
    logErrorToFile('', 1, req, 'save_fee_profile_func', error)
    await transaction.rollback();
    res.status(500).send({ status: 0, message: "Some error occurred" });
  }
};




const get_first_installment_month_func = (new_conn, req, res) => {
  const { session_data } = req.body;
  const { session_year } = session_data;
  const fee_installments_table = new_conn.define(
    "fee_installment",
    fee_installments_modal
  );
  fee_installments_table
    .findAll({
      where: {
        class_id,
        session: session_year,
        deleted: false,
      },
      attributes: ["id", "deposit_month"],
      order: new_conn.literal("id ASC"),
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const add_new_session_func = async (new_conn, req, res) => {
  const { session_year, class_insert_data, section_insert_data } = req.body;
  const session_table = new_conn.define(
    "school_sessions",
    school_sessions_modal
  );
  const m_classes = new_conn.define("m_classes", m_school_classes_modal);
  const section_schema = new_conn.define("class_sections_table", section_Modal);
  const routes_schema = new_conn.define("routes_table", routes_modal);
  const shifts_table = new_conn.define("shifts_table", shifts_modal);
  const school_activities = new_conn.define(
    "school_calenders",
    school_activities_modal
  );
  const existingShifts = await shifts_table.findAll({ raw: true });

  // Modify session_year in each row and remove id if it existaff


  // Bulk insert modified rows
  const transaction = await new_conn.transaction();
  try {
    await session_table.create(
      {
        session_year,
      },
      { transaction }
    );

    const class_resp = await m_classes.bulkCreate(class_insert_data, {
      transaction,
    });
    const section_data = section_insert_data.map((el) => {
      const class_id = class_resp.filter((li) => {
        return el.class_name == li.class_name;
      })[0]?.id;

      return {
        section: el.section,
        class_id: class_id,
      };
    });
    const section_resp = await section_schema.bulkCreate(section_data, {
      transaction,
    });
    const routes_data = await routes_schema.findAll({ transaction });

    // Modify session field for new data
    const new_routes_data = routes_data.map(route => ({
      ...route.toJSON(),
      session: session_year, // Change session value
      id: undefined // Ensure a new row is created
    }));

    // Insert modified routes
    await routes_schema.bulkCreate(new_routes_data, { transaction });

    const newShifts = existingShifts.map(shift => {
      delete shift.id; // ensure no primary key conflict
      return {
        ...shift,
        session_year: session_year
      };
    });
    await shifts_table.bulkCreate(newShifts, {
      transaction,
    });
    const school_activities_data = await school_activities?.findAll({ raw: true });
    // Modify session field for new data
    const school_activities_new_data = school_activities_data.map(data => ({
      ...data.toJSON(),
      session: session_year, // Change session value

    }));
    await school_activities.bulkCreate(school_activities_new_data, { transaction });

    await transaction.commit();
    return res.send({ status: 1, class_resp, section_resp });
  } catch (error) {
    await transaction.rollback();
    return res.send({ status: 0 });
  }
};

const copy_fee_data_func = async (new_conn, req, res) => {
  const { session_data, p_session_year, class_options } = req.body;
  const { session_year } = session_data;
  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
  const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
  const fee_installments_table = new_conn.define(
    "fee_installment",
    fee_installments_modal
  );
  const fee_months_schema = new_conn.define("m_fee_months", m_fee_months_modal);
  const m_classes_model = new_conn.define("m_classes", m_school_classes_modal);
  const [startYear, endYear] = session_year.split("-").map(Number);
  const previous_session_year = `${startYear - 1}-${(endYear - 1).toString().slice(-2)}`;
  const transaction = await new_conn.transaction();

  const old_classes = await m_classes_model.findAll({
    where: {
      session_year: previous_session_year,
      fee_profile: 1,
      fee_installment: 1,
    },
    attributes: ["id", "m_class_id", "class_name", "fee_profile", "fee_installment"], // fetch fields you may need

  });
  for (const classData of old_classes) {
    const { m_class_id, fee_profile, fee_installment } = classData;

    await m_classes_model.update(
      {
        fee_profile,
        fee_installment,
      },
      {
        where: {
          m_class_id: m_class_id,
          session_year: session_year, // new session year
        },
        transaction,
      }
    );
  }

  try {
    //Fee headers

    const headerData = await fee_headers.findAll({
      where: {
        deleted: false,
        session: p_session_year,
      },
      attributes: [
        "id",
        "fee_header",
        "classes",
        "class_names",
        "extra_fee",
        "deleted",
      ],
    });
    const modified_headerData = removeKeyFromArrayObjects(
      headerData.map((record) => {
        const class_names = record.class_names.split(",");
        const modified_classes = class_options
          .filter((el) => {
            return record.classes == "0" || class_names.includes(el.class_name);
          })
          .map((li) => {
            return li.id;
          })
          .toString();

        // console.log({ modified_classes, class_names });

        return {
          ...record.toJSON(),
          session: session_year,
          classes: modified_classes,
        };
      }),
      "id"
    );

    const header_response = await fee_headers.bulkCreate(modified_headerData, {
      transaction,
    });

    //Fee Profile

    const m_feeData = await fee_profile_table.findAll({
      where: {
        deleted: false,
        session: p_session_year,
      },
      attributes: [
        "id",
        "class_id",
        "class_name",
        "fee_head",
        "amount",
        "student_type",
        "extra_fee",
        // "fee_profile",
        // "fee_installment",
        "deleted",
      ],
    });

    const m_fee_ids = m_feeData.map((el) => {
      return el.id;
    });

    const modified_m_feeData = removeKeyFromArrayObjects(
      m_feeData.map((record, index) => {
        const fee_head_name = headerData.filter((li) => {
          return li.id == record.fee_head && li.extra_fee == record.extra_fee;
        })[0].fee_header;
        const new_headers = header_response.filter((el) => {
          return el.fee_header == fee_head_name;
        });

        const modified_class_id = class_options.filter((el) => {
          return record.class_name == el.class_name;
        })[0]?.id;

        return {
          ...record.toJSON(),
          session: session_year,
          fee_head: new_headers[0].id,
          class_id: modified_class_id,
        };
      }),
      "id"
    );

    const fee_profile_resp = await fee_profile_table.bulkCreate(
      modified_m_feeData,
      { transaction }
    );

    //Fee profile months

    const m_fee_monthsData = await fee_months_schema.findAll({
      where: {
        fee_id: {
          [Op.in]: m_fee_ids,
        },
      },
      attributes: ["fee_id", "month"],
    });

    const modified_m_fee_monthsData = m_fee_monthsData.map((el, index) => {
      const m_fee = m_feeData.filter((li) => {
        return li.id == el.fee_id;
      });
      const fee_head_name = headerData.filter((li) => {
        return li.id == m_fee[0].fee_head && li.extra_fee == m_fee[0].extra_fee;
      })[0].fee_header;
      const new_headers = header_response.filter((elem) => {
        return elem.fee_header == fee_head_name;
      });
      const m_fee_elem = m_fee[0];
      const new_m_fees = fee_profile_resp.filter((li) => {
        const elem = li;
        const modified_class_id = class_options.filter((element) => {
          return element.class_name == m_fee_elem.class_name;
        })[0]?.id;
        // console.log({ elem, m_fee_elem, new_headers: new_headers[0] });
        return (
          elem.class_id == modified_class_id &&
          elem.fee_head == new_headers[0].id &&
          elem.extra_fee == m_fee_elem.extra_fee
        );
      });

      // console.log({ modified_class_id });

      return {
        ...el.toJSON(),
        fee_id: new_m_fees[0].id,
        // class_id: modified_class_id
      };
    });

    fee_months_schema.bulkCreate(modified_m_fee_monthsData, { transaction });

    // Fee installments

    const fee_installmentData = await fee_installments_table.findAll({
      where: {
        deleted: false,
        session: p_session_year,
      },
      attributes: [
        "class_id",
        "class_name",
        "installment_no",
        "installment_months",
        "deposit_month",
        "deleted",
      ],
    });

    const modified_fee_installmentData = fee_installmentData.map((record) => {
      const modified_class_id = class_options.filter((li) => {
        return li.class_name == record.class_name;
      })[0]?.id;


      // Modify fields as needed. For example, change the 'name' field.
      return {
        ...record.toJSON(),
        session: session_year,
        deposit_month: parseInt(record.deposit_month),
        class_id: modified_class_id,
      };
    });

    await fee_installments_table.bulkCreate(modified_fee_installmentData, {
      transaction,
    });
    await transaction.commit();
    return res.send({
      status: 1,
      modified_headerData,
      modified_m_feeData,
      fee_profile_resp,
    });
  } catch (error) {
    await transaction.rollback();
    console.error("Error copying and modifying data:", error);
    return res.send({ status: 0 });
  } finally {
    // Close the Sequelize connection
    // new_conn.close();
  }
};

const get_promotion_list_func = async (new_conn, req, res) => {
  const { session_data, filterData, nextSession } = req.body;
  const { session_year } = session_data;
  const { text, class_id, m_class_id, section_id, all_students } = filterData;
  const num_pattern = new RegExp(/^\d+$/);

  const s_reg_no_query =
    text && num_pattern.test(text)
      ? {
        [Op.or]: [
          new_conn.literal(`CAST("promotion_table"."s_reg_no" AS TEXT) LIKE '%${text}%'`),
        ],
      }
      : {};

  const s_name_query =
    text && !num_pattern.test(text)
      ? {
        [Op.or]: [new_conn.literal(`LOWER("student"."name") LIKE '%${text.toLowerCase()}%'`)],
      }
      : {};

  let class_id_query = {};

  if (m_class_id) {
    try {
      const m_classes_model = new_conn.define("m_classes", m_school_classes_modal);
      const classes = await m_classes_model.findAll({
        where: {
          m_class_id: m_class_id,
          session_year: {
            [Op.in]: [session_year, nextSession],
          },
        },
        attributes: ["id"],
      });

      const classIds = classes.map((c) => c.id);

      if (classIds.length > 0) {
        class_id_query = {
          class_id: {
            [Op.in]: classIds,
          },
        };
      } else {
        return res.send({
          status: 0,
          message: "Class not found for given m_class_id in current or next session.",
        });
      }
    } catch (err) {
      console.log("Error fetching class_ids:", err);
      return res.send({ status: 0 });
    }
  }

  const section_id_query = section_id ? { section_id: section_id } : {};

  const all_students_query = all_students
    ? new_conn.literal(`"paid_student_installments"."max_installments" >= "paid_student_installments"."paid_installments"`)
    : new_conn.literal(`"paid_student_installments"."max_installments" = "paid_student_installments"."paid_installments" AND "paid_student_installments"."fee_balance" = 0`);

  const promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const student_schema = new_conn.define("student", student_modal);
  const m_classes = new_conn.define("m_classes", m_school_classes_modal);
  const section_schema = new_conn.define("class_sections_table", section_Modal);
  const Paid_students_installments = new_conn.define("paid_student_installments", paid_student_installments_modal);

  promotion_table.belongsTo(student_schema, { foreignKey: "s_reg_no" });
  promotion_table.belongsTo(m_classes, { foreignKey: "class_id" });
  promotion_table.belongsTo(section_schema, { foreignKey: "section_id" });
  promotion_table.hasMany(Paid_students_installments, { foreignKey: "promotion_id" });

  promotion_table
    .findAll({
      where: {
        // deleted: false,
        session: session_year,
        ...s_reg_no_query,
        ...class_id_query,
        ...section_id_query,
        status: 1
      },
      attributes: {
        exclude: [
          "paid_subject",
          "exempt_reason",
          "student_type_2",
          "createdAt",
          "updatedAt",
          "exempted",
          "transport_opt",
          "deleted",
          // "is_promoted"
        ],
      },
      include: [
        {
          model: student_schema,
          attributes: {
            exclude: [
              "student_type",
              "form_no",
              "password",
              "temp_password",
              "gender",
              "doa",
              "dob",
              "blood_group",
              "nationality",
              "religion",
              "category",
              "adhaar",
              "prev_school",
              "prev_class",
              "local_address",
              "permanent_address",
              "local_state",
              "local_city",
              "permanent_state",
              "permanent_city",
              "profile_pic",
              "father_name",
              "father_proff",
              "father_qual",
              "father_phone",
              "father_email",
              "mother_name",
              "mother_proff",
              "mother_qual",
              "mother_phone",
              "mother_email",
              "guardian_name",
              "guardian_email",
              "guardian_phone",
              "guardian_relation",
              "primary_contact",
              "house",
              "device_token",
              "fcm_id",
              "status",
              "createdAt",
              "updatedAt",
            ],
          },
          where: {
            deleted: false,
            ...s_name_query,
          },
          // required: true,
        },
        {
          model: m_classes,
          attributes: ["class_name"],
        },
        {
          model: section_schema,
          attributes: ["section"],
        },
        {
          model: Paid_students_installments,
          attributes: {
            exclude: [
              "next_due_month",
              "last_paid",
              "last_paid_amt",
              "last_receipt_no",
              "createdAt",
              "updatedAt",
              "transaction_data",
              "is_deleted",
              "session",
              "promotion_id",
              "id"
            ],
          },
          // where: all_students_query,
          // required: true, // only those with matching installments data
        },
      ],
    })
    .then(async (response) => {
      const promotedList = response?.filter(item => item?.is_promoted === true);
      const promotedSRegNos = promotedList?.map(item => item?.s_reg_no);

      // Now find students with same s_reg_no but is_promoted: false and deleted: false
      const demotedStudents = await promotion_table.findAll({
        where: {
          s_reg_no: promotedSRegNos, // find matching s_reg_no
          is_promoted: false,
          deleted: false,
        },
        attributes: {
          exclude: [
            "paid_subject",
            "exempt_reason",
            "student_type_2",
            "createdAt",
            "status",
            "updatedAt",
            "exempted",
            "transport_opt",
            "deleted",
            "is_promoted"
          ],
        },
        include: [
          {
            model: student_schema,
            attributes: {
              exclude: [
                "student_type",
                "form_no",
                "password",
                "password",
                "temp_password",
                "gender",
                "doa",
                "dob",
                "blood_group",
                "nationality",
                "religion",
                "category",
                "adhaar",
                "prev_school",
                "prev_class",
                "local_address",
                "permanent_address",
                "local_state",
                "local_city",
                "permanent_state",
                "permanent_city",
                "profile_pic",
                "father_name",
                "father_proff",
                "father_qual",
                "father_phone",
                "father_email",
                "mother_name",
                "mother_proff",
                "mother_qual",
                "mother_phone",
                "mother_email",
                "guardian_name",
                "guardian_email",
                "guardian_phone",
                "guardian_relation",
                "primary_contact",
                "house",
                "device_token",
                "fcm_id",
                "status",
                "deleted",
                "createdAt",
                "updatedAt",
              ],
            },
            where: {
              deleted: false,
              ...s_name_query,
            },
            // required: true,
          },
          {
            model: m_classes,
            attributes: ["class_name"],
          },
          {
            model: section_schema,
            attributes: ["section"],
          },
          {
            model: Paid_students_installments,
            attributes: {
              exclude: [
                "next_due_month",
                "last_paid",
                "last_paid_amt",
                "last_receipt_no",
                "createdAt",
                "updatedAt",
                "transaction_data",
                "is_deleted",
                "session",
                "promotion_id",
                "id"
              ],
            },
            // where: all_students_query,
            // required: true,
          },
        ],
      });


      // return res.send({ status: 1, response });
      return res.send({
        status: 1,
        response: response,
        demoted_students: demotedStudents,
      });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });

};

const get_demotion_list_func = (new_conn, req, res) => {
  const { session_data } = req.body;
  const { session_year } = session_data;
  const next_year = parseInt(session_year.split("-")[0]) + 1;
  const next_year_1 = parseInt(session_year.split("-")[1]) + 1;
  const next_session_year = next_year + "-" + next_year_1;
  const promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const student_schema = new_conn.define("students", student_modal);
  const m_classes = new_conn.define("m_classes", m_school_classes_modal);
  const section_schema = new_conn.define("class_sections_table", section_Modal);
  promotion_table.belongsTo(student_schema, { foreignKey: "s_reg_no" });
  promotion_table.belongsTo(m_classes, { foreignKey: "class_id" });
  promotion_table.belongsTo(section_schema, { foreignKey: "section_id" });
  // promotion_table
  //   .findAll({
  //     where: {
  //       session: next_session_year,
  //       deleted: false,
  //     },
  //     // attributes:['id','class_id',''],
  //     include: [
  //       {
  //         model: student_schema,
  //         where: {
  //           deleted: false,
  //         },
  //         required: true,
  //       },
  //       {
  //         model: m_classes,
  //         attributes: ["class_name"],
  //       },
  //       {
  //         model: section_schema,
  //         attributes: ["section"],
  //       },
  //     ],
  //   })
  //   .then((response) => {
  //     return res.send({ status: 1, response });
  //   })
  //   .catch((err) => {
  //     console.log(err);
  //     return res.send({ status: 0 });
  //   });
  promotion_table
    .findAll({
      where: {
        session: next_session_year,
        deleted: false,
      },
      order: [['id', 'DESC']], // ⬅️ added line to order by ID descending
      include: [
        {
          model: student_schema,
          where: {
            deleted: false,
          },
          required: true,
        },
        {
          model: m_classes,
          attributes: ["class_name"],
        },
        {
          model: section_schema,
          attributes: ["section"],
        },
      ],
    })
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });

};
const promote_student_func = async (new_conn, req, res) => {
  const {
    reg_no,
    class_id,
    section_id,
    session_data,
    selected_list,
    starting_installment,
    max_installments,
    class_name,
    section_name,
    m_class_id
  } = req.body;

  const transaction = await new_conn.transaction();
  try {
    const { session_year } = session_data;
    const [startYear, endYear] = session_year.split("-").map(Number);
    const next_session_year = `${startYear + 1}-${endYear + 1}`;

    const studentRegNos = selected_list.map((li) => li.id);

    // Define models
    const PaidInstallments = new_conn.define("paid_student_installments", paid_student_installments_modal);
    const Promotion = new_conn.define("promotion_table", promotion_Modal);
    const Class = new_conn.define("m_classes", m_classes_modal);
    const section = new_conn.define("class_sections_table", section_Modal)
    // Step 1: Mark current promotion entries as promoted
    await Promotion.update(
      { is_promoted: true },
      {
        where: { id: { [Op.in]: studentRegNos } },
        transaction,
      }
    );

    // Step 2: Check if fee profile & installment existaff for the class
    const classExistaff = await Class.findOne({
      where: {
        m_class_id: m_class_id,
        fee_profile: 1,
        fee_installment: 1,
        session_year: next_session_year,
      },
    });
    console.log("classExistaff", classExistaff);

    const sectionExistaff = await section.findOne({
      where: {
        class_id: classExistaff?.id,
      },
    });

    if (!classExistaff) {
      await transaction.rollback();
      return res.status(200).json({
        success: true,
        status: 2,
        message: "Fee profile and installment are not created for this class.",
      });
    }

    // Step 3: Create new promotion entries
    const promotion_data = selected_list.map((li) => ({
      s_reg_no: li.s_reg_no,
      class_id: classExistaff?.id,
      class_name,
      section_name,
      section_id: parseInt(sectionExistaff?.id),
      session: next_session_year,
      roll_num: li.roll_num,
      transport_opt: li.transport_opt,
      management: li.management,
    }));

    const promotion_response = await Promotion.bulkCreate(promotion_data, { transaction });
    // const result = await getStudentFeeDetails({
    //   reg_no,
    //   months,
    //   class_id,
    //   transport_opt,
    //   paid_subject,
    //   s_type,
    //   promotion_id: promotion_response.id,
    //   session_data,
    //   student_type_2: select_type,
    //   fee_setting_data:[],
    //   is_new: student_type
    // });
    // result?.map(async (item) => {
    //   await addFeeDueMonthWise(conn, {
    //     p_id: promotion_response.id,
    //     amount_due: item?.data?.reduce((sum, item) => sum + parseFloat(item.amount), 0),
    //     month: item?.month,
    //     exempt: 0,
    //     paid_subject: 0,
    //     transport: 0,
    //     rct_no: null,
    //     session: next_session_year,
    //     is_paid: false
    //   });
    // })
    // Step 4: Create paid student installments
    const installmentData = promotion_response.map((promoted) => ({
      promotion_id: promoted.id,
      paid_installments: 0,
      max_installments,
      next_due_month: parseInt(starting_installment),
      session: next_session_year,
    }));

    const paid_installment_response = await PaidInstallments.bulkCreate(installmentData, { transaction });

    // Log response of paid_student_installments
    console.log("Paid Student Installments:", paid_installment_response);

    await transaction.commit();
    return res.status(200).json({ status: 1 });

  } catch (error) {
    await transaction.rollback();
    console.error("Promotion Error:", error);
    return res.status(500).json({ status: 0, error: error.message });
  }
};


// const promote_student_func = async (new_conn, req, res) => {
//   const {
//     reg_no,
//     class_id,
//     section_id,
//     session_data,
//     selected_list,
//     starting_installment,
//     max_installments,
//     class_name,
//     section_name,
//   } = req.body;
//   console.log("req.body",req.body);


//   const transaction = await new_conn.transaction();
//   const { session_year } = session_data;
//   const next_year = parseInt(session_year.split("-")[0]) + 1;
//   const next_year_1 = parseInt(session_year.split("-")[1]) + 1;
//   const next_session_year = next_year + "-" + next_year_1;

//   const Paid_students_installments = await new_conn.define(
//     "paid_student_installments",
//     paid_student_installments_modal
//   );
//   const Promotion_table = await new_conn.define(
//     "promotion_table",
//     promotion_Modal
//   );
//   const Student_transports = new_conn.define(
//     "student_transports",
//     student_transport_modal
//   );
//   const m_classess = new_conn.define(
//     "m_classes",
//     m_classes_modal
//   );
//   const studentRegNos = selected_list.map((li) => li.id);
//   await Promotion_table.update(
//     { is_promoted: true },
//     {
//       where: {
//         id: {
//           [Op.in]: studentRegNos,
//         },
//       },
//       transaction,
//     }
//   );

//   try {
//     const classes = await m_classess.findOne({
//       where: {
//         id: class_id,
//         fee_profile: 1,
//         fee_installment: 1,
//       },
//     });
//     if (!classes) {
//       return res.status(200).json({
//         success: true,
//         status: 2,
//         message: "Fee profile and installment are not created for this class.",
//       });
//     }
//     const promotion_data = selected_list.map((li) => {
//       return {
//         s_reg_no: li.s_reg_no,
//         class_id,
//         class_name: class_name,
//         section_name: section_name,
//         section_id: parseInt(section_id),
//         session: next_session_year,
//         roll_num: li.roll_num,
//         transport_opt: li?.transport_opt,
//         management: li?.management,

//       };
//     });

//     const promotion_response = await Promotion_table.bulkCreate(
//       promotion_data,
//       {
//         transaction,
//       }
//     );

//     const paid_installments = promotion_response.map((li) => {
//       return {
//         max_installments,
//         paid_installments: 0,
//         next_due_month: parseInt(starting_installment),
//         promotion_id: li.id,
//       };
//     });
//     await Paid_students_installments.bulkCreate(paid_installments, {
//       transaction,
//     });

//     // Find existing transport records for the selected students
//     const transport_students = selected_list.filter((li) => li.transport_opt);

//     if (transport_students.length > 0) {
//       const old_promotion_ids = transport_students.map((li) => li.id); // Using `id` from selected_list

//       const existing_transports = await Student_transports.findAll({
//         where: {
//           promotion_id: old_promotion_ids,
//         },
//         transaction,
//       });

//       const new_transport_data = existing_transports.map((transport) => {
//         const old_promotion = selected_list.find(
//           (prom) => prom.id === transport.promotion_id
//         );

//         const new_promotion = promotion_response.find(
//           (new_prom) => new_prom.s_reg_no === old_promotion.s_reg_no
//         );

//         return {
//           promotion_id: new_promotion.id,
//           pickup_point: transport.pickup_point,
//           charge: transport.charge,
//           route_id: transport.route_id,
//           vehicle_id: transport.vehicle_id,
//           trip_type: transport.trip_type,
//           exemption: transport.exemption,
//           deleted: transport.deleted,
//           // session: next_session_year,
//         };
//       });
//       await Student_transports.bulkCreate(new_transport_data, {
//         transaction,
//       });
//     }

//     await transaction.commit();
//     return res.send({ status: 1, promotion_response });
//   } catch (error) {
//     await transaction.rollback();
//     console.log(error);
//     return res.send({ status: 0 });
//   }
// };

// const demote_student_func = async (new_conn, req, res) => {
//   const { p_ids } = req.body;
//   const transaction = await new_conn.transaction();
//   const Paid_students_installments = await new_conn.define(
//     "paid_student_installments",
//     paid_student_installments_modal
//   );
//   const Promotion_table = await new_conn.define(
//     "promotion_table",
//     promotion_Modal
//   );

//   try {
//     const promotion_response = await Promotion_table.destroy(
//       {
//         where: {
//           id: {
//             [Op.in]: p_ids,
//           },
//         },
//       },
//       { transaction }
//     );
//     await Paid_students_installments.destroy(
//       {
//         where: {
//           promotion_id: {
//             [Op.in]: p_ids,
//           },
//         },
//       },
//       { transaction }
//     );
//     await transaction.commit();
//     return res.send({ status: 1, promotion_response });
//   } catch (error) {
//     await transaction.rollback();
//     return res.send({ status: 0 });
//   }
// };
const demote_student_func = async (new_conn, req, res) => {
  const { p_ids, data } = req.body;
  const transaction = await new_conn.transaction();

  const Paid_students_installments = await new_conn.define(
    "paid_student_installments",
    paid_student_installments_modal
  );
  const Promotion_table = await new_conn.define(
    "promotion_table",
    promotion_Modal
  );

  try {
    // Step 1: Soft delete existing promotion and installment records
    const promotion_response = await Promotion_table.update(
      {
        deleted: true,
        is_promoted: false,
      },
      {
        where: {
          id: {
            [Op.in]: p_ids,
          },
        },
        transaction,
      }
    );

    await Paid_students_installments.update(
      {
        is_deleted: true,
      },
      {
        where: {
          promotion_id: {
            [Op.in]: p_ids,
          },
        },
        transaction,
      }
    );

    // Step 2: Update is_promoted false for current session's promotion records of same students
    for (const student of data) {
      console.log("student", student);

      await Promotion_table.update(
        {
          is_promoted: false,
        },
        {
          where: {
            s_reg_no: student.s_reg_no,
            session: student.session_year,
          },
          transaction,
        }
      );
    }

    await transaction.commit();
    return res.send({ status: 1, });
  } catch (error) {
    await transaction.rollback();
    return res.send({ status: 0, error: error.message });
  }
};


const create_school_activity_func = (new_conn, req, res) => {
  const {
    title,
    start_date,
    end_date,
    activity_time,
    class_ids,
    school_activity,
    session_data,
  } = req.body;

  const validated_activity_time =
    activity_time === "NaN:NaN" ? null : activity_time;

  const school_activities = new_conn.define(
    "school_calenders",
    school_activities_modal
  );

  const { session_year } = session_data;
  const final_end_date = end_date ? end_date.split(" ")[0] : start_date?.split(" ")[0];

  school_activities
    .create({
      title,
      start_date: start_date?.split(" ")[0],
      end_date: final_end_date,
      school_activity,
      activity_time: validated_activity_time,
      class_ids: class_ids,
      session: session_year,
    })
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0, error: err.message });
    });
};




const create_master_school_activity_func = (req, res) => {
  const {
    title,
    start_date,
    end_date,
    activity_time,
    class_ids,
    school_activity,
  } = req.body;
  const validated_activity_time =
    activity_time === "NaN:NaN" ? null : activity_time;
  Modal.school_activities
    .create({
      title,
      start_date,
      end_date,
      school_activity,
      activity_time: validated_activity_time,
      class_ids: class_ids,
    })
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};
const get_master_school_activity_func = (req, res) => {
  const { text } = req.body;
  const school_activities = Modal.school_activities
  // const text_query = text
  //   ? {
  //     [Op.or]: [new_conn.literal(`LOWER(title) LIKE '%${text}%'`)],
  //   }
  //   : {};
  school_activities
    .findAll({
      // where: {
      //   ...text_query,
      // },
    })
    .then((response) => {

      res.send(response);

    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};
const update_school_activity_func = (new_conn, req, res) => {
  const {
    id,
    title,
    start_date,
    end_date,
    activity_time,
    school_activity,
    class_ids,
  } = req.body;
  const school_activities = new_conn.define(
    "school_calenders",
    school_activities_modal
  );
  school_activities
    .update(
      {
        title,
        start_date,
        end_date,
        school_activity,
        activity_time,
        class_ids: class_ids,
      },
      {
        where: {
          id,
        },
        returning: true,
      }
    )
    .then(([count, updatedRows]) => {
      return res.send({ status: 1, data: updatedRows });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_school_activity_func = (new_conn, req, res) => {
  const { text, app, session_data } = req.body;
  const school_activities = new_conn.define(
    "school_calenders",
    school_activities_modal
  );

  const { session_year } = session_data;

  const text_query = text
    ? {
      [Op.or]: [new_conn.literal(`LOWER(title) LIKE '%${text.toLowerCase()}%'`)],
    }
    : {};

  school_activities
    .findAll({
      where: {
        ...text_query,
        session: session_year,
      },
      order: [["start_date", "ASC"]],
    })
    .then((response) => {
      if (app == 1) {
        const shifts_table = new_conn.define("shifts_table", shifts_modal);
        shifts_table
          .findAll({
            where: {
              deleted: false,
            },
            attributes: [
              "session_from",
              "session_to",
              "week_off_from",
              "week_off_to",
            ],
            limit: 1,
          })
          .then((result) => {
            res.send({
              status: 1,
              activity_resp: response,
              school_schedule: result,
            });
          })
          .catch((err) => {
            console.log(err);
            return res.send({ status: 0 });
          });
      } else {
        res.send(response);
      }
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};


const delete_school_activity_func = (new_conn, req, res) => {
  const { id } = req.body;
  const school_activities = new_conn.define(
    "school_calenders",
    school_activities_modal
  );
  school_activities
    .destroy({
      where: {
        id: id,
      },
    })
    .then((response) => {
      return res.send({ status: 1 });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const create_event_gallery_func = (req, res) => {
  const maxFiles = req.query.maxFiles || 20;
  try {
    const storage = multer.diskStorage({
      destination: function (req, file, cb) {
        const db_name = file.originalname.split("~")[8];
        console.log("file_data", file);
        cb(null, "Files/Schools/" + db_name + "/Events");
      },
      filename: function (req, file, cb) {
        console.log({
          name: file.originalname.split("~")[10],
          file: file.originalname,
        });
        cb(null, file.originalname.split("~")[10]);
      },
    });
    const upload = multer({ storage: storage });
    upload.array("files", maxFiles)(req, res, async (err) => {
      if (err) {
        console.error("Error:", err);
        return res
          .status(500)
          .json({ error: "An error occurred while processing the files." });
      }
      const files = req.files;
      const db_name = files[0].originalname.split("~")[8];
      const event_title = files[0].originalname.split("~")[3];
      const event_time = files[0].originalname.split("~")[2];
      const host_name = files[0].originalname.split("~")[1];
      const desc = files[0].originalname.split("~")[0];
      const event_date = files[0].originalname.split("~")[4];
      const cover_photo =
        files[0].originalname.split("~")[6] +
        "." +
        files[0].originalname.split("~")[7];
      const location = files[0].originalname.split("~")[5];
      const new_conn = db_connect(db_name);
      const transaction = await new_conn.transaction();
      const event_gallery = new_conn.define(
        "event_gallery",
        event_gallery_modal
      );
      const event_media = new_conn.define("event_media", event_media_modal);
      try {
        const event_gallery_response = await event_gallery.create(
          {
            title: event_title,
            event_date,
            location,
            cover_photo,
            host_name,
            event_time,
            desc,
          },
          { transaction }
        );

        const event_media_data = files.map((el) => {
          const media_name = el.originalname.split("~");
          return {
            event_id: event_gallery_response.id,
            media_name: media_name[10],
            media_type: parseInt(media_name[9]),
          };
        });

        await event_media.bulkCreate(event_media_data, { transaction });
        await transaction.commit();

        res
          .status(200)
          .json({ message: "Files uploaded and saved to the folder." });
      } catch (error) {
        console.error("Error:", error);
        await transaction.rollback();
        res
          .status(500)
          .json({ error: "An error occurred while processing the files." });
      }
    });
  } catch (error) {
    console.error("Error:", error);
    res
      .status(500)
      .json({ error: "An error occurred while processing the files." });
  }
};

// const upload_gallery_pics_func = (req, res) => {
//   const maxFiles = req.query.maxFiles || 20;
//   const facilites = req.query.facilities;

//   try {
//     const storage = multer.diskStorage({
//       destination: function (req, file, cb) {
//         // Specify the directory where you want to store the files
//         console.log("file",file);
//         const db_name = file.originalname.split("~")[1];
//         // cb(null, "Files/Schools/" + db_name + "/Website/Events");
//         cb(
//           null,
//           `Files/Schools/${db_name}/Website/${
//             facilites == "true" ? "Facilities" : "Events"
//           }`
//         );
//       },
//       filename: function (req, file, cb) {
//         // Use the original file name for the uploaded file
//         cb(null, file.originalname.split("~")[3]);
//       },
//     });

//     const upload = multer({ storage: storage });
//     // // console.log(n);
//     upload.array("files", maxFiles)(req, res, async (err) => {
//       if (err) {
//         console.error("Error:", err);
//         return res
//           .status(500)
//           .json({ error: "An error occurred while processing the files." });
//       }

//       const files = req.files; // An array of uploaded files
//       res
//         .status(200)
//         .json({ message: "Files uploaded and saved to the folder." });
//     });
//   } catch (error) {
//     console.error("Error:", error);
//     res
//       .status(500)
//       .json({ error: "An error occurred while processing the files." });
//   }
// };
const upload_gallery_pics_func = (req, res) => {
  const maxFiles = req.query.maxFiles || 20;
  const facilites = req.query.facilities;

  try {
    const storage = multer.diskStorage({
      destination: function (req, file, cb) {
        // Specify the directory where you want to store the files
        console.log("file", file);
        const db_name = file.originalname.split("~")[1];
        const eventFolderPath =
          facilites === "true"
            ? `Files/Schools/${db_name}/Website/Facilities`
            : `Files/Schools/${db_name}/Website/Events/${file.originalname.split("~")[0]
            }`;

        cb(null, eventFolderPath); // Set the correct path for storage
      },
      filename: function (req, file, cb) {
        // Use the original file name for the uploaded file
        cb(null, file.originalname.split("~")[3]);
      },
    });

    const upload = multer({ storage: storage });
    // Handle the file upload
    upload.array("files", maxFiles)(req, res, async (err) => {
      if (err) {
        console.error("Error:", err);
        return res
          .status(500)
          .json({ error: "An error occurred while processing the files." });
      }

      const files = req.files; // An array of uploaded files
      res
        .status(200)
        .json({ message: "Files uploaded and saved to the folder." });
    });
  } catch (error) {
    console.error("Error:", error);
    res
      .status(500)
      .json({ error: "An error occurred while processing the files." });
  }
};

const delete_event_gallery_func = async (new_conn, req, res) => {
  const { event_id, deleted_files, session_data, event_title } = req.body;
  const { db_name } = session_data;
  const event_gallery = new_conn.define("event_gallery", event_gallery_modal);
  const event_media = new_conn.define("event_media", event_media_modal);
  const transaction = await new_conn.transaction();
  try {
    await event_gallery.destroy(
      {
        where: {
          id: event_id,
        },
      },
      { transaction }
    );

    await event_media.destroy(
      {
        where: {
          event_id,
        },
      },
      { transaction }
    );

    if (deleted_files.length > 0) {
      // deleted_files.map((li) => {
      //   const filePath =
      //     "Files/Schools/" +
      //     db_name +
      //     "/Website/Events/" +
      //     event_id +
      //     "_" +
      //     event_title?.replaceAll(" ", "") +
      //   fs.unlink(filePath, (err) => {
      //     if (err) {
      //       console.error("Error deleting the file:", err);
      //     } else {
      //       console.log("File deleted successfully.");
      //     }
      //   });
      const folderPath = path.join(
        "Files/Schools",
        db_name,
        "Website/Events",
        event_id + "_" + event_title.replaceAll(" ", "")
      );

      fs.rm(folderPath, { recursive: true, force: true }, (err) => {
        if (err) {
          console.error("Error deleting the folder:", err);
        } else {
          console.log("Folder deleted successfully.");
        }
      });
      // });
    }

    await transaction.commit();

    res.status(200).json({ status: 1 });
  } catch (error) {
    console.error("Error:", error);
    await transaction.rollback();
    res.status(500).json({ status: 0 });
  }
};

const delete_event_media_func = (new_conn, req, res) => {
  const { media_id, media_name, session_data, event_id, title } = req.body;
  const { db_name } = session_data;
  const event_media = new_conn.define("event_media", event_media_modal);

  event_media
    .destroy({
      where: {
        id: media_id,
      },
    })
    .then((response) => {
      const filePath =
        "Files/Schools/" +
        db_name +
        "/Website/Events/" +
        event_id +
        "_" +
        title +
        "/" +
        media_name;
      console.log(filePath);
      fs.unlink(filePath, (err) => {
        if (err) {
          console.error("Error deleting the file:", err);
        } else {
          console.log("File deleted successfully.");
        }
      });
      return res.send({ status: 1 });
    })
    .catch((err) => {
      return res.send({ status: 0 });
    });
};

const add_new_media_func = (req, res) => {
  const maxFiles = req.query.maxFiles || 20;
  try {
    const storage = multer.diskStorage({
      destination: function (req, file, cb) {
        // Specify the directory where you want to store the files
        // console.log(req.files);
        const db_name = file.originalname.split("~")[0];
        cb(null, "Files/Schools/" + db_name + "Webiste/Events");
      },
      filename: function (req, file, cb) {
        // Use the original file name for the uploaded file
        cb(null, file.originalname.split("~")[1]);
      },
    });

    const upload = multer({ storage: storage });
    // // console.log(n);
    upload.array("files", maxFiles)(req, res, async (err) => {
      if (err) {
        console.error("Error:", err);
        return res
          .status(500)
          .json({ error: "An error occurred while processing the files." });
      }

      const files = req.files; // An array of uploaded files
    });
  } catch (error) {
    console.error("Error:", error);
    res
      .status(500)
      .json({ error: "An error occurred while processing the files." });
  }
};

// const update_event_gallery_func = async (new_conn, req, res) => {
//   const {
//     id,
//     new_documents_arr,
//     deleted_documents,
//     cover_photo,
//     location,
//     event_time,
//     host_name,
//     desc,
//     event_date,
//     title,
//     session_data,
//   } = req.body;
//   const { db_name } = session_data;
//   const event_gallery = new_conn.define("event_gallery", event_gallery_modal);
//   const event_media = new_conn.define("event_media", event_media_modal);
//   const transaction = await new_conn.transaction();
//   const upd_data = title
//     ? {
//         title,
//         location,
//         event_date,
//         // cover_photo,
//         host_name,
//         desc,
//         event_time,
//       }
//     : {};
//   try {
//     await event_gallery.update(
//       {
//         ...upd_data,
//       },
//       {
//         where: {
//           id: id,
//         },
//       }
//     );

//     if (deleted_documents.length > 0) {
//       deleted_documents.map(async (li) => {
//         await event_media.destroy({
//           where: {
//             id: li.id,
//           },
//         });
//         const filePath =
//           "Files/Schools/" + db_name + "/Website/Events/" + li.media_name;
//         fs.unlink(filePath, (err) => {
//           if (err) {
//             console.error("Error deleting the file:", err);
//           } else {
//             console.log("File deleted successfully.");
//           }
//         });
//       });
//     }

//     if (new_documents_arr.length > 0) {
//       await event_media.bulkCreate(new_documents_arr);
//     }
//     await transaction.commit();
//     return res.send({ status: 1 });
//   } catch (error) {
//     console.log(error);
//     await transaction.rollback();
//     return res.send({ status: 0 });
//   }
// };
const update_event_gallery_func = async (new_conn, req, res) => {
  const {
    id,
    new_documents_arr,
    deleted_documents,
    cover_img, // Base64 image (if updating)
    location,
    event_time,
    host_name,
    desc,
    event_date,
    title,
    session_data,
  } = req.body;

  const { db_name } = session_data;
  const event_gallery = new_conn.define("event_gallery", event_gallery_modal);
  const event_media = new_conn.define("event_media", event_media_modal);
  const transaction = await new_conn.transaction();

  try {
    // Fetch existing event details
    const event = await event_gallery.findOne({ where: { id } });
    if (!event) {
      return res.status(404).json({ status: 0, message: "Event not found" });
    }

    let upd_data = {
      title,
      location,
      event_date,
      host_name,
      desc,
      event_time,
    };

    let savedFileName = event.cover_photo; // Default to existing cover photo
    let resizedFileName = event.cover_photo_small; // Default to existing small image

    // Process cover image if a new one is provided
    // log(cover_img)
    if (cover_img && !cover_img?.includes("http")) {
      const formattedTitle = title.replace(/\s+/g, "");
      const eventFolder = path.join(
        __dirname,
        `../Files/Schools/${db_name}/Website/Events/${id}_${formattedTitle}`
      );
      // Create the event folder if it doesn't exist
      if (!fs.existaffSync(eventFolder)) {
        fs.mkdirSync(eventFolder, { recursive: true });
      }

      // Generate a new file name
      savedFileName = `${Date.now()}_${Math.floor(Math.random() * 100000)}.png`;
      const filePath = path.join(eventFolder, savedFileName);

      // Convert base64 to an image file
      const base64Data = cover_img.replace(/^data:image\/\w+;base64,/, "");
      fs.writeFileSync(filePath, base64Data, { encoding: "base64" });

      // Resize image to 100x100
      resizedFileName = `100x100_${savedFileName}`;
      const resizedFilePath = path.join(eventFolder, resizedFileName);

      const imageBuffer = fs.readFileSync(filePath);
      const resizedImage = await resizeImg(imageBuffer, {
        width: 100,
        height: 100,
      });

      // Save resized image
      fs.writeFileSync(resizedFilePath, resizedImage);

      // Add cover photo updates
      upd_data.cover_photo = savedFileName;
      upd_data.cover_photo_small = resizedFileName;
    }

    // Update event details in database
    await event_gallery.update(upd_data, { where: { id }, transaction });

    // Handle deleted documents
    if (deleted_documents.length > 0) {
      for (const li of deleted_documents) {
        await event_media.destroy({
          where: { id: li.id },
          transaction,
        });

        const filePath = path.join(
          __dirname,
          `../Files/Schools/${db_name}/Website/Events/${li.media_name}`
        );

        fs.unlink(filePath, (err) => {
          if (err) {
            console.error("Error deleting file:", err);
          } else {
            console.log("File deleted successfully.");
          }
        });
      }
    }

    // Handle new documents
    if (new_documents_arr.length > 0) {
      await event_media.bulkCreate(new_documents_arr, { transaction });
    }

    await transaction.commit();
    return res.status(200).json({
      status: 1,
      cover_photo: savedFileName,
      cover_photo_small: resizedFileName,
    });
  } catch (error) {
    console.error("Update Event Gallery Error:", error);
    await transaction.rollback();
    return res
      .status(500)
      .json({ status: 0, message: "Failed to update event gallery" });
  }
};

const update_facility_media_func = async (new_conn, req, res) => {
  const {
    facility_media_arr, // New facility media to be added
    deleted_documents, // Facility media to be deleted
    session_data,
  } = req.body;
  const { db_name } = session_data;

  // Facility media model
  const facility_media = new_conn.define(
    "facility_media",
    facility_media_modal
  );

  // Start transaction
  const transaction = await new_conn.transaction();
  try {
    // Delete facility media
    if (deleted_documents?.length > 0) {
      for (const facility of deleted_documents) {
        await facility_media.destroy({
          where: { id: facility.id },
        });

        // Delete file from filesystem
        const filePath = `Files/Schools/${db_name}/Website/Facilities/${facility.media_name}`;
        fs.unlink(filePath, (err) => {
          if (err) {
            console.error("Error deleting the facility file:", err);
          } else {
            console.log("Facility file deleted successfully.");
          }
        });
      }
    }

    // Add new facility media
    if (facility_media_arr?.length > 0) {
      await facility_media.bulkCreate(facility_media_arr);
    }

    // Commit transaction
    await transaction.commit();
    return res.send({
      status: 1,
      message: "Facility media updated successfully",
    });
  } catch (error) {
    console.log(error);

    // Rollback transaction on error
    await transaction.rollback();
    return res.send({
      status: 0,
      message: "Failed to update facility media",
      error: error.message,
    });
  }
};

// const get_event_gallery_func = (new_conn, req, res) => {
//   const { app, filterData, pagingData } = req.body;
//   const text = app ? "" : filterData?.text;
//   const paging_query = app
//     ? {}
//     : {
//         offset: pagingData?.offset,
//         limit: pagingData?.pageSize,
//       };

//   const event_gallery = new_conn.define("event_gallery", event_gallery_modal);
//   const event_media = new_conn.define("event_media", event_media_modal);
//   const my_fav_media = new_conn.define("my_fav_media", my_fav_media_modal);
//   const event_participants = new_conn.define(
//     "event_participants",
//     event_participants_modal
//   );
//   // const my_fav_media = new_conn.define('my_fav_media', my_fav_media_modal);
//   event_gallery.hasMany(event_media, { foreignKey: "event_id" });
//   event_media.hasMany(my_fav_media, { foreignKey: "media_id" });
//   event_gallery.hasMany(event_participants, { foreignKey: "event_id" });

//   const text_query = text
//     ? {
//         [Op.or]: [
//           new_conn.literal(`LOWER(title) LIKE '%${text}%'`),
//           new_conn.literal(`LOWER(location) LIKE '%${text}%'`),
//         ],
//       }
//     : {};

//   const my_fav_join = app
//     ? {
//         model: event_media,
//         include: [{ model: my_fav_media }],
//         attributes: [
//           "event_id",
//           "id",
//           "media_name",
//           "media_type",
//           [
//             new_conn.literal(
//               "(SELECT COUNT(id) FROM my_fav_media WHERE media_id = event_media.id)"
//             ),
//             "total_likes",
//           ],
//         ],
//       }
//     : {
//         model: event_media,
//       };

//   event_gallery
//     .findAndCountAll({
//       where: {
//         ...text_query,
//       },
//       attributes: [
//         [
//           new_conn.literal(
//             "(SELECT COUNT(id) FROM event_participants WHERE event_id = event_gallery.id)"
//           ),
//           "total_participants",
//         ],
//         "id",
//         "title",
//         "event_date",
//         "event_time",
//         "location",
//         "cover_photo",
//         "desc",
//         "host_name",
//         "createdAt",
//         "updatedAt",
//       ],
//       include: [my_fav_join],
//       order: new_conn.literal("id DESC"),
//       ...paging_query,
//     })
//     .then((response) => {
//       return res.send(response);
//     })
//     .catch((err) => {
//       return res.send({ status: 0 });
//     });
// };
const get_event_gallery_func = (new_conn, req, res) => {
  const { app, filterData, pagingData } = req.body;
  const text = app ? "" : filterData?.text;
  const paging_query = app
    ? {}
    : {
      offset: pagingData?.offset,
      limit: pagingData?.pageSize,
    };

  const event_gallery = new_conn.define("event_gallery", event_gallery_modal);
  const event_media = new_conn.define("event_media", event_media_modal);
  const my_fav_media = new_conn.define("my_fav_media", my_fav_media_modal);
  const event_participants = new_conn.define(
    "event_participants",
    event_participants_modal
  );

  event_gallery.hasMany(event_media, { foreignKey: "event_id" });
  event_media.hasMany(my_fav_media, { foreignKey: "media_id" });
  event_gallery.hasMany(event_participants, { foreignKey: "event_id" });

  const text_query = text
    ? {
      [Op.or]: [
        new_conn.literal(`LOWER(title) LIKE '%${text}%'`),
        new_conn.literal(`LOWER(location) LIKE '%${text}%'`),
      ],
    }
    : {};

  // Calculate the count of event_gallery rows (excluding event_media)
  const countQuery = event_gallery.count({
    where: {
      ...text_query,
    },
  });

  // Fetch the event gallery data with media details
  const fetchQuery = event_gallery.findAll({
    where: {
      ...text_query,
    },
    attributes: [
      [
        new_conn.literal(
          "(SELECT COUNT(id) FROM event_participants WHERE event_id = event_gallery.id)"
        ),
        "total_participants",
      ],
      [
        new_conn.literal(
          "(SELECT COUNT(id) FROM event_media WHERE event_id = event_gallery.id)"
        ),
        "total_media",
      ],
      "id",
      "title",
      "event_date",
      "event_time",
      "location",
      "cover_photo",
      "desc",
      "host_name",
      "status",
    ],
    include: [
      {
        model: event_media,
        attributes: [
          "event_id",
          "id",
          "media_name",
          "media_type",
          [
            new_conn.literal(
              "(SELECT COUNT(id) FROM my_fav_media WHERE media_id = event_media.id)"
            ),
            "total_likes",
          ],
        ],
      },
    ],
    order: new_conn.literal("id DESC"),
    ...paging_query,
  });

  // Execute both queries concurrently
  Promise.all([countQuery, fetchQuery])
    .then(([count, rows]) => {
      return res.send({
        count, // Correct count of event galleries (without media)
        rows, // The actual rows with event details and media
      });
    })
    .catch((err) => {
      console.error("Error:", err);
      return res.send({ status: 0 });
    });
};

const update_event_gallery_status_func = (new_conn, req, res) => {
  const { eventGalleryId, newStatus } = req.body; // Expecting the event gallery ID and the new status
  log(req.body);
  // Ensure the required data (eventGalleryId and newStatus) is present in the request body
  if (!eventGalleryId) {
    return res
      .status(400)
      .send({ message: "Event gallery ID and new status are required" });
  }

  const event_gallery = new_conn.define("event_gallery", event_gallery_modal);

  // Attempt to update the status of the event gallery
  event_gallery
    .update(
      { status: newStatus }, // New status to update
      {
        where: {
          id: eventGalleryId, // Find the event gallery by ID
        },
      }
    )
    .then((updatedRows) => {
      // Check if any row was updated
      if (updatedRows[0] === 0) {
        return res
          .status(404)
          .send({ message: "Event gallery not found or status is the same" });
      }
      return res.send({ message: "Event gallery status updated successfully" });
    })
    .catch((err) => {
      console.error("Error:", err);
      return res.status(500).send({ message: "Internal server error" });
    });
};

const create_assignments_func = (new_conn, req, res) => {
  const {
    class_id,
    class_name,
    section_name,
    section_id,
    subject_id,
    title,
    assigned_by,
    submission_date,
    assigned_date,
    documents,
  } = req.body;
  const assignments = new_conn.define("assignments", assignments_modal);
  const num = makeOTP(4);
  assignments
    .create({
      class_id,
      section_id,
      subject_id,
      title,
      assigned_by: assigned_by,
      submission_date,
      assigned_date,
    })
    .then(async (response) => {
      await assignments.update(
        {
          documents: documents
            .map((li, index) => {
              return (
                li.replace(" ", "") +
                "_" +
                response.id +
                "_" +
                class_name +
                "_" +
                section_name +
                "_" +
                num +
                ".pdf"
              );
            })
            .toString(),
        },
        {
          where: {
            id: response.id,
          },
        }
      );
      return res.send({
        status: 1,
        response,
        suffix: class_name + "_" + section_name + "_" + num,
      });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};
// const create_m_questions_func = async (new_conn, req, res) => {
//   const {
//     question_text,
//     question_img,
//     ans_img,
//     complexity,
//     class_id,
//     topic_id,
//     solution_text,
//     status,
//     options,
//   } = req.body;

//   const m_question = new_conn.define("m_questions", m_question_Modal);
//   const m_answer = new_conn.define("m_answers", m_answer_Modal);

//   try {
//     const question = await m_question.create({
//       question_text,
//       question_img: question_img || "",
//       ans_img: ans_img || "",
//       complexity: complexity || 0,
//       class_id,
//       topic_id,
//       solution_text,
//       status: status !== undefined ? status : true,
//     });

//     if (options && options.length > 0) {
//       const answersData = options.map((opt) => ({
//         q_id: question.id, // Storing the inserted question ID
//         options: opt.option_text,
//         is_correct: opt.is_correct,
//       }));

//       await m_answer.bulkCreate(answersData);
//     }

//     return res.send({
//       status: 1,
//       question,
//       message: "Question and answers added successfully",
//     });
//   } catch (err) {
//     console.error(err);
//     return res.send({ status: 0, error: err.message });
//   }
// };


const create_m_questions_func = async (new_conn, req, res) => {
  const {
    question_text,
    question_img, // Base64 image
    ans_img,
    complexity,
    class_id,
    topic_id,
    solution_text,
    status,
    options,
  } = req.body;

  const { db_name } = req.body.session_data; // Assuming db_name is provided

  const m_question = new_conn.define("m_questions", m_question_Modal);
  const m_answer = new_conn.define("m_answers", m_answer_Modal);

  try {
    let savedFileName = "dummy.png";
    let savedResizedFileName = "";

    // Define the image storage folder
    const questionFolder = path.join(__dirname, `../Files/Schools/${db_name}/Questions`);
    if (!fs.existaffSync(questionFolder)) {
      fs.mkdirSync(questionFolder, { recursive: true });
    }

    // Process question image if provided
    if (question_img) {
      savedFileName = `${Date.now()}_${Math.floor(Math.random() * 100000)}.png`;
      const filePath = path.join(questionFolder, savedFileName);

      // Convert base64 to image file
      const base64Data = question_img.replace(/^data:image\/\w+;base64,/, "");
      fs.writeFileSync(filePath, base64Data, { encoding: "base64" });
    }

    // Store question with image file name
    const question = await m_question.create({
      question_text,
      question_img: savedFileName,
      ans_img: ans_img || "",
      complexity: complexity || 0,
      class_id,
      topic_id,
      solution_text,
      status: status !== undefined ? status : true,
    });

    // Store options if provided
    if (options && options.length > 0) {
      const answersData = options.map((opt) => ({
        q_id: question.id,
        options: opt.option_text,
        is_correct: opt.is_correct,
      }));
      await m_answer.bulkCreate(answersData);
    }

    return res.send({
      status: 1,
      question,
      message: "Question and answers added successfully",
    });
  } catch (err) {
    console.error(err);
    return res.send({ status: 0, error: err.message });
  }
};
const create_allot_exam_func = async (new_conn, req, res) => {


  const exam = await allotExam(new_conn, req.body);
  if (exam) {
    const session_id = exam.id; // Sequelize returns the inserted object, use `id`
    const m_question = new_conn.define("m_questions", m_question_Modal);
    const user_exam_question_schema = new_conn.define("user_exam_questions", user_exam_question_modal);

    // Insert questions into user_exam_question table
    const questions = await m_question.findAll({
      order: Sequelize.literal('RANDOM()') // Correct for PostgreSQL
    });


    const questionEntries = questions.map(q => ({
      session_id,
      q_id: q.id
    }));

    await user_exam_question_schema.bulkCreate(questionEntries);

    res.json({
      status: 1,
      exam_time: 5, // Assuming 5 minutes
      session_id
    });
  }

  try {

  } catch (err) {
    console.error(err);
    return res.send({ status: 0, error: err.message });
  }
};

async function allotExam(new_conn, data) {
  const user_exam_schema = new_conn.define("user_exams", user_exam_modal);
  try {
    const exam = await user_exam_schema.create({
      user_id: data?.user_id,
      coupon_code: data?.coupon_code,
      subject_id: data?.subject_id,
      chapter_id: data?.chapter_id
    });

    return exam;
  } catch (error) {
    console.error("Error in allotExam:", error);
    throw error;
  }
}

const getQuizDataBySessionFunc = async (new_conn, req, res) => {
  const { session_id } = req.body;

  // Define models
  const m_question = new_conn.define("m_questions", m_question_Modal);
  const user_exam_question_schema = new_conn.define("user_exam_questions", user_exam_question_modal);
  const m_answer = new_conn.define("m_answers", m_answer_Modal);

  // Define Associations
  user_exam_question_schema.belongsTo(m_question, {
    foreignKey: "q_id",
    targetKey: "id",
    as: "question", // Alias for question details
  });

  user_exam_question_schema.hasMany(m_answer, {
    foreignKey: "q_id",
    sourceKey: "q_id",
    as: "answers", // Alias for answers
  });

  m_answer.belongsTo(user_exam_question_schema, {
    foreignKey: "q_id",
    targetKey: "q_id",
    as: "question_exam",
  });

  try {
    const quizData = await user_exam_question_schema.findAll({
      where: { session_id },
      include: [
        {
          model: m_question,
          as: "question", // Include question details
          attributes: ["id", "question_text", "question_img", "ans_img"],
        },
        {
          model: m_answer,
          as: "answers", // Include answers
          attributes: ["id", "options", "is_correct",], // Include ans_img
        }
      ],
      attributes: ["id", "q_id", "a_id"],
    });

    const formattedData = quizData.map(item => ({
      q_id: item.q_id,
      question_text: item.question?.question_text || null,
      question_img: item.question?.question_img || null,
      saved_q_id: item?.id,
      options: item.answers.map(ans => ({
        id: ans.id,
        option: ans.options,
        ans_img: ans.ans_img || null, // Include answer image
      })),
      correctAnswer: item.answers.find(ans => ans.is_correct)?.id || null,
    }));

    res.status(200).json({ success: true, data: formattedData });
  } catch (error) {
    console.error("Error fetching quiz data:", error);
    res.status(500).json({ success: false, error: "Failed to fetch quiz data." });
  }
};


const saveAnswerFunc = async (new_conn, req, res) => {
  try {
    const { save_q_id, save_a_id } = req.body;

    if (!save_q_id || !save_a_id) {
      return res.status(400).json({ success: false, message: "Question ID and Answer ID are required!" });
    }

    // Define Model
    const user_exam_question_schema = new_conn.define("user_exam_questions", user_exam_question_modal);

    // Update Answer in DB
    const [updated] = await user_exam_question_schema.update(
      { a_id: save_a_id },
      { where: { id: save_q_id } }
    );

    if (updated) {
      return res.status(200).json({ success: true, message: "Answer saved successfully!" });
    } else {
      return res.status(404).json({ success: false, message: "Question not found or already updated!" });
    }
  } catch (error) {
    console.error("Error saving answer:", error);
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

const getUserResultFunc = async (new_conn, req, res) => {
  try {
    const { session_id } = req.body;

    if (!session_id) {
      return res.status(400).json({ success: false, message: "Session ID is required!" });
    }

    // Define models
    const user_exam_question_schema = new_conn.define("user_exam_questions", user_exam_question_modal);
    const m_question = new_conn.define("m_questions", m_question_Modal);
    const m_answer = new_conn.define("m_answers", m_answer_Modal);

    // Define associations
    user_exam_question_schema.belongsTo(m_question, {
      foreignKey: "q_id",
      targetKey: "id",
      as: "question"
    });

    m_answer.belongsTo(m_question, {
      foreignKey: "q_id",
      targetKey: "id",
      as: "question"
    });

    m_question.hasMany(m_answer, {
      foreignKey: "q_id",
      sourceKey: "id",
      as: "answers"
    });

    // Fetch user results
    const userResults = await user_exam_question_schema.findAll({
      where: { session_id },
      include: [
        {
          model: m_question,
          as: "question",
          attributes: ["question_text", "ans_img"],
          include: [
            {
              model: m_answer,
              as: "answers",
              attributes: ["id", "options", "is_correct"]
            }
          ]
        }
      ],
      attributes: ["q_id", "a_id"] // selected answer (a_id) from user_exam_questions
    });

    // Format Response
    const formattedResults = userResults.map(item => ({
      q_id: item.q_id,
      selected_ans: item.a_id, // User's selected answer
      question: item.question?.question_text || "",
      question_img: item.question?.question_img || null,
      answers: item.question?.answers.map(ans => ({
        a_id: ans.id,
        answer: ans.options,
        is_correct: ans.is_correct,
        a_type: ans.a_type
      })) || []
    }));

    return res.status(200).json({ success: true, data: formattedResults });

  } catch (error) {
    console.error("Error fetching user results:", error);
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};


const update_m_questions_func = async (new_conn, req, res) => {
  const {
    question_text,
    question_img,
    ans_img,
    complexity,
    class_id,
    topic_id,
    solution_text,
    status,
    options,
    question_id
  } = req.body;

  const m_question = new_conn.define("m_questions", m_question_Modal);
  const m_answer = new_conn.define("m_answers", m_answer_Modal);
  const questionFolder = path.join(__dirname, `../Files/Schools/${db_name}/Questions`);
  if (!fs.existaffSync(questionFolder)) {
    fs.mkdirSync(questionFolder, { recursive: true });
  }
  try {
    const question = await m_question.findByPk(question_id);
    if (!question) {
      return res.status(404).send({ status: 0, message: "Question not found" });
    }
    if (question_img && /^data:image\/(png|jpeg|jpg);base64,/.test(question_img)) {
      savedFileName = `${Date.now()}_${Math.floor(Math.random() * 100000)}.png`;
      const filePath = path.join(questionFolder, savedFileName);

      // Convert base64 to image file
      const base64Data = question_img.replace(/^data:image\/\w+;base64,/, "");
      fs.writeFileSync(filePath, base64Data, { encoding: "base64" });
    }

    await question.update({
      question_text,
      question_img: question_img || "",
      ans_img: ans_img || "",
      complexity: complexity || 0,
      class_id,
      topic_id,
      solution_text,
      status: status !== undefined ? status : true,
    });

    if (options && options.length > 0) {
      await m_answer.destroy({ where: { q_id: question_id } });
      const answersData = options.map((opt) => ({
        q_id: question_id,
        options: opt.option_text,
        is_correct: opt.is_correct,
      }));
      await m_answer.bulkCreate(answersData);
    }

    return res.send({
      status: 1,
      question,
      message: "Question and answers updated successfully",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ status: 0, error: err.message });
  }
};

const get_m_questions_func = async (new_conn, req, res) => {
  try {
    const { class_id, topic_id } = req.body; // Optional filters

    // Define models
    const m_question = new_conn.define("m_questions", m_question_Modal);
    const m_answer = new_conn.define("m_answers", m_answer_Modal);

    // Establish associations
    m_question.hasMany(m_answer, { foreignKey: "q_id", as: "answers" });
    m_answer.belongsTo(m_question, { foreignKey: "q_id", as: "question" });

    // Build filter conditions
    const whereCondition = {};
    if (class_id) whereCondition.class_id = class_id;
    if (topic_id) whereCondition.topic_id = topic_id;

    // Fetch questions with answers
    const questions = await m_question.findAll({
      where: Object.keys(whereCondition).length ? whereCondition : {}, // If no filter, return all
      include: [
        {
          model: m_answer,
          as: "answers",
          attributes: ["id", "q_id", "options", "is_correct"]
        }
      ],
      order: [["id", "DESC"]] // Latest questions first
    });

    if (!questions.length) {
      return res.send({ status: 0, message: "No questions found" });
    }

    return res.send({ status: 1, questions });
  } catch (err) {
    console.error("Error fetching question bank:", err);
    return res.send({ status: 0, error: err.message });
  }
};
const delete_m_questions_func = async (new_conn, req, res) => {
  try {
    const { q_id } = req.body; // Optional filters
    const m_question = new_conn.define("m_questions", m_question_Modal);
    // Fetch questions with answers
    const questions = await m_question.destroy({
      where: { id: q_id }, // If no filter, return all
    });
    return res.send({ status: 1, questions });
  } catch (err) {
    console.error("Error fetching question bank:", err);
    return res.send({ status: 0, error: err.message });
  }
};


const update_assignments_func = (new_conn, req, res) => {
  const {
    class_id,
    id,
    section_id,
    subject,
    title,
    assigned_by,
    submission_date,
    assigned_date,
    session_data,
    deleted_documents,
    total_documents,
  } = req.body;
  const { db_name } = session_data;
  const assignments = new_conn.define("assignments", assignments_modal);
  assignments
    .update(
      {
        class_id,
        section_id,
        subject,
        title,
        assigned_by,
        submission_date,
        assigned_date,
        documents: total_documents,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((response) => {
      if (deleted_documents.length > 0) {
        deleted_documents.map((el) => {
          const enterPath =
            "Files/Schools/" +
            db_name +
            "/Assignment_docs/" +
            el.replace(" ", "");
          fs.unlink(enterPath, (err) => {
            if (err) {
              console.error("Error deleting the file:", err);
            } else {
              if (n == files.length) {
                return res.send({ status: 1 });
              } else {
                n = parseInt(n) + 1;
                console.log("File " + enterPath + " deleted successfully.");
              }
            }
          });
        });
      }
      return res.send({ status: 1 });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const update_assignment_docs_func = (new_conn, req, res) => {
  const { id, session_data, deleted_documents, total_documents } = req.body;
  const { db_name } = session_data;
  const assignments = new_conn.define("assignments", assignments_modal);
  assignments
    .update(
      {
        documents: total_documents,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((response) => {
      if (deleted_documents.length > 0) {
        deleted_documents.map((el) => {
          const enterPath =
            "Files/" + db_name + "/Assignment_docs/" + el.replace(" ", "");
          fs.unlink(enterPath, (err) => {
            if (err) {
              console.error("Error deleting the file:", err);
            } else {
              if (n == files.length) {
                return res.send({ status: 1 });
              } else {
                n = parseInt(n) + 1;
                console.log("File " + enterPath + " deleted successfully.");
              }
            }
          });
        });
      }
      return res.send({ status: 1 });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const delete_assignments_func = (new_conn, req, res) => {
  const { id, documents, session_data } = req.body;
  const { db_name } = session_data;
  const assignments = new_conn.define("assignments", assignments_modal);
  assignments
    .destroy({
      where: {
        id,
      },
    })
    .then((response) => {
      if (documents && documents.split(",").length > 0) {
        documents.split(",").map((el) => {
          const enterPath =
            "Files/" + db_name + "/Assignment_docs/" + el.replace(" ", "");
          fs.unlink(enterPath, (err) => {
            if (err) {
              console.error("Error deleting the file:", err);
            } else {
              if (n == files.length) {
                return res.send({ status: 1 });
              } else {
                n = parseInt(n) + 1;
                console.log("File " + enterPath + " deleted successfully.");
              }
            }
          });
        });
      }
      return res.send({ status: 1 });
    })
    .catch((err) => {
      return res.send({ status: 0 });
    });
};

// const get_assignments_func = (new_conn, req, res) => {
//   const {
//     session_data,
//     class_id,
//     text,
//     classes,
//     date_range,
//     submission_date_range,
//     limit,
//     offset,
//     bottom_filter_data
//   } = req.body;
//   const assignments = new_conn.define("assignments", assignments_modal);
//   const section_schema = new_conn.define("class_sections_table", section_Modal);
//   const m_classes = new_conn.define("m_classes", m_school_classes_modal);
//   const staff_schema = new_conn.define("staff", staff_modal);
//   assignments.belongsTo(m_classes, { foreignKey: "class_id" });
//   assignments.belongsTo(section_schema, { foreignKey: "section_id" });
//   assignments.belongsTo(staff_schema, { foreignKey: "assigned_by" });

//   const text_query = text
//     ? {
//         [Op.or]: [
//           new_conn.literal(`LOWER(assignments.title) LIKE '%${text}%'`),
//           new_conn.literal(`LOWER(staff.name) LIKE '%${text}%'`),
//         ],
//       }
//     : {};

//   const class_query =
//     classes && classes.length > 0
//       ? {
//           class_id: {
//             [Op.in]: classes,
//           },
//         }
//       : {};

//   const date_query =
//     date_range && date_range.length > 0
//       ? {
//           assigned_date: {
//             [Op.between]: date_range,
//           },
//         }
//       : {};
//   const date_query2 =
//     submission_date_range && submission_date_range.length > 0
//       ? {
//           assigned_date: {
//             [Op.between]: submission_date_range,
//           },
//         }
//       : {};

//   assignments
//     .findAndCountAll({
//       include: [
//         {
//           model: m_classes,
//         },
//         {
//           model: section_schema,
//         },
//         {
//           model: staff_schema,
//         },
//       ],
//       where: {
//         ...text_query,
//         ...class_query,
//         ...date_query,
//         ...date_query2,
//       },
//       order: new_conn.literal("id DESC"),
//       offset: offset,
//       limit: limit,
//     })
//     .then((response) => {
//       return res.send(response);
//     })
//     .catch((err) => {
//       return res.send({ status: 0 });
//     });
// };
const get_assignments_func = (new_conn, req, res) => {
  const {
    session_data,
    class_id,
    text,
    classes,
    date_range,
    submission_date_range,
    limit,
    offset,
    bottom_filter_data,
  } = req.body;

  const assignments = new_conn.define("assignments", assignments_modal);
  const section_schema = new_conn.define("class_sections_table", section_Modal);
  const m_classes = new_conn.define("m_classes", m_school_classes_modal);
  const staff_schema = new_conn.define("staff", staff_modal);
  const subject_modal = new_conn.define("m_subject_tables", m_school_subject_modal);



  // Associations
  assignments.belongsTo(m_classes, { foreignKey: "class_id" });
  assignments.belongsTo(section_schema, { foreignKey: "section_id" });
  assignments.belongsTo(staff_schema, { foreignKey: "assigned_by" });
  assignments.belongsTo(subject_modal, { foreignKey: "subject_id" });


  // Text filter
  const text_query = text
    ? {
      [Op.or]: [
        new_conn.literal(`LOWER(assignments.title) LIKE '%${text}%'`),
        new_conn.literal(`LOWER(staff.name) LIKE '%${text}%'`),
      ],
    }
    : {};

  // Class filter
  const class_query =
    classes && classes.length > 0
      ? {
        class_id: {
          [Op.in]: classes,
        },
      }
      : {};

  // Assigned date range filter
  const date_query =
    date_range && date_range.length > 0
      ? {
        assigned_date: {
          [Op.between]: date_range,
        },
      }
      : {};

  // Submission date range filter
  const date_query2 =
    submission_date_range && submission_date_range.length > 0
      ? {
        assigned_date: {
          [Op.between]: submission_date_range,
        },
      }
      : {};

  // Bottom filter data logic
  const today = new Date();
  let submission_date_filter = {};

  if (bottom_filter_data === 2) {
    // active
    submission_date_filter = {
      submission_date: {
        [Op.gte]: today, // Greater than or equal to today
      },
    };
  } else if (bottom_filter_data === 3) {
    // archived
    submission_date_filter = {
      submission_date: {
        [Op.lt]: today, // Less than today
      },
    };
  }
  else if (bottom_filter_data === 4) {
    //today
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    submission_date_filter =
    {
      submission_date: {
        [Op.gte]: today,
        [Op.lt]: tomorrow,
      },
    };
  }

  assignments
    .findAndCountAll({
      include: [
        {
          model: m_classes,
        },
        {
          model: section_schema,
        },
        {
          model: staff_schema,
        }, {
          model: subject_modal,
          attributes: ["subject"]
        },
      ],
      where: {
        ...text_query,
        ...class_query,
        ...date_query,
        ...date_query2,
        ...submission_date_filter, // Add the submission date filter
      },
      order: new_conn.literal("id DESC"),
      offset: offset,
      limit: limit,
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.error("Error name:", err.name);
      console.error("Error message:", err.message);
      return res.status(500).send({ status: 0, message: "DB query failed" });
    });
};

const delete_docs_func = (req, res) => {
  const { session_data, files } = req.body;
  const { db_name } = session_data;

  let n = 1;
  files.map((el) => {
    const enterPath = "Files/" + db_name + "/" + el;
    fs.unlink(enterPath, (err) => {
      if (err) {
        console.error("Error deleting the file:", err);
      } else {
        if (n == files.length) {
          return res.send({ status: 1 });
        } else {
          n = parseInt(n) + 1;
          console.log("File " + enterPath + " deleted successfully.");
        }
      }
    });
  });
};

async function convert(enterPath, outputPath, name) {
  try {
    // let arr = name.split('.')
    // const enterPath = path.join(__dirname, `/public/Resume/${name}`);
    // const outputPath = path.join(__dirname, `/public/Resume/${arr[0]}.pdf`);
    // Read file
    let data = await fs.readFile(enterPath);
    let done = await lib_convert(data, ".pdf", undefined);
    await fs.writeFile(outputPath, done);
    await fs.unlink(enterPath, (err) => {
      if (err) {
        console.error("Error deleting the file:", err);
      } else {
        console.log("File " + enterPath + " deleted successfully.");
      }
    });
    return { success: true, fileName: name };
  } catch (err) {
    console.log(err);
    return { success: false };
  }
}


const upload_assignment_documents_func = (req, res) => {
  const maxFiles = req.query.maxFiles || 20;

  // Define storage engine
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      try {
        const db_name = file.originalname.split("~")[1];
        const destPath = path.join("Files", "Schools", db_name, "Assignment_docs");
        fs.mkdirSync(destPath, { recursive: true });
        cb(null, destPath);
      } catch (err) {
        console.error("Error creating folder:", err);
        cb(err); // important: call cb with error if folder creation fails
      }
    },
    filename: function (req, file, cb) {
      try {
        const assignment_id = file.originalname.split("~")[0];
        const suffix = file.originalname.split("~")[2];
        const originalFilename = file.originalname.split("~")[3];
        const ext = path.extname(originalFilename);
        const name = path.basename(originalFilename, ext);
        const newFilename = `${name}_${assignment_id}_${suffix}${ext}`;
        cb(null, newFilename);
      } catch (err) {
        console.error("Error generating filename:", err);
        cb(err); // also important
      }
    },
  });

  const upload = multer({ storage });

  // Run the upload
  upload.array("files", maxFiles)(req, res, async (err) => {
    if (err) {
      console.error("Multer Error:", err);
      return res.status(500).json({ error: "File upload failed." });
    }

    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ error: "No files uploaded." });
    }

    // Process files...
    // You can add your PDF conversion or logic here

    return res.send({ status: 1, message: "Files uploaded successfully." });
  });
};


const staff_registration_func = async (new_conn, req, res) => {
  const transaction = await new_conn.transaction();
  // const class_id = req.body.class;
  const staff_schema = new_conn.define("staff", staff_modal);
  const {
    staff_prefix,
    session_data,
    staff_type,
    department,
    name,
    gender,
    doj,
    dob,
    blood_group,
    nationality,
    adhaar,
    pan,
    email,
    religion,
    category,
    father_name,
    profile,
  } = req.body;
  const { session_year, db_name } = session_data;
  // console.log("");
  const password = generatePassword(8);
  const salt = await bcrypt.genSalt(10);
  const hashNew = await bcrypt.hash(password, salt);
  const profile_pic = profile
    ? name.split(" ")[0] + makeOTP(8) + ".png"
    : "dummy.png";

  const insert_staff_data = {
    staff_type,
    department,
    name,
    password: hashNew,
    gender,
    doj,
    dob,
    blood_group,
    nationality,
    adhaar,
    pan,
    email,
    religion,
    category,
    profile_pic,
    father_name,
  };

  try {
    const staff_response = await staff_schema.create(insert_staff_data);

    const staff_id =
      (staff_prefix?.prefix ? staff_prefix?.prefix + "-" : "") +
      createNumber(staff_response.id, staff_prefix?.digits);

    await staff_schema.update(
      { staff_id },
      { where: { id: staff_response.id } }
    );

    const pic_path = "./Files/Schools/" + db_name + "/Staff/St" + staff_response.id;

    // Create the folder (if not existaff)
    create_folder(pic_path, async () => {
      if (profile) {
        try {
          const base64Data = profile.split(",")[1];
          const originalFilePath = path.join(pic_path, profile_pic); // Use generated name

          // Step 1: Save original image
          fs.writeFileSync(originalFilePath, base64Data, "base64");

          // Step 2: Read original image buffer
          const imageBuffer = fs.readFileSync(originalFilePath);

          // Step 3: Resize to 250x250
          const resized250 = await resizeImg(imageBuffer, {
            width: 250,
            height: 250,
          });
          const resized250Path = path.join(pic_path, `250x250_${profile_pic}`);
          fs.writeFileSync(resized250Path, resized250);

          // Step 4: Resize to 50x50
          const resized50 = await resizeImg(imageBuffer, {
            width: 50,
            height: 50,
          });
          const resized50Path = path.join(pic_path, `50x50_${profile_pic}`);
          fs.writeFileSync(resized50Path, resized50);

          // Delete the original image (optional)
          fs.unlinkSync(originalFilePath);

          console.log("Resized staff images saved:", resized250Path, resized50Path);
        } catch (err) {
          console.error("Error processing staff profile image:", err);
        }
      }
    });


    await transaction.commit();
    const user_name = db_conn_name + ".U" + staff_response.id;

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

    sendEmail(html_body, email);
    return res.send({
      status: 1,
      staff_response,
    });
  } catch (error) {
    logErrorToFile('', 1, req, 'staff_registration_fun', error)
    await transaction.rollback();
    return res.send({
      status: 0,
    });
  }
};
const staff_search_func = async (new_conn, req, res) => {
  try {
    const { staff_id } = req.body; // Get staff_id from request parameters
    const staff_schema = new_conn.define("staff", staff_modal);
    const m_designation = new_conn.define("m_designation", m_designations_modal); // Assuming designation model
    staff_schema.belongsTo(m_designation, {
      foreignKey: "department",
      targetKey: "id",
    });
    // Fetch staff details first (to get department)
    const staff_data = await staff_schema.findOne({
      where: { id: staff_id },
      attributes: ["id", "name", "father_name", "department", "profile_pic", "role_type"], // Fetch specific attributes
      include: [
        {
          model: m_designation,
          attributes: ["designation"], // Select required designation fields
          required: false,
        },
      ],
    });

    if (!staff_data) {
      return res.status(404).send({
        status: 0,
        message: "Staff not found",
      });
    }


    return res.send({
      status: 1,
      staff_data,
      staff_menu: await getUserMenuFunc(new_conn, staff_id)
    });
  } catch (error) {
    console.error("Error fetching staff:", error);
    return res.status(500).send({
      status: 0,
      message: "Internal Server Error",
    });
  }
};

const staff_contacts_func = async (new_conn, req, res) => {
  const staff_schema = new_conn.define("staff", staff_modal);
  // const { step } = req.body;
  const {
    local_address,
    permanent_address,
    local_state,
    local_city,
    local_email,
    permanent_state,
    permanent_city,
    local_phone,
    permanent_phone,
    permanent_email,
    id,
  } = req.body;
  // console.log(step);
  // const f_phone
  staff_schema
    .update(
      {
        local_address,
        permanent_address,
        local_state,
        local_city,
        local_email,
        permanent_state,
        permanent_city,
        local_phone,
        permanent_phone,
        permanent_email,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((response) => {
      // sendEmail(password)
      return res.send({ staff: response });
    })
    .catch((err) => {
      logErrorToFile('', 1, req, 'staff_contacts_func', err)

      console.log(err);
    });
};

const staff_info_update_func = async (new_conn, req, res) => {
  const transaction = await new_conn.transaction();
  // const class_id = req.body.class;
  const staff_schema = new_conn.define("staff", staff_modal);
  const {
    session_data,
    staff_type,
    department,
    name,
    gender,
    doj,
    dob,
    blood_group,
    nationality,
    adhaar,
    pan,
    email,
    religion,
    category,
    father_name,
    profile,
    profile_pic,
    id,
  } = req.body;
  const { session_year, db_name } = session_data;
  const update_staff_data = {
    staff_type,
    department,
    name,
    gender,
    doj,
    dob,
    blood_group,
    nationality,
    adhaar,
    pan,
    email,
    religion,
    category,
    father_name,
  };
  if (profile) {
    const pic_path =
      "./Files/Schools/" + db_name + "/Staff/St" + id + "/" + profile_pic;
    fs.writeFile(pic_path, profile.split(",")[1], "base64", function (err) {
      if (err) {
        console.log(err);
      }
    });
  }

  try {
    const staff_response = await staff_schema.update(
      update_staff_data,
      {
        where: {
          id,
        },
      },
      { transaction }
    );
    await transaction.commit();
    return res.send({
      status: 1,
      staff_response,
    });
  } catch (error) {
    logErrorToFile('', 1, req, 'staff_info_update_func', error)
    await transaction.rollback();
    return res.send({
      status: 0,
    });
  }
};

const staff_documents_func = async (new_conn, req, res) => {
  const { documents, del_documents, id, session_data } = req.body;
  const { db_name } = session_data;
  const old_docs = documents.filter((item) => {
    return item.src.includes("/files");
  });
  let n = 1;
  console.log("======>");
  console.log(documents);

  const old_doc_arr =
    old_docs.length > 0
      ? old_docs.map((item) => {
        return {
          id: item.id,
          type: item.type,
          doc_file: item.src.split("/")[item.src.split("/").length - 1],
        };
      })
      : [];

  const new_docs = documents.filter((item) => {
    return !item.src.includes("/files");
  });
  const Documents_schema = new_conn.define(
    "staff_documents",
    staff_documents_modal
  );
  const img_array = [];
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
      const img_pic_name = item.label.split(" ")[0] + makeOTP(4) + ".png";
      const img_path =
        "./Files/Schools/" + db_name + "/Staff/St" + id + "/" + img_pic_name;
      fs.writeFile(img_path, item.src.split(",")[1], "base64", function (err) {
        if (err) {
          console.log(err);
        }
      });
      img_array.push({
        staff_id: id,
        type: item.type,
        doc_file: img_pic_name,
      });
      if (img_array.length == new_docs.length) {
        console.log(img_array);
        Documents_schema.bulkCreate(img_array)
          .then((response) => {
            console.log(response);
            return res.send({
              response: [...response, ...old_doc_arr],
              status: "new",
            });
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

const staff_bank_details_func = async (new_conn, req, res) => {
  const {
    beneficiary_name,
    bank_name,
    pass_book_img,
    ifsc_code,
    acc_num,
    cancelled_cheque,
    id,
    session_data,
  } = req.body;
  const { db_name } = session_data;

  const img_array = [];
  const staff_schema = new_conn.define("staff", staff_modal);
  try {
    if (!pass_book_img.includes("/files")) {
      const img_path =
        "./Files/Schools/" + db_name + "/Staff/St" + id + "/pass_book.png";
      fs.writeFile(
        img_path,
        pass_book_img.split(",")[1],
        "base64",
        function (err) {
          if (err) {
            console.log(err);
          }
        }
      );
    }

    if (cancelled_cheque && !cancelled_cheque.includes("/files")) {
      const img_path =
        "./Files/Schools/" +
        db_name +
        "/Staff/St" +
        id +
        "/cancelled_cheque.png";
      fs.writeFile(
        img_path,
        cancelled_cheque.split(",")[1],
        "base64",
        function (err) {
          if (err) {
            console.log(err);
          }
        }
      );
    }

    const response = await staff_schema.update(
      {
        beneficiary_name,
        bank_name,
        pass_book_img: "pass_book.png",
        ifsc_code,
        acc_num,
        cancelled_cheque: cancelled_cheque ? "cancelled_cheque.png" : "",
      },
      {
        where: {
          id,
        },
      }
    );
    return res.send({ response, status: 1 });
  } catch (error) {
    console.log(error);
    return res.send({ error, status: 0 });
  }
};

const update_staff_academic_details_func = async (new_conn, req, res) => {
  const {
    academic_qualifications,
    id,
    selected_classes,
    selected_subjects,
  } = req.body;

  const staff_schema = new_conn.define("staff", staff_modal);
  const staff_m_classess = new_conn.define("staff_m_classes", staff_m_classes_modal, { timestamps: false });
  const staff_m_subjects = new_conn.define("staff_m_subjects", staff_m_subjects_modal, { timestamps: false });


  try {
    // Step 1: Update staff academic qualification
    const response = await staff_schema.update(
      { academic_qualifications },
      { where: { id } }
    );

    // Step 2: Delete old class & subject mappings (optional but recommended)
    await staff_m_classess.destroy({ where: { staff_id: id } });
    await staff_m_subjects.destroy({ where: { staff_id: id } });

    // Step 3: Prepare new class mappings
    const classData = selected_classes.map(class_id => ({
      staff_id: id,
      class_id,
    }));

    // Step 4: Prepare new subject mappings
    const subjectData = selected_subjects.map(subject_id => ({
      staff_id: id,
      subject_id,
    }));

    // Step 5: Insert new records in bulk
    const res1 = await staff_m_classess.bulkCreate(classData);
    const res2 = await staff_m_subjects.bulkCreate(subjectData);

    return res.send({ response, classData, subjectData, status: 1 });
  } catch (error) {
    logErrorToFile('', 1, req, 'update_staff_academic_details_func', error)
    return res.send({ error, status: 0 });
  }
};

const get_staff_list_func = (new_conn, req, res) => {
  // const { query, date_range, staff_type, pageSize, offset, desgination_id } =
  //   req.body;
  const {
    query,
    date_range,
    staff_type,
    pageSize,
    offset,
    desgination_id,
    get_all,
  } = req.body;

  const staff_schema = new_conn.define("staff", staff_modal);
  const m_designation = new_conn.define("m_designation", m_designations_modal);

  staff_schema.belongsTo(m_designation, {
    foreignKey: "department",
    targetKey: "id",
  });

  const text_where =
    query == "" || query == undefined
      ? {}
      : {
        [Op.or]: [
          new_conn.literal(`LOWER("staff"."father_name") LIKE '%${query}%'`),
          new_conn.literal(`LOWER("staff"."name") LIKE '%${query}%'`),
          new_conn.literal(`CAST("staff"."id" AS TEXT) LIKE '%${query}%'`),
          new_conn.literal(
            `CAST("staff"."permanent_phone" AS TEXT) LIKE '%${query}%'`
          ),
        ],
      };

  const staff_type_query = staff_type ? { staff_type } : {};

  const start_date =
    date_range && date_range.length > 0
      ? new Date(
        new Date(date_range[0]).setHours(0, 0, 0, 0) + 24 * 60 * 60 * 1000
      )
      : "";
  const end_date =
    date_range && date_range.length > 0
      ? new Date(
        new Date(date_range[1]).setHours(0, 0, 0, 0) + 24 * 60 * 60 * 1000
      )
      : "";

  const date_range_query =
    date_range &&
      date_range.length > 0 &&
      date_range[0] != null &&
      date_range[1] != null
      ? {
        doj: {
          [Op.and]: [
            {
              [Op.gte]: start_date,
            },
            {
              [Op.lte]: end_date,
            },
          ],
        },
      }
      : {};

  const findAndCountOptions = {
    attributes: [
      "id", // Include the original id field
      ["id", "staff_id"], // Alias for staff id
      "profile_pic",
      "name",
      "department",
      "father_name",
      "permanent_phone",
      "gender",
      "status",
      "staff_type",
      "doj",
      "dob",
      "website_visibility",
    ],
    where: {
      deleted: false,
      ...text_where,
      ...date_range_query,
      ...staff_type_query,
    },
    order: [["id", "DESC"]], // Specify the order with the table alias
    // include: [
    //   {
    //     model: m_designation,
    //     attributes: [["id", "designation_id"], "designation"], // Alias for m_designation id
    //     ...(designation_id
    //       ? {
    //           where: { id: designation_id }, // Filter by designation_id if provided
    //         }
    //       : {}),
    //   },
    // ],
    include: [
      {
        model: m_designation,
        attributes: [["id", "designation_id"], "designation"],
        where: desgination_id ? { id: desgination_id } : undefined, // Apply filter only if designation_id is provided
      },
    ],
  };
  // console.log("designation_id",desgination_id);
  // Conditionally add limit and offset
  // if (pageSize > 1) {
  //   findAndCountOptions.limit = pageSize;
  //   findAndCountOptions.offset = offset;
  // }
  if (!get_all) {
    findAndCountOptions.limit = pageSize;
    findAndCountOptions.offset = offset;
  }
  // console.log("findAndCountOptions", findAndCountOptions);
  staff_schema
    .findAndCountAll(findAndCountOptions)
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      res
        .status(500)
        .send({ error: "An error occurred while fetching the staff list." });
    });
};










const get_staff_list_roles_func = (new_conn, req, res) => {
  const { query, desgination_id } = req.body;

  const staff_schema = new_conn.define("staff", staff_modal);
  const m_designation = new_conn.define("m_designation", m_designations_modal);

  staff_schema.belongsTo(m_designation, {
    foreignKey: "department",
    targetKey: "id",
  });
  staff_schema.belongsTo(m_designation, {
    foreignKey: "designation_id",
    targetKey: "id",
    as: "designation"
  });

  const text_where = query
    ? {
      [Op.or]: [
        new_conn.literal(`LOWER("staff"."father_name") LIKE '%${query}%'`),
        new_conn.literal(`LOWER("staff"."name") LIKE '%${query}%'`),
        new_conn.literal(`CAST("staff"."id" AS TEXT) LIKE '%${query}%'`),
        new_conn.literal(
          `CAST("staff"."permanent_phone" AS TEXT) LIKE '%${query}%'`
        ),
      ],
    }
    : {};

  // const staff_type_query = staff_type ? { staff_type } : {};

  staff_schema
    .findAll({
      attributes: [
        "id",
        "staff_id",
        "name",
        "father_name",
        "department",
      ],
      where: {
        deleted: false,
        ...text_where,
        // ...staff_type_query,
      },
      order: [["id", "DESC"]],
      include: [
        {
          model: m_designation,
          attributes: ["designation"],
          where: desgination_id ? { id: desgination_id } : undefined,
        },
        // {
        //   model: m_designation,
        //   as: "designation",
        //   attributes: [["designation"]],
        //   where: desgination_id ? { id: desgination_id } : undefined,
        // },
      ],
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      res
        .status(500)
        .send({ error: "An error occurred while fetching the staff list." });
    });
};
const get_staff_documents_func = (new_conn, req, res) => {
  const { id } = req.body;
  const Documents_schema = new_conn.define(
    "staff_documents",
    staff_documents_modal
  );
  Documents_schema.findAll({
    where: {
      staff_id: id,
    },
  })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const delete_staff_func = (new_conn, req, res) => {
  const { deleted_staff } = req.body;
  const staff_schema = new_conn.define("staff", staff_modal);
  staff_schema
    .update(
      { deleted: true },
      {
        where: {
          id: {
            [Op.in]: deleted_staff,
          },
        },
      })
    .then((response) => {
      return res.send({ status: 1 });
    })
    .catch((err) => {
      console.log(err);
    });
};

const get_leave_reqs_func = (new_conn, req, res) => {
  // Define models
  const students = new_conn.define("students", student_modal);
  const promotion = new_conn.define("promotion_table", promotion_Modal);
  const st_leaves = new_conn.define("st_leaves", st_leaves_modal);

  // Define associations
  st_leaves.belongsTo(promotion, { foreignKey: "id", targetKey: "id" });

  // Join promotion.s_reg_no with students.id
  promotion.belongsTo(students, { foreignKey: "s_reg_no", targetKey: "id" });

  const { query, date_range, status, pageSize, pageIndex } = req.body;

  const text_where =
    !query
      ? {}
      : {
        [Op.or]: [
          client.literal(`LOWER(name) LIKE '%${query.toLowerCase()}%'`),
          client.literal(`CAST(promotion_table.s_reg_no AS text) LIKE '%${query}%'`)
        ],
      };

  const offset = pageSize * pageIndex - pageSize;

  const start_date =
    date_range?.length > 0
      ? new Date(new Date(date_range[0]).setHours(0, 0, 0, 0) + 24 * 60 * 60 * 1000)
      : null;
  const end_date =
    date_range?.length > 0
      ? new Date(new Date(date_range[1]).setHours(0, 0, 0, 0) + 24 * 60 * 60 * 1000)
      : null;

  const date_range_query =
    start_date && end_date
      ? {
        leave_from: { [Op.gte]: start_date },
        leave_to: { [Op.lte]: end_date },
      }
      : {};


  const status_query = status ? { status: parseInt(status) } : {};

  st_leaves
    .findAndCountAll({
      where: {
        ...date_range_query,
        ...status_query,
      },
      include: [
        {
          model: promotion,
          required: true,
          include: [
            {
              model: students,
              // required: true,
              where: text_where, // if you're searching on student fields
            },
          ],
        },
      ],
      limit: pageSize,
      offset,
      order: new_conn.literal("st_leaves.id DESC"),
    })
    .then((response) => res.send(response))
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });

};


const leave_action_func = (new_conn, req, res) => {
  const { status, ids, fcm_id } = req.body;
  const st_leaves = new_conn.define("st_leaves", st_leaves_modal);
  st_leaves
    .update(
      {
        status,
      },
      {
        where: {
          id: {
            [Op.in]: ids,
          },
        },
      }
    )
    .then((response) => {
      sendPushNotification(
        fcm_id,
        'Leave Request',
        status == 1
          ? 'Your leave request has been approved.'
          : 'Your leave request has been rejected.',
        {}
      );

      return res.send({ response, status: 1 });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const create_m_boards_func = (req, res) => {
  const { board_name } = req.body;
  Modal.m_boards_table
    .create({
      board_name,
    })
    .then((response) => {
      return res.send({ response, status: 1 });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const delete_m_boards_func = (req, res) => {
  const { id } = req.body;
  Modal.m_boards_table
    .update(
      {
        deleted: true,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((response) => {
      return res.send({ response, status: 1 });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const update_m_boards_func = (req, res) => {
  const { board_name, id } = req.body;
  Modal.m_boards_table
    .update(
      {
        board_name,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((response) => {
      return res.send({ response, status: 1 });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_m_boards_func = (req, res) => {
  Modal.m_boards_table
    .findAll({
      where: { deleted: false },
      order: client.literal("id DESC"),
      attributes: { exclude: ["createdAt", "updatedAt"] }, // Exclude timestamps
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const create_m_classes_func = (req, res) => {
  const { class_name, board_id } = req.body;
  Modal.m_classes_table
    .create({
      class_name,
      board_id,
    })
    .then((response) => {
      return res.send({ response, status: 1 });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const delete_m_classes_func = (req, res) => {
  const { id } = req.body;
  Modal.m_classes_table
    .update(
      {
        deleted: true,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((response) => {
      return res.send({ response, status: 1 });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const update_m_classes_func = (req, res) => {
  const { class_name, id } = req.body;
  Modal.m_classes_table
    .update(
      {
        class_name,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((response) => {
      return res.send({ response, status: 1 });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const save_all_classes_func = async (req, res) => {
  const { new_classes, update_classes, board_id } = req.body;
  // const
  const m_classes = Modal.m_classes_table;
  let n = 1;
  if (new_classes.length > 0 && update_classes.length == 0) {
    await m_classes.bulkCreate(new_classes);
    await Modal.m_boards_table.update(
      {
        has_classes: true,
      },
      {
        where: {
          id: new_classes[0]?.board_id,
        },
      }
    );
    return res.send({ status: 1 });
  } else {
    if (new_classes.length > 0) {
      await m_classes.bulkCreate(new_classes);
    }
    if (update_classes.length > 0) {
      update_classes.map((li) => {
        m_classes
          .update(
            {
              class_name: li.class_name,
              deleted: li.deleted,
              class_serial: li.class_serial,
            },
            {
              where: {
                id: li.id,
              },
            }
          )
          .then((response) => {
            if (n == update_classes.length) {
              return res.send({ status: 1 });
            } else {
              n = parseInt(n) + 1;
            }
          })
          .catch((err) => {
            console.log(err);
            // return res.send({ status: 0 });
          });
      });
    }
  }
};

const get_m_classes_func = (req, res) => {
  const { board_id } = req.body;
  Modal.m_classes_table
    .findAll({
      where: {
        deleted: false,
        board_id,
      },
      order: client.literal("class_serial ASC"),
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const create_m_subjects_func = (req, res) => {
  // console.log(req.body);
  const { classes, subject, board_id } = req.body;
  Modal.m_subject_schema
    .create({ classes, subject, board_id })
    .then(async (response) => {
      await Modal.m_boards_table.update(
        {
          has_subjects: true,
        },
        {
          where: {
            id: board_id,
          },
        }
      );
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const update_m_subjects_func = (req, res) => {
  const { classes, subject, board_id, id } = req.body;
  Modal.m_subject_schema
    .update(
      {
        classes,
        subject,
        board_id,
      },
      {
        where: {
          id,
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

const delete_m_subjects_func = (req, res) => {
  const { id } = req.body;
  Modal.m_subject_schema
    .update(
      {
        deleted: true,
      },
      {
        where: {
          id,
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

const get_m_subjects_func = (req, res) => {
  const { id, board_id, class_id } = req.body;
  const m_class_query = class_id
    ? {
      classes: {
        [Op.like]: `%${class_id}%`,
      },
    }
    : {};
  Modal.m_subject_schema
    .findAll({
      where: {
        deleted: false,
        board_id,
        ...m_class_query,
      },
      order: client.literal("id DESC"),
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const create_m_chapters_func = async (req, res) => {
  const { subject_id, chapter_name, img_file, chapter_img, class_id } =
    req.body;
  try {
    const subject_chapters_response = await Modal.m_chapters_schema.create({
      class_id,
      subject_id: subject_id,
      chapter_name: chapter_name,
      chapter_img,
    });
    if (img_file) {
      fs.writeFile(
        "./Files/Schools/Chapters/" +
        subject_chapters_response.id +
        chapter_img,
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

const update_m_chapters_func = async (req, res) => {
  const { subject_id, chapter_name, img_file, chapter_img, class_id, id } =
    req.body;
  try {
    const subject_chapters_response = await Modal.m_chapters_schema.update(
      {
        class_id,
        subject_id: subject_id,
        chapter_name: chapter_name,
        chapter_img,
      },
      {
        where: {
          id,
        },
      }
    );
    if (img_file) {
      fs.writeFile(
        "./Files/Schools/Chapters/" + id + chapter_img,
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

const get_m_chapters_func = async (req, res) => {
  const { subject_id, class_id, board_id } = req.body;
  const class_query = class_id ? { class_id } : {};
  const subject_query = subject_id ? { subject_id } : {};
  const board_query = board_id ? { board_id } : {};

  const m_class_schema = Modal.m_classes_table;
  const m_subjects_schema = Modal.m_subject_schema;
  const m_chapters_schema = Modal.m_chapters_schema;
  m_chapters_schema.belongsTo(m_class_schema, { foreignKey: "class_id" });
  m_chapters_schema.belongsTo(m_subjects_schema, { foreignKey: "subject_id" });

  try {
    const subject_chapters_response = await m_chapters_schema.findAll({
      where: {
        deleted: false,
        ...class_query,
        ...subject_query,
        // ...board_query
      },
      include: [
        {
          model: m_class_schema,
          where: {
            ...board_query,
          },
          required: true,
        },
        {
          model: m_subjects_schema,
          required: true,
        },
      ],
      order: client.literal("m_subject_table.subject ASC"),
    });

    return res.send(subject_chapters_response);
  } catch (error) {
    console.log(error);
    return res.send({ status: 0 });
  }
};

const delete_m_chapters_func = async (req, res) => {
  const { id } = req.body;
  try {
    const subject_chapters_response = await Modal.m_chapters_schema.update(
      {
        deleted: true,
      },
      {
        where: {
          id,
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

const create_m_topics_func = (req, res) => {
  // const topics_table = new_conn.define('m_topics_table', m_topics_modal)
  Modal.m_topics_schema
    .create(req.body.insert_values)
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_m_topics_func = async (req, res) => {
  const { subject_id, class_id, chapter_id, board_id } = req.body;
  const class_query = class_id ? { class_id } : {};
  const subject_query = subject_id ? { subject_id } : {};
  const board_query = board_id ? { board_id } : {};
  const chapter_query = chapter_id ? { chapter_id } : {};

  const m_topics_schema = Modal.m_topics_schema;
  const m_class_schema = Modal.m_classes_table;
  const m_subjects_schema = Modal.m_subject_schema;
  const m_chapters_schema = Modal.m_chapters_schema;
  m_topics_schema.belongsTo(m_chapters_schema, { foreignKey: "chapter_id" });
  m_chapters_schema.belongsTo(m_class_schema, { foreignKey: "class_id" });
  m_chapters_schema.belongsTo(m_subjects_schema, { foreignKey: "subject_id" });

  try {
    const subject_topics_response = await m_topics_schema.findAll({
      where: {
        deleted: false,
        ...chapter_query,
      },
      include: [
        {
          model: m_chapters_schema,
          where: {
            ...class_query,
            ...subject_query,
          },
          include: [
            {
              model: m_class_schema,
              where: {
                ...board_query,
              },
              required: true,
            },
            {
              model: m_subjects_schema,
              required: true,
            },
          ],
          required: true,
        },
      ],
      order: client.literal("m_chapters_table.chapter_name ASC"),
    });

    return res.send(subject_topics_response);
  } catch (error) {
    console.log(error);
    return res.send({ status: 0 });
  }
};

const update_m_topics_func = (req, res) => {
  // const topics_table = new_conn.define('m_topics_table', m_topics_modal)
  const { class_id, subject_id, chapter_id, topic, description, id } = req.body;
  Modal.m_topics_schema
    .update(
      {
        class_id,
        subject_id,
        chapter_id,
        topic,
        description,
      },
      {
        where: {
          id,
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

const delete_m_topics_func = (req, res) => {
  // const topics_table = new_conn.define('m_topics_table', m_topics_modal)
  const { id } = req.body;
  Modal.m_topics_schema
    .update(
      {
        deleted: true,
      },
      {
        where: {
          id,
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

const create_exam_func = (new_conn, req, res) => {
  const exams = new_conn.define("exams", exams_modal);
  const { exam_name, month, classes } = req.body;
  exams
    .create({ exam_name, month, classes })
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_alloted_schedule_func = async (new_conn, req, res) => {
  // Define the models
  const exam_schedule_schema = new_conn.define(
    "exam_schedule",
    exam_schedule_modal
  );

  const subject_schema = new_conn.define(
    "m_subject_tables",
    m_school_subject_modal
  );

  const exams_schema = new_conn.define(
    "exams",
    exams_modal // Define the schema for exams
  );

  // Define associations
  exam_schedule_schema.belongsTo(subject_schema, { foreignKey: "subject_id" });
  exam_schedule_schema.belongsTo(exams_schema, { foreignKey: "exam_id" });

  // Destructure class_id from req.body
  const { class_id } = req.body;

  try {
    if (class_id) {
      // Find all exam schedules matching the class_id and include associated models
      const schedules = await exam_schedule_schema.findAll({
        where: { class_id },
        attributes: [
          "date_of_exam",
          "exam_id",
          "starting_time_of_exam",
          "ending_time_of_exam",
        ],
        include: [
          {
            model: subject_schema,
            attributes: ["subject"], // from m_subject_tables
          },
          {
            model: exams_schema,
            attributes: ["exam_name"], // from exams
          },
        ],
        order: [
          ["date_of_exam", "ASC"],              // first sort by date
          ["starting_time_of_exam", "ASC"],     // then by start time
        ],
      });

      // Send the found schedules as the response
      res.status(200).json(schedules);
    } else {
      res.status(200).json([]);
    }
  } catch (error) {
    console.error("Error fetching exam schedules:", error);
    res
      .status(500)
      .json({ error: "An error occurred while fetching the exam schedules" });
  }
};

const update_exam_func = (new_conn, req, res) => {
  const exams = new_conn.define("exams", exams_modal);
  const { exam_name, month, classes, id } = req.body;
  exams
    .update({ exam_name, month, classes }, { where: { id } })
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_exam_func = (new_conn, req, res) => {
  const exams = new_conn.define("exams", exams_modal);
  const { weightage_flag, schedule } = req.body;

  // Conditional subquery for weightage
  const weightage_subquery = weightage_flag
    ? ` ,(SELECT mwt.id FROM marks_weightage_tables mwt WHERE mwt.exams LIKE CONCAT('%', CAST(ex.id AS TEXT), '%') ) AS mwt_data `
    : ``;

  // Add a WHERE clause conditionally based on the schedule
  const schedule_condition = schedule == 1 ? ` WHERE ex.status = 1 ` : ``;

  // Main SQL query to select exams and optionally join weightage data
  const sql =
    `SELECT ex.id, ex.status, ex.exam_name, ex.exam_serial,ex.exam_term, ex.exam_type, ex.min_marks, ex.max_marks, ex.weightage` +
    weightage_subquery +
    ` FROM exams ex ` +
    schedule_condition + // Add the conditional WHERE clause
    ` ORDER BY ex.exam_serial ASC`; // Sort exams by exam_serial in ascending order

  // Executing the query
  new_conn
    .query(sql)
    .then((response) => {
      return res.send(response[0]); // Send the results
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 }); // Send error response in case of failure
    });
};

const delete_exam_func = (new_conn, req, res) => {
  const exams = new_conn.define("exams", exams_modal);
  const { id } = req.body;
  exams
    .destroy({ where: { id } })
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};
const update_exam_status = (new_conn, req, res) => {
  const exams = new_conn.define("exams", exams_modal);
  const { id, status } = req.body;
  exams
    .update({ status: status }, { where: { id } })
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const create_time_table_func = (new_conn, req, res) => {
  // console.log({new_conn});
  const { insert_data } = req.body;
  const time_table_schema = new_conn.define("time_table", time_table_modal);



  time_table_schema
    .bulkCreate(insert_data)
    .then(async (result) => {
      res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

// const update_time_table_func = (new_conn, req, res) => {
//   const { update_data, id } = req.body;
//   const time_table_schema = new_conn.define("time_table", time_table_modal);
//   const time_table_description = new_conn.define(
//     "time_table_description",
//     time_table_description_modal
//   );
//   time_table_schema
//     .update(update_data, {
//       where: {
//         id: { [Op.in]: id }, // Use Op.in to match multiple IDs
//       },
//     })
//     .then(async (result) => {

//       res.send({ status: 1, result });
//     })
//     .catch((err) => {
//       console.log(err);
//       return res.send({ status: 0 });
//     });
// };
const update_time_table_func = (new_conn, req, res) => {
  const { update_data, id, new_update_week, insert_data } = req.body;
  const time_table_schema = new_conn.define("time_table", time_table_modal);
  const time_table_description = new_conn.define(
    "time_table_description",
    time_table_description_modal
  );
  // Update existing time table entries
  time_table_schema
    .update(update_data, {
      where: {
        id: { [Op.in]: id }, // Use Op.in to match multiple IDs
      },
    })
    .then(async (result) => {
      // Check if there are new weeks to be added
      if (
        new_update_week &&
        new_update_week.length > 0 &&
        insert_data &&
        insert_data.length > 0
      ) {
        try {
          // Insert new entries into the time_table_description table
          await time_table_schema.bulkCreate(insert_data);
          res.send({
            status: 1,
            result,
            message: "Updated and new entries added successfully.",
          });
        } catch (err) {
          console.log("Error inserting new entries:", err);
          res.send({ status: 0, message: "Error adding new entries." });
        }
      } else {
        res.send({
          status: 1,
          result,
          message: "Updated successfully with no new entries.",
        });
      }
    })
    .catch((err) => {
      console.log("Error updating existing entries:", err);
      return res.send({ status: 0, message: "Update failed." });
    });
};

const delete_time_table_func = (new_conn, req, res) => {
  const { day, id } = req.body;
  const time_table_schema = new_conn.define("time_table", time_table_modal);
  time_table_schema
    .destroy({
      where: {
        id,
      },
    })
    .then((result) => {
      res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_time_table_func = async (new_conn, req, res) => {
  const { class_id, section_id, session, shift_id } = req.body;
  const time_table_schema = await new_conn.define(
    "time_table",
    time_table_modal
  );
  // const time_table_description = await new_conn.define('time_table_description', time_table_description_modal)
  // time_table_schema.hasMany(time_table_description, { foreignKey: "tt_id" });

  const section_query = section_id ? { section_id } : {};
  const shift_query = shift_id ? { shift_id } : {};

  time_table_schema
    .findAll({
      where: {
        class_id,
        session,
        ...section_query,
        ...shift_query,
      },
    })
    .then((result) => {
      res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_school_schedule_func = (new_conn, req, res) => {
  const { session_data } = req.body;
  const { session_year }
    = session_data
  const shifts_table = new_conn.define("shifts_table", shifts_modal);

  shifts_table
    .findAll({
      where: { deleted: false, session_year },
      attributes: { exclude: ["createdAt", "updatedAt", "deleted"] }, // Exclude unnecessary fields
    })
    .then((result) => {
      res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const create_teacher_subject_func = (new_conn, req, res) => {
  const teacher_subjects_schema = new_conn.define(
    "teacher_subjects",
    teacher_subjects_modal
  );
  const { teacher_id, subject_id, class_id, section_id } = req.body;
  teacher_subjects_schema
    .create({
      teacher_id,
      subject_id,
      class_id,
      section_id,
    })
    .then((result) => {
      res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const update_teacher_subject_func = (new_conn, req, res) => {
  const teacher_subjects_schema = new_conn.define(
    "teacher_subjects",
    teacher_subjects_modal
  );
  const { teacher_id, subject_id, class_id, section_id, id } = req.body;
  teacher_subjects_schema
    .update(
      {
        teacher_id,
        subject_id,
        class_id,
        section_id,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((result) => {
      res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_teacher_subject_func = (new_conn, req, res) => {
  const teacher_subjects_schema = new_conn.define(
    "teacher_subjects",
    teacher_subjects_modal
  );
  const teacher_schema = new_conn.define("staff", staff_modal);
  const subjects_schema = new_conn.define(
    "m_subject_table",
    m_school_subject_modal
  );
  const m_class_schema = new_conn.define("m_classes", m_school_classes_modal);
  const section_schema = new_conn.define("class_sections_table", section_Modal);
  teacher_subjects_schema.belongsTo(teacher_schema, {
    foreignKey: "teacher_id",
  });
  subjects_schema.hasMany(teacher_subjects_schema, {
    foreignKey: "subject_id",
  });
  teacher_subjects_schema.belongsTo(m_class_schema, { foreignKey: "class_id" });
  teacher_subjects_schema.belongsTo(section_schema, {
    foreignKey: "section_id",
  });

  const { teacher_id, subject_id, class_id, section_id } = req.body;

  const teacher_query = teacher_id ? { teacher_id } : {};
  const subject_query = subject_id ? { subject_id } : {};
  // const class_query = class_id ? { class_id } : {};
  const section_query = section_id ? { section_id } : {};

  subjects_schema
    .findAll({
      where: {
        deleted: false,
        class_id,
      },
      include: [
        {
          model: teacher_subjects_schema,
        },
      ],
      order: [
        ["subject", "ASC"], // Assuming subject_name is a field in subjects_schema
      ],
    })
    // teacher_subjects_schema.findAll({
    // })
    .then((result) => {
      res.send(result);
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const delete_teacher_subject_func = (new_conn, req, res) => {
  const teacher_subjects_schema = new_conn.define(
    "teacher_subjects",
    teacher_subjects_modal
  );
  const { id } = req.body;
  teacher_subjects_schema
    .destroy({
      where: {
        id,
      },
    })
    .then((result) => {
      res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const submit_teacher_subject_values_func = async (new_conn, req, res) => {
  const teacher_subjects_schema = new_conn.define(
    "teacher_subjects",
    teacher_subjects_modal
  );
  const { new_values, old_values, del_values } = req.body;
  try {
    if (new_values.length > 0) {
      await teacher_subjects_schema.bulkCreate(new_values);
    }

    if (old_values.length > 0) {
      old_values.map(async (el) => {
        await teacher_subjects_schema.update(
          {
            teacher_id: el.teachere_id,
            class_teacher: el.class_teacher,
          },
          {
            where: {
              id: el.id,
            },
          }
        );
      });
    }

    if (del_values.length > 0) {
      del_values.map(async (el) => {
        await teacher_subjects_schema.destroy({
          where: {
            id: el.id,
          },
        });
      });
    }
    return res.send({ status: 1 });
  } catch (error) {
    console.log(error);
    return res.send({ status: 0 });
  }
};

const submit_exams_values_func = async (new_conn, req, res) => {
  const exam_schema = await new_conn.define("exams", exams_modal);
  const { new_values, old_values, del_values } = req.body;
  try {
    if (new_values?.length > 0) {
      await exam_schema?.bulkCreate(new_values);
    }

    if (old_values?.length > 0) {
      old_values?.map(async (el) => {
        await exam_schema.update(
          {
            exam_type: el.exam_type,
            exam_name: el.exam_name,
            exam_term: el.exam_term,
            max_marks: parseFloat(el.max_marks),
            min_marks: parseFloat(el.min_marks),
            exam_serial: el.exam_serial,
            weightage: parseFloat(el?.weightage),
            session: el?.session,
          },
          {
            where: {
              id: el.id,
            },
          }
        );
      });
    }

    if (del_values?.length > 0) {
      del_values?.map(async (el) => {
        await exam_schema?.destroy({
          where: {
            id: el.id,
          },
        });
      });
    }
    return res.send({ status: 1 });
  } catch (error) {
    console.log(error);
    logErrorToFile('', 1, req, 'submit_exams_values_func', error)
    return res.send({ status: 0 });
  }
};
const deleteExamValuesFunc = async (new_conn, req, res) => {
  const exam_schema = await new_conn.define("exams", exams_modal);
  const { del_id } = req.body;

  try {
    await exam_schema.destroy({
      where: {
        id: del_id,
      },
    });
    res.send({ status: 1, message: "Delted Successfully" });
  } catch (error) {
    console.error("Error during deletion:", error);
    throw error; // Let the parent function handle the error
  }
};

const submit_exam_schedule_values_func = async (new_conn, req, res) => {
  const exam_schedule_schema = await new_conn.define(
    "exam_schedule",
    exam_schedule_modal
  );

  const { new_values, old_values, del_values } = req.body;

  try {
    let created = [];
    let updated = [];
    let deleted = [];

    // ✅ Insert new values
    if (new_values.length > 0) {
      created = await exam_schedule_schema.bulkCreate(new_values, { returning: true });
    }

    // ✅ Update old values
    if (old_values.length > 0) {
      updated = await Promise.all(
        old_values.map(async (li) => {
          await exam_schedule_schema.update(
            {
              date_of_exam: li.date_of_exam,
              starting_time_of_exam: li.starting_time_of_exam,
              ending_time_of_exam: li.ending_time_of_exam,
              min_marks: li.min_marks,
              max_marks: li.max_marks,
              allow_same_day: li?.allow_same_day,
            },
            {
              where: { id: li.id },
            }
          );
          // fetch updated row to return in response
          return exam_schedule_schema.findOne({ where: { id: li.id } });
        })
      );
    }

    // ✅ Delete values
    if (del_values.length > 0) {
      deleted = await exam_schedule_schema.destroy({ where: { id: del_values[0] } });
    }

    return res.send({
      status: 1,
      created,
      updated,
      deleted,
    });
  } catch (error) {
    logErrorToFile('', 1, req, 'submit_exam_schedule_values_func', error);
    return res.send({ status: 0, error: error.message });
  }
};


// const get_exam_schedule_func = async (new_conn, req, res) => {
//   const exam_schedule_schema = await new_conn.define(
//     "exam_schedule",
//     exam_schedule_modal
//   );
//   const subject_schema = await new_conn.define(
//     "m_subject_table",
//     m_school_subject_modal
//   );
//   subject_schema.hasMany(exam_schedule_schema, { foreignKey: "subject_id" });
//   const { class_id, subject_id, exam_id } = req.body;
//   const subject_query = subject_id ? { id: subject_id } : {};
//   const exam_id_query = exam_id
//     ? {
//       where: {
//         exam_id,
//       },
//     }
//     : {};
//   // const subject_exam_sched_query = subject_id ? {
//   //     subject_id,
//   //     class_id
//   // } : {};
//   subject_schema
//     .findAll({
//       where: {
//         class_id,
//         ...subject_query,
//         deleted: false,
//       },
//       attributes: ["id", "subject_id", "subject"],
//       include: [
//         {
//           model: exam_schedule_schema,
//           attributes: [
//             "id",
//             "exam_id",
//             "subject_id",
//             "class_id",
//             "date_of_exam",
//             "starting_time_of_exam",
//             "ending_time_of_exam",
//             "max_marks",
//             "min_marks",
//           ],
//           ...exam_id_query,
//           required: false,
//           // where: {
//           //     ...subject_exam_sched_query
//           // }
//         },
//       ],
//       order: [["subject", "ASC"]],
//     })
//     .then((result) => {
//       res.send(result);
//     })
//     .catch((err) => {
//       console.log(err);
//       return res.send({ status: 0 });
//     });
// };
const get_exam_schedule_func = async (new_conn, req, res) => {
  try {
    const exam_schedule_schema = await new_conn.define(
      "exam_schedule",
      exam_schedule_modal
    );
    const subject_schema = await new_conn.define(
      "m_subject_table",
      m_school_subject_modal
    );

    // Define association
    subject_schema.hasMany(exam_schedule_schema, { foreignKey: "subject_id" });

    const { class_id, subject_id, exam_id } = req.body;

    // Build dynamic where conditions
    const subjectWhere = {
      class_id,
      deleted: false,
      ...(subject_id && { id: subject_id })
    };

    const examScheduleWhere = {
      ...(exam_id && { exam_id })
    };

    // Single optimized query
    const result = await subject_schema.findAll({
      where: subjectWhere,
      attributes: ["id", "subject_id", "subject"],
      include: [
        {
          model: exam_schedule_schema,
          attributes: [
            "id",
            "exam_id",
            "subject_id",
            "class_id",
            "date_of_exam",
            "starting_time_of_exam",
            "ending_time_of_exam",
            "max_marks",
            "min_marks",
            "allow_same_day"
          ],
          where: examScheduleWhere,
          required: false
        },
      ],
      order: [["subject", "ASC"]],
    });

    res.send(result);

  } catch (err) {
    console.log(err);
    return res.send({ status: 0 });
  }
};
// const get_st_marks_func = async (new_conn, req, res) => {
//   // console.log(req.body);
//   const students = new_conn.define("students", student_modal);
//   const promotion_table = new_conn.define("promotion_table", promotion_Modal);
//   const exam_schedule_schema = await new_conn.define(
//     "exam_schedule",
//     exam_schedule_modal
//   );
//   const subject_schema = await new_conn.define(
//     "m_subject_table",
//     m_school_subject_modal
//   );
//   // const st_marks_schema = await new_conn.define(
//   //   "student_marks",
//   //   student_marks_modal
//   // );
//   // subject_schema.hasMany(exam_schedule_schema, { foreignKey: "subject_id" });

//   promotion_table.belongsTo(students, {
//     foreignKey: "s_reg_no",
//     targetKey: "id",
//   });
//   // promotion_table.hasMany(st_marks_schema, { foreignKey: "promotion_id" });

//   const { class_id, section_id, exam_schedule_id, session_data } = req.body;
//   const { session_year } = session_data;
//   // const schedule_query = exam_schedule_id
//   //   ? {
//   //     exam_schedule_id,
//   //   }
//   //   : {};

//   promotion_table
//     .findAll({
//       where: {
//         class_id,
//         section_id,
//         session: session_year,
//       },
//       attributes: ["id", "s_reg_no"],
//       include: [
//         {
//           model: students,
//           where: {
//             deleted: false,
//           },
//           attributes: ["id", "st_id", "name", "father_name"],
//         },
//         // {
//         //   model: st_marks_schema,
//         //   where: {
//         //     ...schedule_query,
//         //   },
//         //   required: false,
//         // },
//       ],
//       // order: new_conn.literal("id DESC"),
//       order: [[students, "name", "ASC"]],
//     })
//     .then((result) => {
//       res.send(result);
//     })
//     .catch((err) => {
//       console.log(err);
//       return res.send({ status: 0 });
//     });
// };


const get_st_marks_func = async (new_conn, req, res) => {
  try {
    const students = new_conn.define("students", student_modal);
    const promotion_table = new_conn.define("promotion_table", promotion_Modal);
    const student_subjects = new_conn.define("student_subjects", student_subject_modal);

    promotion_table.hasMany(student_subjects, { foreignKey: "promotion_id" });
    student_subjects.belongsTo(promotion_table, { foreignKey: "promotion_id" });

    promotion_table.belongsTo(students, {
      foreignKey: "s_reg_no",
      targetKey: "id",
    });
    students.hasMany(promotion_table, {
      foreignKey: "s_reg_no",
      sourceKey: "id",
    });

    const { class_id, section_id, exam_schedule_id, session_data } = req.body;
    const { session_year } = session_data;

    const result = await promotion_table.findAll({
      where: {
        class_id,
        section_id,
        session: session_year,
        status: 1,
        deleted: false,
      },
      attributes: ["id", "s_reg_no"],
      include: [
        {
          model: students,
          where: { deleted: false },
          attributes: ["id", "st_id", "name", "father_name"],
        },
        {
          model: student_subjects,
          where: { deleted: false },
          required: false, // so student still comes even if no subjects
          attributes: ["subject_id"],
        },
      ],
      order: [[students, "name", "ASC"]],
    });

    const modifiedResult = result.map((item) => {
      const data = item.toJSON();
      return {
        ...data,
        student_marks: [], // keeping your existing structure
      };
    });

    res.send(modifiedResult);
  } catch (err) {
    console.log(err);
    return res.send({ status: 0 });
  }
};



// const submit_st_marks_func = async (new_conn, req, res) => {
//   const st_marks_schema = await new_conn.define(
//     "student_marks",
//     student_marks_modal
//   );
//   const exam_schedule_schema = await new_conn.define(
//     "exam_schedule",
//     exam_schedule_modal
//   );
//   const { st_marks_array, new_values, old_values, first_time, session_data } = req.body;
//   const { db_name } = session_data
//   try {
//     if (new_values.length > 0) {
//       await st_marks_schema.bulkCreate(new_values);
//       if (first_time) {
//         await exam_schedule_schema.update(
//           {
//             marks_entered: true,
//           },
//           {
//             where: {
//               id: new_values[0]?.exam_schedule_id,
//             },
//           }
//         );
//       }
//     }

//     if (old_values.length > 0) {
//       old_values.map(async (li) => {
//         const st_upd = await st_marks_schema.update(
//           {
//             obtained_marks: li.obtained_marks,
//             absent: li.absent,
//           },
//           {
//             where: {
//               id: li.id,
//             },
//           }
//         );
//         console.log({ st_upd });
//       });
//     }
//     res.send({ status: 1 });
//   } catch (error) {
//     console.log(error);
//     logErrorToFile(db_name, 1, req, "submit_st_marks_func", error)
//     res.send({ status: 0 });
//   }
// };
const submit_st_marks_func = async (new_conn, req, res) => {
  const st_marks_schema = await new_conn.define(
    "student_marks",
    student_marks_modal
  );
  const exam_schedule_schema = await new_conn.define(
    "exam_schedule",
    exam_schedule_modal
  );

  const { st_marks_array, session_data } = req.body;
  const { db_name, session_year } = session_data;

  try {
    const allMarks = st_marks_array.map((s) => s.student_marks[0]);

    const toDelete = [];
    const toInsert = [];

    for (const mark of allMarks) {
      const { id, absent, obtained_marks, ...rest } = mark;

      // ✅ Rule 6: id present & obtained_marks=null & absent=false → just delete
      if (id && obtained_marks == null && !absent) {
        toDelete.push(id);
        continue;
      }

      // Rule 2: id present & absent=true & obtained_marks=null → delete + insert
      if (id && absent && obtained_marks == null) {
        toDelete.push(id);
        toInsert.push({ absent, obtained_marks, ...rest, session: session_year });
        continue;
      }

      // Rule 3: id not present & absent=true → insert
      if (!id && absent) {
        toInsert.push({ absent, obtained_marks, ...rest, session: session_year });
        continue;
      }

      // Rule 4: id present & obtained_marks != null → delete + insert
      if (id && obtained_marks != null) {
        toDelete.push(id);
        toInsert.push({ absent, obtained_marks, ...rest, session: session_year });
        continue;
      }

      // Rule 5: no id & obtained_marks != null → insert
      if (!id && obtained_marks != null) {
        toInsert.push({ absent, obtained_marks, ...rest, session: session_year });
        continue;
      }
    }

    // Execute DB ops
    if (toDelete.length > 0) {
      await st_marks_schema.destroy({ where: { id: toDelete } });
    }

    let insertedMarks = [];
    if (toInsert.length > 0) {
      insertedMarks = await st_marks_schema.bulkCreate(toInsert, {
        returning: true,
      });
    }

    const plainInsertedMarks = insertedMarks.map(({ dataValues }) => {
      const { createdAt, updatedAt, ...rest } = dataValues;
      return rest;
    });

    // Mark exam schedule if needed
    const hasFirstTime = st_marks_array.some(
      (s) => s.marks_status_flag === "first_time"
    );
    if (hasFirstTime && allMarks[0]?.exam_schedule_id) {
      await exam_schedule_schema.update(
        { marks_entered: true },
        { where: { id: allMarks[0].exam_schedule_id } }
      );
    }

    res.send({ status: 1, data: plainInsertedMarks });
  } catch (error) {
    console.log(error);
    logErrorToFile(db_name, 1, req, "submit_st_marks_func", error);
    res.send({ status: 0 });
  }
};






// const get_exams_and_schedule_func = async (new_conn, req, res) => {
//   const { class_id } = req.body;

//   try {
//     // Define schemas
//     const exam_schedule_schema = await new_conn.define(
//       "exam_schedule",
//       exam_schedule_modal
//     );
//     const exam_schema = await new_conn.define("exams", exams_modal);
//     const subject_schema = await new_conn.define(
//       "m_subject_table",
//       m_school_subject_modal
//     );

//     // Define relationships
//     exam_schema.hasMany(exam_schedule_schema, { foreignKey: "exam_id" });
//     exam_schedule_schema.belongsTo(subject_schema, {
//       foreignKey: "subject_id",
//     });

//     // Fetch data with filters and associations
//     const result = await exam_schema.findAll({
//       where: {
//         status: 1, // Only include active exams
//       },
//       attributes: { exclude: ["createdAt", "updatedAt"] }, // Exclude createdAt and updatedAt for exams
//       include: [
//         {
//           model: exam_schedule_schema,
//           where: {
//             class_id, // Filter by class_id
//           },
//           attributes: { exclude: ["createdAt", "updatedAt"] }, // Exclude createdAt and updatedAt for exam_schedules
//           include: [
//             {
//               model: subject_schema,
//               attributes: ["id", "subject"], // Include subject details
//             },
//           ],
//           required: true, // Ensure only schedules with valid matches are included
//           order: new_conn.literal("date_of_exam ASC"), // Order by exam date
//         },
//       ],
//       order: [["id", "ASC"]], // Order exams by ID
//     });

//     // Send the result
//     res.send(result);
//   } catch (err) {
//     console.log(err);
//     res.send({ status: 0 }); // Error response
//   }
// };
// const get_exams_and_schedule_func = async (new_conn, req, res) => {
//   const { class_id, section_id, session_data } = req.body;
//   const { session_year } = session_data;

//   try {
//     // Define schemas
//     const exam_schedule_schema = await new_conn.define("exam_schedule", exam_schedule_modal);
//     const exam_schema = await new_conn.define("exams", exams_modal);
//     const subject_schema = await new_conn.define("m_subject_table", m_school_subject_modal);
//     const st_marks_schema = await new_conn.define("student_marks", student_marks_modal);
//     const promotion_table = await new_conn.define("promotion_table", promotion_Modal);
//     const students = await new_conn.define("students", student_modal);

//     // Relationships
//     exam_schema.hasMany(exam_schedule_schema, { foreignKey: "exam_id" });
//     exam_schedule_schema.belongsTo(subject_schema, { foreignKey: "subject_id" });

//     st_marks_schema.belongsTo(promotion_table, { foreignKey: "promotion_id" });
//     promotion_table.belongsTo(students, { foreignKey: "s_reg_no", targetKey: "id" });
//     const examsData = await exam_schema.findAll({
//       where: { status: 1 },
//       attributes: { exclude: ["createdAt", "updatedAt"] },
//       include: [
//         {
//           model: exam_schedule_schema,
//           where: { class_id },
//           attributes: { exclude: ["createdAt", "updatedAt"] },
//           include: [
//             {
//               model: subject_schema,
//               attributes: ["id", "subject"],
//             },

//           ],
//           required: true,
//         },
//       ],
//       order: [["id", "ASC"]],
//     });

//     const scheduleIds = new Set()
//     examsData.forEach(exam => {
//       exam.exam_schedules.forEach(schedule => {
//         scheduleIds.add(schedule.id);
//       });
//     });

//     let marksData = [];
//     if (Array.from(scheduleIds)?.length > 0) {
//       marksData = await st_marks_schema.findAll({
//         where: {
//           exam_schedule_id: {
//             [Op.in]: Array.from(scheduleIds),   // ✅ will match all schedule IDs
//           },
//         },
//         attributes: ["id", "obtained_marks", "exam_schedule_id", "absent", "subject_id"],
//         include: [
//           {
//             model: promotion_table,
//             where: {
//               class_id,
//               section_id,
//               session: session_year,
//             },
//             attributes: ["id", "s_reg_no"],
//             include: [
//               {
//                 model: students,
//                 attributes: ["name"],
//               },
//             ],
//           },
//         ],
//       });
//     }
//     // 3. Merge marks into schedule
//     const formattedData = examsData.map(exam => {
//       const examObj = exam.toJSON();

//       // console.log("\n📘 Exam:", examObj.exam_name, "ID:", examObj.id);

//       examObj.exam_schedules = examObj.exam_schedules.map(schedule => {
//         console.log("  🗓 Schedule ID:", schedule?.exam_id, "Subject ID:", schedule.subject_id);
//         // console.log(schedule);

//         // Filter marks related to this schedule + subject
//         const scheduleMarks = marksData
//           .filter(mark =>
//             mark.exam_schedule_id == schedule.id &&
//             mark.subject_id == schedule.subject_id
//           )
//           .map(mark => {

//             return {
//               promotion_id: mark.promotion_table.id,
//               absent: mark?.absent,
//               obtained_marks: mark.obtained_marks,
//               id: mark?.id
//             };
//           });

//         if (scheduleMarks.length === 0) {
//           console.log("    ⚠️ No marks found for schedule:", schedule.exam_id, "subject:", schedule.subject_id);
//         }

//         return {
//           ...schedule,
//           marks: scheduleMarks, // attach marks to schedule
//         };
//       });

//       return examObj;
//     });
//     // Send the final merged response
//     res.send(formattedData);
//   } catch (err) {
//     console.log(err);
//     res.send({ status: 0 });
//   }
// };


//////////////////////////////////
const get_exams_and_schedule_func = async (new_conn, req, res) => {
  const { class_id, section_id, session_data } = req.body;
  const { session_year } = session_data;

  try {
    // Define schemas
    const exam_schedule_schema = await new_conn.define("exam_schedule", exam_schedule_modal);
    const exam_schema = await new_conn.define("exams", exams_modal);
    const subject_schema = await new_conn.define("m_subject_table", m_school_subject_modal);
    const st_marks_schema = await new_conn.define("student_marks", student_marks_modal);
    const promotion_table = await new_conn.define("promotion_table", promotion_Modal);
    const students = await new_conn.define("students", student_modal);

    // Define all relationships
    exam_schema.hasMany(exam_schedule_schema, { foreignKey: "exam_id" });
    exam_schedule_schema.belongsTo(subject_schema, { foreignKey: "subject_id" });
    exam_schedule_schema.hasMany(st_marks_schema, { foreignKey: "exam_schedule_id" });

    st_marks_schema.belongsTo(promotion_table, { foreignKey: "promotion_id" });
    promotion_table.belongsTo(students, { foreignKey: "s_reg_no", targetKey: "id" });

    // Single comprehensive query
    const examsData = await exam_schema.findAll({
      where: { status: 1 },
      attributes: { exclude: ["createdAt", "updatedAt", "session", "status", "weightage", "max_marks", "min_marks"] },
      include: [
        {
          model: exam_schedule_schema,
          where: { class_id },
          attributes: { exclude: ["class_id", "createdAt", "updatedAt"] },
          required: true,
          include: [
            {
              model: subject_schema,
              attributes: ["id", "subject"],
            },
            {
              model: st_marks_schema,
              attributes: ["id", "obtained_marks", "exam_schedule_id", "absent", "subject_id"],
              required: false,
              include: [
                {
                  model: promotion_table,
                  where: {
                    class_id,
                    section_id,
                    session: session_year,
                  },
                  attributes: ["id", "s_reg_no"],
                  required: false,
                  include: [
                    {
                      model: students,
                      attributes: ["name"],
                      required: false,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
      order: [["id", "ASC"], [exam_schedule_schema, subject_schema, "subject", "ASC"]],
    });

    // Transform the data to match your expected format
    const formattedData = examsData.map(exam => {
      const examObj = exam.toJSON();

      examObj.exam_schedules = examObj.exam_schedules.map(schedule => {
        // Transform student_marks data to match your expected format
        const marks = schedule.student_marks
          .filter(mark =>
            mark.promotion_table && // Only include marks with valid promotion data
            mark.exam_schedule_id == schedule.id &&
            mark.subject_id == schedule.subject_id
          )
          .map(mark => ({
            promotion_id: mark.promotion_table.id,
            absent: mark?.absent,
            obtained_marks: mark.obtained_marks,
            id: mark?.id
          }));

        // Remove student_marks from schedule and add formatted marks
        const { student_marks, ...scheduleWithoutMarks } = schedule;

        return {
          ...scheduleWithoutMarks,
          marks: marks, // attach formatted marks to schedule
        };
      });

      return examObj;
    });

    // Send the final response
    res.send(formattedData);

  } catch (err) {
    console.log("Error in get_exams_and_schedule_func:", err);
    res.send({ status: 0 });
  }
};


/////////////////////////////////
const get_exam_subjects_func = async (new_conn, req, res) => {
  // console.log({ req: req.body, new_conn });

  const {
    id,
    // , exam_id, date_of_exam
  } = req.body;
  // const
  // const exam_date_query = { id };
  const exam_schedule_schema = await new_conn.define(
    "exam_schedule",
    exam_schedule_modal
  );
  const subject_schema = await new_conn.define(
    "m_subject_table",
    m_school_subject_modal
  );
  subject_schema.hasMany(exam_schedule_schema, { foreignKey: "subject_id" });
  subject_schema
    .findAll({
      attributes: { exclude: ["createdAt", "updatedAt"] },
      include: [
        {
          model: exam_schedule_schema,
          where: { id },
          attributes: ["id", "date_of_exam"],
          required: true,
        },
      ],

    })
    .then((result) => {
      return res.send(result);
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });

  // const { id
  //     // , exam_id, date_of_exam
  // } = req.body;
  // // const
  // // const exam_date_query = { id };
  // const exam_schedule_schema = await new_conn.define('exam_schedule', exam_schedule_modal);
  // const subject_schema = await new_conn.define('m_subject_table', m_school_subject_modal);
  // subject_schema.hasMany(exam_schedule_schema, { foreignKey: 'subject_id' });
  // subject_schema.findAll({
  //     include: [
  //         {
  //             model: exam_schedule_schema,
  //             where: { id },
  //             attributes: ['id', 'date_of_exam'],
  //             required: true
  //         }
  //     ]
  // }).then((result) => {
  //     return res.send(result);
  // }).catch((err) => {
  //     console.log(err);
  //     return res.send({ status: 0 })
  // });
};

const import_subject_from_board_func = async (req, res) => {
  const { target_board, source_board } = req.body;
  try {
    const source_data = await Modal.m_subject_schema.findAll({
      where: {
        board_id: parseInt(source_board),
        deleted: false,
      },
    });

    const target_data = await Modal.m_subject_schema.bulkCreate(
      source_data.map((el) => {
        return {
          classes: el.classes,
          board_id: parseInt(target_board),
          subject: el.subject,
          subject_code: el.subject_code,
        };
      })
    );

    return res.send({ result: target_data, status: 1 });
  } catch (error) {
    console.log(error);
    return res.send({ status: 0, error });
  }
};

const import_classes_from_board_func = async (req, res) => {
  const { target_board, source_board } = req.body;
  try {
    const source_data = await Modal.m_classes_table.findAll({
      where: {
        board_id: source_board,
        deleted: false,
      },
      order: client.literal("id ASC"),
    });

    // const target_data = await Modal.m_classes_table.bulkCreate(source_data.map((el) => {
    //     return {
    //         class_name: el.class_name,
    //         class_serial: el.class_serial,
    //         board_id: target_board,
    //     }
    // }));

    return res.send({ result: source_data, status: 1, source_data });
  } catch (error) {
    console.log(error);
    return res.send({ status: 0, error });
  }
};

// const get_drivers_and_conductors_func = async (new_conn, req, res) => {
//   const { department_ids } = req.body;

//   const staff_schema = await new_conn.define("staff", staff_modal);
//   staff_schema
//     .findAll({
//       attributes: ["id", "name", "department"],
//       where: {
//         deleted: false,
//         staff_type: 2,
//         department: {
//           [Op.in]: department_ids,
//         },
//       },
//     })
//     .then((result) => {
//       return res.send(result);
//     })
//     .catch((err) => {
//       console.log(err);
//       return res.send({ status: 0 });
//     });
// };
const get_drivers_and_conductors_func = async (new_conn, req, res) => {
  try {
    // Define models
    const staff_schema = new_conn.define("staff", staff_modal);
    const m_designation_schema = new_conn.define(
      "m_designation",
      m_designations_modal
    );

    // Fetch IDs from m_designation where other_skill is 1 (driver) or 2 (conductor)
    const designation_ids = await m_designation_schema.findAll({
      attributes: ["id", "other_skill"],
      where: {
        other_skill: {
          [Op.in]: [1, 2], // 1 is driver, 2 is conductor
        },
      },
    });

    // Create a mapping of designation_id to other_skill
    const designationMap = designation_ids.reduce((map, designation) => {
      map[designation.id] = designation.other_skill;
      return map;
    }, {});

    // Extract IDs into an array
    const designationIdArray = designation_ids.map(
      (designation) => designation.id
    );

    // Fetch staff where department matches the fetched designation IDs
    // Fetch staff where department matches the fetched designation IDs
    const staff_results = await staff_schema.findAll({
      attributes: ["id", "name", "department"],
      where: {
        deleted: false,
        staff_type: 2,
        department: {
          [Op.in]: designationIdArray, // Filter using designation IDs
        },
      },
      order: [["name", "ASC"]], // 👈 Order by name ascending
    });


    // Add `other_skill` to the staff results
    const modifiedStaffResults = staff_results.map((staff) => ({
      ...staff.toJSON(), // Convert Sequelize instance to plain object
      other_skill: designationMap[staff.department] || null, // Add `other_skill` based on department
    }));

    // Send the result
    return res.send({
      status: 1,
      data: modifiedStaffResults,
    });
  } catch (err) {
    console.error(err);
    return res.send({
      status: 0,
      message: "Failed to fetch drivers and conductors",
    });
  }
};

// const get_school_contacts_func = async (req, res) => {
//   const { db_name } = req.body;
//   const new_conn = db_connect(db_name);
//   const school_schema = new_conn.define(
//     "school_contacts",
//     school_contacts_modal
//   );
//   school_schema
//     .findAll({
//       where: {
//         deleted: false,
//       },
//       attributes: [
//         "id",
//         "type",
//         "primary",
//         "name",
//         "email",
//         "phone",
//         "qualification",
//         "profile",
//         "deleted",
//       ],
//     })
//     .then((result) => {
//       return res.send(result);
//     })
//     .catch((err) => {
//       console.log(err);
//       return res.send({ status: 0 });
//     });
// };
const get_school_contacts_func = async (req, res) => {
  const { db_name } = req.body;
  const new_conn = db_connect(db_name);

  // Define the models
  const school_schema = new_conn.define(
    "school_contacts",
    school_contacts_modal
  );
  const designation_schema = new_conn.define(
    "m_designation",
    m_designations_modal
  );

  // Set up the association
  school_schema.belongsTo(designation_schema, {
    foreignKey: "type",
    targetKey: "id",
  });

  try {
    const result = await school_schema.findAll({
      where: {
        deleted: false,
      },
      attributes: [
        "id",
        "primary",
        "name",
        "email",
        "phone",
        "qualification",
        "profile",
        "deleted",
      ],
      include: [
        {
          model: designation_schema,
          attributes: ["designation"],
        },
      ],
    });
    return res.send(result);
  } catch (err) {
    console.log(err);
    return res.send({ status: 0 });
  }
};

const update_school_schedule_func = async (new_conn, req, res) => {
  const shifts_table = new_conn.define("shifts_table", shifts_modal);
  const {
    new_values,
    old_values,
    session_data,
    week_off_from,
    week_off_to,
    session_to,
    session_from,
  } = req.body;
  try {
    if (new_values.length > 0) {
      await shifts_table.bulkCreate(new_values);
    }
    if (old_values.length > 0) {
      old_values.map(async (li) => {
        await shifts_table.update(
          {
            shift_from: li.shift_from,
            shift_to: li.shift_to,
            session_from,
            session_to,
            period: li.period,
            interval: li.interval,
            break_after: li.break_after,
            deleted: li.deleted,
            week_off_from,
            week_off_to,
          },
          {
            where: {
              id: li.id,
            },
          }
        );
      });
    }

    res.send({ status: 1 });

    // fs.writeFile(json_path, JSON.stringify(jsonData, null, 2), 'utf8', function (err) {
    //     if (err) {
    //         console.log(err);
    //     }
    // });
  } catch (error) {
    console.log(error);
    res.send({ status: 0 });
  }
};

// const get_class_students_func = async (new_conn, req, res) => {
//   const { class_id, section_id, session_data, attendance_date, limit, offset,query_text} =
//     req.body;
//   const { session_year } = session_data;
//   const promotion_table = new_conn.define("promotion_table", promotion_Modal);
//   const students = new_conn.define("students", student_modal);
//   const m_attendence = new_conn.define("m_attendance", attendance_modal);
//   promotion_table.belongsTo(students, { foreignKey: "s_reg_no" });
//   promotion_table.hasMany(m_attendence, { foreignKey: "p_id" });

//   promotion_table
//     .findAndCountAll({
//       where: {
//         class_id,
//         section_id,
//         session: session_year,
//       },
//       attributes: ["id", "session"],
//       include: [
//         {
//           model: students,
//           attributes: ["id", "st_id", "name", "father_name"],
//           required: true,
//         },
//         {
//           model: m_attendence,
//           where: {
//             [Op.or]: [{ present_date: attendance_date.slice(0, 10) }],
//           },
//           required: false,
//         },
//       ],
//       limit: limit,
//       offset: offset,
//     })
//     .then((result) => {
//       return res.send(result);
//     })
//     .catch((err) => {
//       console.log(err);
//       return res.send({ status: 0 });
//     });
// };
const get_class_students_func = async (new_conn, req, res) => {
  const {
    class_id,
    section_id,
    session_data,
    attendance_date,
    attendence_flag,
    query_text,
  } = req.body;
  const { session_year } = session_data;

  const promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const students = new_conn.define("students", student_modal);
  const m_attendence = new_conn.define("m_attendance", attendance_modal);

  promotion_table.belongsTo(students, { foreignKey: "s_reg_no" });
  promotion_table.hasMany(m_attendence, { foreignKey: "p_id" });

  const filters = {
    class_id,
    section_id,
    session: session_year,
    status: 1
  };

  const studentWhere = {};
  if (query_text) {
    studentWhere[Op.or] = [{ name: { [Op.like]: `%${query_text}%` } }];
  }
  console.log("attendance_date.slice(0, 10)", attendance_date.slice(0, 10));

  try {
    if (attendence_flag) {
      // Step 1: Check if students exist in that section
      const allStudents = await promotion_table.findAll({
        where: filters,
        attributes: ["id"],
      });

      if (allStudents.length === 0) {
        return res.send({
          status: 1,
          student_found: false,
          rows: [],
          count: 0,
        });
      }

      // Step 2: Return only attendance data for those students
      const result = await promotion_table.findAndCountAll({
        where: filters,
        attributes: ["id"],
        include: [
          {
            model: m_attendence,
            where: {
              present_date: attendance_date.slice(0, 10),
            },
            required: false,
          },
        ],
      });

      return res.send({
        ...result,
        status: 1,
        student_found: true,
      });
    } else {
      // Fetch students + optional attendance
      const result = await promotion_table.findAndCountAll({
        where: filters,
        attributes: ["id"],
        include: [
          {
            model: students,
            attributes: [
              "st_id",
              "name",
              "father_name",
              "gender",
              "scholar_no",
            ],
            required: true,
            where: studentWhere,
          },
          {
            model: m_attendence,
            // attributes: ['id', 'contact_id', 'contact_name',],            
            where: {
              present_date: attendance_date.slice(0, 10),
            },
            required: false,
          },
        ],
        order: [[{ model: students, as: 'student' }, 'name', 'ASC']],
      });

      return res.send({
        ...result,
        status: 1,
        student_found: result?.rows?.length > 0,
      });
    }
  } catch (err) {
    console.log(err);
    return res.send({ status: 0 });
  }
};


// const get_staff_attendance_func = async (new_conn, req, res) => {
//   try {
//     const {
//       attendance_date,
//       attendence_flag,
//       session_data,
//       staff_type,
//     } = req.body;
//     const { session_year } = session_data;

//     // Define models on current connection
//     const staff_schema = new_conn.define("staff", staff_modal, { timestamps: false });
//     const staff_attendence = new_conn.define("staff_attendances", staff_attendance_modal, { timestamps: false });

//     // Define association
//     staff_schema.hasMany(staff_attendence, { foreignKey: "staff_id" });
//     staff_attendence.belongsTo(staff_schema, { foreignKey: "staff_id" });

//     // Perform join query
//     const staffData = await staff_schema.findAll({
//       attributes: ["id", "name", "father_name", "gender", "department"],
//       where: {
//         staff_type: staff_type || { [Op.gt]: 0 }, // filter if staff_type provided
//         deleted: false,
//       },
//       include: [
//         {
//           model: staff_attendence,
//           required: false, // so that staff without attendance still appear
//           where: {
//             present_date: attendance_date
//               ? new Date(attendance_date)
//               : { [Op.ne]: null },
//             session: session_year,
//           },
//           // all attendance fields
//         },
//       ],
//       order: [["name", "ASC"]],
//     });

//     return res.status(200).json({
//       success: true,
//       data: staffData,
//     });
//   } catch (error) {
//     console.error("Error in get_staff_attendance_func:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch staff attendance",
//       error: error.message,
//     });
//   }
// };


const get_staff_attendance_func = async (new_conn, req, res) => {
  try {
    const { attendance_date, session_data,staff_type } = req.body;
    const { session_year } = session_data;

    // Format date as YYYY-MM-DD
    const formattedDate = new Date(attendance_date).toISOString().split("T")[0];

    // ✅ Use parameter binding instead of string interpolation
    const sql = `
      SELECT DISTINCT
        s.id, 
        s.staff_id, 
        s.staff_type,
        s.father_name,
        s.gender,
        s.department, 
        d.designation, 
        s.name, 
        sat.present_date
      FROM staffs s 
      LEFT JOIN staff_attendances sat 
        ON s.id = sat.staff_id 
        AND sat.present_date = :present_date 
      INNER JOIN m_designations d 
        ON d.id = s.department 
      WHERE s.deleted = false 
        AND s.status = 1 
        AND s.staff_type = :staff_type

      ORDER BY s.staff_type, s.department ASC;
    `;

    const results = await new_conn.query(sql, {
      replacements: {
        present_date: formattedDate,
        staff_type,
      },
      type: QueryTypes.SELECT,
    });

    // Add attendance flag
    const data = results.map((row) => ({
      ...row,
      is_present: !!row.present_date,
    }));

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Error in get_staff_attendance_func:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch staff attendance",
      error: error.message,
    });
  }
};










const submit_attendance_values_func = async (new_conn, req, res) => {
  const m_attendence = new_conn.define("m_attendance", attendance_modal);
  const { present_sts, absent_sts } = req.body;

  try {
    let insertedData = []; // To store the data inserted by bulkCreate

    // Insert present_sts data
    if (present_sts.length > 0) {
      insertedData = await m_attendence.bulkCreate(present_sts, {
        returning: true, // Return the inserted data
      });
    }

    // Delete absent_sts data
    if (absent_sts.length > 0) {
      await m_attendence.destroy({
        where: {
          id: {
            [Op.in]: absent_sts,
          },
        },
      });
    }

    // Send success response with inserted data
    res.send({
      status: 1,
      message: "Attendance submitted successfully",
      insertedData, // Include inserted attendance data in the response
    });
  } catch (error) {
    logErrorToFile('', 1, req, 'submit_attendance_values_func', error)
    res.send({
      status: 0,
      message: "Error submitting attendance",
    });
  }
};




const submit_staff_attendance_values_func = async (new_conn, req, res) => {
  const staff_attendence = new_conn.define("staff_attendances", staff_attendance_modal);
  const { present_staff, absent_staff } = req.body;

  try {
    let insertedData = []; // To store the data inserted by bulkCreate
    console.log("present_staff", present_staff);

    // Insert present_staff data
    if (present_staff.length > 0) {
      insertedData = await staff_attendence.bulkCreate(present_staff, {
        returning: true, // Return the inserted data
      });
    }
    // Delete absent_staff data
    if (absent_staff.length > 0) {
        data = await staff_attendence.destroy({
        where: {
          id: {
            [Op.in]: absent_staff,
          },
        },
      });
    }
    // Send success response with inserted data
    res.send({
      status: 1,
      message: "Attendance submitted successfully",
      insertedData,
      // Include inserted attendance data in the response
    });
  } catch (error) {
    logErrorToFile('', 1, req, 'submit_staff_attendance_values_func', error)
    res.send({
      status: 0,
      message: error,
    });
  }
};

const create_notification_template_func = async (new_conn, req, res) => {
  const notification_template = new_conn.define(
    "notification_template",
    notification_template_modal
  );
  const { title, to_whom } = req.body;
  notification_template
    .create({ title, to_whom })
    .then((result) => {
      return res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const update_notification_template_func = async (new_conn, req, res) => {
  const notification_template = new_conn.define(
    "notification_template",
    notification_template_modal
  );
  const { title, to_whom, id } = req.body;
  notification_template
    .update({ title, to_whom }, { where: { id } })
    .then((result) => {
      return res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};
const get_m_school_details_func = async (new_conn, req, res) => {
  try {
    const { contact, session_data, reg_db_name } = req.body;

    // Define models
    const school_schema = new_conn.define("school_contacts", school_contacts_modal);
    const designation_schema = new_conn.define("m_designation", m_designations_modal);
    const m_school_details = new_conn.define("m_school_details", m_school_modal_details);

    // Relations
    school_schema.belongsTo(designation_schema, {
      foreignKey: "type",
      targetKey: "id",
    });

    // Resolve db_name safely
    const db_name = session_data?.db_name || reg_db_name;

    if (!db_name) {
      return res.status(400).send({
        status: 0,
        message: "db_name is missing",
        contacts: [],
        m_boards: [],
      });
    }

    let contacts = [];
    let result = [];

    if (contact) {
      // fetch school contacts
      contacts = await school_schema.findAll({
        where: { deleted: false },
        attributes: [
          "id",
          "primary",
          "name",
          "email",
          "phone",
          "qualification",
          "profile",
          "deleted",
        ],
        include: [
          {
            model: designation_schema,
            attributes: ["designation"],
          },
        ],
      });

      // fetch school details
      if (db_name === "admin") {
        result = await Modal.m_school_database.findAll({
          where: { db_name: reg_db_name },
          attributes: {
            exclude: [
              "password",
              "createdAt",
              "updatedAt",
              "bio_img",
              "deleted",
              "affiliation_no",
            ],
          },
        });
      } else {
        result = await m_school_details.findAll({
          where: { db_name },
          attributes: {
            exclude: [
              "password",
              "createdAt",
              "updatedAt",
              "bio_img",
              "deleted",
              "affiliation_no",
            ],
          },
        });
      }
    }

    // fetch boards
    const m_boards = await Modal.m_boards_table.findAll({
      where: { deleted: false },
      order: client.literal("id DESC"),
      attributes: {
        exclude: [
          "createdAt",
          "updatedAt",
          "deleted",
          "has_classes",
          "has_subjects",
        ],
      },
    });

    return res.send({ status: 1, result, contacts, m_boards });
  } catch (err) {
    console.error("❌ get_m_school_details_func error:", err);

    const { reg_db_name } = req.body;

    // Fallback to reg_db_name
    const result = await Modal.m_school_database.findAll({
      where: { db_name: reg_db_name },
      attributes: {
        exclude: [
          "password",
          "createdAt",
          "updatedAt",
          "bio_img",
          "deleted",
          "affiliation_no",
        ],
      },
    });

    const m_boards = await Modal.m_boards_table.findAll({
      where: { deleted: false },
      order: client.literal("id DESC"),
      attributes: {
        exclude: [
          "createdAt",
          "updatedAt",
          "deleted",
          "has_classes",
          "has_subjects",
        ],
      },
    });

    return res.send({ status: 0, result, contacts: [], m_boards });
  }
};


const get_notification_template_func = async (new_conn, req, res) => {
  const notification_template = new_conn.define(
    "notification_template",
    notification_template_modal
  );
  const { title, to_whom } = req.body;
  const where_query = title
    ? {
      title: {
        [Op.substring]: title,
      },
    }
    : {};
  const to_whom_query = to_whom
    ? {
      to_whom,
    }
    : {};
  notification_template
    .findAll({ where: { ...where_query, ...to_whom_query } })
    .then((result) => {
      return res.send(result);
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const delete_notification_template_func = async (new_conn, req, res) => {
  const notification_template = new_conn.define(
    "notification_template",
    notification_template_modal
  );
  const { id } = req.body;
  notification_template
    .destroy({ where: { id } })
    .then((result) => {
      return res.send({ result });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const send_admin_notifications_func = async (new_conn, req, res) => {
  const notification_master = new_conn.define(
    "notification_master",
    notification_master_modal
  );
  const notification_user = new_conn.define(
    "notification_user",
    notification_user_modal
  );
  const { to_be_sent, to_be_inserted, title, to_whom } = req.body;
  const noti_master_resp = await notification_master.create({ title, to_whom });

  await notification_user.bulkCreate(
    to_be_inserted.map((el) => {
      return {
        user_id: el,
        noti_id: noti_master_resp?.id,
      };
    })
  );
  await to_be_sent?.map((item) => {
    SendNotification("SCHOOL NAME", title, item);
  });
  let n = 0;
  // to_be_sent.map((el) => {
  //     if (n == to_be_sent.length) {
  res.send({ status: 1 });
  //     }
  //     else {
  //         // SendNotification(title, el);
  //         n = parseInt(n) + 1;
  //     }
  // })
};

const get_st_list_func = (new_conn, req, res) => {
  const Student_schema = new_conn.define("students", student_modal);
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
  Student_schema.belongsTo(Promotion_table, {
    foreignKey: "id",
    targetKey: "s_reg_no",
  });
  // class_schema.hasMany(Section_schema, { foreignKey: 'class_id' });

  const {
    session_data,
    pageSize,
    pageIndex,
    sort,
    query,
    class_text,
    classes,
    sections,
    section_text,
    date_range,
  } = req.body;
  const { session_year } = session_data;
  const text_where = !query
    ? {}
    : {
      [Op.or]: [
        // { name: { [Op.substring]: query } },
        client.literal(`LOWER("father_name") LIKE '%${query}%'`),
        client.literal(`LOWER("name") LIKE '%${query}%'`),
        client.literal(`CAST("students"."id" AS TEXT) LIKE '%${query}%'`),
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

  const section_query =
    sections && sections.length
      ? {
        section_id: {
          [Op.in]: sections,
        },
      }
      : !section_text
        ? {}
        : {
          section_id: section_text,
        };

  const start_date =
    date_range && date_range.length > 0
      ? new Date(new Date(date_range[0]).getTime() + 24 * 60 * 60 * 1000)
      : "";
  const end_date =
    date_range && date_range.length > 0
      ? new Date(new Date(date_range[1]).getTime() + 24 * 60 * 60 * 1000)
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
              [Op.lte]: end_date,
            },
          ],
        },
      }
      : {};

  Student_schema.findAll({
    where: {
      deleted: {
        [Op.eq]: false,
      },
      ...text_where,
      ...date_range_query,
    },
    attributes: ["id", "name", "father_name", "fcm_id"],
    include: [
      {
        model: Promotion_table,
        where: {
          ...class_query,
          ...section_query,
          session: session_year,
        },
        required: true, // Inner join
      },
    ],
    order: client.literal(
      (sort?.key ? sort.key : "id") + " " + (sort?.order ? sort.order : "DESC")
    ),
  })
    .then((response) => {
      console.log(response);
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const get_staff_options_func = (new_conn, req, res) => {
  // console.log(req.body);
  const { query, staff_types, departments } = req.body;
  const staff_schema = new_conn.define("staff", staff_modal);
  const text_where =
    query == "" || query == undefined
      ? {}
      : {
        [Op.or]: [
          client.literal(`LOWER("father_name") LIKE '%${query}%'`),
          client.literal(`LOWER("name") LIKE '%${query}%'`),
          client.literal(`CAST("id" AS TEXT) LIKE '%${query}%'`),
          client.literal(`CAST("permanent_phone" AS TEXT) LIKE '%${query}%'`),
        ],
      };

  const staff_type_query =
    staff_types && staff_types.length > 0
      ? { staff_type: { [Op.in]: staff_types } }
      : {};
  const department_query =
    departments && departments.length > 0
      ? { department: { [Op.in]: departments } }
      : {};

  staff_schema
    .findAll({
      where: {
        deleted: false,
        ...text_where,
        ...staff_type_query,
        ...department_query,
      },
      attributes: ["id", "name", "father_name", "fcm_id"],
      order: new_conn.literal("id DESC"),
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const create_notification_master = async (new_conn, title, to_whom) => {
  const notification_master = new_conn.define(
    "notification_master",
    notification_master_modal
  );
  try {
    await notification_master.create({ title, to_whom });
    return { status: 1 };
  } catch (error) {
    console.log(error);
    return { status: 1 };
  }
};

const create_notification_user = async (new_conn, noti_id, user_id) => {
  const notification_user = new_conn.define(
    "notification_user",
    notification_user_modal
  );
  try {
    await notification_user.create({ noti_id, user_id });
    return { status: 1 };
  } catch (error) {
    console.log(error);
    return { status: 1 };
  }
};

const get_sent_notifications_func = async (new_conn, req, res) => {
  const notification_master = new_conn.define(
    "notification_master",
    notification_master_modal
  );
  const notification_user = new_conn.define(
    "notification_user",
    notification_user_modal
  );
  notification_user.belongsTo(notification_master, { foreignKey: "noti_id" });
  notification_master
    .findAll({
      // where: {
      //     user_id,
      // },
      // include: [
      //     {
      //         model: notification_master,
      //         where: {
      //             to_whom: 1
      //         }
      //     }
      // ]
    })
    .then((result) => {
      res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_subject_teacher_func = async (new_conn, req, res) => {
  const { class_id, section_id, subject_id } = req.body;
  const teacher_subjects_schema = new_conn.define(
    "teacher_subjects",
    teacher_subjects_modal
  );
  const staff_schema = new_conn.define("staff", staff_modal);
  const subject_schema = new_conn.define(
    "m_subject_tables",
    m_school_subject_modal
  );
  teacher_subjects_schema.belongsTo(staff_schema, { foreignKey: "teacher_id" });
  teacher_subjects_schema.belongsTo(subject_schema, {
    foreignKey: "subject_id",
  });

  teacher_subjects_schema
    .findAll({
      where: {
        class_id,
        section_id,
        subject_id,
      },
      include: [
        {
          model: staff_schema,
          required: true,
        },
      ],
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_class_wise_fees_func = async (new_conn, req, res) => {
  const { reg_no, session_data, start_date, end_date, classes, section_id } = req.body;
  const class_query = {
    ...(classes && classes.length > 0 && {
      class_id: {
        [Op.in]: classes,
      },
    }),
    ...(section_id && {
      section_id: section_id,
    }),
  };


  const { session_year } = session_data;
  const transaction_table = new_conn.define(
    "transaction_tables",
    transaction_modal
  );
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const Student_schema = new_conn.define("students", student_modal);
  transaction_table.belongsTo(Promotion_table, {
    foreignKey: "p_id",
    targetKey: "id",
  });
  Promotion_table.belongsTo(Student_schema, {
    foreignKey: "s_reg_no",
    targetKey: "id",
  });
  // const formatted_start_date = moment(start_date).format('YYYY-MM-DD');
  // const formatted_end_date = moment(end_date).format('YYYY-MM-DD');
  // console.log(formatted_end_date);
  // console.log(formatted_start_date);

  const formatDateOnly = (date) => new Date(date).toISOString().split("T")[0];

  const formatted_start_date = formatDateOnly(start_date);
  const formatted_end_date = formatDateOnly(end_date);

  transaction_table
    .findAll({
      where: {
        [Op.and]: [
          new_conn.Sequelize.literal(`DATE("txn_date") BETWEEN '${formatted_start_date}' AND '${formatted_end_date}'`),
          { cancel_status: 0 },
        ],
      },

      attributes: [
        "id",
        "rct_id",
        "p_id",
        "amt_due",
        "rebate",
        "exemption_amt",
        "balance",
        "paid_amt",
        "txn_date",
      ],
      include: [
        {
          model: Promotion_table,
          where: {
            session: session_year,
            ...class_query,
          },
          attributes: [
            "class_id",
            "class_name",
            "section_name",
            "section_id",
            "s_reg_no",
          ],
          include: [
            {
              model: Student_schema,
              attributes: ["name", "st_id", "scholar_no", "father_name"],
              required: true,
            },
          ],
          required: true,
        },
      ],
      order: new_conn.literal("id DESC"),
    })
    .then((result) => {
      return res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const daily_fee_collection_func = async (new_conn, req, res) => {
  const {
    session_data,
    start_date,
    end_date,
    pageOffset,
    page_component,
    classes,
    query,
    reg_no,
    pageSize,
    pay_mode,
    cancel_status,
    is_prospectus,
    order
  } = req.body;

  const { session_year } = session_data;
  const transaction_table = new_conn.define(
    "transaction_tables",
    transaction_modal
  );
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const Student_schema = new_conn.define("students", student_modal);
  const transaction_detail_table = new_conn.define(
    "transaction_detail_table",
    transaction_detail_modal
  );

  // Associate: One transaction has many transaction details
  transaction_table.hasMany(transaction_detail_table, {
    foreignKey: "fee_collection_id",
  });
  transaction_detail_table.belongsTo(transaction_table, {
    foreignKey: "fee_collection_id",
  });

  // Associations
  transaction_table.belongsTo(Promotion_table, {
    foreignKey: "p_id",
    targetKey: "id",
  });
  Promotion_table.belongsTo(Student_schema, {
    foreignKey: "s_reg_no",
    targetKey: "id",
  });

  // Query conditions
  const classes_query =
    classes && classes.length > 0
      ? {
        class_id: {
          [Op.in]: classes,
        },
      }
      : {};
  const reg_no_query =
    reg_no > 0
      ? {
        s_reg_no: reg_no,
      }
      : {};

  const transaction_query_search = query
    ? {
      [Op.or]: [
        // Transaction table
        Sequelize.where(
          Sequelize.cast(Sequelize.col("transaction_tables.id"), "TEXT"),
          { [Op.iLike]: `%${query}%` }
        ),
        { rct_id: { [Op.iLike]: `%${query}%` } },

        // Promotion table
        Sequelize.where(
          Sequelize.cast(Sequelize.col("promotion_table.id"), "TEXT"),
          { [Op.iLike]: `%${query}%` }
        ),
        Sequelize.where(
          Sequelize.cast(Sequelize.col("promotion_table.s_reg_no"), "TEXT"),
          { [Op.iLike]: `%${query}%` }
        ),
        // Sequelize.where(
        //   Sequelize.cast(Sequelize.col("promotion_table.students.name"), "TEXT"),
        //   { [Op.iLike]: `%${query}%` }
        // ),
        // Sequelize.where(
        //   Sequelize.fn(
        //     "LOWER",
        //     Sequelize.col("promotion_table.students.name") // path to associated student
        //   ),
        //   {
        //     [Op.like]: `%${query.toLowerCase()}%`,
        //   }
        // ),
      ],
    }
    : {};



  const startDate = new Date(start_date);
  const endDate = new Date(end_date);
  endDate.setHours(23, 59, 59, 999);

  // Conditional filter for cancel_status
  const cancel_status_filter = { cancel_status: cancel_status }; // Apply the filter if cancel_status is provided
  // Otherwise, no filter on cancel_status
  const pay_mode_filter =
    pay_mode && pay_mode != "0"
      ? { pay_mode: pay_mode } // Apply pay_mode filter if it's not "0"
      : {};
  if (is_prospectus == 0) {
    transaction_table
      .findAndCountAll({
        where: {
          txn_date: {
            [Op.between]: [startDate, endDate], // Adjusted date range
          },
          ...transaction_query_search,
          ...cancel_status_filter, // Apply the cancel_status filter conditionally
          ...pay_mode_filter, //
          is_prospectus: false
        },
        attributes: [
          "id",
          "rct_id",
          "p_id",
          // "installments",
          // "installment_months",
          // "session",
          "paid_amt",
          // "txn_no",
          "pay_mode",
          "balance",
          // "cancel_status",
          "txn_date",
          "fee_remark"
        ],
        include: [
          {
            model: Promotion_table,
            where: {
              session: session_year,
              ...classes_query,
              ...reg_no_query,
            },
            attributes: [
              // "class_id",
              // "section_id",
              "class_name",
              "section_name",
              "s_reg_no",
            ],
            include: [
              {
                model: Student_schema,
                attributes: [
                  "id",
                  "st_id",
                  "name",
                  "father_name",
                  "scholar_no",
                ],
              },
            ],
          },
          {
            model: transaction_detail_table,
            required: false,
            attributes: [
              "amount"
            ],
            where: {
              fee_head_id: "-2",
            },
          },
        ],
        distinct: true,
        limit: pageSize, // Applying the limit
        offset: pageOffset, // Applying the offset
        order: [["id", order ? order : "DESC"]],

        logging: console.log, // Log the SQL query
      })
      .then((result) => {
        if (page_component) {
          return res.send(result);
        } else {
          return res.send({ status: 1, result: result.rows });
        }
      })
      .catch((err) => {
        console.log({ err });
        return res.send({ status: 0 });
      });
  } else {
    const prospectus = new_conn.define("prospectus", prospectus_Modal);
    const transaction_table = new_conn.define(
      "transaction_tables",
      transaction_modal
    );

    // Define associations
    prospectus.hasMany(transaction_table, { foreignKey: "p_id" });
    transaction_table.belongsTo(prospectus, { foreignKey: "p_id" });

    const result = await prospectus.findAndCountAll({
      limit: pageSize,
      offset: pageOffset,
      where: {
        session: session_year,
        ...classes_query,
      },
      include: [
        {
          model: transaction_table,
          required: true, // Ensures INNER JOIN
          attributes: [
            "id",
            "rct_id",
            "paid_amt",
            "txn_no",
            "session",
            "txn_date",
            "pay_mode",
            "cancel_status",
          ], // Select required columns
          where: {
            txn_date: {
              [Op.between]: [startDate, endDate], // Adjusted date range              
            },
            cancel_status: 0
          },
        },
      ],
    });

    // Transform the result to match the required output format
    const formattedResult = {
      count: result.count,
      rows: result.rows.map((item) => {
        const data = item.dataValues; // Extract dataValues
        return {
          id: data.id,
          rct_id: data.transaction_tables?.[0]?.rct_id || "", // Ensure first transaction is accessed properly
          p_id: data.transaction_tables?.[0]?.p_id || data.id, // Use the first transaction's p_id if available, otherwise use prospectus id
          installments: data.transaction_tables?.[0]?.installments || "",
          installment_months:
            data.transaction_tables?.[0]?.installment_months || "",
          session: data.transaction_tables?.[0]?.session || "",
          paid_amt: data.transaction_tables?.[0]?.paid_amt || 0,
          txn_no: data.transaction_tables?.[0]?.txn_no || "-",
          pay_mode: data.transaction_tables?.[0]?.pay_mode || "",
          balance: data.transaction_tables?.[0]?.balance || 0,
          cancel_status: data.transaction_tables?.[0]?.cancel_status || 0,
          txn_date: data.transaction_tables?.[0]?.txn_date || "",
          promotion_table: {
            class_id: data.class_id || "",
            section_id: "", // No section_id in prospectus, so set empty
            class_name: data.class_name || "",
            section_name: "", // No section_name, so set empty
            s_reg_no: "", // Static value if not available
            student: {
              id: "",
              st_id: data?.prosp_id,
              name: data.name,
              father_name: data?.father_name,
              scholar_no: "",
            },
          },
        };
      }),
    };

    // Return the formatted result
    return res.send(formattedResult);
  }
};

const get_balance_fee_func = async (new_conn, req, res) => {
  const { session_data, start_date, end_date } = req.body;
  const { session_year } = session_data;
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const Paid_students_installments = await new_conn.define(
    "paid_student_installments",
    paid_student_installments_modal
  );
  const Student_schema = new_conn.define("students", student_modal);
  Promotion_table.belongsTo(Student_schema, { foreignKey: "s_reg_no" });
  Promotion_table.belongsTo(Paid_students_installments, {
    foreignKey: "id",
    targetKey: "promotion_id",
  });
  Promotion_table.findAll({
    where: {
      session: session_year,
    },
    attributes: ["id", "s_reg_no", "class_id", "section_id"],
    include: [
      {
        model: Student_schema,
        attributes: ["name", "father_name"],
      },
      {
        model: Paid_students_installments,
        where: {
          last_paid: {
            [Op.between]: [start_date, end_date],
          },
          fee_balance: {
            [Op.gt]: 0,
          },
        },
        attributes: ["fee_balance", "last_paid", "last_receipt_no"],
      },
    ],
  })
    .then((result) => {
      return res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

// const get_fee_chart_report_func = async (new_conn, req, res) => {

//   const { session_data, classes, sections, header, specific_month } = req.body;
//   const { session_year } = session_data;
//   const class_query =
//     classes.length > 0
//       ? ` and pt.class_id IN (` + classes.toString() + `)`
//       : ``;
//   const section_query =
//     sections.length > 0
//       ? ` and pt.section_id IN (` + sections.toString() + `)`
//       : ``;

//   // Initialize the query components
//   let sumCaseStatements = [];
//   let selectColumns = [];

//   // Loop through the fee heads and create the SQL components
//   header.forEach((feeHead) => {
//     sumCaseStatements.push(
//       `SUM(CASE WHEN fee_head_name = '${feeHead}' THEN amount ELSE 0 END) AS "${feeHead}"`
//     );
//     selectColumns.push(`"${feeHead}"`);
//   });

//   // Combine the query components
//   const sumCaseQuery = sumCaseStatements.join(",\n    ");
//   const selectColumnsQuery = selectColumns.join(",\n  ");
//   // Construct the final query TO_CHAR(tt.txn_date, 'Month') AS month1,
//   let sql = `
//   WITH fee_data AS (
//     SELECT 
//     (SELECT EXTRACT(MONTH FROM tt.txn_date)) as month1,

//       ${sumCaseQuery}
//     FROM 
//       transaction_detail_tables tdt 
//       INNER JOIN transaction_tables tt ON tt.id = tdt.fee_collection_id
//       INNER JOIN promotion_tables pt ON pt.id = tt.p_id
//     WHERE 
//       tt.session = '${session_year}'
//       AND tt.cancel_status = 0
//       ${class_query}
//       ${section_query}
//     GROUP BY 
// month1
//   )
//   SELECT 
//     month1,
//     ${selectColumnsQuery}
//   FROM 
//     fee_data order by month1 desc
//   `;

//   if (specific_month && specific_month.length > 0) {
//     sql += ` WHERE month1 IN (${specific_month
//       .map((name) => `'${name}'`)
//       .join(", ")})`;
//   }
//   try {
//     const result = await new_conn.query(sql);
//     return res.send({ status: 1, result: result[0] });
//   } catch (err) {
//     console.log({ err });
//     return res.send({ status: 0 });
//   }
// };
const removeDuplicates = (data) => {
  return data.filter((item, index, self) =>
    index === self.findIndex((t) => t.label === item.label)
  );
};
const get_fee_chart_report_func = async (new_conn, req, res) => {
  const { session_data, classes, sections } = req.body;
  const { session_year } = session_data;

  const class_query = classes.length > 0 ? ` AND pt.class_id IN (${classes.toString()})` : ``;
  const section_query = sections.length > 0 ? ` AND pt.section_id IN (${sections.toString()})` : ``;

  try {
    // **Step 1: Fetch Fee Headers and Sort by Serial**
    const header_sql = `
      SELECT DISTINCT 
  SPLIT_PART(ttd.fee_head_name, '-', 1) AS fee_header, 
  ttd.fee_head_serial AS serial 
FROM transaction_tables tt 
JOIN transaction_detail_tables ttd ON ttd.fee_collection_id = tt.id 
WHERE tt.session = '${session_year}' 
${class_query}
ORDER BY serial;`;

    const header_result = await new_conn.query(header_sql);
    if (header_result[0].length === 0) {
      return res.send({ status: 0, message: "No fee headers found" });
    }

    // Extract headers sorted by `serial`
    const header = header_result[0].map((row) => row.fee_header);

    const new_resp = header.map((el) => {
      if (el.includes("Fee Balance")) {
        return { label: "Fee Balance", value: "Fee Balance" };
      }
      if (el.includes("Fine")) {
        return { label: "Fine", value: "Fine" };
      } else {
        return { label: el, value: el };
      }
    });

    const unique_resp = removeDuplicates(new_resp)?.filter((item) => !item?.label?.replaceAll(" ", "")?.includes("FeeBal")); // This will now maintain order


    // **Step 2: Construct Dynamic Fee Report Query**
    let sumCaseStatements = [];
    let selectColumns = [];

    unique_resp.forEach((feeHead) => {
      sumCaseStatements.push(
        `SUM(CASE WHEN fee_head_name = '${feeHead?.label}' THEN amount ELSE 0 END) AS "${feeHead?.label}"`
      );
      selectColumns.push(`"${feeHead?.label}"`);
    });

    const sumCaseQuery = sumCaseStatements.join(",\n    ");
    const selectColumnsQuery = selectColumns.join(",\n  ");

    // **Step 3: Generate Monthly Fee Report Query**
    //   let sql = `
    //     WITH fee_data AS (
    //       SELECT 
    //         EXTRACT(MONTH FROM tt.txn_date) AS month1,
    //         ${sumCaseQuery}
    //       FROM 
    //         transaction_detail_tables tdt 
    //         INNER JOIN transaction_tables tt ON tt.id = tdt.fee_collection_id
    //         INNER JOIN promotion_tables pt ON pt.id = tt.p_id
    //       WHERE 
    //         tt.session = '${session_year}'
    //         AND tt.cancel_status = 0
    //         ${class_query}
    //         ${section_query}
    //       GROUP BY month1
    //     )
    //     SELECT 
    //       month1,
    //       ${selectColumnsQuery},
    //       (select CONCAT(sum(rebate),'~',sum(exemption_amt)) from transaction_tables
    //       where session = '${session_year}' and EXTRACT(MONTH FROM txn_date) = month1) as "Rebate~Exemption",
    //         (select sum(fee_balance) from paid_student_installments
    // where session = '${session_year}' and EXTRACT(MONTH FROM last_paid) = month1) as "Fee Balance"
    //     FROM 
    //       fee_data
    //     ORDER BY month1 DESC;
    //   `;
    let sql = `
      WITH fee_data AS (
        SELECT 
          EXTRACT(MONTH FROM tt.txn_date) AS month1,
          ${sumCaseQuery}
        FROM 
          transaction_detail_tables tdt 
          INNER JOIN transaction_tables tt ON tt.id = tdt.fee_collection_id
          INNER JOIN promotion_tables pt ON pt.id = tt.p_id
        WHERE 
          tt.session = '${session_year}'
          AND tt.cancel_status = 0
          ${class_query}
          ${section_query}
        GROUP BY month1
      )
      SELECT 
        month1,
        ${selectColumnsQuery},   
        (select CONCAT(sum(rebate),'~',sum(exemption_amt),'~',sum(final_balance)) from transaction_tables tt  INNER JOIN promotion_tables pt ON pt.id = tt.p_id
        where tt.session = '${session_year}' AND tt.cancel_status = 0  ${class_query} ${section_query} and EXTRACT(MONTH FROM txn_date) = month1) as "Rebate~Exemption~Balance"  
          
      FROM 
        fee_data
      ORDER BY month1 DESC;
    `;

    // **Step 4: Execute Final Query**
    console.log("sql", sql);

    const result = await new_conn.query(sql);
    return res.send({ status: 1, result: result[0], header: unique_resp });

  } catch (err) {
    console.error({ err });
    return res.send({ status: 0, error: err.message });
  }
};

const get_st_marks_report_func = async (new_conn, req, res) => {
  const { exam_id, class_id, section_id, session_data } = req.body;
  const { session_year } = session_data;
  const sql =
    `select st.id,exams.exam_name,es.min_marks,es.max_marks,sm.exam_schedule_id,sm.subject_id,sm.obtained_marks,st.name,mst.subject,es.exam_id
    from student_marks sm
    join promotion_tables pt on pt.id = sm.promotion_id
    join students st on st.id = pt.s_reg_no
    join m_subject_tables mst on mst.id = sm.subject_id
    join exam_schedules es on es.id = sm.exam_schedule_id
    join exams on exams.id = es.exam_id
    ` +
    ` where es.class_id = ` +
    class_id +
    ` and pt.section_id = ` +
    section_id +
    ` and es.exam_id = ` +
    exam_id +
    ` and pt.session = '` +
    session_year +
    `'`;
  new_conn
    .query(sql)
    .then((result) => {
      return res.send({ status: 1, result: result[0] });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const get_st_class_test_report_func = async (new_conn, req, res) => {
  const {
    class_id,
    section_id,
    start_date,
    end_date,
    subject_arr,
    session_data,
  } = req.body;
  const { session_year } = session_data;
  const sql =
    `select sm.obtained_marks,st.id,st.name,es.date_of_exam from student_marks sm
    join promotion_tables pt on pt.id = sm.promotion_id
    join students st on st.id = pt.s_reg_no
    join exam_schedules es on es.id = sm.exam_schedule_id
    join exams on es.exam_id = exams.id and exams.exam_type = 1
    where es.date_of_exam BETWEEN '` +
    start_date.slice(0, 10) +
    `' AND '` +
    end_date.slice(0, 10) +
    `'` +
    (class_id ? ` and pt.class_id = ` + class_id : "") +
    (section_id ? ` and pt.section_id = ` + section_id : "") +
    (subject_arr && subject_arr.length > 0
      ? ` and es.subject_id IN (` + subject_arr.toString() + `)`
      : "");
  new_conn
    .query(sql)
    .then((result) => {
      return res.send({ status: 1, result: result[0] });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const get_subject_names_func = async (new_conn, req, res) => {
  const { class_id, classes } = req.body;
  const subject_table = new_conn.define(
    "m_subject_table",
    m_school_subject_modal
  );
  subject_table
    .findAll({
      where: {
        deleted: {
          [Op.eq]: false,
        },
        class_id: {
          [Op.in]: classes,
        },
      },
      attributes: ["id", "subject"],
      distinct: true,
    })
    .then((response) => {
      console.log(response);
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const get_annual_consolidated_report_func = async (new_conn, req, res) => {
  const sql = `select sm.obtained_marks,st.id,st.name,
exams.exam_type,exams.exam_name,mst.subject,es.min_marks,es.max_marks from student_marks sm
join promotion_tables pt on pt.id = sm.promotion_id
join students st on st.id = pt.s_reg_no
join exam_schedules es on es.id = sm.exam_schedule_id
join exams on es.exam_id = exams.id
join m_subject_tables mst on mst.id = sm.subject_id`;
  new_conn
    .query(sql)
    .then((result) => {
      return res.send({ status: 1, result: result[0] });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const get_exam_marks_report_func = async (new_conn, req, res) => {
  const sql = `select exams.exam_name,es.min_marks,es.max_marks,sm.obtained_marks,st.name,st.id,mst.subject from exams
    join exam_schedules es on es.exam_id = exams.id
    join student_marks sm on sm.exam_schedule_id = es.id
    join promotion_tables pt on pt.id = sm.promotion_id
    join students st on st.id = pt.s_reg_no
    join m_subject_tables mst on mst.id = sm.subject_id
    where exams.exam_type = 2`;
  new_conn
    .query(sql)
    .then((result) => {
      return res.send({ status: 1, result: result[0] });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const get_class_exams_func = async (new_conn, req, res) => {
  const { class_id } = req.body;
  const sql =
    `select distinct exams.id,exams.exam_name from exams
    join exam_schedules es on es.exam_id = exams.id
    where es.class_id = ` + class_id;
  new_conn
    .query(sql)
    .then((result) => {
      return res.send({ status: 1, result: result[0] });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

// const create_event_gallery_data_func = async (new_conn, req, res) => {
//   const {
//     cover_photo,
//     location,
//     event_time,
//     host_name,
//     desc,
//     event_date,
//     title,
//     session_data,
//     cover_img,
//   } = req.body;
//   const { db_name } = session_data;
//   const event_gallery = new_conn.define("event_gallery", event_gallery_modal);
//   // Files/Schools/" + db_name + "/Events
//   const upd_data = title
//     ? {
//         title,
//         location,
//         event_date,
//         cover_photo: "dummy.png",
//         host_name,
//         desc,
//         event_time,
//       }
//     : { cover_photo };
//   try {
//     await event_gallery.create(upd_data);
//     // await transaction.commit();
//     return res.send({ status: 1 });
//   } catch (error) {
//     console.log(error);
//     // await transaction.rollback();
//     return res.send({ status: 0 });
//   }
// };

const create_event_gallery_data_func = async (new_conn, req, res) => {
  const {
    cover_photo,
    location,
    event_time,
    host_name,
    desc,
    event_date,
    title,
    session_data,
    cover_img, // Base64 image
  } = req.body;
  const { db_name } = session_data;

  const event_gallery = new_conn.define("event_gallery", event_gallery_modal);

  // Define event data without cover_photo initially
  const upd_data = {
    title,
    location,
    event_date,
    cover_photo: "dummy.png", // Temporary value
    host_name,
    desc,
    event_time,
  };

  try {
    // Create event gallery entry
    const newEvent = await event_gallery.create(upd_data);
    const eventId = newEvent.id;

    // Format title by removing spaces
    const formattedTitle = title.replaceAll(/\s+/g, "");

    // Define the new folder path inside "Events"
    const eventFolder = path.join(
      __dirname,
      `../Files/Schools/${db_name}/Website/Events/${eventId}_${formattedTitle}`
    );

    // Create the folder if it doesn't exist
    if (!fs.existaffSync(eventFolder)) {
      fs.mkdirSync(eventFolder, { recursive: true });
    }

    // Process cover image if provided
    let savedFileName = "dummy.png"; // Default file name
    if (cover_img) {
      // Generate a random file name using Date and Math.random()
      savedFileName = `${Date.now()}_${Math.floor(Math.random() * 100000)}.png`;
      const filePath = path.join(eventFolder, savedFileName);

      // Convert base64 to image file
      const base64Data = cover_img.replace(/^data:image\/\w+;base64,/, "");
      fs.writeFileSync(filePath, base64Data, { encoding: "base64" });

      // Resize the image to 100x100 using resize-img
      const resizedFileName = `100x100_${savedFileName}`;
      const resizedFilePath = path.join(eventFolder, resizedFileName);

      const imageBuffer = fs.readFileSync(filePath);
      const resizedImage = await resizeImg(imageBuffer, {
        width: 350,
        height: 300,
      });


      // Save the resized image
      fs.writeFileSync(resizedFilePath, resizedImage);

      // const resizedFileName400 = `400x400_${savedFileName}`;
      // const resizedFilePath400 = path.join(eventFolder, resizedFileName400);
      // const resizedImage400 = await resizeImg(imageBuffer, {
      //   width: 400,
      //   height: 400,
      // });
      // fs.writeFileSync(resizedFilePath400, resizedImage400);
      // Update event with actual cover image path
      await newEvent.update({
        cover_photo: savedFileName,
        cover_photo_small: resizedFileName, // Storing the resized image
      });
    }

    return res.send({
      status: 1,
      event_id: eventId,
      cover_photo: savedFileName,
      cover_photo_small: `100x100_${savedFileName}`,
      event_folder: eventFolder,
    });
  } catch (error) {
    console.log(error);
    return res.send({ status: 0, message: "Failed to create event gallery" });
  }
};

const import_school_students_func = async (new_conn, req, res) => {
  const {
    insert_data,
    session_data,
    class_data,
    st_prefix,
    city,
    state,
    photos_uploaded,
  } = req.body;

  const { session_year } = session_data;

  const Student_schema = new_conn.define("students", student_modal);
  const Paid_students_installments = new_conn.define(
    "paid_student_installments",
    paid_student_installments_modal
  );
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const fee_installments_table = new_conn.define(
    "fee_installment",
    fee_installments_modal
  );
  const fee_due_month_wise_modals = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);

  let transaction;

  try {
    transaction = await new_conn.transaction();

    // Map class by name for quick lookup
    const classMap = new Map();
    class_data.forEach(cls => classMap.set(cls.class, cls));

    // 🚫 Filter out insert_data entries where:
    //    - class not found
    //    - fee_profile or fee_installment is 0
    const valid_insert_data = insert_data.filter(el => {
      const matchedClass = classMap.get(el.class_name);
      if (!matchedClass) {
        console.warn(`Skipping class "${el.class_name}": not found in class_data`);
        return false;
      }
      if (matchedClass.fee_profile === 0 || matchedClass.fee_installment === 0) {
        console.warn(`Skipping class "${el.class_name}": fee_profile or fee_installment is 0`);
        return false;
      }
      return true;
    });

    for (const el of valid_insert_data) {
      const matchedClass = classMap.get(el.class_name);
      const formatDateForSQL = (dateStr) => {
        if (!dateStr) return null;
        const dateObj = new Date(dateStr);
        return isNaN(dateObj.getTime()) ? null : dateObj.toISOString().split("T")[0];
      };

      const dob = formatDateForSQL(get_trimmed_value(el.dob));
      const doa = formatDateForSQL(get_trimmed_value(el.doa));
      const salt = await bcrypt.genSalt(10);
      const hashNew = await bcrypt.hash(generatePassword(8), salt);

      const insert_values = {
        name: get_trimmed_value(el.name),
        scholar_no: el.scholar_no > 0 ? parseInt(el.scholar_no) : 0,
        student_type: 2,
        password: hashNew,
        gender:
          get_trimmed_value(el.gender).toLowerCase() === "m"
            ? 1
            : get_trimmed_value(el.gender).toLowerCase() === "f"
              ? 2
              : 3,
        dob,
        doa,
        blood_group: get_trimmed_value(el.blood_group) || "",
        nationality: get_trimmed_value(el.nationality) || "",
        religion: get_trimmed_value(el.religion) || "",
        category: get_trimmed_value(el.category) || "",
        house: get_trimmed_value(el.house) || "",
        adhaar: get_trimmed_value(el.adhaar),
        local_address: get_trimmed_value(el.local_address),
        permanent_address: get_trimmed_value(el.local_address),
        local_state: get_trimmed_value(el.state) || state,
        local_city: get_trimmed_value(el.city) || city,
        permanent_state: get_trimmed_value(el.state) || state,
        permanent_city: get_trimmed_value(el.city) || city,
        profile_pic: photos_uploaded ? (get_trimmed_value(el.scholar_no) || 0) + ".jpg" : "",
        father_name: get_trimmed_value(el.father_name),
        father_phone: el.father_phone || 0,
        mother_name: get_trimmed_value(el.mother_name) || "",
        primary_contact: 1,
        is_new: false,
      };

      const student_response = await Student_schema.create(insert_values, { transaction });

      const st_id = (st_prefix?.prefix ? st_prefix?.prefix + "-" : "") +
        createNumber(student_response.id, st_prefix?.digits);

      await Student_schema.update({ st_id }, {
        where: { id: student_response.id },
        transaction
      });

      const class_id = matchedClass?.id || 0;

      const section_id = matchedClass?.class_sections_tables.find(
        sec => sec.section === el.section_name
      )?.id || 0;

      const promotion_data = {
        s_reg_no: student_response.id,
        class_id,
        section_id: parseInt(section_id),
        session: session_year,
        roll_num: makeOTP(4),
        class_name: el.class_name,
        section_name: el.section_name,
      };

      try {
        const promotion_response = await Promotion_table.create(promotion_data, { transaction });

        const result = await getStudentFeeDetails({
          reg_no: "",
          months: ["4", "6", "5", "7", "8", "9", "11", "12", "10", "1", "2", "3"],
          class_id,
          transport_opt: false,
          paid_subject: false,
          s_type: "",
          promotion_id: promotion_response.id,
          session_data,
          student_type_2: 0,
          fee_setting_data: [],
          is_new: false
        });

        // await Promise.all(result?.map(item =>
        //   addFeeDueMonthWise(new_conn, {
        //     p_id: promotion_response.id,
        //     amount_due: item?.data?.reduce((sum, itm) => sum + parseFloat(itm.amount), 0),
        //     month: item?.month,
        //     exempt: 0,
        //     paid_subject: 0,
        //     transport: 0,
        //     rct_no: null,
        //     session: session_year,
        //     is_paid: false
        //   })
        // ));
        const fee_due_records = result?.map(item => ({
          p_id: promotion_response.id,
          amount_due: item?.data?.reduce((sum, itm) => sum + parseFloat(itm.amount), 0),
          month: item?.month,
          exempt: 0,
          paid_subject: 0,
          transport: 0,
          rct_no: null,
          session: session_year,
          is_paid: false
        })) || [];

        if (fee_due_records.length > 0) {
          await fee_due_month_wise_modals.bulkCreate(fee_due_records, { transaction });
        }


        const fee_installment_data = await fee_installments_table.findAll({
          where: { class_id, session: session_year },
          order: new_conn.literal("installment_no ASC"),
          transaction,
        });

        if (fee_installment_data?.length > 0) {
          await Paid_students_installments.create({
            max_installments: fee_installment_data.length,
            paid_installments: 0,
            next_due_month: parseInt(fee_installment_data[0]?.deposit_month),
            promotion_id: promotion_response.id,
            session: session_year
          }, { transaction });
        }

      } catch (promotionError) {
        console.error("Error in promotion insert:", promotionError);
        throw promotionError;
      }
    }

    await transaction.commit();
    res.send({ status: 1, msg: "Success" });

  } catch (error) {
    if (transaction) await transaction.rollback();
    const filePath = "errors.txt";
    fs.appendFile(filePath, JSON.stringify(error), (err) => {
      if (err) console.error("Error appending to the file:", err);
      else console.log("Error appended to the file successfully!");
    });
    console.log(error);
    res.status(500).send({ status: 0, msg: "Error", error });
  }
};


const get_school_installment_count_func = async (new_conn, req, res) => {
  const { classes, session_data } = req.body;
  const { session_year } = session_data;
  const sql =
    `SELECT id
    FROM fee_installments
    WHERE id IN (` +
    classes.toString() +
    `)
    AND session = '` +
    session_year +
    `'
    GROUP BY id
    HAVING COUNT(DISTINCT id) = ` +
    classes.length;
  new_conn
    .query(sql)
    .then((result) => {
      return res.send({ status: 1, result: result[0] });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const create_houses_func = async (new_conn, req, res) => {
  const houses = await new_conn.define("house_table", house_modal);
  const { house_name } = req.body;
  houses
    .create({
      house_name,
    })
    .then((result) => {
      return res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const update_houses_func = async (new_conn, req, res) => {
  const houses = await new_conn.define("house_table", house_modal);
  const { house_name, id } = req.body;
  houses
    .update(
      {
        house_name,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((result) => {
      return res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const delete_houses_func = async (new_conn, req, res) => {
  const houses = await new_conn.define("house_table", house_modal);
  const { id } = req.body;
  houses
    .destroy({
      where: {
        id,
      },
    })
    .then((result) => {
      return res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const get_houses_func = async (new_conn, req, res) => {
  const houses = await new_conn.define("house_table", house_modal);
  // const { id } = req.body;
  houses
    .findAll()
    .then((result) => {
      return res.send(result);
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const get_student_table_details_func = (new_conn, req, res) => {
  // console.log(req.body);
  const Student_schema = new_conn.define("students", student_modal);
  const class_schema = new_conn.define("m_classes", m_school_classes_modal);
  const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const Section_schema = new_conn.define("class_sections_table", section_Modal);
  const student_doc_table = new_conn.define(
    "student_documents",
    student_documents_modal
  );
  Student_schema.belongsTo(Promotion_table, {
    foreignKey: "id",
    targetKey: "s_reg_no",
  });
  Promotion_table.belongsTo(class_schema, {
    foreignKey: "class_id",
    targetKey: "id",
  });
  Promotion_table.belongsTo(Section_schema, { foreignKey: "section_id" });
  Student_schema.hasMany(student_doc_table, { foreignKey: "reg_no" });
  // class_schema.hasMany(Section_schema, { foreignKey: 'class_id' });

  const { reg_no, session_data } = req.body;
  const { session_year } = session_data;

  Student_schema.findAll({
    where: {
      id: reg_no,
    },
    attributes: {
      exclude: ["createdAt", "updatedAt", "password", "device_token", "temp_password"], // ⬅️ Exclude any unwanted fields here
    },
    include: [
      {
        model: Promotion_table,
        where: {
          session: session_year,
        },
        attributes: ["class_id", "section_id", "class_name", "section_name"],
        required: true,
      },
      {
        model: student_doc_table,
        // required: true
      },
    ],
  })
    .then((response) => {
      console.log(response);
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const get_st_school_form_data_func = async (new_conn, req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const houses = await new_conn.define("house_table", house_modal);

  // const { id } = req.body;
  try {
    const house_arr = await houses.findAll({

      attributes: ["id", "house_name", "status"],
    });

    const school_state_city = await Modal.m_school_database.findAll({
      where: {
        deleted: false,
        db_name,
      },
      attributes: ["state", "city"],
    });
    return res.send({ status: 1, house_arr, school_state_city });
  } catch (error) {
    return res.send({ status: 0 });
  }
};

const get_staff_details_func = (new_conn, req, res) => {
  const { id } = req.body;
  const staff_schema = new_conn.define("staff", staff_modal);
  const Documents_schema = new_conn.define(
    "staff_documents",
    staff_documents_modal
  );
  const m_designation = new_conn.define("m_designation", m_designations_modal);
  const staff_m_classess = new_conn.define("staff_m_classes", staff_m_classes_modal, { timestamps: false });
  const staff_m_subjects = new_conn.define("staff_m_subjects", staff_m_subjects_modal, { timestamps: false });

  staff_schema.belongsTo(m_designation, {
    foreignKey: "department",
    targetKey: "id",
  });
  staff_schema.hasMany(Documents_schema, { foreignKey: "staff_id" });
  staff_schema.hasMany(staff_m_classess, { foreignKey: "staff_id" });
  staff_schema.hasMany(staff_m_subjects, { foreignKey: "staff_id" });

  staff_schema
    .findAll({
      where: {
        id,
      },
      include: [
        {
          model: Documents_schema,
          required: false,
        },
        {
          model: staff_m_classess,
          required: false,
        },
        {
          model: staff_m_subjects,
          required: false,
        },
        {
          model: m_designation,
          attributes: ["designation"], // To avoid selecting all columns from the department table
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

const get_staff_school_form_data_func = async (new_conn, req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  // const { id } = req.body;
  try {
    const school_state_city = await Modal.m_school_database.findAll({
      where: {
        deleted: false,
        db_name,
      },
      attributes: ["state", "city"],
    });
    return res.send({ status: 1, school_state_city });
  } catch (error) {
    return res.send({ status: 0 });
  }
};

const get_recipt_details_func = async (new_conn, req, res) => {
  const { t_id, prosp } = req.body;

  // Query when prosp is true (fetching from prospectus)
  if (prosp) {
    new_conn
      .query(
        `SELECT 
      tts.id AS transaction_id,
      tts.balance, 
      tts.cancel_status, 
      tts.rct_id,
      pro.class_name,
      pro.name AS name,
      pro.father_name,
      tts.paid_amt, 
      tts.exemption_amt, 
      tts.installments, 
      tts.installment_months, 
      tts.rebate, 
      tts.session, 
      tts.txn_date,
      json_agg(
        json_build_object(
          'fee_head_id', tds.fee_head_id,
          'fee_head_name', tds.fee_head_name,
          'amount', tds.amount,
          'exemption', tds.exemption
        )
      ) AS result
    FROM transaction_detail_tables tds
    JOIN transaction_tables tts ON tts.id = tds.fee_collection_id
    JOIN prospectus pro ON pro.id = tts.p_id      
    WHERE tts.p_id = :t_id and tds.fee_head_id = (
    SELECT id FROM fee_headers WHERE is_prospectus = true LIMIT 1
  )
    GROUP BY 
      tts.id, -- important addition
      tts.balance, tts.cancel_status, tts.rct_id, tts.paid_amt, 
      tts.exemption_amt, tts.installments, tts.installment_months, 
      tts.rebate, tts.session, tts.txn_date, 
      pro.class_name, pro.father_name, pro.name
    ORDER BY tts.txn_date`,
        {
          replacements: { t_id },
          type: new_conn.QueryTypes.SELECT,
          raw: true,
        }
      )
      .then((result) => {
        console.log("result", result);
        return res.send({ status: 1, result });
      })
      .catch((err) => {
        console.error("Error fetching receipt details:", err);
        return res.send({ status: 0, message: "Error fetching receipt details" });
      });

    return;
  }

  // Default query when prosp is false (fetching from promotion_tables)
  new_conn
    .query(
      `SELECT 
        tts.balance, 
        st.st_id,
        st.scholar_no,
        tts.cancel_status, 
        tts.rct_id,
        pt.class_name,
        pt.section_name,
        st.father_name, 
        tts.paid_amt, 
        tts.exemption_amt, 
        tts.installments, 
        tts.installment_months, 
        tts.rebate, 
        tts.session, 
        tts.txn_date,
        st.name AS name,
        json_agg(
          json_build_object(
            'fee_head_id', tds.fee_head_id,
            'fee_head_name', tds.fee_head_name,
            'amount', tds.amount,
            'exemption', tds.exemption
          )
        ) AS result
      FROM transaction_detail_tables tds
      JOIN transaction_tables tts ON tts.id = tds.fee_collection_id
      JOIN promotion_tables pt ON pt.id = tts.p_id
      JOIN students st ON st.id = pt.s_reg_no
      WHERE tts.id = :t_id
      GROUP BY 
        tts.balance, tts.cancel_status, tts.rct_id, tts.paid_amt, 
        tts.exemption_amt, tts.installments, tts.installment_months, 
        tts.rebate, tts.session, tts.txn_date, pt.class_name, pt.section_name, 
        st.father_name, st.name, st.st_id, st.scholar_no
      ORDER BY tts.txn_date`,
      {
        replacements: { t_id },
        type: new_conn.QueryTypes.SELECT,
        raw: true,
      }
    )
    .then((result) => {
      return res.send({ status: 1, result });
    })
    .catch((err) => {
      console.error("Error fetching receipt details:", err);
      return res.send({ status: 0, message: "Error fetching receipt details" });
    });
};


const get_multiple_classes_fee_profile_func = async (new_conn, req, res) => {
  const { classes, session_data, p_session_year } = req.body;
  const { session_year } = session_data;
  const query_session = p_session_year || session_year;
  const fee_profile_table = new_conn.define("m_fee", m_fee_modal);
  const fee_months_schema = new_conn.define("m_fee_months", m_fee_months_modal);
  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
  const class_schema = new_conn.define("m_classes", m_school_classes_modal);
  fee_profile_table.belongsTo(class_schema, { foreignKey: "class_id" });
  fee_profile_table.hasMany(fee_months_schema, { foreignKey: "fee_id" });
  fee_headers.hasMany(fee_profile_table, { foreignKey: "fee_head" });
  const class_condition =
    classes.length > 0
      ? {
        [Op.or]: [
          ...classes.map((el) => {
            return new_conn.literal(`classes LIKE '%` + el + `,%'`);
          }),
          {
            classes: "0",
          },
        ],
      }
      : {};

  const m_fee_class_cond =
    classes.length > 0
      ? {
        [Op.or]: [
          ...classes.map((el) => {
            return {
              class_id: el,
            };
          }),
        ],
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
            deleted: false,
          },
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

const create_prospectus_func = async (new_conn, req, res) => {
  const prospectus = new_conn.define("prospectus", prospectus_Modal);
  const transaction_schema = new_conn.define("transaction_table", transaction_modal);
  const transaction_detail_schema = new_conn.define("transaction_detail_table", transaction_detail_modal);
  const fee_headers = new_conn.define("fee_headers", fee_headers_modal);
  const m_fees = new_conn.define("m_fees", m_fee_modal);

  fee_headers.hasMany(m_fees, { foreignKey: "fee_head", as: "fee_amount" });
  m_fees.belongsTo(fee_headers, { foreignKey: "fee_head", as: "fee_amount" });

  const {
    rct_prefix,
    prosp_prefix,
    name,
    father_name,
    class_id,
    gender,
    dob,
    phone,
    class_name,
    session_data,
  } = req.body;

  const { session_year } = session_data ?? {};

  const transaction = await new_conn.transaction();

  try {
    // Fetch Prospectus Fee
    const findRow = await fee_headers.findOne({
      where: { is_prospectus: true },
      include: [
        {
          model: m_fees,
          as: "fee_amount",
          attributes: ["amount"],
          required: false,
          where: { class_id },
        },
      ],
    });

    if (!findRow || !findRow.fee_amount?.length) {
      await transaction.rollback();
      return res.status(200).json({
        message: "Prospectus fee has not been set.",
        status: -1,
      });
    }

    const prospectusData = {
      name,
      father_name,
      class_id,
      gender,
      phone,
      class_name,
      session: session_year,
      status: 1,
      ...(dob ? { dob } : {}),
    };

    const createdProspectus = await prospectus.create(prospectusData, { transaction });

    const prosp_id = `${prosp_prefix?.prefix ?? ""}-${createNumber(createdProspectus.id, prosp_prefix?.digits)}`;
    await prospectus.update(
      { prosp_id },
      { where: { id: createdProspectus.id }, transaction }
    );

    const paid_amt = findRow.fee_amount[0]?.amount ?? 0;

    const transaction_response = await transaction_schema.create(
      {
        reg_no: -1,
        p_id: createdProspectus.id,
        paid_amt,
        amt_due: 0,
        rebate: 0,
        exemption_amt: 0,
        installments: "",
        session: session_year,
        balance: 0,
        is_prospectus: true,
      },
      { transaction }
    );

    const rct_id = `${rct_prefix?.prefix ?? ""}-${createNumber(transaction_response.id, rct_prefix?.digits)}`;
    await transaction_schema.update(
      { rct_id },
      { where: { id: transaction_response.id }, transaction }
    );

    const trans_details_arr = {
      fee_collection_id: transaction_response.id,
      fee_head_id: findRow.id,
      fee_head_name: findRow.fee_header,
      amount: paid_amt,
      exemption: 0,
      fee_type: findRow.id,
    };

    await transaction_detail_schema.create(trans_details_arr, { transaction });

    await transaction.commit();

    const finalResult = {
      ...createdProspectus.get({ plain: true }),
      prosp_id,
    };

    return res.send({ status: 1, result: finalResult, rct_id: transaction_response.id });

  } catch (err) {
    console.error("Transaction error:", err);
    await transaction.rollback();
    return res.status(500).send({
      status: 0,
      error: "Transaction failed",
      details: err.message,
    });
  }
};

const cancel_prospectus_func = async (new_conn, req, res) => {
  const transaction_schema = new_conn.define(
    "transaction_table",
    transaction_modal
  );
  const prospectus = new_conn.define("prospectus", prospectus_Modal);

  const {
    p_id
  } = req.body;
  const transaction = await new_conn.transaction();
  try {
    const transaction_response = await transaction_schema.update(
      {
        cancel_status: 1,
      }, {
      where: {
        p_id
      }
    }, { transaction }
    );
    const result = await prospectus.update(
      {
        deleted: true,
        status: 3
      },
      {
        where: {
          id: p_id
        }
      },
      { transaction }
    );
    await transaction.commit();
    res.send({ status: 1, transaction_response });
  } catch (err) {
    console.error("Transaction error: ", err);
    await transaction.rollback();
    res.send({ status: 0, error: "Transaction failed", details: err.message });
  }
};

const update_prospectus_func = async (new_conn, req, res) => {
  const prospectus = await new_conn.define("prospectus", prospectus_Modal);
  const { id, name, father_name, class_id, gender, dob, phone, class_name } =
    req.body;
  const dob_query = dob ? { dob } : {};
  prospectus
    .update(
      {
        name,
        father_name,
        class_id,
        gender,
        phone,
        class_name,
        ...dob_query,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((result) => {
      return res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const delete_prospectus_func = async (new_conn, req, res) => {
  const prospectus = await new_conn.define("prospectus", prospectus_Modal);
  const { id } = req.body;
  prospectus
    .update(
      { deleted: true },
      {
        where: {
          id,
        },
      }
    )
    .then((result) => {
      return res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

// const get_prospectus_func = async (new_conn, req, res) => {
//   const { paging_data, filterData } = req.body;
//   const { text, date_range, classes, selected_value } = filterData;
//   const prospectus = await new_conn.define("prospectus", prospectus_Modal);
//   const { pageSize, pageIndex } = paging_data;
//   const offset = pageSize * pageIndex - pageSize;

//   const text_query = text
//     ? {
//       [Op.or]: [
//         client.literal(`LOWER("father_name") LIKE '%${text}%'`),
//         client.literal(`CAST("phone" AS TEXT) LIKE '%${text}%'`),
//         client.literal(`LOWER("name") LIKE '%${text}%'`),
//         client.literal(`CAST("id" AS TEXT) LIKE '%${text}%'`),
//       ],
//     }
//     : {};

//   const date_range_query =
//     date_range && date_range.length > 0
//       ? {
//         createdAt: {
//           [Op.between]: date_range,
//         },
//       }
//       : {};

//   const classes_query =
//     classes && classes.length > 0
//       ? {
//         class_id: {
//           [Op.in]: classes,
//         },
//       }
//       : {};

//   prospectus
//     .findAndCountAll({
//       where: {
//         deleted: false,
//         ...text_query,
//         ...classes_query,
//         ...date_range_query,
//       },
//       attributes: [
//         "id",
//         "prosp_id",
//         "class_id",
//         "class_name",
//         "name",
//         "father_name",
//         "gender",
//         "dob",
//         "phone",
//         "createdAt",
//         "admission_taken"
//       ], // Include only these fields
//       offset,
//       limit: pageSize,
//       order: new_conn.literal("id DESC"),
//     })
//     .then((result) => {
//       return res.send(result);
//     })
//     .catch((err) => {
//       console.log({ err });
//       return res.send({ status: 0 });
//     });
// };
const get_prospectus_func = async (new_conn, req, res) => {
  const { paging_data, filterData, session_data } = req.body;
  const { text, date_range, classes, selected_value } = filterData;
  const prospectus = await new_conn.define("prospectus", prospectus_Modal);
  const { pageSize, pageIndex } = paging_data;
  const offset = pageSize * pageIndex - pageSize;
  const { session_year } = session_data
  const text_query = text
    ? {
      [Op.or]: [
        client.literal(`LOWER("father_name") LIKE '%${text}%'`),
        client.literal(`CAST("phone" AS TEXT) LIKE '%${text}%'`),
        client.literal(`LOWER("name") LIKE '%${text}%'`),
        client.literal(`CAST("id" AS TEXT) LIKE '%${text}%'`),
      ],
    }
    : {};

  const date_range_query =
    date_range && date_range.length > 0
      ? {
        createdAt: {
          [Op.between]: [
            new Date(`${date_range[0].split('T')[0]}T00:00:00`),
            new Date(`${date_range[1].split('T')[0]}T23:59:59`)
          ],
        },
      }
      : {};


  const classes_query =
    classes && classes.length > 0
      ? {
        class_id: {
          [Op.in]: classes,
        },
      }
      : {};

  const admission_query =
    selected_value != -1
      ? { status: Number(selected_value) }
      : {}; // Apply filter only if selected_value is not -1

  prospectus
    .findAndCountAll({
      where: {
        deleted: false,
        ...text_query,
        ...classes_query,
        ...date_range_query,
        ...admission_query,
        session: session_year
      },

      attributes: [
        "id",
        "prosp_id",
        "class_id",
        "class_name",
        "name",
        "father_name",
        "gender",
        "dob",
        "phone",
        "createdAt",
        "admission_taken",
        "last_followup_date",
      ],
      offset,
      limit: pageSize,
      order: new_conn.literal("id DESC"),
    })
    .then((result) => {
      return res.send(result);
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const get_prospectus_details_func = async (new_conn, req, res) => {
  const { form_id } = req.body;
  const prospectus = await new_conn.define("prospectus", prospectus_Modal);

  prospectus
    .findAll({
      where: {
        prosp_id: form_id,
        deleted: false,
      },
    })
    .then((result) => {
      return res.send(result);
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};
const updateAdmissionTakenFunc = async (new_conn, req, res) => {
  try {
    const { id, admission_taken } = req.body;



    const Prospectus = new_conn.define("prospectus", prospectus_Modal);

    const [updatedRows] = await Prospectus.update(
      { admission_taken },
      { where: { id: id, } }
    );

    if (updatedRows === 0) {
      return res.status(404).json({ status: 0, message: "No matching record found" });
    }

    return res.json({ status: 1, message: "Admission status updated successfully" });

  } catch (error) {
    console.error("Error updating admission_taken:", error);
    return res.status(500).json({ status: 0, message: "Internal Server Error" });
  }
};
const insertProspectusFollowupFunc = async (new_conn, req, res) => {
  try {
    const { prosp_id, follow_up_date, remark, status } = req.body;

    // Define the model dynamically using the new connection
    const ProspectusFollowup = new_conn.define("prospectus_followups", prospectus_followup_Modal);

    // Insert data into the table
    const newFollowup = await ProspectusFollowup.create({
      prosp_id,
      follow_up_date,
      remark,
      status
    });

    const Prospectus = new_conn.define("prospectus", prospectus_Modal);

    const [updatedRows] = await Prospectus.update(
      { last_followup_date: follow_up_date, status: status == "Intrested" ? 1 : 3 },
      { where: { id: prosp_id, } }
    );


    return res.json({
      status: 1,
      message: "Follow-up record inserted successfully",
      data: newFollowup
    });

  } catch (error) {
    console.error("Error inserting prospectus follow-up:", error);
    return res.status(500).json({ status: 0, message: "Internal Server Error" });
  }
};

const getProspectusFollowupFunc = async (new_conn, req, res) => {
  try {
    const { prosp_id } = req.body;

    // Define the model dynamically using the new connection
    const ProspectusFollowup = new_conn.define("prospectus_followups", prospectus_followup_Modal);

    // Fetch data ordered by id in descending order
    const newFollowup = await ProspectusFollowup.findAll({
      where: {
        prosp_id: prosp_id
      },
      order: [['id', 'DESC']]  // Order by id in descending order
    });

    return res.json({
      status: 1,
      message: "Follow-up records fetched successfully",
      data: newFollowup
    });

  } catch (error) {
    console.error("Error fetching prospectus follow-up:", error);
    return res.status(500).json({ status: 0, message: "Internal Server Error" });
  }
};

const get_class_header_names_func = async (new_conn, req, res) => {
  const { classes, session_data } = req.body;
  const { session_year } = session_data;
  const class_condition =
    classes && classes.length > 0
      ? ` and pt.class_id IN (` + classes.toString() + `)`
      : "";
  const sql = `
  SELECT DISTINCT SPLIT_PART(ttd.fee_head_name, '~', 1) AS fee_header, 
                  ttd.fee_head_serial AS serial 
  FROM transaction_tables tt 
  JOIN promotion_tables pt ON pt.id = tt.p_id 
  JOIN transaction_detail_tables ttd ON ttd.fee_collection_id = tt.id 
  WHERE pt.session = '${session_year}' 
  ${class_condition}
  ORDER BY serial;
`;

  new_conn
    .query(sql)
    .then((result) => {
      return res.send(result[0]);
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const insert_marks_weightage_func = async (new_conn, req, res) => {
  const transaction = await new_conn.transaction();
  const { session_data, insert_values, update_values, deleted_values } =
    req.body;
  const { session_year } = session_data;
  const marks_weightage = await new_conn.define(
    "marks_weightage_table",
    marks_weightage_modal
  );
  try {
    if (insert_values.length > 0) {
      const in_values = insert_values.map((li) => {
        return {
          ...li,
          exams: li.exams.toString(),
          session_year,
        };
      });
      await marks_weightage.bulkCreate(in_values, { transaction });
    }
    if (update_values.length > 0) {
      for (const item of update_values) {
        marks_weightage.update(
          {
            exams: item.exams.toString(),
            weightage: item.weightage,
          },
          {
            where: {
              id: item.id,
            },
          },
          { transaction }
        );
      }
    }
    if (deleted_values.length > 0) {
      for (const item of deleted_values) {
        await marks_weightage.destroy({
          where: {
            id: item,
          },
          transaction: transaction,
        });
      }
    }
    await transaction.commit();
    res.send({ status: 1 });
  } catch (error) {
    await transaction.rollback();
    res.send({ status: 0 });
  }
  // .then((result) => {
  //     return res.send(result);
  // }).catch((err) => {
  //     console.log({ err });
  //     return res.send({ status: 0 });
  // });
};

const update_marks_weightage_func = async (new_conn, req, res) => {
  const { exams, weightage, id } = req.body;
  const marks_weightage = await new_conn.define(
    "marks_weightage_table",
    marks_weightage_modal
  );

  marks_weightage
    .update(
      {
        exams,
        weightage,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((result) => {
      return res.send({ result });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const get_marks_weightage_func = async (new_conn, req, res) => {
  const { session_data, exams_also } = req.body;
  const { session_year } = session_data;
  const marks_weightage = await new_conn.define(
    "marks_weightage_table",
    marks_weightage_modal
  );
  const exams = await new_conn.define("exams", exams_modal);
  // const { text } = req.body;
  let exams_res;
  try {
    const weightage_res = await marks_weightage.findAll({
      where: {
        session_year,
      },
    });
    if (exams_also) {
      exams_res = await exams.findAll({
        order: new_conn.literal("exam_serial ASC"),
      });
    }
    return res.send({ status: 1, weightage_res, exams_res });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

const delete_marks_weightage_func = async (new_conn, req, res) => {
  const { id } = req.body;
  const marks_weightage = await new_conn.define(
    "marks_weightage_table",
    marks_weightage_modal
  );

  marks_weightage
    .destroy({
      where: {
        id,
      },
    })
    .then((result) => {
      return res.send({ result });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};


const get_fee_installment_options_func = async (new_conn, req, res) => {
  const { session_data, classes } = req.body;
  const { session_year } = session_data;

  const fee_installments_table = new_conn.define(
    "fee_installment",
    fee_installments_modal
  );

  try {
    // Build where condition dynamically
    const whereCondition = {
      deleted: false,
      session: session_year,
    };

    // Only add class_id filter if classes array is non-empty
    if (Array.isArray(classes) && classes.length > 0) {
      whereCondition.class_id = { [Op.in]: classes };
    }

    const result = await fee_installments_table.findAll({
      where: whereCondition,
      attributes: [
        "installment_no",
        "installment_months",
        "deposit_month",
        "class_id",
      ],
      order: [["id", "DESC"]],
    });

    return res.send({ status: 1, result });
  } catch (err) {
    console.error("Error fetching fee installments:", err);
    return res.send({ status: 0, msg: "Something went wrong" });
  }
};

const get_st_transport_report_func = async (new_conn, req, res) => {
  const {
    session_data,
    start_date,
    end_date,
    reg_no,
    classes,
    sections,
    print,
  } = req.body;
  const limit_query = !print ? ` limit 50 ` : "";
  const { session_year } = session_data;
  const reg_no_query = reg_no > 0 ? ` and st.id = ` + reg_no : ``;
  const classes_query =
    classes.length > 0
      ? ` and pt.class_id IN ( ` + classes.toString() + `)`
      : ``;
  const sections_query =
    sections.length > 0
      ? ` and pt.section_id IN ( ` + sections.toString() + `)`
      : ``;
  const date_query =
    start_date && end_date
      ? ` and "tdt"."createdAt" >= '` +
      start_date +
      ` 00:00:00' and "tdt"."createdAt" < '` +
      end_date +
      ` 00:00:00'`
      : "";
  const sql =
    `select stp.pickup_point,st.st_id,st.id,tdt.amount,st.name,pt.class_name,pt.section_name,"tdt"."createdAt" from transaction_detail_tables tdt
    join transaction_tables tt on tt.id = tdt.fee_collection_id
    join promotion_tables pt on pt.id = tt.p_id
    join students st on st.id = pt.s_reg_no
    join student_transports stp on stp.promotion_id = pt.id
    where tdt.fee_head_id = -2 and pt.session = '` +
    session_year +
    `'` +
    date_query +
    reg_no_query +
    classes_query +
    sections_query +
    limit_query;
  new_conn
    .query(sql)
    .then((result) => {
      console.log(result[0]);
      res.send({ status: 1, result: result[0] });
    })
    .catch((err) => {
      console.log(err);
      res.send({ status: 0 });
    });
};

const get_st_subject_report_func = async (new_conn, req, res) => {
  const {
    session_data,
    start_date,
    end_date,
    reg_no,
    classes,
    sections,
    subjects,
    print,
  } = req.body;

  const limit_query = !print ? ` LIMIT 50 OFFSET 0 ` : "";
  const { session_year } = session_data;

  const reg_no_query = reg_no > 0 ? ` AND s.id = ${reg_no}` : ``;
  const classes_query =
    classes.length > 0 ? ` AND pt.class_id IN (${classes.toString()})` : ``;
  const sections_query =
    sections.length > 0 && classes?.length == 1 ? ` AND pt.section_id IN (${sections.toString()})` : ``;
  const subjects_query =
    subjects.length > 0
      ? ` AND ss.subject_name IN (${subjects.map((s) => `'${s}'`).join(", ")})`
      : ``;

  const sql = `
    SELECT 
      CONCAT(s.st_id, ' / ', s.scholar_no) AS regno,
      s.name,
      s.father_name,
      CONCAT(pt.class_name, ' / ', pt.section_name) AS class_name,
      ss.subject_name,
      CONCAT(ss.exemption, '%') AS exemption,
      ss.charge AS amount
    FROM student_subjects ss
    INNER JOIN promotion_tables pt ON ss.promotion_id = pt.id
    INNER JOIN students s ON pt.s_reg_no = s.id
    WHERE pt.session = '${session_year}'
      ${reg_no_query}
      ${classes_query}
      ${sections_query}
      ${subjects_query}
    ORDER BY pt.class_id, s.name
    ${limit_query};
  `;

  new_conn
    .query(sql)
    .then((result) => {
      console.log(result[0]);
      res.send({ status: 1, result: result[0] });
    })
    .catch((err) => {
      console.error(err);
      res.send({ status: 0 });
    });
};


const save_school_json_func = (req, res) => {
  const { session_data, json_data } = req.body;
  const { db_name } = session_data;

  const json_path = "./Files/Schools/" + db_name + "/" + db_name + ".json";
  fs.writeFile(
    json_path,
    JSON.stringify(json_data, null, 2),
    "utf8",
    function (err) {
      if (err) {
        console.log(err);
        return res.send({ status: 0 });
      } else {
        return res.send({ status: 1, msg: "Success" });
      }
    }
  );
};

const upd_student_status_func = async (new_conn, req, res) => {
  const { status, id } = req.body;
  const Promotion_table = await new_conn.define(
    "promotion_table",
    promotion_Modal
  );
  const fee_due_month_wise_modals = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);
  Promotion_table.update(
    { status },
    {
      where: {
        id,
      },
    }
  )
    .then(async (result) => {
      fee_due_month_wise_modals.update({ status: 0 }, {
        where: {
          p_id: id,
        },
      }).then(async (result) => {
        res.send({ result });
      })
        .catch((err) => {
          console.log(err);
        })
    })
    .catch((err) => {
      logErrorToFile('', 1, req, 'upd_student_status_func', err)
      console.log(err);
    });
  // })
};

const delete_databases_func = (req, res) => {
  const Database = client.define(
    "pg_database",
    {
      datname: {
        type: DataTypes.STRING,
        allowNull: false,
        primaryKey: true,
      },
    },
    {
      tableName: "pg_database",
      timestamps: false,
    }
  );

  // Query to get the list of database names
  Database.findAll({
    attributes: ["datname"],
    raw: true, // Returns plain objects instead of client models
  })
    .then((databaseNames) => {
      // Extract database names from the result
      const databases = databaseNames
        .filter((li) => {
          return li.datname != "postgres" && li.datname != db_conn_name;
        })
        .map((row) => row.datname);

      // Generate and execute DROP DATABASE queries for each database
      const dropPromises = databases.map((dbName) => {
        return client.query(`DROP DATABASE IF EXISTS ${dbName}` + `;`);
      });

      // Wait for all DROP DATABASE queries to complete
      return Promise.all(dropPromises);
    })
    .then((results) => {
      console.log("Databases dropped successfully:", results);
      // client.close();
      return res.send({ status: 1 });
      // Close the client connection
    })
    .catch((err) => {
      console.error("Error dropping databases:", err);
      // client.close();
      return res.send({ status: 1 });

      // Close the client connection in case of an error
    });
};

const get_st_annual_marks_func = (new_conn, req, res) => {
  const { class_id, section_id } = req.body;
  // const sql =
  //   `select st.name,mst.subject,st.father_name,st.profile_pic,pt.class_name,pt.section_name,st.st_id,st_m.id,ex.exam_name,e_s.exam_id,
  //   st_m.promotion_id,st_m.exam_schedule_id,st_m.subject_id,st_m.obtained_marks,st_m.absent,
  //   e_s.min_marks,e_s.max_marks ,ex.exam_type,mwt.weightage,mwt.id as weightage_id
  //   from student_marks st_m
  //   join exam_schedules e_s on e_s.id = st_m.exam_schedule_id
  //   join exams ex on ex.id = e_s.exam_id
  //   join m_subject_tables mst on mst.id = st_m.subject_id
  //   join promotion_tables pt on pt.id = st_m.promotion_id
  //   join students st on st.id = pt.s_reg_no
  //   left join marks_weightage_tables mwt on mwt.exams LIKE CONCAT('%', CAST(ex.id AS TEXT), '%')
  //   ` +
  //   ` where pt.class_id = ` +
  //   class_id +
  //   ` and pt.section_id  = ` +
  //   section_id +
  //   `
  //    order by st_m.id ASC
  //   `;
  const sql = `
SELECT
  st.name,
  mst.subject,
  st.father_name,
  st.profile_pic,
  CONCAT(pt.class_name, '/', pt.section_name) AS class_name,
  st.st_id,
  st_m.id,
  ex.exam_name,
  e_s.exam_id,
  st_m.promotion_id,
  st_m.exam_schedule_id,
  st_m.subject_id,
  st_m.obtained_marks,
  st_m.absent,
  e_s.min_marks,
  e_s.max_marks,
  ex.exam_type,
  ex.weightage,
  ex.id AS weightage_id
FROM promotion_tables pt
JOIN students st ON st.id = pt.s_reg_no
JOIN exam_schedules e_s ON e_s.class_id = pt.class_id
JOIN m_subject_tables mst ON mst.id = e_s.subject_id
JOIN exams ex ON ex.id = e_s.exam_id
LEFT JOIN student_marks st_m
  ON st_m.exam_schedule_id = e_s.id
  AND st_m.promotion_id = pt.id
  AND st_m.subject_id = mst.id
--WHERE pt.s_reg_no = 945
 AND pt.class_id = ${class_id}
AND pt.section_id = ${section_id}
ORDER BY ex.id, mst.id;
`;

  console.log("sql", sql);

  new_conn
    .query(sql)
    .then(async (result) => {
      res.send({ status: 1, result: result[0] });
    })
    .catch((err) => {
      console.log(err);
      res.send({ status: 0 });
    });
};

const create_m_prospectus_func = async (new_conn, req, res) => {
  const m_prospectus = await new_conn.define(
    "m_prospectus",
    m_prospectus_Modal
  );
  const { price, classes, class_names, session_data } = req.body;
  const { session_year } = session_data;
  m_prospectus
    .create({
      price,
      classes,
      class_names,
      session_year,
    })
    .then((result) => {
      res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const update_m_prospectus_func = async (new_conn, req, res) => {
  const m_prospectus = await new_conn.define(
    "m_prospectus",
    m_prospectus_Modal
  );
  const { price, classes, class_names, session_data, id } = req.body;
  const { session_year } = session_data;
  m_prospectus
    .update(
      {
        price,
        classes,
        class_names,
        session_year,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((result) => {
      res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const delete_m_prospectus_func = async (new_conn, req, res) => {
  const m_prospectus = await new_conn.define(
    "m_prospectus",
    m_prospectus_Modal
  );
  const { id } = req.body;
  m_prospectus
    .destroy({
      where: {
        id,
      },
    })
    .then((result) => {
      return res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const get_m_prospectus_func = async (new_conn, req, res) => {
  const m_prospectus = await new_conn.define(
    "m_prospectus",
    m_prospectus_Modal
  );
  const { classes, session_data } = req.body;
  const { session_year } = session_data;
  const class_query =
    classes?.length > 0
      ? {
        classes: {
          [Op.like]: `%${classes[0]}%`,
        },
      }
      : {};
  m_prospectus
    .findAll({
      where: {
        session_year,
        ...class_query,
      },
    })
    .then((result) => {
      return res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log({ err });
      return res.send({ status: 0 });
    });
};

const check_weightage_of_class_func = async (new_conn, req, res) => {
  const { session_data, exam_id } = req.body;
  const { session_year } = session_data;
  const marks_weightage = await new_conn.define(
    "marks_weightage_table",
    marks_weightage_modal
  );
  try {
    const weightage_res = await marks_weightage.findAll({
      where: {
        session_year,
        exams: {
          [Op.like]: `%${exam_id}%`,
        },
      },
    });
    return res.send({ status: 1, weightage_res });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};
const deleteBannersFunc = async (new_conn, req, res) => {
  const { del_id } = req.body;

  const m_banner = await new_conn.define("m_banner", m_banner_modal);
  try {
    await m_banner.destroy({
      where: { id: del_id },
    });
    // return { status: 1, msg: "Deleted Successfully" };
    res.send({ status: 1, msg: "Deleted Successfully" });
  } catch (error) {
    console.log("Error in deleteBanners:", error);
    // return { status: 0, msg: "Error while deleting banners" };
    res.send({ status: 0, msg: "Error while deleting banners" });
  }
};
const insert_banners_func = async (new_conn, req, res) => {
  const { insert_data, upd_data, upd_imgs, del_data, session_data } = req.body;
  const { db_name } = session_data;
  const m_banner = await new_conn.define("m_banner", m_banner_modal);
  let insert_resp;
  console.log("body--==-=-=-=-=-=-=-=-=--=", req.body)
  try {
    if (insert_data.length > 0) {
      const insert_values = insert_data.map((li) => {
        const imgData = li.banner_img;
        const imgExtension = getImageExtension(imgData);
        const banner_img = li.label_text?.split(" ")[0] + generatePassword(8) + `.${imgExtension}`;
        return {
          label_text: li.label_text,
          banner_img,
        };
      });
      insert_resp = await m_banner.bulkCreate(insert_values);
      console.log("data-----------------------", insert_resp)
      const ele_img = (label_text) => {
        return insert_data.filter((el) => {
          return el.label_text == label_text;
        })[0]?.banner_img;
      };
      const new_imgs = insert_resp.map((li) => {
        const img_file = ele_img(li.label_text);
        return {
          img_name: li.banner_img,
          img_file,
        };
      });
      for (const li of new_imgs) {
        const banner_path = path.join("./Files", "Schools", db_name, "Website", "Banners", li.img_name);
        // Ensure the directory existaff, create if not
        ensureDirectoryExistaff(path.dirname(banner_path));
        // Save the image
        fs.writeFile(
          banner_path,
          li.img_file.split(",")[1],
          "base64",
          function (err) {
            if (err) {
              console.log(err);
            }
          }
        );
      }
    }
    if (upd_data?.length > 0) {
      for (const li of upd_data) {
        await m_banner.update(
          {
            label_text: li.label_text,
          },
          {
            where: {
              id: li.id,
            },
          }
        );
      }
    }
    if (upd_imgs?.length > 0) {
      for (const li of upd_imgs) {
        const banner_path = path.join(
          "./Files",
          "Schools",
          db_name,
          "Website",
          "Banners",
          li.img_name
        );

        // Ensure directory existaff
        ensureDirectoryExistaff(path.dirname(banner_path));

        try {
          // Extract base64 data (after comma)
          const base64Data = li.img_file.split(",")[1];
          const imgBuffer = Buffer.from(base64Data, "base64");

          // Use sharp to process image before saving
          await sharp(imgBuffer)
            .resize(1920, 1080, { fit: "inside" }) // optional: resize, adjust as needed
            .jpeg({ quality: 80 }) // optional: compress or convert format
            .toFile(banner_path);

          console.log(`Saved optimized image: ${banner_path}`);
        } catch (err) {
          console.error("Error saving image with Sharp:", err);
        }
      }
    }
    if (del_data?.length > 0) {
      for (const li of del_data) {
        await m_banner.destroy({
          where: {
            id: li,
          },
        });
      }
    }
    console.log("let19649", insert_resp)

    res.send({ status: 1, data: insert_resp });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};










// Utility function to get the image extension based on the base64 string
function getImageExtension(base64Str) {
  const matches = base64Str.match(/^data:image\/(png|jpg|jpeg|webp);base64,/);
  if (matches && matches[1]) {
    return matches[1]; // returns 'webp', 'png', 'jpg', etc.
  }
  return 'png'; // default extension if no match
}

// Utility function to ensure the directory existaff before saving the image
function ensureDirectoryExistaff(directoryPath) {
  if (!fs.existaffSync(directoryPath)) {
    fs.mkdirSync(directoryPath, { recursive: true });
    console.log(`Directory created: ${directoryPath}`);
  }
}

// Utility function to get the image extension based on the base64 string
function getImageExtension(base64Str) {
  const matches = base64Str.match(/^data:image\/(png|jpg|jpeg|webp);base64,/);
  if (matches && matches[1]) {
    return matches[1]; // returns 'webp', 'png', 'jpg', etc.
  }
  return 'png'; // default extension if no match
}

const get_school_banners_func = async (new_conn, req, res) => {
  const m_banner = await new_conn.define("m_banner", m_banner_modal);
  try {
    const m_banner_resp = await m_banner.findAll({
      attributes: ["id", "label_text", "banner_img"],
    });
    return res.send({ status: 1, m_banner_resp });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

const insert_school_bio_func = async (new_conn, req, res) => {
  const { school_bio, bio_img, image_name, session_data } = req.body;
  const { db_name } = session_data;
  const base64_existaff = bio_img.includes("base64");
  const img_name = image_name || generatePassword(8) + ".png";
  const upd_img_name = image_name
    ? {}
    : {
      bio_img: img_name,
    };
  try {
    await new_conn.define("m_school_details", m_school_modal_details).update(
      {
        desc: school_bio,
        ...upd_img_name,
      },
      {
        where: {
          db_name: db_name,
        },
      }
    );
    await Modal.m_school_database.update(
      {
        desc: school_bio,
        ...upd_img_name,
      },
      {
        where: {
          db_name: db_name,
        },
      }
    );
    if (base64_existaff) {
      const banner_path = "./Files/Schools/" + db_name + "/" + img_name;
      fs.writeFile(
        banner_path,
        bio_img.split(",")[1],
        "base64",
        function (err) {
          if (err) {
            console.log(err);
          }
        }
      );
    }

    res.send({ status: 1, msg: "Inserted Successfully" });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

const get_school_bio_func = async (new_conn, req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  try {
    const m_school_details = new_conn.define(
      "m_school_details",
      m_school_modal_details
    );
    const school_bio_resp = await m_school_details.findAll({
      where: { db_name },
      attributes: ["desc", "bio_img"],
    });
    return res.send({ status: 1, school_bio_resp });
  } catch (error) {
    return res.send({ status: 0 });
  }
};

// const get_school_contact_options_func = async (new_conn, req, res) => {
//   const school_contacts_schema = new_conn.define(
//     "school_contacts",
//     school_contacts_modal
//   );
//   const designation_schema = new_conn.define(
//     "m_designation",
//     m_designations_modal
//   );

//   // Set up the association
//   school_schema.belongsTo(designation_schema, {
//     foreignKey: "type",
//     targetKey: "id",
//   });
//   school_contacts_schema
//     .findAll({
//       where: {
//         deleted: false,
//       },
//       attributes: ["id", "type", "name", "message", "profile"],
//       include: [
//         {
//           model: designation_schema,
//           attributes: ["designation"],
//         },
//       ]
//     })
//     .then((result) => {
//       return res.send(result);
//     })
//     .catch((err) => {
//       console.log(err);
//       return res.send({ status: 0 });
//     });
// };
const get_school_contact_options_func = async (new_conn, req, res) => {
  const school_contacts_schema = new_conn.define(
    "school_contacts",
    school_contacts_modal
  );
  const designation_schema = new_conn.define(
    "m_designation",
    m_designations_modal
  );

  // Set up the association
  school_contacts_schema.belongsTo(designation_schema, {
    foreignKey: "type",
    targetKey: "id",
  });

  try {
    const result = await school_contacts_schema.findAll({
      where: {
        deleted: false,
      },
      attributes: [
        "id",
        [Sequelize.col("m_designation.designation"), "type"], // Replace `type` with `designation`
        "name",
        "message",
        "profile",
      ],
      include: [
        {
          model: designation_schema,
          attributes: [], // Exclude the designation fields from `m_designation`
        },
      ],
    });

    return res.send(result);
  } catch (err) {
    console.log(err);
    return res.send({ status: 0 });
  }
};


const insert_management_message_func = async (new_conn, req, res) => {
  const { id, message } = req.body;
  console.log("massage------>>>>>>>>", message)
  const school_contacts_schema = new_conn.define(
    "school_contacts",
    school_contacts_modal

  );
  try {
    await school_contacts_schema.update({ message, },
      {
        where: { id, },
      });
    return res.send({ status: 1 });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};
const delete_management_message_func = async (new_conn, req, res) => {
  const { id, message } = req.body;
  console.log("massage------>>>>>>>>", message)
  const school_contacts_schema = new_conn.define(
    "school_contacts",
    school_contacts_modal

  );
  try {
    await school_contacts_schema.destroy({
      where: {
        id,
      },
    });

    return res.send({ status: 1 });

  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};
const inserSchoolContact = async (new_conn, req, res) => {
  const { profile_pic, session_data } = req.body;

  try {
    // Handle the profile picture
    if (profile_pic?.img_src) {
      const imgPath =
        "./Files/Schools/" +
        session_data?.db_name +
        "/" +
        profile_pic?.img_name;

      // Write the image to the file system
      fs.writeFile(
        imgPath,
        profile_pic.img_src?.split(",")[1],
        "base64",
        function (err) {
          if (err) {
            console.log("Error saving image:", err);
          }
        }
      );

      // Store img_name in req.body.profile
      req.body.profile = profile_pic.img_name;
    } else {
      // If no image is provided, set profile to null
      req.body.profile = null;
    }

    // Define the schemand
    const school_contacts_schema = new_conn.define(
      "school_contacts",
      school_contacts_modal
    );

    // Create the new school contact
    const newContact = await school_contacts_schema.create(req.body);

    // Send the created contact as a response
    res.status(201).json(newContact);
  } catch (error) {
    console.log("Error creating school contact:", error);
    res
      .status(500)
      .json({ error: "Error creating contact", details: error.message });
  }
};

const insert_news_func = async (new_conn, req, res) => {
  const { title, description, news_date, news_img, session_data } = req.body;
  const { db_name } = session_data;

  const m_news = await new_conn.define("m_news", m_news_modal);
  const base64_existaff = news_img.includes("base64");
  const img_name = generatePassword(8) + ".jpeg";

  // Define the directories
  const dir_path = `./Files/Schools/${db_name}/Website/News`;
  const original_path = path.join(dir_path, img_name);
  const resized_path = path.join(dir_path, img_name.replace(".jpeg", "_80.jpeg"));

  try {
    // Ensure directory existaff
    if (!fs.existaffSync(dir_path)) {
      fs.mkdirSync(dir_path, { recursive: true });
    }

    // Save the data in the database
    const response = await m_news.create({
      title,
      description,
      news_date,
      news_img: img_name,
    });

    if (base64_existaff) {
      // Decode the base64 image
      const imageBuffer = Buffer.from(news_img.split(",")[1], "base64");

      // Save the original image
      fs.writeFileSync(original_path, imageBuffer);

      // Resize the image
      try {
        const resizedImageBuffer = await resizeImg(imageBuffer, {
          width: 180,
          height: 140,
        });

        // Save the resized image
        fs.writeFileSync(resized_path, resizedImageBuffer);
      } catch (resizeError) {
        console.error("Error resizing image:", resizeError);
      }
    }
    console.log("response------", response)

    res.send({ status: 1, msg: "Insert Successfully", data: response });
  } catch (error) {
    console.error("Error:", error);
    return res.send({ status: 0, msg: "Insertion Failed" });
  }
};


const update_news_func = async (new_conn, req, res) => {
  const {
    title,
    description,
    news_date,
    news_img,
    image_name,
    id,
    session_data,
  } = req.body;
  const { db_name } = session_data;
  const m_news = await new_conn.define("m_news", m_news_modal);
  const base64_existaff = news_img.includes("base64");
  const original_path = `./Files/Schools/${db_name}/Website/News/${image_name}`;
  const resized_path = `./Files/Schools/${db_name}/Website/News/${image_name.replace(
    ".jpeg",
    "_80.jpeg"
  )}`;
  try {
    await m_news.update(
      {
        title,
        description,
        news_date,
      },
      {
        where: {
          id,
        },
      }
    );
    if (base64_existaff) {
      // const banner_path =
      //   "./Files/Schools/" + db_name + "/Website/News/" + image_name;
      // fs.writeFile(
      //   banner_path,
      //   news_img.split(",")[1],
      //   "base64",
      //   function (err) {
      //     if (err) {
      //       console.log(err);
      //     }
      //   }
      // );
      const imageBuffer = Buffer.from(news_img.split(",")[1], "base64");

      // Save the original image
      fs.writeFileSync(original_path, imageBuffer);

      // Resize the image to 80x80 using Canvas
      // const image = await loadImage(imageBuffer);
      // const canvas = createCanvas(80, 80);
      // const ctx = canvas.getContext("2d");

      // // Draw and resize the image
      // ctx.drawImage(image, 0, 0, 80, 80);

      // // Save the resized image
      // const resizedImageBuffer = canvas.toBuffer("image/png");
      // fs.writeFileSync(resized_path, resizedImageBuffer);
      const resizedImageBuffer = await resizeImg(imageBuffer, {
        width: 180,
        height: 140,
      });

      // Save the resized image
      fs.writeFileSync(resized_path, resizedImageBuffer);
    }

    res.send({ status: 1, msg: "Updated Successfully" });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

const get_news_func = async (new_conn, req, res) => {
  const m_news = await new_conn.define("m_news", m_news_modal);

  try {
    const { offset, limit = 10 } = req.body; // Default values if not provided

    // Fetch total count
    const totalCount = await m_news.count();

    // Fetch paginated results
    const m_news_resp = await m_news.findAll({
      attributes: { exclude: ["createdAt", "updatedAt"] }, // Exclude columns
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["id", "DESC"]], // Ordering by latest news
    });

    return res.send({
      status: 1,
      totalCount,
      totalPages: Math.ceil(totalCount / limit),
      currentPage: parseInt(offset),
      data: m_news_resp,
    });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0, error });
  }
};

const update_news_status_func = async (new_conn, req, res) => {
  const m_news = await new_conn.define("m_news", m_news_modal);
  const { status, id } = req.body;
  try {
    const m_news_resp = await m_news.update(
      {
        status,
      },
      {
        where: {
          id,
        },
      }
    );
    return res.send({ status: 1, m_news_resp });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

const delete_news_func = async (new_conn, req, res) => {
  const m_news = await new_conn.define("m_news", m_news_modal);
  const { id } = req.body;
  try {
    await m_news.destroy({
      where: {
        id,
      },
    });
    return res.send({ status: 1 });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

// const insert_facilities_func = async (new_conn, req, res) => {
//   const { title, description, facility_img, facility_icon, session_data } =
//     req.body;
//   const { db_name } = session_data;
//   const m_facilities = await new_conn.define(
//     "m_facilities",
//     m_facilities_modal
//   );
//   const img_base64_existaff = facility_img.includes("base64");
//   const icon_base64_existaff = facility_icon.includes("base64");
//   const img_name = generatePassword(8) + ".png";
//   const icon_name = generatePassword(8) + ".png";

//   try {
//     await m_facilities.create({
//       title,
//       description,
//       facility_icon: icon_name,
//       facility_img: img_name,
//     });
//     if (img_base64_existaff) {
//       const banner_path =
//         "./Files/Schools/" + db_name + "/Website/Facilities/" + img_name;
//       fs.writeFile(
//         banner_path,
//         facility_img.split(",")[1],
//         "base64",
//         function (err) {
//           if (err) {
//             console.log(err);
//           }
//         }
//       );
//     }
//     if (icon_base64_existaff) {
//       const icon_path =
//         "./Files/Schools/" + db_name + "/Website/Facilities/" + icon_name;
//       fs.writeFile(
//         icon_path,
//         facility_icon.split(",")[1],
//         "base64",
//         function (err) {
//           if (err) {
//             console.log(err);
//           }
//         }
//       );
//     }
//     res.send({ status: 1, msg: "Inserted Successfully" });
//   } catch (error) {
//     console.log({ error });
//     return res.send({ status: 0 });
//   }
// };
const insert_facilities_func = async (new_conn, req, res) => {
  const { title, description, facility_img, facility_icon, session_data } =
    req.body;
  const { db_name } = session_data;
  const m_facilities = await new_conn.define(
    "m_facilities",
    m_facilities_modal
  );
  const dir_path = `./Files/Schools/${db_name}/Website/Facilities`;
  const img_base64_existaff = facility_img.includes("base64");
  const icon_base64_existaff = facility_icon.includes("base64");
  const img_name = generatePassword(8) + ".jpeg";
  const icon_name = generatePassword(8) + ".jpeg";
  if (!fs.existaffSync(dir_path)) {
    fs.mkdirSync(dir_path, { recursive: true });
  }
  try {
    // Insert data into the database
    await m_facilities.create({
      title,
      description,
      facility_icon: icon_name,
      facility_img: img_name,
    });

    // Process facility image if base64 existaff
    if (img_base64_existaff) {
      const banner_path =
        "./Files/Schools/" + db_name + "/Website/Facilities/" + img_name;
      const image_buffer = Buffer.from(facility_img.split(",")[1], "base64");

      // Save the original facility image
      fs.writeFileSync(banner_path, image_buffer);

      // Resize to 80x80 using canvas
      const banner_path_80 =
        "./Files/Schools/" +
        db_name +
        "/Website/Facilities/" +
        img_name.replace(".jpeg", "_80.jpeg");

      // Load the image using canvas
      // const image = await loadImage(image_buffer);
      // const canvas = createCanvas(80, 80);
      // const ctx = canvas.getContext("2d");

      // // Draw and resize the image to 80x80
      // ctx.drawImage(image, 0, 0, 80, 80);

      // // Save the resized image
      // const resizedImageBuffer = canvas.toBuffer("image/png");
      // fs.writeFileSync(banner_path_80, resizedImageBuffer);
      const resizedImageBuffer = await resizeImg(image_buffer, {
        width: 80,
        height: 80,
      });

      // Save the resized image
      fs.writeFileSync(banner_path_80, resizedImageBuffer);
    }

    // Process facility icon image if base64 existaff
    if (icon_base64_existaff) {
      const icon_path =
        "./Files/Schools/" + db_name + "/Website/Facilities/" + icon_name;
      const icon_buffer = Buffer.from(facility_icon.split(",")[1], "base64");

      // Save the original icon image
      fs.writeFileSync(icon_path, icon_buffer);

      // Resize to 80x80 using canvas
      // const icon_path_80 =
      //   "./Files/Schools/" +
      //   db_name +
      //   "/Website/Facilities/" +
      //   icon_name.replace(".png", "_80.png");

      // // Load the icon image using canvas
      // const icon_image = await loadImage(icon_buffer);
      // const icon_canvas = createCanvas(80, 80);
      // const icon_ctx = icon_canvas.getContext("2d");

      // // Draw and resize the icon image to 80x80
      // icon_ctx.drawImage(icon_image, 0, 0, 80, 80);

      // // Save the resized icon image
      // const resizedIconBuffer = icon_canvas.toBuffer("image/png");
      // fs.writeFileSync(icon_path_80, resizedIconBuffer);
    }

    // Respond with success
    res.send({ status: 1, msg: "Inserted Successfully" });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

const update_facilities_func = async (new_conn, req, res) => {
  const {
    title,
    description,
    facility_img,
    facility_icon,
    icon_name,
    image_name,
    id,
    session_data,
  } = req.body;
  const { db_name } = session_data;
  const m_facilities = await new_conn.define(
    "m_facilities",
    m_facilities_modal
  );
  const img_base64_existaff = facility_img.includes("base64");
  const icon_base64_existaff = facility_icon.includes("base64");

  try {
    // Update the record in the database
    await m_facilities.update(
      {
        title,
        description,
      },
      {
        where: {
          id,
        },
      }
    );

    // Process and resize the facility image if base64 existaff
    if (img_base64_existaff) {
      const image_path =
        "./Files/Schools/" + db_name + "/Website/Facilities/" + image_name;
      const image_buffer = Buffer.from(facility_img.split(",")[1], "base64");

      // Save the original facility image
      fs.writeFileSync(image_path, image_buffer);

      // Resize to 80x80 using canvas
      const banner_path_80 =
        "./Files/Schools/" +
        db_name +
        "/Website/Facilities/" +
        image_name.replace(".jpeg", "_80.jpeg");

      // Load the image using canvas
      // const image = await loadImage(image_buffer);
      // const canvas = createCanvas(80, 80);
      // const ctx = canvas.getContext("2d");

      // // Draw and resize the image to 80x80
      // ctx.drawImage(image, 0, 0, 80, 80);

      // // Save the resized image
      // const resizedImageBuffer = canvas.toBuffer("image/png");
      // fs.writeFileSync(banner_path_80, resizedImageBuffer);
      const resizedImageBuffer = await resizeImg(image_buffer, {
        width: 80,
        height: 80,
      });

      // Save the resized image
      fs.writeFileSync(banner_path_80, resizedImageBuffer);
    }

    // Process and resize the facility icon if base64 existaff
    if (icon_base64_existaff) {
      const icon_path =
        "./Files/Schools/" + db_name + "/Website/Facilities/" + icon_name;
      const icon_buffer = Buffer.from(facility_icon.split(",")[1], "base64");

      // Save the original icon image
      fs.writeFileSync(icon_path, icon_buffer);

      // Resize to 80x80 using canvas
      // const icon_path_80 =
      //   "./Files/Schools/" +
      //   db_name +
      //   "/Website/Facilities/" +
      //   icon_name.replace(".png", "_80.png");

      // // Load the icon image using canvas
      // const icon_image = await loadImage(icon_buffer);
      // const icon_canvas = createCanvas(80, 80);
      // const icon_ctx = icon_canvas.getContext("2d");

      // // Draw and resize the icon image to 80x80
      // icon_ctx.drawImage(icon_image, 0, 0, 80, 80);

      // // Save the resized icon image
      // const resizedIconBuffer = icon_canvas.toBuffer("image/png");
      // fs.writeFileSync(icon_path_80, resizedIconBuffer);
    }

    // Respond with success
    res.send({ status: 1, msg: "Updated Successfully" });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};
const update_facilitiesstatus_func = async (new_conn, req, res) => {
  const { status, id } = req.body;
  const m_facilities = await new_conn.define(
    "m_facilities",
    m_facilities_modal
  );

  try {
    await m_facilities.update(
      {
        status,
      },
      {
        where: {
          id,
        },
      }
    );
    res.send({ status: 1, msg: "Inserted Successfully" });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

// const get_facilities_func = async (new_conn, req, res) => {
//   const m_facilities = await new_conn.define(
//     "m_facilities",
//     m_facilities_modal
//   );
//   try {
//     const m_facilities_resp = await m_facilities.findAll({
//       order: [["id", "DESC"]], // Order by 'id' in ascending order
//     });
//     return res.send({ status: 1, m_facilities_resp });
//   } catch (error) {
//     console.log({ error });
//     return res.send({ status: 0 });
//   }
// };
const get_facilities_func = async (new_conn, req, res) => {
  // Define models
  const m_facilities = new_conn.define("m_facilities", m_facilities_modal);
  const facility_media = new_conn.define(
    "facility_media",
    facility_media_modal
  );

  // Define associations
  m_facilities.hasMany(facility_media, {
    foreignKey: "facility_id",
    as: "media",
  });
  facility_media.belongsTo(m_facilities, { foreignKey: "facility_id" });

  try {
    // Fetch facilities with associated media
    const m_facilities_resp = await m_facilities.findAll({
      order: [["id", "DESC"]], // Order by 'id' in descending order
      attributes: { exclude: ["createdAt", "updatedAt", "deleted"] }, // Exclude specific attributes
      include: [
        {
          model: facility_media,
          as: "media",
          attributes: ["id", "media_name", "media_type"], // Include specific attributes from facility_media
        },
      ],
    });

    return res.send({ status: 1, m_facilities_resp });
  } catch (error) {
    console.error("Error fetching facilities:", error);
    return res.send({ status: 0 });
  }
};

const delete_facilities_func = async (new_conn, req, res) => {
  const m_facilities = await new_conn.define(
    "m_facilities",
    m_facilities_modal
  );
  const { id } = req.body;
  try {
    await m_facilities.destroy({
      where: {
        id,
      },
    });
    return res.send({ status: 1 });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

const submit_social_links_func = async (new_conn, req, res) => {
  const { insert_data, upd_data, del_data } = req.body;
  const social_links = await new_conn.define(
    "social_links",
    social_links_modal
  );
  try {
    if (insert_data.length > 0) {
      await social_links.bulkCreate(insert_data);
    }

    if (upd_data?.length > 0) {
      for (const li of upd_data) {
        await social_links.update(
          {
            link_type: li.link_type,
            link_text: li.link_text,
          },
          {
            where: {
              id: li.id,
            },
          }
        );
      }
    }

    if (del_data?.length > 0) {
      for (const li of del_data) {
        await social_links.destroy({
          where: {
            id: li,
          },
        });
      }
    }

    res.send({ status: 1, msg: "Inserted Successfully" });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

const get_social_links_func = async (new_conn, req, res) => {
  const social_links = await new_conn.define(
    "social_links",
    social_links_modal
  );
  try {
    const m_social_links_resp = await social_links.findAll({
      attributes: { exclude: ["createdAt", "updatedAt"] }, // Exclude these fields
      order: [["id", "DESC"]], // Order by 'id' in ascending order
    });
    res.send({ status: 1, m_social_links_resp });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};
const update_social_link_status_func = async (new_conn, req, res) => {
  const { status, id } = req.body;
  const social_links = await new_conn.define(
    "social_links",
    social_links_modal
  );

  try {
    const result = await social_links.update(
      {
        status,
      },
      {
        where: {
          id,
        },
      }
    );
    console.log("result", result);
    res.send({ status: 1 });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};
const submit_locations_func = async (new_conn, req, res) => {
  const { insert_data, upd_data, del_data } = req.body;
  const m_locations = await new_conn.define("m_locations", m_locations_modal);
  try {
    if (insert_data.length > 0) {
      await m_locations.bulkCreate(insert_data);
    }

    if (upd_data?.length > 0) {
      for (const li of upd_data) {
        await m_locations.update(
          {
            location_name: li.location_name,
            address: li.address,
            phone: li.phone,
            email: li.email,
          },
          {
            where: {
              id: li.id,
            },
          }
        );
      }
    }

    if (del_data?.length > 0) {
      for (const li of del_data) {
        await m_locations.destroy({
          where: {
            id: li,
          },
        });
      }
    }

    res.send({ status: 1, msg: "Inserted Successfully" });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

const get_locations_func = async (new_conn, req, res) => {
  const m_locations = await new_conn.define("m_locations", m_locations_modal);
  try {
    const m_locations_resp = await m_locations.findAll({
      attributes: { exclude: ["createdAt", "updatedAt"] }, // Exclude these fields
    });
    res.send({ status: 1, m_locations_resp });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

// const insert_academics_func = async (new_conn, req, res) => {
//   const { title, classes, class_names, academic_img, session_data } = req.body;
//   const { db_name } = session_data;
//   const m_academics = await new_conn.define("m_academics", m_academics_modal);
//   const img_base64_existaff = academic_img.includes("base64");
//   const img_name = generatePassword(8) + ".png";

//   try {
//     await m_academics.create({
//       title,
//       classes,
//       class_names,
//       academic_img: img_name,
//     });
//     if (img_base64_existaff) {
//       const banner_path =
//         "./Files/Schools/" + db_name + "/Website/Academics/" + img_name;
//       fs.writeFile(
//         banner_path,
//         academic_img.split(",")[1],
//         "base64",
//         function (err) {
//           if (err) {
//             console.log(err);
//           }
//         }
//       );
//     }
//     res.send({ status: 1, msg: "Inserted Successfully" });
//   } catch (error) {
//     console.log({ error });
//     return res.send({ status: 0 });
//   }
// };
const insert_academics_func = async (new_conn, req, res) => {
  const { title, classes, class_names, academic_img, session_data } = req.body;
  const { db_name } = session_data;
  const m_academics = await new_conn.define("m_academics", m_academics_modal);
  const img_base64_existaff = academic_img.includes("base64");
  const img_name = generatePassword(8) + ".png";
  const dir_path = `./Files/Schools/${db_name}/Website/Academics`;
  try {
    await m_academics.create({
      title,
      classes,
      class_names,
      academic_img: img_name,
    });
    if (!fs.existaffSync(dir_path)) {
      fs.mkdirSync(dir_path, { recursive: true });
    }

    if (img_base64_existaff) {
      const banner_path =
        "./Files/Schools/" + db_name + "/Website/Academics/" + img_name;
      const banner_path_80 =
        "./Files/Schools/" +
        db_name +
        "/Website/Academics/" +
        img_name.replace(".png", "_80.png");

      // Save the original image
      const base64Data = academic_img.split(",")[1];



      // Create an 80x80 resized version
      const imgBuffer = Buffer.from(base64Data, "base64");

      const resizedImageBuffers = await resizeImg(imgBuffer, {
        width: 400,
        height: 400,
      });
      fs.writeFileSync(banner_path, resizedImageBuffers);
      // const img = await loadImage(imgBuffer);

      // const canvas = createCanvas(80, 80);
      // const ctx = canvas.getContext("2d");

      // ctx.drawImage(img, 0, 0, 80, 80);

      // const resizedBuffer = canvas.toBuffer("image/png");
      // fs.writeFileSync(banner_path_80, resizedBuffer);
      const resizedImageBuffer = await resizeImg(imgBuffer, {
        width: 80,
        height: 80,
      });

      // Save the resized image
      fs.writeFileSync(banner_path_80, resizedImageBuffer);
    }

    res.send({ status: 1, msg: "Inserted Successfully" });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

// const update_academics_func = async (new_conn, req, res) => {
//   const {
//     title,
//     classes,
//     class_names,
//     academic_img,
//     image_name,
//     description,
//     id,
//     session_data,
//   } = req.body;
//   const { db_name } = session_data;
//   const m_academics = await new_conn.define("m_academics", m_academics_modal);
//   const img_base64_existaff = academic_img.includes("base64");

//   try {
//     await m_academics.update(
//       {
//         title,
//         classes,
//         class_names,
//         description,
//       },
//       {
//         where: {
//           id,
//         },
//       }
//     );
//     if (img_base64_existaff) {
//       const image_path =
//         "./Files/Schools/" + db_name + "/Website/Academics/" + image_name;
//       fs.writeFile(
//         image_path,
//         academic_img.split(",")[1],
//         "base64",
//         function (err) {
//           if (err) {
//             console.log(err);
//           }
//         }
//       );
//     }

//     res.send({ status: 1, msg: "Updated Successfully" });
//   } catch (error) {
//     console.log({ error });
//     return res.send({ status: 0 });
//   }
// };
const update_academics_func = async (new_conn, req, res) => {
  const {
    title,
    classes,
    class_names,
    academic_img,
    image_name,
    description,
    id,
    session_data,
  } = req.body;
  const { db_name } = session_data;
  const m_academics = await new_conn.define("m_academics", m_academics_modal);
  const img_base64_existaff = academic_img.includes("base64");

  try {
    // Update academic data
    await m_academics.update(
      {
        title,
        classes,
        class_names,
        description,
      },
      {
        where: {
          id,
        },
      }
    );

    if (img_base64_existaff) {
      // Paths for original and resized image
      const image_path =
        "./Files/Schools/" + db_name + "/Website/Academics/" + image_name;
      const image_path_80 =
        "./Files/Schools/" +
        db_name +
        "/Website/Academics/" +
        image_name.replace(".png", "_80.png");

      // Save original image
      const base64Data = academic_img.split(",")[1];
      fs.writeFileSync(image_path, base64Data, "base64");

      // Create and save the resized 80x80 image
      const imgBuffer = Buffer.from(base64Data, "base64");
      // const img = await loadImage(imgBuffer);

      // const canvas = createCanvas(80, 80);
      // const ctx = canvas.getContext("2d");

      // ctx.drawImage(img, 0, 0, 80, 80);

      // const resizedBuffer = canvas.toBuffer("image/png");
      // fs.writeFileSync(image_path_80, resizedBuffer);
      const resizedImageBuffer = await resizeImg(imgBuffer, {
        width: 80,
        height: 80,
      });

      // Save the resized image
      fs.writeFileSync(image_path_80, resizedImageBuffer);
    }

    res.send({ status: 1, msg: "Updated Successfully" });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};
const driver_login_func = async (req, res) => {
  try {
    const { email, password, school_code } = req.body;
    // Fetch database name for the given school code
    const schoolData = await Modal.m_school_database.findOne({
      where: { branch_code: school_code },
      attributes: ["db_name"]
    });

    if (!schoolData || !schoolData.db_name) {
      return res.status(400).json({ error: "Invalid school code" });
    }

    const db_name = schoolData.db_name;
    const new_conn = db_connect(db_name);

    // Define models using the new connection
    const staff_schema = new_conn.define("staff", staff_modal);
    const transport_schema = new_conn.define("transports_table", transport_modal);

    // Find staff by email
    const staff = await staff_schema.findOne({ where: { email } });

    if (!staff) {
      return res.status(404).json({ error: "User not found" });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, staff.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials", status: 0 });
    }

    // Check if user is a driver
    const transport = await transport_schema.findOne({ where: { driver: staff.id } });

    if (!transport) {
      return res.status(200).json({ error: "User is not a driver" });
    }

    // Send driver details
    return res.status(200).json({
      message: "Login successful",
      driver: {
        staff_id: staff.id,
        name: staff.name,
        email: staff.email,
        vehicle_num: transport.vehicle_num,
        current_lat: transport.current_lat,
        current_long: transport.current_long,
        profile_pic: staff.profile_pic
      },
      db_name: db_name
    });

  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ error: "Server error" });
  }
};
const update_driver_location_func = async (new_conn, req, res) => {
  try {
    const { driver_id, current_lat, current_long, is_online } = req.body;

    // Define transport model using the new connection
    const transport_schema = new_conn.define("transports_table", transport_modal);

    // Find transport record by driver_id
    const transport = await transport_schema.findOne({ where: { driver: driver_id } });

    if (!transport) {
      return res.status(404).json({ error: "Driver not found" });
    }

    // Update driver's location and online status
    await transport.update({
      current_lat,
      current_long,
      is_online
    });

    return res.status(200).json({
      message: "Driver location updated successfully",
      driver: {
        driver_id,
        current_lat,
        current_long,
        is_online
      }
    });
  } catch (error) {
    console.error("Update error:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

const reset_driver_password_func = async (new_conn, req, res) => {
  // Define models using the provided connection
  const staff_schema = new_conn.define("staff", staff_modal);

  const { id } = req.body; // Accepting 'id' from request

  try {
    // Find user by ID
    const staff = await staff_schema.findOne({ where: { id } });

    if (!staff) {
      return res.status(404).json({ error: "User not found" });
    }

    const email = staff.email; // Extract email from the user data

    // Generate a new random password
    const newPassword = Math.random().toString(36).slice(-8); // Generate an 8-character random password

    // Hash the new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update password in database
    await staff.update({ password: hashedPassword });

    // Email content
    const html_body = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Password Reset</title>
          <style>
              * { font-family: Arial, sans-serif; }
          </style>
      </head>
      <body>
          <h2>Hello ${staff.name},</h2>
          <p>Your password has been reset successfully. Here is your new password:</p>
          <h3><strong>${newPassword}</strong></h3>
          <p>Please log in and change your password for security reasons.</p>
      </body> 
      </html>`;

    // Send email with new password
    await sendEmail(html_body, email);

    res.json({ message: "New password has been sent to your email." });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};
const send_driver_otp_func = async (new_conn, req, res) => {
  try {
    const { email } = req.body;

    // Define model
    const staff_schema = new_conn.define("staff", staff_modal);

    // Find user by email
    const staff = await staff_schema.findOne({ where: { email } });

    if (!staff) {
      return res.status(200).json({ error: "User not found" });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(1000 + Math.random() * 9000).toString();


    // Email content
    const html_body = `
      <html>
      <body>
          <h2>Hello ${staff.name},</h2>
          <p>Your password reset OTP is:</p>
          <h3><strong>${otp}</strong></h3>
          <p>This OTP is valid for 10 minutes.</p>
      </body>
      </html>`;

    await sendEmail(html_body, email);

    return res.json({ message: "OTP has been sent to your email.", otp: otp });

  } catch (error) {
    console.error("OTP Send Error:", error);
    return res.status(500).json({ error: "Server error" });
  }
};
const update_driver_password_func = async (new_conn, req, res) => {
  try {
    const { email, newPassword } = req.body;



    // Define model
    const staff_schema = new_conn.define("staff", staff_modal);

    // Find user by email
    const staff = await staff_schema.findOne({ where: { email } });

    if (!staff) {
      return res.status(404).json({ error: "User not found" });
    }

    // Hash the new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update password in database
    await staff.update({ password: hashedPassword });



    return res.json({ message: "Password updated successfully." });

  } catch (error) {
    console.error("Password Update Error:", error);
    return res.status(500).json({ error: "Server error" });
  }
};
const get_academics_func = async (new_conn, req, res) => {
  const m_academics = await new_conn.define("m_academics", m_academics_modal);

  try {
    const m_academics_resp = await m_academics.findAll({
      attributes: { exclude: ["createdAt", "updatedAt"] }, // Exclude these fields
    });
    return res.send({ status: 1, m_academics_resp });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

const updatestatus_academics_func = async (new_conn, req, res) => {
  const m_academics = await new_conn.define("m_academics", m_academics_modal);
  const { id, status } = req.body;
  try {
    await m_academics.update(
      { status },
      {
        where: {
          id,
        },
      }
    );
    return res.send({ status: 1 });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};
const delete_academics_func = async (new_conn, req, res) => {
  const m_academics = await new_conn.define("m_academics", m_academics_modal);
  const { id } = req.body;
  try {
    await m_academics.destroy({
      where: {
        id,
      },
    });
    return res.send({ status: 1 });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

const web_configuration_func = async (new_conn, req, res) => {
  const web_configuration_schema = new_conn.define(
    "web_configurations_table",
    web_configuration_modal
  );
  const { id, web_configuration_data } = req.body;
  try {
    if (id > 0) {
      await web_configuration_schema.update(web_configuration_data, {
        where: {
          id,
        },
      });
    } else {
      await web_configuration_schema.create(web_configuration_data);
    }
    return res.send({ status: 1 });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};

// const get_web_configuration_func = async (new_conn, req, res) => {
//   const web_configuration_schema = new_conn.define(
//     "web_configurations_table",
//     web_configuration_modal
//   );
//   try {
//     const resp_data = await web_configuration_schema.findAll();
//     return res.send({ status: 1, resp_data });
//   } catch (error) {
//     console.log({ error });
//     return res.send({ status: 0 });
//   }
// };
const get_web_configuration_func = async (new_conn, req, res) => {
  const { session_data, website } = req.body;
  const { db_name } = session_data;
  const web_configuration_schema = new_conn.define(
    "web_configurations_table",
    web_configuration_modal
  );

  try {
    const resp_data = await web_configuration_schema.findOne({
      attributes: [
        "id",
        "banner_comp",
        "about_school_comp",
        "management_message_comp",
        "news_comp",
        "facilities_comp",
        "social_links_comp",
        "location_comp",
        "academics_comp",
        "gallery_comp",
        "announcement_comp",
        "staff_comp",
        "birthday_comp",
        "feedback_comp",
        "event_comp",
      ],
      order: [["id", "ASC"]], // Add this line to order by `id` in ascending order
      limit: 1,
    });
    if (website) {
      return res.send({ status: 1, resp_data: encryptData(resp_data), db_name: encryptData(db_name) });
    }
    return res.send({ status: 1, resp_data, db_name });
  } catch (error) {
    console.log({ error });
    return res.send({ status: 0 });
  }
};
const get_login_landing_func = async (req, res) => {
  const { admin_url } = req.body;
  const schoolData = await Modal.m_school_database.findOne({
    where: { admin_url },
    attributes: [
      "db_name",
      "login_img",
      "name",
      // "user_name",
      "logo_name",
      "state",
      "city",
      "board_name",
    ],
  });
  return res.send({ status: 1, schoolData: encryptData(schoolData) });
};
const delete_whole_st_data_func = async (new_conn, req, res) => {
  new_conn
    .query(
      `
  DELETE FROM students;
  DELETE FROM paid_student_installments;
  DELETE FROM promotion_tables;
`
    )
    .then((result) => {
      return res.send({ status: 1, msg: "Deleted successfully" });
    })
    .catch((error) => {
      console.error("Error deleting rows:", error);
      return res.send({ status: 0, msg: error });
    });
};
const insertSchoolPrefix = async (new_conn, req, res) => {
  try {
    const { prefix, starts_with, digit_count, type } = req.body;
    const m_school_prefix_schema = new_conn.define(
      "m_school_prefix",
      m_school_prefix_modal
    );
    const newRecord = await m_school_prefix_schema.create({
      prefix: prefix || "",
      starts_with: starts_with || 0,
      digit_count: digit_count || 0,
      type: type || "",
    });

    return res.send({
      status: 1,
      message: "Record inserted successfully",
      data: newRecord,
    });
  } catch (err) {
    console.error(err);
    return res.send({ status: 0, error: err.message });
  }
};
const getSchoolPrefix = async (new_conn, req, res) => {
  try {
    const m_school_prefix_schema = new_conn.define(
      "m_school_prefix",
      m_school_prefix_modal
    );

    const newRecord = await m_school_prefix_schema.findAll({
      attributes: { exclude: ["createdAt", "updatedAt"] },
    });

    return res.send({
      status: 1,
      data: newRecord,
    });
  } catch (err) {
    console.error(err);
    return res.send({ status: 0, error: err.message });
  }
};

// Define models once (outside the function, ideally in a separate file)

// const getDesignationAndSchoolPrefix = async (new_conn, req, res) => {
//   try {
//     const { session_data } = req.body;
//     const { session_year } = session_data
//     const m_designation = new_conn.define("m_designation", m_designations_modal);
//     const m_school_prefix_schema = new_conn.define("m_school_prefix", m_school_prefix_modal);
//     const fee_settings_schema = new_conn.define("fee_settings", fee_settings_modal);
//     const houses = new_conn.define("house_table", house_modal);
// const class_schema = new_conn.define("m_classes", m_school_classes_modal);
// const Section_schema = new_conn.define("class_sections_table", section_Modal);
// class_schema.hasMany(Section_schema, { foreignKey: "class_id" });

//     const [designationResult, schoolPrefixResult, fee_settingsResult, house_arr, classesWithSections] = await Promise.all([
//       m_designation.findAll({
//         attributes: { exclude: ["createdAt", "updatedAt", "status"] },
//       }),
//       m_school_prefix_schema.findAll({
//         attributes: { exclude: ["createdAt", "updatedAt", "id"] },
//       }),
//       fee_settings_schema.findAll({
//         attributes: { exclude: ["createdAt", "updatedAt", "id"] },
//       }),
//       houses.findAll({
//         attributes: ["id", "house_name", "status"],
//       }),

//     ]);
// class_schema.findAll({
//         where: {
//           deleted: false,
//           session_year: session_year,
//         },
//         attributes: {
//           exclude: ["class_serial", "session_year", "deleted", "createdAt", "updatedAt"],
//         },
//         include: [
//           {
//             model: Section_schema,
//             where: { deleted: false },
//             attributes: ["id", "class_id", "section"],
//             required: false,
//           },
//         ],
//         order: new_conn.literal("class_serial ASC"),
//       }),
//     return res.status(200).json({
//       status: 1,
//       designations: designationResult,
//       school_prefixes: schoolPrefixResult,
//       fee_settingsResult,
//       house_arr,
//       // classesWithSections
//     });
//   } catch (error) {
//     console.error("Error:", error);
//     return res.status(500).json({ status: 0, error: error.message });
//   }
// };
const getDesignationAndSchoolPrefix = async (new_conn, req, res) => {
  try {
    const { session_year } = req.body;
    //  'designations', (
    //         SELECT json_agg(d) 
    //         FROM (
    //           SELECT id,designation,desig_type,other_skill
    //           FROM m_designations
    //         ) d
    //       ),
    // 'house_arr', (
    //     SELECT json_agg(h) 
    //     FROM (
    //       SELECT id, house_name, status 
    //       FROM house_tables
    //     ) h
    //   ),
    const [rows] = await new_conn.query(`
      SELECT json_build_object(
        'school_prefixes', (
          SELECT json_agg(sp) 
          FROM (
            SELECT prefix,starts_with,digit_count,type
            FROM m_school_prefixes
          ) sp
        ),
        'fee_settingsResult', (
          SELECT json_agg(fs) 
          FROM (
            SELECT fee_type, particulars 
            FROM fee_settings
          ) fs
        ),
      
        'classesWithSections', (
          SELECT json_agg(c)
          FROM (
            SELECT 
              c.id, 
              c.class_name,
              c.class_serial,
              c.fee_profile,
              c.m_class_id,
              c.fee_installment,
              c.class_serial,
              (
                SELECT json_agg(s)
                FROM (
                  SELECT id, class_id, section 
                  FROM class_sections_tables s
                  WHERE s.class_id = c.id
                  AND s.deleted = false
                ) s
              ) AS class_sections_tables
            FROM m_classes c
            WHERE c.deleted = false 
            AND c.session_year = :session_year
            ORDER BY c.class_serial ASC
          ) c
        )
      ) AS data
    `, {
      replacements: { session_year }, // safely inject session_year
    });

    const data = rows[0]?.data || {};

    return res.status(200).json({
      status: 1,
      ...data,
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ status: 0, error: error.message });
  }
};

const get_desgination_data = async (new_conn, req, res) => {
  try {


    const [rows] = await new_conn.query(
      `
    SELECT json_build_object(
        'designations', json_agg(
          json_build_object(
            'id', id,
            'designation', designation,
            'desig_type', desig_type,
            'other_skill', other_skill
          )
        )
      ) AS data
      FROM m_designations
      `,
    );

    const data = rows[0]?.data || {};

    return res.status(200).json({
      status: 1,
      ...data,
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ status: 0, error: error.message });
  }
};

//--------------------------------------------Student APIs------------------------------------------------//

function removeKeyFromArrayObjects(arrayOfObjects, keyToRemove) {
  return arrayOfObjects.map((obj) => {
    const newObj = { ...obj };
    delete newObj[keyToRemove];
    return newObj;
  });
}

const student_login_func = async (req, res) => {
  const { user_name, password, device_token, fcm_id, school_code, session_data } = req.body;

  const { db_name, session_year } = session_data

  const reg_no = user_name
  const new_conn = db_connect(db_name);
  // const db_name = parseInt(user_name.split('')[]);
  const students = new_conn.define("students", student_modal);
  const promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const section_schema = new_conn.define("class_sections_table", section_Modal);
  const m_classes = new_conn.define("m_classes", m_school_classes_modal);
  const fee_settings_schema = new_conn.define(
    "fee_settings",
    fee_settings_modal
  );
  const session_table = new_conn.define(
    "school_sessions",
    school_sessions_modal
  );
  students.belongsTo(promotion_table, {
    foreignKey: "id",
    targetKey: "s_reg_no",
  });
  promotion_table.belongsTo(section_schema, { foreignKey: "section_id" });
  promotion_table.belongsTo(m_classes, { foreignKey: "class_id" });
  const fee_settingsResult = await fee_settings_schema.findAll({
    attributes: {
      exclude: ["createdAt", "updatedAt", "id"],
    },
  });
  students
    .findAll({
      where: {
        id: reg_no,
      },
      attributes: ["name", "id", "password", "profile_pic", "device_token"],
      include: {
        model: promotion_table,
        where: {
          session: session_year,
        },
        attributes: ["id", "is_new", "transport_opt", "paid_subject", "exempted", "session"],
        include: [
          {
            model: m_classes,
            attributes: ["class_name", "id"],
          },
          {
            model: section_schema,
            attributes: ["section", "id"],
          },
        ],
      },
    })
    .then(async (response) => {
      if (response.length > 0) {
        const st_data = response[0];
        const resp_pass = st_data.dataValues.password;
        // console.log("resp_pass",resp_pass);

        let bool = await bcrypt.compare(password, resp_pass);

        const m_school_details = new_conn.define(
          "m_school_details",
          m_school_modal_details
        );
        if (bool) {
          m_school_details
            .findAll({
              where: {
                db_name,
              },
              attributes: ["name", "address"],
            })
            .then((s_response) => {
              session_table
                .findAll({
                  order: client.literal("id DESC"),
                  limit: 1,
                })
                .then((session_resp) => {
                  const device_existaff =
                    st_data.dataValues?.device_token == device_token;
                  // console.log("st_data", st_data?.dataValues);
                  console.log('==:', [...s_response, fee_settingsResult]);

                  return res.send({
                    status: 1,
                    student_details: removeKeyFromArrayObjects(
                      [st_data.dataValues],
                      "password"
                    ),
                    school_details: [...s_response, fee_settingsResult],
                    // school_details: s_response,

                    session_resp,
                    device_existaff: device_existaff ? 1 : 0,
                    db_name: db_name
                  });
                })
                .catch((err) => {
                  console.log(err);
                  return res.send({ status: 0, message: "Wrong Username" });
                });
            })
            .catch((err) => {
              console.log(err);
              return res.send({ status: 0, message: "Wrong Username" });
            });
        } else {
          return res.send({ status: 0, message: "Wrong Password" });
        }
      } else {
        return res.send({ status: 0, message: "Wrong Username" });
      }
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0, message: "Wrong Username" });
    });
};

const upload_st_marks_func = async (new_conn, req, res) => {
  const st_marks_schema = await new_conn.define("student_marks", student_marks_modal);
  const { marks_data, session_data } = req.body;
  const { db_name } = session_data
  try {
    if (!Array.isArray(marks_data) || marks_data.length === 0) {
      return res.status(400).send({ status: 0, msg: "No marks data provided" });
    }

    // 1️⃣ Get all unique promotion IDs from marks_data
    const promotionIds = [...new Set(marks_data.map(item => item.promotion_id))];



    // 3️⃣ Extract all unique schedule_id & subject_id pairs from marks_data
    const scheduleSubjectPairs = [];
    marks_data.forEach(studentItem => {
      studentItem.student_marks.forEach(mark => {
        scheduleSubjectPairs.push({
          schedule_id: mark.schedule_id,
          subject_id: mark.subject_id,
        });
      });
    });

    const uniquePairs = [
      ...new Map(
        scheduleSubjectPairs.map(item => [`${item.schedule_id}-${item.subject_id}`, item])
      ).values()
    ];

    // 4️⃣ Delete all existing marks for these students & pairs
    await st_marks_schema.destroy({
      where: {
        promotion_id: { [Op.in]: promotionIds },
        [Op.or]: uniquePairs.map(pair => ({
          exam_schedule_id: pair.schedule_id,
          subject_id: pair.subject_id
        }))
      }
    });



    // 5️⃣ Prepare new data for insertion
    const insertData = [];
    marks_data.forEach(studentItem => {
      studentItem.student_marks.forEach(mark => {
        insertData.push({
          promotion_id: studentItem?.promotion_id, // actual student id from payload
          exam_schedule_id: mark.schedule_id,
          subject_id: mark.subject_id,
          obtained_marks: mark.marks == "A" ? 0 : mark?.marks,
          absent: mark.marks == "A" ? true : false,
        });
      });
    });


    let insertedMarks = [];
    if (insertData.length > 0) {
      insertedMarks = await st_marks_schema.bulkCreate(insertData, {
        returning: true,
      });
    }

    const plainInsertedMarks = insertedMarks.map(({ dataValues }) => {
      const { createdAt, updatedAt, ...rest } = dataValues;
      return rest;
    });
    res.send({ status: 1, msg: "Marks updated successfully", data: plainInsertedMarks });
  } catch (error) {
    logErrorToFile(db_name, 1, req, "upload_st_marks", error)
    res.status(500).send({ status: 0, msg: "Error updating marks" });
  }
};


const create_st_leaves_func = (new_conn, req, res) => {
  const { reg_no, leave_from, leave_to, leave_purpose, description, p_id, session_data } = req.body;
  const { session_year } = session_data
  const st_leaves = new_conn.define("st_leaves", st_leaves_modal);
  st_leaves
    .create({
      reg_no,
      leave_from,
      leave_to,
      leave_purpose,
      description,
      sesion: session_year,
      p_id: p_id || 0
    })
    .then((response) => {
      return res.send({ status: 1, response });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_st_leaves_func = (new_conn, req, res) => {
  const { reg_no } = req.body;
  const st_leaves = new_conn.define("st_leaves", st_leaves_modal);
  st_leaves
    .findAll({
      where: {
        reg_no,
      },
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_st_assignments_func = (new_conn, req, res) => {
  const { session_data, class_id, section_id, flag } = req.body;

  const today = new Date();
  const assignments = new_conn.define("assignments", assignments_modal);
  const teacher_subjects_schema = new_conn.define(
    "teacher_subjects",
    teacher_subjects_modal
  );
  const teacher_schema = new_conn.define("staffs", staff_modal);
  const subject_table = new_conn.define(
    "m_subject_table",
    m_school_subject_modal
  );
  assignments.belongsTo(subject_table, { foreignKey: "subject_id" });
  assignments.belongsTo(teacher_subjects_schema, {
    foreignKey: "subject_id",
    targetKey: "subject_id",
  });
  assignments.belongsTo(teacher_schema, { foreignKey: "assigned_by" });
  teacher_subjects_schema.belongsTo(teacher_schema, {
    foreignKey: "teacher_id",
  });
  const submissionDateCondition = flag
    ? { [Op.lt]: today } // Fetch assignments with past submission dates when archived is true
    : { [Op.gte]: today }; // Fetch assignments with future submission dates when archived is false or not provided
  assignments
    .findAll({
      where: {
        class_id,
        section_id,
        submission_date: submissionDateCondition, // Conditional date filtering
      },
      include: [
        {
          model: subject_table,
          attributes: ["subject"],
          required: true,
        },
        {
          model: teacher_schema,
          attributes: ["name", "id", "profile_pic"],
          required: true,
        },
      ],
      order: new_conn.literal("id DESC"),
      logging: console.log,
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      return res.send({ status: 0 });
    });
};
// const get_st_assignments_func = (new_conn, req, res) => {
//   const { session_data, class_id, section_id, archived } = req.body;
//   const today = new Date();

//   const assignments = new_conn.define("assignments", assignments_modal);
//   const teacher_subjects_schema = new_conn.define("teacher_subjects", teacher_subjects_modal);
//   const teacher_schema = new_conn.define("staffs", staff_modal);
//   const subject_table = new_conn.define("m_subject_table", m_school_subject_modal);

//   assignments.belongsTo(subject_table, { foreignKey: "subject_id" });
//   assignments.belongsTo(teacher_subjects_schema, {
//     foreignKey: "subject_id",
//     targetKey: "subject_id",
//   });
//   assignments.belongsTo(teacher_schema, { foreignKey: "assigned_by" });
//   teacher_subjects_schema.belongsTo(teacher_schema, { foreignKey: "teacher_id" });

//   // Conditional where clause based on 'archived'
// const submissionDateCondition = archived
//   ? { [Op.lt]: today }  // Fetch assignments with past submission dates when archived is true
//   : { [Op.gte]: today }; // Fetch assignments with future submission dates when archived is false or not provided

//   assignments
//     .findAll({
//       where: {
//         class_id,
//         section_id,
// submission_date: submissionDateCondition,  // Conditional date filtering
//       },
//       include: [
//         {
//           model: subject_table,
//           attributes: ["subject"],
//           required: true,
//         },
//         {
//           model: teacher_schema,
//           attributes: ["name", "id", "profile_pic"],
//           required: true,
//         },
//       ],
//       order: new_conn.literal("id DESC"),
//     })
//     .then((response) => {
//       return res.send(response);
//     })
//     .catch((err) => {
//       return res.send({ status: 0, error: err.message });
//     });
// };

// const like_media_func = (new_conn, req, res) => {
//   const { reg_no, media_id } = req.body;
//   const my_fav_media = new_conn.define("my_fav_media", my_fav_media_modal);
//   my_fav_media
//     .create({ reg_no, media_id })
//     .then((response) => {
//       return res.send({ status: 1 });
//     })
//     .then((err) => {
//       console.log(err);
//       return res.send({ status: 0 });
//     });
// };
const like_media_func = (new_conn, req, res) => {
  const { reg_no, media_id } = req.body;
  const my_fav_media = new_conn.define("my_fav_media", my_fav_media_modal);

  my_fav_media
    .create({ reg_no, media_id })
    .then((response) => {
      return res.send({ status: 1 });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

// const remove_liked_media_func = (new_conn, req, res) => {
//   const { id } = req.body;
//   const my_fav_media = new_conn.define("my_fav_media", my_fav_media_modal);
//   my_fav_media
//     .destroy({ where: { id } })
//     .then((response) => {
//       return res.send({ status: 1 });
//     })
//     .then((err) => {
//       console.log(err);
//       return res.send({ status: 0 });
//     });
// };
const remove_liked_media_func = (new_conn, req, res) => {
  const { id } = req.body;

  // Check if id is provided
  if (!id) {
    return res.status(400).send({ status: 0, message: "id is required" });
  }

  const my_fav_media = new_conn.define("my_fav_media", my_fav_media_modal);

  my_fav_media
    .destroy({ where: { id } })
    .then((response) => {
      if (response === 0) {
        // No rows were affected, meaning no record was found to delete
        return res.status(404).send({ status: 0, message: "Record not found" });
      }
      return res.send({ status: 1 });
    })
    .catch((err) => {
      console.log(err);
      return res
        .status(500)
        .send({ status: 0, message: "Internal Server Error" });
    });
};

const get_st_time_table_func = async (new_conn, req, res) => {
  const { class_id, section_id, session, shift_id } = req.body;
  const time_table_schema = await new_conn.define(
    "time_table",
    time_table_modal
  );
  const teacher_subjects_schema = new_conn.define(
    "teacher_subjects",
    teacher_subjects_modal
  );
  const subject_schema = new_conn.define(
    "m_subject_tables",
    m_school_subject_modal
  );
  const teacher_schema = new_conn.define("staffs", staff_modal);
  // const time_table_description = await new_conn.define('time_table_description', time_table_description_modal)
  time_table_schema.belongsTo(subject_schema, { foreignKey: "subject_id" });
  subject_schema.hasMany(teacher_subjects_schema, { foreignKey: "subject_id" });
  teacher_subjects_schema.belongsTo(teacher_schema, {
    foreignKey: "teacher_id",
  });

  const section_query = section_id ? { section_id } : {};
  const shift_query = shift_id ? { shift_id } : {};

  time_table_schema
    .findAll({
      where: {
        class_id,
        session,
        ...section_query,
        ...shift_query,
      },
      include: [
        {
          model: subject_schema,
          // attributes:['subject']
          include: [
            {
              model: teacher_subjects_schema,
              // where: {
              //     class_id,
              //     ...section_query,
              // },
              include: [
                {
                  model: teacher_schema,
                  attributes: ["name", "profile_pic", "id"],
                },
              ],
              // required: false
              // attributes:['name']
            },
          ],
        },
      ],
    })
    .then((result) => {
      res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_st_teachers_func = (new_conn, req, res) => {
  const { class_id, section_id } = req.body;
  const teacher_subjects_schema = new_conn.define(
    "teacher_subjects",
    teacher_subjects_modal
  );
  const staff_schema = new_conn.define("staff", staff_modal);
  const subject_schema = new_conn.define(
    "m_subject_tables",
    m_school_subject_modal
  );
  teacher_subjects_schema.belongsTo(staff_schema, { foreignKey: "teacher_id" });
  teacher_subjects_schema.belongsTo(subject_schema, {
    foreignKey: "subject_id",
  });

  teacher_subjects_schema
    .findAll({
      where: {
        class_id,
        section_id,
      },
      include: [
        {
          model: staff_schema,
          // attributes: ['id', 'name', 'phone', 'email'],
          required: true,
        },

        {
          model: subject_schema,
          attributes: ["subject"],
          required: true,
        },
      ],
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};


const get_st_attendance_func = async (new_conn, req, res) => {
  const m_attendance = new_conn.define("m_attendance", attendance_modal);
  const { p_id, start_date, end_date } = req.body;

  try {
    const response = await m_attendance.findAll({
      attributes: [
        [Sequelize.literal('DISTINCT ON ("present_date") "present_date"'), "present_date"],
        "id",
        "p_id",
      ],
      where: {
        p_id,
        present_date: {
          [Op.between]: [start_date, end_date],
        },
      },
      order: [["present_date", "ASC"], ["id", "ASC"]], // ensures stable pick
    });


    return res.send(response); // just array of dates
  } catch (error) {
    console.error("Attendance fetch error:", error);
    return res.send({ status: 0 });
  }
};


const get_student_marks = async (new_conn, req, res) => {
  const students = new_conn.define("students", student_modal);
  const promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const exam_schedule_schema = await new_conn.define(
    "exam_schedule",
    exam_schedule_modal
  );
  const st_marks_schema = await new_conn.define(
    "student_marks",
    student_marks_modal
  );
  const subject_schema = await new_conn.define(
    "m_subject_table",
    m_school_subject_modal
  );
  subject_schema.hasMany(exam_schedule_schema, { foreignKey: "subject_id" });

  promotion_table.belongsTo(students, {
    foreignKey: "s_reg_no",
    targetKey: "id",
  });
  promotion_table.hasMany(st_marks_schema, { foreignKey: "promotion_id" });

  const { p_id } = req.body;
  promotion_table.findAll({
    where: {
      id: p_id,
    },
    attributes: ["id", "s_reg_no"],
    include: [
      {
        model: st_marks_schema,
      },
    ],
    order: new_conn.literal("id DESC"),
  });
};

const get_st_exams_func = async (new_conn, req, res) => {
  const { pt_id } = req.body;
  const sql = `SELECT
      SUM(sm.obtained_marks) AS obtained_marks,
      SUM(es.max_marks) AS total_marks,
      exams.id,
      exams.exam_name,
      exams.exam_type
    FROM 
      student_marks sm
    JOIN 
      promotion_tables pt ON pt.id = sm.promotion_id
    JOIN 
      exam_schedules es ON es.id = sm.exam_schedule_id
    JOIN 
      exams ON exams.id = es.exam_id
    WHERE 
      pt.id = ${pt_id}
    GROUP BY 
      exams.id
    ORDER BY 
      exams.exam_serial ASC`; // Sorting by exam_serial in ascending order

  new_conn
    .query(sql)
    .then((result) => {
      res.send({ result: result[0], grade: "A", rank: "1st", status: "pass" });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_st_marks_app_func = async (new_conn, req, res) => {
  try {
    const { exam_id, st_id, session_data } = req.body;
    const { session_year } = session_data;

    const results = await new_conn.query(
      `
      SELECT 
          st.id,
          es.min_marks,
          es.max_marks,
          sm.exam_schedule_id,
          sm.subject_id,
          sm.obtained_marks,
          st.name,
          mst.subject,
          es.exam_id,
          ex.exam_type,
          es.date_of_exam
      FROM student_marks sm
      JOIN promotion_tables pt ON pt.id = sm.promotion_id
      JOIN students st ON st.id = pt.s_reg_no
      JOIN m_subject_tables mst ON mst.id = sm.subject_id
      JOIN exam_schedules es ON es.id = sm.exam_schedule_id
      JOIN exams ex ON ex.id = es.exam_id
      WHERE es.exam_id = :exam_id
        AND pt.session = :session_year
        AND st.id = :st_id
      `,
      {
        replacements: { exam_id, session_year, st_id },
        type: new_conn.QueryTypes.SELECT,
      }
    );

    return res.status(200).json(results);
  } catch (error) {
    console.error("Error fetching student marks:", error);
    return res.status(500).json({
      message: "Failed to fetch student marks",
      error: error.message,
    });
  }
};


const get_st_school_details_func = async (new_conn, req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const contact_table = await new_conn.define(
    "school_contacts",
    school_contacts_modal
  );

  const designation_schema = new_conn.define(
    "m_designation",
    m_designations_modal
  );

  // Set up the association
  contact_table.belongsTo(designation_schema, {
    foreignKey: "type",
    targetKey: "id",
  });
  const contacts_details = await contact_table.findAll({
    where: {
      deleted: false,
    },
    include: [
      {
        model: designation_schema,
        attributes: ["designation"],
      },
    ],
  });
  // Modal.m_school_database.belongsTo(Modal.m_boards_table, {
  //   foreignKey: "board",
  // });
  const m_school_details = new_conn.define(
    "m_school_details",
    m_school_modal_details
  );
  m_school_details
    .findAll({
      where: {
        db_name,
      },
      attributes: [
        "id",
        "name",
        "address",
        "lat",
        "long",
        "email",
        "phone",
        "logo_name",
        "cover_name",
        "desc",
        "board",
        "contact_person",
      ],
      include: [
        // {
        //   model: Modal.m_boards_table,
        // },
        // {
        //   model: designation_schema,
        //   attributes: ["designation"],
        // },
      ],
    })
    .then(async (result) => {
      return res.send({ status: 1, school_details: result, contacts_details });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const update_st_fcm_id_func = async (new_conn, req, res) => {
  const students = new_conn.define("students", student_modal);
  const { device_token, fcm_id, reg_no } = req.body;
  students
    .update(
      {
        device_token,
        fcm_id,
      },
      {
        where: {
          id: reg_no,
        },
      }
    )
    .then((result) => {
      res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};
const createEnquiry = async (new_conn, req, res) => {
  const m_enquiry = new_conn.define("m_enquiry", m_enquiry_modal);

  const { name, email, phone, enquiry_option, message } = req.body;

  try {
    const newEnquiry = await m_enquiry.create({
      name: name || "",
      email: email || "",
      phone: phone || 0,
      enquiry_option: enquiry_option || "",
      message: message || "",
    });

    res.status(201).json({
      success: true,
      message: "Enquiry created successfully",
      data: newEnquiry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create enquiry",
      error: error.message,
    });
  }
};
const get_st_notifications_func = async (new_conn, req, res) => {
  const { user_id } = req.body;
  const notification_master = new_conn.define(
    "notification_master",
    notification_master_modal
  );
  const notification_user = new_conn.define(
    "notification_user",
    notification_user_modal
  );
  notification_user.belongsTo(notification_master, { foreignKey: "noti_id" });
  notification_user
    .findAll({
      where: {
        user_id,
      },
      include: [
        {
          model: notification_master,
          where: {
            to_whom: 1,
          },
        },
      ],
    })
    .then((result) => {
      res.send({ status: 1, result });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

// const add_event_participants_func = async (new_conn, req, res) => {
//   const { p_id, event_id } = req.body;

//   const event_participants = new_conn.define(
//     "event_participants",
//     event_participants_modal
//   );
//   event_participants
//     .create({
//       p_id,
//       event_id,
//     })
//     .then((result) => {
//       res.send({ status: 1 });
//     })
//     .catch((err) => {
//       console.log(err);
//       return res.send({ status: 0 });
//     });
// };

const add_event_participants_func = async (new_conn, req, res) => {
  const { p_id, event_id } = req.body;

  // Define the event_participants model
  const event_participants = new_conn.define(
    "event_participants",
    event_participants_modal
  );

  try {
    // Check if the record with the same p_id and event_id already existaff
    const participantExistaff = await event_participants.findOne({
      where: { p_id, event_id },
    });

    if (participantExistaff) {
      // If the participant already existaff, return a response
      return res.send({
        status: 0,
        message: "User has already participated in this event.",
      });
    }

    // If the participant doesn't exist, create a new record
    await event_participants.create({
      p_id,
      event_id,
    });

    // Send success response
    res.send({ status: 1, message: "Participant added successfully" });
  } catch (err) {
    console.error(err);
    return res.send({ status: 0, message: "Error adding participant" });
  }
};

const remove_event_participants_func = async (new_conn, req, res) => {
  const { event_id, p_id } = req.body;
  const event_participants = new_conn.define(
    "event_participants",
    event_participants_modal
  );
  event_participants
    .destroy({
      where: {
        event_id: event_id,
        p_id: p_id,
      },
    })
    .then((result) => {
      res.send({ status: 1, message: "Response Recoreded Successfully" });
    })
    .catch((err) => {
      console.log(err);
      return res.send({ status: 0 });
    });
};

const get_event_details_func = async (new_conn, req, res) => {
  const { event_id } = req.body;
  const event_gallery = new_conn.define("event_gallery", event_gallery_modal);
  const event_media = new_conn.define("event_media", event_media_modal);
  const my_fav_media = new_conn.define("my_fav_media", my_fav_media_modal);
  // const my_fav_media = new_conn.define('my_fav_media', my_fav_media_modal);
  const event_participants = new_conn.define(
    "event_participants",
    event_participants_modal
  );
  const promotion_table = new_conn.define("promotion_table", promotion_Modal);
  const student_schema = new_conn.define("students", student_modal);
  event_gallery.hasMany(event_media, { foreignKey: "event_id" });
  event_media.hasMany(my_fav_media, { foreignKey: "media_id" });
  event_gallery.hasMany(event_participants, { foreignKey: "event_id" });
  event_participants.belongsTo(promotion_table, { foreignKey: "p_id" });
  promotion_table.belongsTo(student_schema, {
    foreignKey: "s_reg_no",
    targetKey: "id",
  });

  // promotion_table.has

  event_gallery
    .findAll({
      where: {
        id: event_id,
      },
      include: [
        {
          model: event_media,
          include: [{ model: my_fav_media }],
          // attributes: ['event_id', 'id', 'media_name', 'media_type', [
          //     new_conn.literal('(SELECT COUNT(id) FROM my_fav_media WHERE media_id = event_media.id)'),
          //     'total_likes'
          // ]
          // ]
        },
        {
          model: event_participants,
          attributes: ["id"],
          include: [
            {
              model: promotion_table,
              attributes: ["id"],
              include: [
                {
                  model: student_schema,
                  attributes: ["id", "name", "profile_pic"],
                },
              ],
            },
          ],
        },
      ],
      order: new_conn.literal("id DESC"),
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      return res.send({ status: 0 });
    });
};

//-------------------------------------------------------------------------------------------//
const get_school_info = async (new_conn, req, res) => {
  const { session_data, contact, store_data } = req.body;
  const { db_name } = session_data;
  const {
    announcement_comp,
    management_message_comp,
    about_school_comp,
    social_links_comp,
  } = store_data;

  try {
    // Fetch all data in parallel using Promise.all
    const [
      schoolBio,
      socialLinks,
      schoolDetails,
      schoolBanners,
      announcements,
      management_msg,
    ] = await Promise.all([
      about_school_comp
        ? new_conn.define("m_school_details", m_school_modal_details).findOne({
          order: [["id", "ASC"]],
          attributes: ["desc", "bio_img"],
          limit: 1,
        })
        : null, // Set to null if not required

      social_links_comp
        ? new_conn.define("social_links", social_links_modal).findAll({
          order: [["id", "DESC"]],
          attributes: ["link_type", "link_text", "id"],
        })
        : [], // Set to empty array if not required

      new_conn.define("m_school_details", m_school_modal_details).findAll({
        attributes: ["name", "logo_name", "phone", "email", "boardname"],
        limit: 1,
      }),

      new_conn.define("m_banner", m_banner_modal).findAll({
        attributes: ["label_text", "banner_img"],
      }),

      announcement_comp
        ? new_conn.define("announcements", announcement_modal).findAll({
          attributes: ["announcement_date", "description", "link"],
        })
        : [], // Set to empty array if not required

      management_message_comp
        ? (async () => {
          const school_schema = new_conn.define(
            "school_contacts",
            school_contacts_modal
          );
          const designation_schema = new_conn.define(
            "m_designation",
            m_designations_modal
          );

          school_schema.belongsTo(designation_schema, {
            foreignKey: "type",
            targetKey: "id",
          });

          if (!contact) return [];
          return await school_schema.findAll({
            attributes: ["name", "profile", "message"],
            where: {
              deleted: false,
            },
            include: [
              { model: designation_schema, attributes: ["designation"] },
            ],
          });
        })()
        : [], // Set to empty array if not required
    ]);

    // Combine all responses into a single object
    return res.send({
      status: 1,
      data: {
        school_bio: schoolBio || {}, // Return empty object if null
        school_details: schoolDetails,
        school_banners: schoolBanners,
        announcements: announcements, // Already handled by condition
        social_links: socialLinks, // Already handled by condition
        management_msg: management_msg, // Already handled by condition
      },
    });
  } catch (error) {
    console.log({ error });
    return res.send({
      status: 0,
      message: "Failed to fetch school information",
    });
  }
};


const addAnnouncement = async (new_conn, req, res) => {
  const { announcement_date, description, link, status } = req.body;
  const announcement_schema = new_conn.define(
    "announcements",
    announcement_modal
  );
  try {
    const newAnnouncement = await announcement_schema.create({
      announcement_date,
      description,
      link: link || "",
      status: status,
    });

    res.status(201).json({
      success: true,
      message: "Announcement added successfully",
      data: newAnnouncement,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add announcement",
      error: error.message,
    });
  }
};
const deleteAnnouncement = async (new_conn, req, res) => {
  const { id } = req.body;
  const announcement_schema = new_conn.define(
    "announcements",
    announcement_modal
  );

  try {
    const deletedAnnouncement = await announcement_schema.destroy({
      where: { id },
    });

    if (deletedAnnouncement) {
      res.status(200).json({
        success: true,
        message: "Announcement deleted successfully",
      });
    } else {
      res.status(404).json({
        success: false,
        message: "Announcement not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete announcement",
      error: error.message,
    });
  }
};
const updateAnnouncement = async (new_conn, req, res) => {
  const { id, announcement_date, description, link, status } = req.body;
  const announcement_schema = new_conn.define(
    "announcements",
    announcement_modal
  );

  try {
    const updatedAnnouncement = await announcement_schema.update(
      {
        announcement_date,
        description,
        link: link || "",
        status: status,
      },
      {
        where: { id },
      }
    );

    if (updatedAnnouncement[0] > 0) {
      res.status(200).json({
        success: true,
        message: "Announcement updated successfully",
      });
    } else {
      res.status(404).json({
        success: false,
        message: "Announcement not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update announcement",
      error: error.message,
    });
  }
};
const updateAnnouncementStatus = async (new_conn, req, res) => {
  const { id, status } = req.body;
  const announcement_schema = new_conn.define(
    "announcements",
    announcement_modal
  );

  try {
    const updatedStatus = await announcement_schema.update(
      { status },
      {
        where: { id },
      }
    );

    if (updatedStatus[0] > 0) {
      res.status(200).json({
        success: true,
        message: "Announcement status updated successfully",
      });
    } else {
      res.status(404).json({
        success: false,
        message: "Announcement not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update announcement status",
      error: error.message,
    });
  }
};


const updateOrCreateDriverLocation = async (new_conn, req, res) => {
  const { driver_id, vehicle_id, current_lat, current_long } = req.body;

  const drivers_location_schema = new_conn.define(
    "drivers_location",
    drivers_location_modal
  );

  try {
    // Check if the driver existaff
    const existingRecord = await drivers_location_schema.findOne({
      where: { driver_id }
    });

    if (existingRecord) {
      // Update the existing location
      await drivers_location_schema.update(
        { current_lat, current_long, vehicle_id },
        { where: { driver_id } }
      );
      res.status(200).json({
        success: true,
        message: "Driver location updated successfully",
      });
    } else {
      // Create a new location entry
      await drivers_location_schema.create({
        driver_id,
        vehicle_id,
        current_lat,
        current_long
      });
      res.status(201).json({
        success: true,
        message: "Driver location added successfully",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update or create driver location",
      error: error.message,
    });
  }
};


const getAllAnnouncements = async (new_conn, req, res) => {
  const announcement_schema = new_conn.define(
    "announcements",
    announcement_modal
  );

  try {
    const allAnnouncements = await announcement_schema.findAll({
      attributes: { exclude: ["createdAt", "updatedAt"] }, // Exclude these fields
    });

    res.status(200).json({
      success: true,
      data: allAnnouncements,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch announcements",
      error: error.message,
    });
  }
};
const get_academic_and_news_info = async (new_conn, req, res) => {
  try {
    const { news_comp, academics_comp } = req.body.store_data;
    let academic_resp = [];
    let news_resp = [];

    // Prepare queries conditionally
    const queries = [];

    if (academics_comp) {
      queries.push(
        new_conn.define("m_academics", m_academics_modal).findAll({
          attributes: ["title", "academic_img", "class_names"],
        })
      );
    }

    if (news_comp) {
      queries.push(
        new_conn.define("m_news", m_news_modal).findAll({
          attributes: ["title", "description", "news_img", "news_date"],
          limit: 4,
          order: [["news_date", "DESC"]],
        })
      );
    }

    // Execute queries if any
    const results = await Promise.all(queries);

    if (academics_comp) academic_resp = results.shift(); // Assign academics data
    if (news_comp) news_resp = results.shift(); // Assign news data

    return res.send({
      status: 1,
      data: {
        academic_resp,
        news_resp,
      },
    });
  } catch (error) {
    console.log({ error });
    return res.send({
      status: 0,
      message: "Failed to fetch school information",
    });
  }
};
const get_gallery_and_facilities_info = async (new_conn, req, res) => {
  const { gallery_comp, facilities_comp, event_comp } = req.body.store_data;
  try {
    // Define models
    const event_media = new_conn.define("event_media", event_media_modal);
    const event_gallery = new_conn.define("event_gallery", event_gallery_modal);
    const m_facilities = new_conn.define("m_facilities", m_facilities_modal);
    const facility_media = new_conn.define(
      "facility_media",
      facility_media_modal
    );

    // Establish relationships
    event_gallery.hasMany(event_media, { foreignKey: "event_id" });
    m_facilities.hasMany(facility_media, { foreignKey: "facility_id" });

    // Get today's date in YYYY-MM-DD format
    const todayDate = new Date().toISOString().split("T")[0];

    // Prepare queries conditionally
    const queries = [];
    let facilities_resp = [];
    let event_gallery_resp = [];
    let upcoming_events = [];

    if (facilities_comp) {
      queries.push(
        m_facilities.findAll({
          attributes: [
            "id",
            "title",
            "description",
            "facility_icon",
            "facility_img",
          ],
          include: [
            {
              model: facility_media,
              attributes: ["media_name"], // Include necessary fields from facility_media
            },
          ],
          order: [["id", "DESC"]], // Order by 'id' in descending order
          limit: 4,
        })
      );
    }

    if (gallery_comp) {
      queries.push(
        event_gallery.findAll({
          attributes: [
            [
              new_conn.literal(
                "(SELECT COUNT(id) FROM event_media WHERE event_id = event_gallery.id)"
              ),
              "total_media",
            ],
            "id",
            "title",
            "cover_photo",
          ],
          include: [
            {
              model: event_media,
              attributes: ["media_name"], // Include only the media_name and id from event_media
              limit: 5,
            },
          ],
          limit: 5,
        })
      );
    }

    if (event_comp) {
      queries.push(
        event_gallery.findAll({
          attributes: [
            "id",
            "title",
            "cover_photo",
            "event_date",
            "desc",
            "event_time",
          ],
          where: {
            event_date: {
              [new_conn.Sequelize.Op.gt]: todayDate, // Future events only
            },
          },
          order: [["event_date", "ASC"]], // Order by nearest future event first
          limit: 5, // Limit the upcoming events if needed
        })
      );
    }

    // Execute queries if any
    const results = await Promise.all(queries);

    if (facilities_comp) facilities_resp = results.shift(); // Assign facilities data
    if (gallery_comp) event_gallery_resp = results.shift(); // Assign gallery data
    if (event_comp) upcoming_events = results.shift(); // Assign event data

    return res.send({
      status: 1,
      data: {
        facilities_resp,
        event_gallery_resp,
        upcoming_events,
      },
    });
  } catch (error) {
    console.log({ error });
    return res.send({
      status: 0,
      message: "Failed to fetch school information",
    });
  }
};
const get_event_and_staff_info = async (new_conn, req, res) => {
  try {
    // Define schemas
    const staff_schema = new_conn.define("staff", staff_modal);
    const m_designation = new_conn.define(
      "m_designation",
      m_designations_modal
    );

    staff_schema.belongsTo(m_designation, {
      foreignKey: "department",
      targetKey: "id",
    });

    // Staff query options
    const findAndCountOptions = {
      attributes: ["profile_pic", "name"],
      where: {
        deleted: false,
        staff_type: 1,
        website_visibility: 1,
      },
      limit: 5, // Limit to 5 staff members
      include: [
        {
          model: m_designation,
          attributes: ["designation"], // Fetch designation
        },
      ],
    };

    // Fetch school activities and staff info in parallel
    const [school_activities, staff_response] = await Promise.all([
      new_conn.define("school_calenders", school_activities_modal).findAll({
        attributes: ["title", "start_date", "end_date", "activity_time"],
        order: [["id", "DESC"]], // Order activities by 'id' descending
        limit: 4,
      }),
      staff_schema.findAll(findAndCountOptions),
    ]);

    return res.send({
      status: 1,
      data: {
        school_activities,
        staff_response,
      },
    });
  } catch (error) {
    console.log({ error });
    return res.send({
      status: 0,
      message: "Failed to fetch school information",
    });
  }
};
const getCancelledTransactions = async (new_conn, req, res) => {
  const {
    session_data,
    start_date,
    end_date,
    search_query = "",
    limit = 10,
    offset = 0,
    class_id
  } = req.body;
  const { session_year } = session_data;

  if (!session_year) {
    return res.status(400).send({ status: 0, error: "Session year is required" });
  }

  // Base FROM clause with joins and filters
  let baseSql = `
    FROM 
      transaction_tables tt
    INNER JOIN 
      promotion_tables pt ON pt.id = tt.p_id
    INNER JOIN 
      students s ON s.id = pt.s_reg_no
    WHERE 
      tt.cancel_status = 1 
      AND tt.session = '${session_year}'
  `;

  // Date range filter
  if (start_date && end_date) {
    baseSql += ` AND tt.cancel_date BETWEEN '${start_date}' AND '${end_date}'`;
  }

  // Search filter
  if (search_query) {
    const lower_search_query = search_query.toLowerCase();
    baseSql += `
      AND (
        LOWER(CONCAT(s.st_id, ' / ', s.scholar_no)) LIKE '%${lower_search_query}%' OR
        LOWER(s.name) LIKE '%${lower_search_query}%' OR
        LOWER(CONCAT(pt.class_name, ' / ', pt.section_name)) LIKE '%${lower_search_query}%'
      )
    `;
  }

  // Class filter
  if (class_id && class_id.length > 0) {
    const class_id_list = class_id.map((id) => `'${id}'`).join(", ");
    baseSql += ` AND pt.class_id IN (${class_id_list})`;
  }

  // Final SQL with COUNT(*) OVER()
  const finalSql = `
    SELECT 
      tt.rct_id,
      tt.id as rct_no,
      tt.txn_date,
      CONCAT(s.st_id) AS regno,
      s.name,
      CONCAT(pt.class_name, ' / ', pt.section_name) AS class_name,
      tt.paid_amt,
      tt.cancel_date,
      COALESCE((SELECT name FROM staffs WHERE id = tt.cancelled_by_id), '-') AS cancelled_by,
      COALESCE(tt.cancel_remark, '-') AS cancel_remark,
      COUNT(*) OVER() AS total_count
    ${baseSql}
    ORDER BY tt.rct_id DESC
    LIMIT ${limit} OFFSET ${offset}
  `;

  try {
    const [dataResponse] = await new_conn.query(finalSql);

    const total_count = dataResponse.length > 0 ? Number(dataResponse[0].total_count) : 0;

    const cleanedData = dataResponse.map(({ total_count, ...row }) => row);

    return res.send({
      status: 1,
      data: cleanedData,
      total_count
    });
  } catch (err) {
    console.error({ err });
    return res.status(500).send({
      status: 0,
      error: "Error fetching cancelled transactions"
    });
  }
};

const getStudentsAndFeedback = async (new_conn, req, res) => {
  const { birthday_comp, location_comp } = req.body.store_data;
  try {
    // Extract month and day from the given date or use today's date
    const b_date = req.body.b_date ? new Date(req.body.b_date) : new Date();
    const month = b_date.getMonth() + 1; // getMonth() returns 0-11
    const day = b_date.getDate();

    // Define schemas
    const Student_schema = new_conn.define("students", student_modal);
    const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
    const m_locations = new_conn.define("m_locations", m_locations_modal);

    // Set up relationships between students and promotions
    Student_schema.hasOne(Promotion_table, {
      foreignKey: "s_reg_no",
      as: "promotion",
    });

    // Prepare queries based on conditions
    const queries = [];
    let birthday_response = [];
    let locations_response = [];

    if (birthday_comp) {
      queries.push(
        Student_schema.findAll({
          where: {
            status: 1,
            [Op.and]: [
              Sequelize.where(
                Sequelize.literal(`EXTRACT(MONTH FROM "dob")`),
                month
              ),
              Sequelize.where(
                Sequelize.literal(`EXTRACT(DAY FROM "dob")`),
                day
              ),
            ],
          },
          attributes: ["name", "profile_pic", "fcm_id", "gender"],
          include: [
            {
              model: Promotion_table,
              as: "promotion",
              attributes: ["class_name", "section_name"],
            },
          ],
        })
      );
    }

    if (location_comp) {
      queries.push(
        m_locations.findAll({
          attributes: { exclude: ["id", "createdAt", "updatedAt"] },
        })
      );
    }

    // Execute queries if any
    const results = await Promise.all(queries);

    if (birthday_comp) birthday_response = results.shift();
    if (location_comp) locations_response = results.shift();

    // Return only requested data
    return res.send({
      status: 1,
      data: {
        ...(birthday_comp && { birthday_response }),
        ...(location_comp && { locations: locations_response }),
      },
    });
  } catch (error) {
    console.error("Error fetching students or locations:", error);
    return res.send({
      error: "Failed to fetch students or locations",
      status: 0,
    });
  }
};

const get_staff_and_feedback_info = async (new_conn, req, res) => {
  const { staff_comp, feedback_comp } = req.body.store_data;
  try {
    // Define models
    const staff_schema = new_conn.define("staff", staff_modal);
    const m_designation = new_conn.define(
      "m_designation",
      m_designations_modal
    );
    const parent_feedback = new_conn.define(
      "parent_feedback",
      parent_feedback_modal
    );

    // Establish relationships
    staff_schema.belongsTo(m_designation, {
      foreignKey: "department",
      targetKey: "id",
    });

    // Prepare queries based on conditions
    const queries = [];
    let staff_response = [];
    let feedbackResults = [];

    if (staff_comp) {
      queries.push(
        staff_schema.findAll({
          attributes: ["id", "profile_pic", "name"],
          where: {
            deleted: false,
            staff_type: 1,
            website_visibility: 1,
          },
          limit: 5, // Limit to 5 staff members
          include: [
            {
              model: m_designation,
              attributes: ["designation"], // Fetch designation
            },
          ],
        })
      );
    }

    if (feedback_comp) {
      queries.push(
        parent_feedback.findAll({
          attributes: {
            exclude: ["id", "createdAt", "updatedAt", "status"],
          },
          limit: 5, // Limit feedback to 5 entries
        })
      );
    }

    // Execute queries if any
    const results = await Promise.all(queries);

    if (staff_comp) staff_response = results.shift();
    if (feedback_comp) feedbackResults = results.shift();

    return res.send({
      status: 1,
      data: {
        ...(staff_comp && { staff_response }),
        ...(feedback_comp && { parents_feedback: feedbackResults }),
      },
    });
  } catch (error) {
    console.error("Error fetching staff or parent feedback:", error);
    return res.send({
      error: "Failed to fetch staff or parent feedback",
      status: 0,
    });
  }
};

const update_website_visibility_func = async (client, req, res) => {
  try {
    const { staff_id, website_visibility } = req.body;

    if (
      typeof website_visibility !== "number" ||
      ![0, 1].includes(website_visibility)
    ) {
      return res.status(400).send({
        status: 0,
        message: "Invalid website_visibility value. Must be 0 or 1.",
      });
    }

    const staff_schema = client.define("staff", staff_modal);

    const updated = await staff_schema.update(
      { website_visibility },
      { where: { id: staff_id } }
    );

    if (updated[0] === 0) {
      return res.status(404).send({
        status: 0,
        message: "Staff member not found or no changes made.",
      });
    }

    return res.send({
      status: 1,
      message: "Website visibility updated successfully.",
    });
  } catch (error) {
    console.error("Error updating website visibility:", error);
    return res.status(500).send({
      status: 0,
      message: "An error occurred while updating website visibility.",
    });
  }
};
const send_birthday_wish_func = async (client, req, res) => {
  try {
    const { name, message, fcm_id } = req.body;
    const result = await SendNotification(name, message, fcm_id);
    res.send({
      status: 1,
      message: "Your Wish Has been send",
      result,
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).send({
      status: 0,
      message: "An error occurred while updating website visibility.",
    });
  }
};

const add_fee_setting_func = (new_conn, req, res) => {
  const late_fine_modal = new_conn.define("fee_settings", fee_settings_modal);
  const { fee_type, particulars } = req.body;

  late_fine_modal
    .update(
      { particulars }, // The field to update
      { where: { fee_type } } // The condition to match the fee_type
    )
    .then((affectedRows) => {
      if (affectedRows[0] > 0) {
        return res.send({
          status: 1,
          message: "Particulars updated successfully",
        });
      } else {
        return res.send({ status: 0, message: "Fee type not found" });
      }
    })
    .catch((err) => {
      console.error(err);
      return res.send({ status: 0, error: err.message });
    });
};


const add_fee_due_monthWise_func = (new_conn, req, res) => {
  const fee_due_month_wise_modals = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);

  const { p_id, amount_due, exempt, paid_subject, transport, rct_no, session, is_paid } = req.body;

  fee_due_month_wise_modals
    .create({
      p_id,
      amount_due,
      exempt,
      paid_subject,
      transport,
      rct_no,
      session,
      is_paid
    })
    .then((createdRow) => {
      return res.send({
        status: 1,
        message: "Succes",
        data: createdRow
      });
    })
    .catch((err) => {
      console.error(err);
      return res.send({ status: 0, error: err.message });
    });
};



const get_fee_setting_func = (new_conn, req, res) => {
  const late_fine_modal = new_conn.define("fee_settings", fee_settings_modal);

  late_fine_modal
    .findAll() // Retrieves all records
    .then((records) => {
      if (records.length > 0) {
        return res.send({
          status: 1,
          data: records,
        });
      } else {
        return res.send({
          status: 0,
          message: "No fee settings found",
        });
      }
    })
    .catch((err) => {
      console.error(err);
      return res.send({ status: 0, error: err.message });
    });
};
const get_system_role_list_func = async (new_conn, req, res) => {
  if (!new_conn) {
    const data = await Modal.system_roles_schema.findAll({ attributes: ["id", "role_name", "role_id"] })
    res.send({
      status: 1,
      data: data,
    });
  } else {
    const data = await new_conn.define('system_roles', system_roles_modal).findAll({ attributes: ["id", "role_name", "role_id"] })
    res.send({
      status: 1,
      data: data,
    });
  }
}
const add_system_role_func = async (new_conn, req, res) => {
  try {
    const { role_name } = req.body;

    if (!role_name) {
      return res.status(400).send({ status: 0, message: "role_name is required" });
    }
    console.log("role_name", role_name);
    console.log(new_conn);


    let SystemRoles;
    if (!new_conn) {
      SystemRoles = Modal.system_roles_schema;
    } else {
      SystemRoles = new_conn.define("system_roles", system_roles_modal);
      await SystemRoles.sync(); // Ensure table existaff
    }

    // Get the max role_id
    const maxRole = await SystemRoles.findOne({
      attributes: [[SystemRoles.sequelize.fn("MAX", SystemRoles.sequelize.col("role_id")), "max_role_id"]],
      raw: true,
    });

    const lastRoleId = maxRole?.max_role_id || 0;
    const newRoleId = lastRoleId + 1;

    // Insert the new role with incremented role_id
    const newRole = await SystemRoles.create({
      role_id: newRoleId,
      role_name,
    });

    return res.send({ status: 1, message: "Role added successfully", data: newRole });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).send({ status: 0, message: "Internal Server Error", error: error.message });
  }
};


const get_menus_func = async (new_conn, req, res) => {
  try {
    let system_define_roles;
    let menus;

    if (!new_conn) {
      // ✅ Get roles from global Modal
      system_define_roles = await Modal.system_roles_schema.findAll({
        attributes: ["role_name", "role_id"],
      });

      // ✅ Get menus from global Modal
      menus = await Modal.menus_modal_schema.findAll({
        attributes: [
          "id",
          "menu_name",
          "parent_id",
          "permissions",
          "icon",
          "sequence",
          "parent_sequence",
        ],
        order: [
          ["parent_sequence", "ASC"],
          ["sequence", "ASC"],
        ],
      });
    } else {
      // ✅ Get roles from new_conn
      system_define_roles = await new_conn
        .define("system_roles", system_roles_modal)
        .findAll({
          attributes: ["role_name", "role_id"],
        });

      // ✅ Get menus from new_conn
      menus = await new_conn.define("menus", menus_modal).findAll({
        attributes: [
          "id",
          "menu_name",
          "parent_id",
          "permissions",
          "parent_sequence",
          "sequence",
          "icon",
          "status",
        ],
        where: { status: true },
        order: [
          ["parent_sequence", "ASC"],
          ["sequence", "ASC"],
        ],
      });
    }

    if (menus.length > 0) {
      return res.send({
        status: 1,
        data: menus,
        system_define_roles,
      });
    } else {
      return res.send({
        status: 0,
        message: "No menu settings found",
      });
    }
  } catch (err) {
    console.error(err);
    return res.send({ status: 0, error: err.message });
  }
};



// const create_user_role_func = async (new_conn, req, res) => {
//   const { user_role, user_id, role_type } = req.body;
//   const users_access_role = new_conn.define("users_access_role", users_access_role_modal);

//   try {
//     // Check if user_id existaff in the table
//     const existingUser = await users_access_role.findOne({ where: { user_id } });

//     if (!existingUser) {
//       // If user_id does not exist, insert new records directly
//       await users_access_role.bulkCreate(user_role);
//     } else {
//       // If user_id existaff, first delete existing roles and then insert new ones
//       await users_access_role.destroy({ where: { user_id } });
//       await users_access_role.bulkCreate(user_role);
//     }

//     res.send({ status: 1, msg: "Updated Successfully" });
//   } catch (error) {
//     console.error("Error:", error);
//     return res.send({ status: 0, msg: "Update Failed" });
//   }
// };
const create_user_role_func = async (new_conn, req, res) => {
  const { user_role, user_id, role_type, update_role_type } = req.body;

  const users_access_role = new_conn.define("users_access_role", users_access_role_modal);
  const staff_schema = new_conn.define("staff", staff_modal);

  try {
    // Check if user_id existaff in the table
    const existingUser = await users_access_role.findOne({ where: { user_id } });

    if (!existingUser) {
      // If user_id does not exist, insert new records directly
      await users_access_role.bulkCreate(user_role);
    } else {
      // If user_id existaff, first delete existing roles and then insert new ones
      await users_access_role.destroy({ where: { user_id } });
      await users_access_role.bulkCreate(user_role);
    }

    // Update staff table with new user_id and role_type
    if (update_role_type) {
      await staff_schema.update(
        { role_type },
        { where: { id: user_id } } // Condition
      );
    }

    res.send({ status: 1, msg: "Updated Successfully" });
  } catch (error) {
    console.error("Error:", error);
    return res.send({ status: 0, msg: "Update Failed" });
  }
};

const create_system_role_func = async (new_conn, req, res) => {
  const { user_role, user_id } = req.body;
  if (new_conn) {
    const system_access_roles = new_conn.define("system_access_roles", system_access_roles_modal);
    try {
      // Check if user_id existaff in the table
      const existingUser = await system_access_roles.findOne({ where: { user_id } });

      if (!existingUser) {
        // If user_id does not exist, insert new records directly
        await system_access_roles.bulkCreate(user_role);
      } else {
        // If user_id existaff, first delete existing roles and then insert new ones
        await system_access_roles.destroy({ where: { user_id } });
        await system_access_roles.bulkCreate(user_role);
      }

      res.send({ status: 1, msg: "Updated Successfully" });
    } catch (error) {
      console.error("Error:", error);
      return res.send({ status: 0, msg: "Update Failed" });
    }

  } else {
    const users_access_role = Modal.system_access_role_schema;

    try {
      // Check if user_id existaff in the table
      const existingUser = await users_access_role.findOne({ where: { user_id } });

      if (!existingUser) {
        // If user_id does not exist, insert new records directly
        await users_access_role.bulkCreate(user_role);
      } else {
        // If user_id existaff, first delete existing roles and then insert new ones
        await users_access_role.destroy({ where: { user_id } });
        await users_access_role.bulkCreate(user_role);
      }

      res.send({ status: 1, msg: "Updated Successfully" });
    } catch (error) {
      console.error("Error:", error);
      return res.send({ status: 0, msg: "Update Failed" });
    }
  }
};

const getStudentTransportDetailsFunc = async (new_conn, req, res) => {
  try {

    const transport_schema = new_conn.define("transports_table", transport_modal);
    const student_transports = new_conn.define("student_transports", student_transport_modal);
    const staff_schema = new_conn.define("staff", staff_modal);

    // **Define Proper Associations**
    student_transports.belongsTo(transport_schema, {
      foreignKey: "vehicle_id",
      as: "transport",
    });

    transport_schema.belongsTo(staff_schema, {
      foreignKey: "driver",
      as: "staff_driver",
    });

    const { p_id } = req.body; // Assuming promotion ID comes from request body

    const studentTransport = await student_transports.findOne({
      where: { promotion_id: p_id },
      attributes: ["vehicle_id"],
      include: [
        {
          model: transport_schema,
          as: "transport",
          attributes: ["id", "driver"],
          include: [
            {
              model: staff_schema,
              as: "staff_driver",
              attributes: ["id", "name"], // Fetch necessary fields
            },
          ],
        },
      ],
    });

    if (!studentTransport) {
      return res.status(404).json({ message: "Student transport not found" });
    }

    res.json(studentTransport);
  } catch (error) {
    console.error("Error fetching student transport details:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


const get_user_role_func = async (new_conn, req, res) => {
  const { user_id } = req.body;

  try {
    // Define models dynamically within the function
    const users_access_role = await new_conn.define("users_access_role", users_access_role_modal);
    const menu_schema = await new_conn.define("menus", menus_modal);

    // Set up associations
    users_access_role.belongsTo(menu_schema, { foreignKey: "menu_id", as: "Menu" });
    menu_schema.belongsTo(menu_schema, { foreignKey: "parent_id", as: "ParentMenu" });

    // Fetch data including parent-child relationships
    const result = await users_access_role.findAll({
      where: { user_id },
      include: [
        {
          model: menu_schema,
          as: "Menu",
          attributes: ["id", "menu_name", "parent_id", "path", "icon"],
          include: [
            {
              model: menu_schema,
              as: "ParentMenu",
              attributes: ["id", "menu_name", "parent_id", "path", "icon"]
            }
          ]
        }
      ]
    });

    // // Organize menu structure
    const menuMap = new Map();
    const NAV_ITEM_TYPE_TITLE = 'title'
    const NAV_ITEM_TYPE_COLLAPSE = 'collapse';
    const NAV_ITEM_TYPE_ITEM = 'item';
    result.forEach((role) => {
      const menu = role.Menu;
      const parent = menu?.ParentMenu;

      if (!menu) return;

      const menuEntry = {
        key: `menu_${menu.id}`,
        path: `/${menu.path}`,
        title: menu.menu_name,
        translateKey: `nav.menu_${menu.id}`,
        icon: menu?.icon,
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: []
      };

      if (parent) {
        const parentKey = `menu_${parent.id}`;
        if (!menuMap.has(parentKey)) {
          menuMap.set(parentKey, {
            key: parentKey,
            path: `/${parent.path}`,
            title: parent.menu_name,
            translateKey: `nav.menu_${parent.id}`,
            icon: parent?.icon,
            type: NAV_ITEM_TYPE_COLLAPSE,
            authority: [],
            subMenu: []
          });
        }
        menuMap.get(parentKey).subMenu.push(menuEntry);
      } else {
        menuMap.set(menuEntry.key, menuEntry);
      }
    });

    // Convert map to array format
    const formattedResult = Array.from(menuMap.values());

    res.send({ status: 1, msg: "Fetched Successfully", result: formattedResult });
  } catch (error) {
    console.error("Error:", error);
    return res.send({ status: 0, msg: "Fetching Failed", error: error.message });
  }
};

const getUserMenuFunc = async (new_conn, user_id) => {
  const users_access_role = new_conn.define("users_access_role", users_access_role_modal);
  const menu_schema = new_conn.define("menus", menus_modal);

  try {
    // Fetch user permissions from users_access_role
    const userPermissions = await users_access_role.findAll({
      where: { user_id },
      attributes: ['menu_id', 'permissions']
    });

    if (userPermissions.length === 0) {
      return {};
    }

    // Extract menu IDs and map permissions
    const menuPermissionsMap = {};
    const menuIds = userPermissions.map(up => {
      menuPermissionsMap[up.menu_id] = up.permissions ? up.permissions.split(',') : [];
      return up.menu_id;
    });

    // Fetch menus
    const menus = await menu_schema.findAll({
      where: { id: menuIds },
      attributes: ['id', 'parent_id', 'menu_name']
    });

    // Structure the menu tree
    const menuTree = {};

    menus.forEach(menu => {
      if (!menuTree[menu.parent_id]) {
        menuTree[menu.parent_id] = {
          menu_name: "", // Parent menu names are not required per your request
          sub_menus: []
        };
      }

      menuTree[menu.parent_id].sub_menus.push({
        id: menu.id,
        name: menu.menu_name,
        permissions: menuPermissionsMap[menu.id] || []
      });
    });

    return menuTree;
  } catch (error) {
    console.error("Error fetching user menu:", error);
    return {};
  }
};

const get_assigned_user_role_func = async (new_conn, req, res) => {
  try {
    // Define models
    const UsersAccessRole = new_conn.define("users_access_role", users_access_role_modal);
    const Staff = new_conn.define("staff", staff_modal);
    const desgination = new_conn.define("m_designation", m_designations_modal);

    // Define Association
    Staff.hasMany(UsersAccessRole, {
      foreignKey: "user_id",
      sourceKey: "id",
    });
    Staff.belongsTo(desgination, {
      foreignKey: "department",
      targetKey: "id",
    });
    // Fetch all staff members who have user roles assigned
    const staffWithRoles = await Staff.findAll({
      attributes: ["email", ["local_phone", "phone"], "name", "id", "role_type"], // Only fetch required fields from staff
      include: [
        {
          model: UsersAccessRole,
          attributes: [], // Don't fetch any fields from users_access_role
          required: true, // Ensures only staff with roles are retrieved
        },
        {
          model: desgination,
          attributes: ["designation"], // Select required designation fields
          required: false,
        },
      ],
      group: ["staff.id", "m_designation.id"], // Group by staff.id to avoid duplicates
    });

    res.send({ status: 1, msg: "Fetched Successfully", data: staffWithRoles });
  } catch (error) {
    console.error("Error:", error);
    return res.send({ status: 0, msg: "Fetch Failed" });
  }
};
const deleteUserAccessRolesFunc = async (new_conn, req, res) => {
  const { staff_id, email } = req.body;

  if (!staff_id) {
    return res.status(400).send({ error: "staff_id is required" });
  }

  const UsersAccessRole = new_conn.define("users_access_role", users_access_role_modal);
  const Staff = new_conn.define("staff", staff_modal);

  try {
    // Find the staff's email using staff_id
    await Staff.update(
      { role_type: "" },
      {
        where: { id: staff_id },
        attributes: ["email", "name"], // Assuming email is stored in the staff table
      });

    // if (!staff) {
    //   return res.status(404).send({ error: "Staff not found" });
    // }

    // Delete user access roles
    await UsersAccessRole.destroy({
      where: { user_id: staff_id },
    });

    // Send email to the staff
    await sendEmail(
      "<h1>Access Revoked</h1><p>Dear User,</p><p>Your access to the system has been revoked. If you believe this was a mistake or need further assistance, please contact the administrator.</p><p>Best regards,<br>Support Team</p>",
      email
    );


    res.send({ success: true, message: "User access roles deleted successfully and email sent." });
  } catch (error) {
    console.error("Error deleting user access roles:", error);
    res.status(500).send({ error: "An error occurred while deleting user access roles." });
  }
};





const getSystemUserMenuFunc = async (new_conn, req, res) => {
  const { user_id } = req.body
  if (!new_conn) {
    const menu_schema = Modal.menus_modal_schema;
    const users_access_role = Modal.system_access_role_schema;
    const userPermissions = await users_access_role.findAll({
      where: { user_id },
      attributes: ['menu_id', 'permissions']
    });

    if (userPermissions.length === 0) {
      // res.status(200).json([])
      res.status(200)
    }


    // Extract menu IDs and map permissions
    const menuPermissionsMap = {};
    const menuIds = userPermissions.map(up => {
      menuPermissionsMap[up.menu_id] = up.permissions ? up.permissions.split(',') : [];
      return up.menu_id;
    });

    // Fetch menus
    const menus = await menu_schema.findAll({
      where: { id: menuIds },
      attributes: ['id', 'parent_id', 'menu_name']
    });

    // Structure the menu tree
    const menuTree = {};

    menus.forEach(menu => {
      if (!menuTree[menu.parent_id]) {
        menuTree[menu.parent_id] = {
          menu_name: "", // Parent menu names are not required per your request
          sub_menus: []
        };
      }

      menuTree[menu.parent_id].sub_menus.push({
        id: menu.id,
        name: menu.menu_name,
        permissions: menuPermissionsMap[menu.id] || []
      });
    });

    res.status(200).json(menuTree)
  } else {
    const users_access_role = new_conn.define("system_access_roles", system_access_roles_modal);
    const menu_schema = new_conn.define("menus", menus_modal);

    try {
      // Fetch user permissions from users_access_role
      const userPermissions = await users_access_role.findAll({
        where: { user_id },
        attributes: ['menu_id', 'permissions']
      });
      console.log("userPermissions", userPermissions);

      // if (userPermissions.length === 0) {
      //   return {};
      // }

      // Extract menu IDs and map permissions
      const menuPermissionsMap = {};
      const menuIds = userPermissions.map(up => {
        menuPermissionsMap[up.menu_id] = up.permissions ? up.permissions.split(',') : [];
        return up.menu_id;
      });

      // Fetch menus
      const menus = await menu_schema.findAll({
        where: { id: menuIds },
        attributes: ['id', 'parent_id', 'menu_name']
      });
      console.log("menus", menus);

      // Structure the menu tree
      const menuTree = {};

      menus.forEach(menu => {
        if (!menuTree[menu.parent_id]) {
          menuTree[menu.parent_id] = {
            menu_name: "", // Parent menu names are not required per your request
            sub_menus: []
          };
        }

        menuTree[menu.parent_id].sub_menus.push({
          id: menu.id,
          name: menu.menu_name,
          permissions: menuPermissionsMap[menu.id] || []
        });
      });
      console.log("menuTree", menuTree);

      res.status(200).json(menuTree)
    } catch (error) {
      console.error("Error fetching user menu:", error);
      return {};
    }
  }
};
// ✅ Create Payhead
const createPayheadfunc = async (new_conn, req, res) => {
  try {
    const ledger_payhead_schema = new_conn.define("account_payheads", ledger_payhead_modal);

    const { head_name, head_type, depreciation } = req.body;

    const newHead = await ledger_payhead_schema.create({
      head_name,
      head_type,
      depreciation: depreciation || 0,
    });

    res.send({ status: 1, data: newHead });
  } catch (error) {
    console.error(error);
    res.send({ status: 0, error: "Failed to create payhead" });
  }
};

// ✅ Read All Payheads
const getAllPayheadsfunc = async (new_conn, req, res) => {
  try {
    const ledger_payhead_schema = new_conn.define("account_payheads", ledger_payhead_modal);

    const allHeads = await ledger_payhead_schema.findAll({
      attributes: { exclude: ["createdAt", "updatedAt"] },
      order: [["id", "ASC"]],
    });
    res.send({ status: 1, data: allHeads });
  } catch (error) {
    console.error(error);
    res.send({ status: 0, error: "Failed to fetch payheads" });
  }
};

// ✅ Update Payhead
const updatePayheadfunc = async (new_conn, req, res) => {
  try {
    const ledger_payhead_schema = new_conn.define("account_payheads", ledger_payhead_modal);
    const { head_name, head_type, depreciation, id } = req.body;

    const updated = await ledger_payhead_schema.update(
      { head_name, head_type, depreciation },
      { where: { id } }
    );

    if (updated[0] === 1) {
      res.send({ status: 1, message: "Payhead updated" });
    } else {
      res.send({ status: 0, message: "Payhead not found or no change" });
    }
  } catch (error) {
    console.error(error);
    res.send({ status: 0, error: "Failed to update payhead" });
  }
};

// ✅ Delete Payhead
const deletePayheadfunc = async (new_conn, req, res) => {
  try {
    const ledger_payhead_schema = new_conn.define("account_payheads", ledger_payhead_modal);

    const { id } = req.body;
    const deleted = await ledger_payhead_schema.update({ is_deleted: true }, { where: { id } });

    if (deleted) {
      res.send({ status: 1, message: "Payhead deleted" });
    } else {
      res.send({ status: 0, message: "Payhead not found" });
    }
  } catch (error) {
    console.error(error);
    res.send({ status: 0, error: "Failed to delete payhead" });
  }
};

// Create Ledger Entry
const createLedgerEntry = async (new_conn, req, res) => {
  try {
    const account_ledger_schema = new_conn.define("account_ledgers", account_ledger_modal);

    const {
      head_id,
      head_name,
      head_type,
      amount,
      depreciation,
      pay_mode,
      txn_num,
      txn_date,
      images,
      session_data
    } = req.body;
    const { db_name } = session_data;

    // Step 1: Create ledger entry WITHOUT image first
    const newEntry = await account_ledger_schema.create({
      head_id,
      head_name,
      head_type,
      amount: amount || 0,
      depreciation: depreciation || 0,
      pay_mode: pay_mode || 0,
      txn_num: txn_num || 0,
      txn_date: txn_date,
      doc_pic: '' // temporary empty
    });

    // Step 2: If image is present, save with ID.png
    if (images?.[0]?.img_src) {
      const folderPath = `./Files/Schools/${db_name}/accounts`;
      fs.mkdirSync(folderPath, { recursive: true });

      // Image name is <id>.png
      const imageName = `${newEntry.id}.png`;
      const fullImagePath = path.join(folderPath, imageName);

      const base64Data = images[0].img_src.includes(",")
        ? images[0].img_src.split(",")[1]
        : images[0].img_src;

      if (base64Data) {
        fs.writeFileSync(fullImagePath, base64Data, "base64");
        console.log("✅ Image saved:", fullImagePath);

        // Step 3: Update entry with image name
        await newEntry.update({ doc_pic: imageName });
      }
    }

    res.send({ status: 1, data: newEntry });
  } catch (error) {
    console.error("Create Ledger Entry Error:", error);
    res.send({ status: 0, error: "Failed to create ledger entry" });
  }
};
const uploadLedgerImage = async (new_conn, req, res) => {
  try {
    const account_ledger_schema = new_conn.define("account_ledgers", account_ledger_modal);
    const { id, images, session_data } = req.body;
    const { db_name } = session_data;

    if (!id) {
      return res.send({ status: 0, error: "Ledger ID is required" });
    }

    if (images?.[0]?.img_src) {
      const folderPath = `./Files/Schools/${db_name}/accounts`;
      fs.mkdirSync(folderPath, { recursive: true });

      const imageName = `${id}.png`;
      const fullImagePath = path.join(folderPath, imageName);

      const base64Data = images[0].img_src.includes(",")
        ? images[0].img_src.split(",")[1]
        : images[0].img_src;

      if (base64Data) {
        // Convert base64 to buffer
        const imageBuffer = Buffer.from(base64Data, "base64");

        //  Use Sharp for processing
        await sharp(imageBuffer)
          .resize({
            width: 1000, // optional: resize width
            withoutEnlargement: true, // avoid enlarging small images
          })
          .png({ quality: 85, compressionLevel: 8 }) // compress & save as PNG
          .toFile(fullImagePath);

        // console.log(" Image uploaded and processed:", fullImagePath);

        // Update database
        await account_ledger_schema.update(
          { doc_pic: imageName },
          { where: { id } }
        );

        // Fetch updated entry
        const updatedEntry = await account_ledger_schema.findByPk(id);

        return res.send({ status: 1, data: updatedEntry });
      }
    }

    return res.send({ status: 0, error: "No image provided" });
  } catch (error) {
    console.error("Upload Ledger Image Error:", error);
    logErrorToFile("", 1, req, "uploadLedgerImage", error);
    res.send({ status: 0, error: "Failed to upload ledger image" });
  }
};



const getAllLedgerEntries = async (new_conn, req, res) => {
  try {
    const account_ledger_schema = new_conn.define(
      "account_ledgers",
      account_ledger_modal
    );

    let { limit, offset, start_date, end_date, filters } = req.body;
    const { date_range, txn_type } = filters || {};

    limit = limit ? parseInt(limit) : 10;   // default 10
    offset = offset ? parseInt(offset) : 0; // default 0

    const queryOptions = {
      order: [["id", "DESC"]],
      where: {
        is_deleted: false,
      },
    };

    // Pagination
    if (limit > 0) {
      queryOptions.limit = limit;
      queryOptions.offset = offset;
    }

    // Check if date filters exist
    const hasDateRange =
      Array.isArray(date_range) &&
      date_range.length === 2 &&
      date_range[0] &&
      date_range[1];

    const hasStartEnd =
      start_date && start_date.trim() !== "" && end_date && end_date.trim() !== "";

    // Normalize txn_type
    const cleanTxnType = txn_type ? txn_type.trim().toLowerCase() : "";

    // ✅ Date Filter
    if (hasDateRange) {
      const [start, end] = date_range;
      queryOptions.where.txn_date = {
        [Op.between]: [new Date(start), new Date(end)],
      };
    } else if (hasStartEnd) {
      queryOptions.where.txn_date = {
        [Op.between]: [new Date(start_date), new Date(end_date)],
      };
    } else if (start_date) {
      queryOptions.where.txn_date = { [Op.gte]: new Date(start_date) };
    } else if (end_date) {
      queryOptions.where.txn_date = { [Op.lte]: new Date(end_date) };
    }

    // ✅ Head Type Filter (ignore if empty or "all")
    if (cleanTxnType && cleanTxnType !== "all") {
      queryOptions.where.head_type = txn_type.trim();
    }

    // Fetch results
    const entries = await account_ledger_schema.findAndCountAll(queryOptions);

    res.send({
      status: 1,
      data: entries,
    });
  } catch (error) {
    console.error("Get Ledger Entries Error:", error);
    res.send({
      status: 0,
      error: error.message || "Failed to fetch ledger entries",
    });
  }
};






// Update Ledger Entry
const updateLedgerEntry = async (new_conn, req, res) => {
  try {
    const account_ledger_schema = new_conn.define("account_ledgers", account_ledger_modal);
    const {
      id,
      head_id,
      head_name,
      head_type,
      amount,
      deprecation,
      pay_mode,
      txn_num
    } = req.body;

    const updated = await account_ledger_schema.update(
      { head_id, head_name, head_type, amount, deprecation, pay_mode, txn_num },
      { where: { id } }
    );

    if (updated[0] === 1) {
      res.send({ status: 1, message: "Ledger entry updated" });
    } else {
      res.send({ status: 0, message: "Ledger entry not found or no change" });
    }
  } catch (error) {
    console.error("Update Ledger Entry Error:", error);
    res.send({ status: 0, error: "Failed to update ledger entry" });
  }
};

// Delete Ledger Entry
const deleteLedgerEntry = async (new_conn, req, res) => {
  try {
    const account_ledger_schema = new_conn.define("account_ledgers", account_ledger_modal);
    const { id } = req.body;

    const deleted = await account_ledger_schema.update({ is_deleted: true }, { where: { id } });

    if (deleted) {
      res.send({ status: 1, message: "Ledger entry deleted" });
    } else {
      res.send({ status: 0, message: "Ledger entry not found" });
    }
  } catch (error) {
    console.error("Delete Ledger Entry Error:", error);
    res.send({ status: 0, error: "Failed to delete ledger entry" });
  }
};
// const storeAllStudentsFeeDueMonthWiseFunc = async (new_conn, req, res) => {
//   const { session_data } = req.body;
//   const { session_year } = session_data;

//   const Student_schema = new_conn.define("students", student_modal);
//   const Promotion_table = new_conn.define("promotion_table", promotion_Modal);
//   const fee_due_month_wise_schema = new_conn.define("fee_due_month_wises", fee_due_month_wise_modal);

//   // Define association
//   Student_schema.hasMany(Promotion_table, { foreignKey: 's_reg_no' });
//   Promotion_table.belongsTo(Student_schema, { foreignKey: 's_reg_no' });


//   const transaction = await new_conn.transaction();

//   try {
//     // Step 1: Get all students with their promotion record for the session
//     const all_students = await Student_schema.findAll({
//       attributes: ["id", "name", "student_type"],
//       include: [
//         {
//           model: Promotion_table,
//           required: true,
//           where: {
//             session: session_year,
//             // student_type_2: 1
//           }
//         }
//       ],
//       limit: 20,
//       transaction
//     });

//     console.log("all_students", all_students);

//         if (all_students.length === 0) {
//           console.warn("❗ No students with promotion records found.");
//           return { status: 0, msg: "No students to process." };
//         }

//         for (const student of all_students) {
//           const student_id = student.id;
//           const s_type = student.student_type || 2;

//           const promotion = student.promotion_table;
//           const promotion_id = promotion.id;
//           const class_id = promotion.class_id;
//           const student_type_2 = promotion.student_type_2 || 1;
//     // console.log("student_type_2",promotion.student_type_2);

//           const fee_result = await getStudentFeeDetails({
//             reg_no: student_id,
//             months: ["4", "5", "6", "7", "8", "9", "10", "11", "12", "1", "2", "3"],
//             class_id,
//             transport_opt: false,
//             paid_subject: false,
//             s_type,
//             promotion_id,
//             session_data,
//             student_type_2,
//             fee_setting_data: [],
//             is_new: false
//           });

//           if (!fee_result || fee_result.length === 0) {
//             console.warn(`⚠️ No fee data for student_id=${student_id}`);
//             continue;
//           }

//           for (const feeItem of fee_result) {
//             const totalAmount = feeItem?.data?.reduce(
//               (sum, fee) => sum + parseFloat(fee.amount),
//               0
//             );

//             await fee_due_month_wise_schema.create({
//               p_id: promotion_id,
//               amount_due: totalAmount || 0,
//               exempt: 0,
//               paid_subject: 0,
//               transport: 0,
//               rct_no: null,
//               session: session_year,
//               is_paid: false,
//               month: feeItem.month
//             }, { transaction });
//           }
//         }

//     await transaction.commit();
//     res.status(200).json({ status: 1, msg: "Fee dues inserted for all students." });

//   } catch (error) {
//     if (transaction) await transaction.rollback();
//     console.error("❌ Error inserting fee dues:", error);
//     res.status(500).json({ status: 0, msg: "Failed to insert fee dues", error });
//   }
// };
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
    const all_students = await Student_schema.findAll({
      attributes: ["id", "name", "student_type"],
      include: [
        {
          model: Promotion_table,
          required: true,
          where: {
            session: session_year,
            // exempted: true,
            // transport_opt: true,
            // id: 1011
          },
        }
      ],
      order: [
        [Promotion_table, 'id', 'ASC'],
        ['id', 'ASC']
      ],
      // limit: 1,
      transaction
    });

    if (all_students.length === 0) {
      console.warn("❗ No students with promotion records found.");
      return res.status(200).json({ status: 0, msg: "No students to process." });
    }

    const feeDueRecords = [];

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
      // console.log("fee_result", fee_result[0]);
      console.log("fee_result", JSON.stringify(fee_result, null, 2));

      // [
      //   {
      //     month: '4',
      //     data: [
      //       { amount: '1200', exemption: '10', fee_head: '-2' },
      //       { amount: 800, exemption: 5, fee_head: -5 },
      //       { amount: 500, exemption: 0, fee_head: 1 },
      //     ]
      //   },
      //   {
      //     month: '5',
      //     data: [
      //       { amount: '1200', exemption: '10', fee_head: '-2' },
      //       { amount: 800, exemption: 5, fee_head: -5 },
      //       { amount: 500, exemption: 0, fee_head: 1 },
      //     ]
      //   }
      // ]

      // for (const feeItem of fee_result) {
      //   let finalTotalAmount = 0;
      //   let exemptTotal = 0;

      //   let transportAmount = 0;
      //   let transportExempt = 0;

      //   let paidSubjectAmount = 0;
      //   let paidSubjectExempt = 0;

      //   for (const fee of feeItem.data) {
      //     const feeAmount = parseFloat(fee.amount || 0);
      //     const exemption = parseFloat(fee.exemption || 0);
      //     const feeHead = parseInt(fee.fee_head);

      //     if (feeHead != -2 && feeHead != -5) {
      //       finalTotalAmount += feeAmount;
      //       exemptTotal += (feeAmount * (exemption / 100));
      //     }

      //     if (feeHead == -2) {
      //       transportAmount += feeAmount;
      //       transportExempt += exemption;
      //     }

      //     if (feeHead == -5) {
      //       paidSubjectAmount += feeAmount;
      //       paidSubjectExempt += (feeAmount * (exemption / 100));
      //     }
      //   }

      //   const exemptedAmount = exemptTotal;
      //   const paidSubjectExemptAmount = paidSubjectExempt;
      //   const transportExemptAmount = (transportExempt / 100) * transportAmount;

      //   // Push to the array instead of DB insert
      //   feeDueRecords.push({
      //     p_id: promotion_id,
      //     amount_due: finalTotalAmount || 0,
      //     exempt: exemptedAmount || 0,
      //     paid_subject: paidSubjectAmount || 0,
      //     paid_subject_exempt: parseFloat(paidSubjectExemptAmount) || 0,
      //     transport: transportAmount || 0,
      //     transport_exempt: parseFloat(transportExemptAmount) || 0,
      //     rct_no: null,
      //     session: session_year,
      //     is_paid: false,
      //     fee_month: feeItem.month
      //   });
      // }
      // console.log("fee_result", fee_result);

      for (const feeItem of fee_result) {
        let totals = {
          finalAmount: 0,
          exempt: 0,
          transportAmount: 0,
          transportExempt: 0,
          paidSubjectAmount: 0,
          paidSubjectExempt: 0
        };

        for (const { amount = 0, exemption = 0, fee_head } of feeItem.data) {
          const feeAmount = parseFloat(amount) || 0;
          const exemptionPercent = parseFloat(exemption) || 0;
          const head = parseInt(fee_head, 10);

          switch (head) {
            case -2: // Transport
              totals.transportAmount += feeAmount;
              totals.transportExempt += feeAmount * (exemptionPercent / 100);
              break;

            case -5: // Paid Subject
              totals.paidSubjectAmount += feeAmount;
              totals.paidSubjectExempt += feeAmount * (exemptionPercent / 100);
              break;

            default: // Other fees
              totals.finalAmount += feeAmount;
              totals.exempt += feeAmount * (exemptionPercent / 100);
              break;
          }
        }

        feeDueRecords.push({
          p_id: promotion_id,
          amount_due: totals.finalAmount,
          exempt: totals.exempt,
          paid_subject: totals.paidSubjectAmount,
          paid_subject_exempt: totals.paidSubjectExempt,
          transport: totals.transportAmount,
          transport_exempt: totals.transportExempt,
          rct_no: null,
          session: session_year,
          is_paid: false,
          fee_month: feeItem.month
        });
      }

    }

    // 🔥 Bulk Insert
    if (feeDueRecords.length > 0) {
      await fee_due_month_wise_schema.bulkCreate(feeDueRecords, { transaction });
      // console.log(`✅ Inserted ${feeDueRecords} fee due records.`);
      // console.log("Inserted", JSON.stringify(feeDueRecords, null, 2));

    } else {
      console.warn("⚠️ No records to insert.");
    }

    await transaction.commit();
    res.status(200).json({ status: 1, msg: "Fee dues inserted for all students." });

  } catch (error) {
    if (transaction) await transaction.rollback();
    console.error("❌ Error inserting fee dues:", error);
    res.status(500).json({ status: 0, msg: "Failed to insert fee dues", error });
  }
};

const updateFeeDueRecordsFunc = async (new_conn, req, res) => {
  const transaction_table = new_conn.define("transaction_tables", transaction_modal);
  const fee_due_month_wise_schema = new_conn.define("fee_due_month_wises", fee_due_month_wise_modal);
  const { session_data } = req.body
  const { session_year } = session_data
  const t = await new_conn.transaction(); // Create transaction

  try {
    // Step 1: Fetch transaction records
    const transactions = await transaction_table.findAll({
      where: {
        cancel_status: 0,
        session: session_year,
        installments: {
          [Op.not]: ""
        }
      },
      order: [['id', 'ASC']],
      attributes: ['id', 'rct_id', 'p_id', 'installment_months'],
      transaction: t,
    });

    // Step 2: Group transactions by p_id
    const grouped = {};

    transactions.forEach(tx => {
      if (!grouped[tx.p_id]) {
        grouped[tx.p_id] = [];
      }
      grouped[tx.p_id].push(tx);
    });

    // Step 3: Loop by group and update fee_due_month_wises
    for (const p_id in grouped) {
      const userTxns = grouped[p_id];
      // console.log("");

      for (const tx of userTxns) {

        if (!tx.installment_months) continue; // ✅ Skip if empty/null

        const months = tx.installment_months
          .split(',')
          .map(m => parseInt(m.trim()))
          .filter(m => !isNaN(m)); // ✅ Remove invalid numbers

        if (months.length === 0) continue; // ✅ Skip invalid/empty

        await fee_due_month_wise_schema.update(
          {
            rct_no: tx.id,
            is_paid: true,
          },
          {
            where: {
              p_id: parseInt(p_id),
              fee_month: months,
              session: session_year,
            },
            transaction: t,
          }
        );
      }
    }

    await t.commit(); // ✅ Commit
    console.log('✅ Fee due records updated successfully.');
    res.status(200).json({ status: 1 });
  } catch (error) {
    await t.rollback(); // ❌ Rollback
    console.error('❌ Error updating fee due records:', error);
    res.status(500).json({ status: 0, error: error.message });
  }
};


const get_data_test_func = async (new_conn, req, res) => {
  const studentsList = [
    133, 890, 892, 270, 894, 901, 902, 499, 198, 228, 184, 268, 68, 292, 70, 914, 917, 916, 915, 921, 923, 922,
    925, 845, 927, 928, 930, 935, 936, 939, 941, 940, 360, 943, 944, 226, 80, 945, 946, 870, 1, 833, 948, 943,
    870, 306, 556, 169, 285, 647, 630, 328, 147, 648, 599, 532, 509, 209, 353, 38, 127, 525
  ];
  const studentIds = studentsList.join(',');

  const sql = `
    SELECT 
      s.id AS reg_no,
      pt.id AS pro_id,
      tt.p_id,
      s.name,
      s.father_name,
      tt.id AS rct_no,
      tt.txn_date,
      tt.session,
      pt.transport_opt,
      tt.paid_amt,
      tt.installments,
      COALESCE(st.charge, 0) AS transport_charge,
      COALESCE(st.exemption, 0) AS transport_exemption_per,
      COALESCE((st.charge * st.exemption) / 100, 0) AS transport_exemption_amt
    FROM transaction_tables tt
    INNER JOIN promotion_tables pt ON pt.id = tt.p_id AND pt.session = '2025-26'
    INNER JOIN students s ON pt.s_reg_no = s.id
    LEFT JOIN student_transports st ON st.promotion_id = pt.id
    WHERE tt.session = '2025-26'
    AND s.id IN (${studentIds})
    ORDER BY s.id ASC
  `;

  const results = await new_conn.query(sql, { type: Sequelize.QueryTypes.SELECT });

  const transaction = await new_conn.transaction(); // BEGIN TRANSACTION
  try {
    for (const resRow of results) {
      const {
        rct_no,
        transport_charge,
        installments,
        p_id,
        transport_exemption_per,
        transport_exemption_amt
      } = resRow;

      const fee_collection_id = rct_no;
      const fee_head_id = '-2';
      const fee_head_name = 'Transport';

      const installmentArr = installments?.split(',') || [];
      const len = installmentArr.length;

      if (len === 0) continue;

      let amount = 0;
      let transport_after_exempt_amt = 0;
      let transport_exempt = 0;

      if (len >= 3) {
        amount = transport_charge * (len - 1);
        transport_after_exempt_amt = amount - (transport_exemption_amt * (len - 1));
        transport_exempt = transport_exemption_amt * (len - 1);
      } else {
        amount = transport_charge * len;
        transport_after_exempt_amt = amount - (transport_exemption_amt * len);
        transport_exempt = transport_exemption_amt * len;
      }

      if (isNaN(amount) || amount <= 0) continue;

      // INSERT Query
      const insertSQL = `
        INSERT INTO public.transaction_detail_tables (
          "fee_collection_id",
          "fee_head_id",
          "fee_head_name",
          "fee_type",
          "exemption",
          "amount",
          "createdAt",
          "updatedAt"
        ) VALUES (
          ${fee_collection_id},
          '${fee_head_id}',
          '${fee_head_name}',
          '0',
          ${transport_exemption_per},
          ${amount},
          NOW(),
          NOW()
        );
      `;

      // UPDATE Transaction Table
      const updateTransactionSQL = `
        UPDATE public.transaction_tables
        SET
          amt_due = amt_due + ${amount},
          final_balance = final_balance + ${transport_after_exempt_amt},
          balance = balance + ${transport_after_exempt_amt},
          exemption_amt = exemption_amt + ${transport_exempt}
        WHERE id = ${rct_no};
      `;

      // UPDATE Promotion Table (if fee_balance existaff there)
      const updatePromotionSQL = `
        UPDATE public.paid_student_installments
        SET
          fee_balance = fee_balance + ${transport_after_exempt_amt}
        WHERE id = ${p_id};
      `;
      const skipMonth = 6; // example: month number to skip

      const updateFeeMonthWiseSQL = `
  UPDATE public.fee_due_month_wises
  SET
    transport = ${transport_charge},
    transport_exempt = ${transport_exemption_amt}
  WHERE 
    p_id = ${p_id}
    AND fee_month != ${skipMonth};
`;



      // Execute all queries in transaction
      await new_conn.query(insertSQL, { transaction });
      await new_conn.query(updateTransactionSQL, { transaction });
      await new_conn.query(updatePromotionSQL, { transaction });
      await new_conn.query(updateFeeMonthWiseSQL, { transaction });


      console.log(`Processed rct_no: ${rct_no}`);
    }

    await transaction.commit(); // COMMIT
    res.status(200).json({ message: "Successfully inserted and updated transport fee data." });

  } catch (error) {
    await transaction.rollback(); // ROLLBACK on failure
    console.error("Transaction failed:", error);
    res.status(500).json({ error: "Transaction failed", details: error.message });
  }
};

const Estimated_Collection_func = async (new_conn, req, res) => {
  try {
    const {
      // session = '2025-26',
      session_data,
      month = 4,
      from_date = '2025-04-01',
      to_date = '2025-04-30',
      class_id = null // optional filter
    } = req.body;
    const { session_year } = session_data
    // console.log("req.body", req.body);
    // (
    //       (fd.academic_fee + fd.subject_fee + fd.transport_fee)
    //       - (fd.exempt + SUM(COALESCE(tt.rebate, 0)))
    //     ) AS total_due,

    // (
    //     (fd.academic_fee + fd.subject_fee + fd.transport_fee)
    //     - (fd.exempt + SUM(COALESCE(tt.rebate, 0)) + SUM(COALESCE(tt.paid_amt, 0)))
    //   ) AS outstanding
    //     const sql = `
    //   SELECT
    //     pt.class_name,
    //     pt.section_name,
    //     fd.academic_fee,
    //     fd.subject_fee,
    //     fd.transport_fee,
    //     fd.exempt,
    //     SUM(COALESCE(tt.rebate, 0)) AS rebate,

    //     SUM(COALESCE(tt.paid_amt, 0)) AS received

    //   FROM promotion_tables pt
    //   LEFT JOIN transaction_tables tt
    //     ON pt.id = tt.p_id
    //     AND tt.session = :session
    //     AND tt.cancel_status = 0

    //   INNER JOIN m_classes mc 
    //     ON mc.id = pt.class_id

    //   INNER JOIN (
    //     SELECT
    //       ptm.class_id,
    //       ptm.section_name,
    //       SUM(fd.amount_due) AS academic_fee,
    //       SUM(fd.paid_subject) AS subject_fee,
    //       SUM(fd.transport) AS transport_fee,
    //       SUM(fd.exempt + fd.paid_subject_exempt + fd.transport_exempt) AS exempt
    //     FROM fee_due_month_wises fd
    //     INNER JOIN promotion_tables ptm
    //       ON ptm.id = fd.p_id
    //       AND ptm.session = :session
    //     WHERE (fd.fee_month IN (:month) OR fd.is_paid = true)
    //       AND ptm.status = 1
    //     GROUP BY ptm.class_id, ptm.section_name
    //   ) fd
    //     ON fd.class_id = pt.class_id 
    //    AND fd.section_name = pt.section_name

    //   WHERE pt.status = 1
    //   ${class_id ? ' AND pt.class_id = :class_id' : ''}

    //   GROUP BY pt.class_name, pt.section_name, mc.class_serial,
    //            fd.academic_fee, fd.subject_fee, fd.transport_fee, fd.exempt

    //   ORDER BY mc.class_serial, pt.section_name;
    // `;


    const sql = `SELECT
    pt.class_name,
    pt.section_name,
    fd.academic_fee,
    fd.subject_fee,
    fd.transport_fee,
    fd.exempt,
    SUM(COALESCE(tt.rebate, 0)) AS rebate,
    SUM(COALESCE(tt.paid_amt, 0)) AS received
    ,mc.class_serial
FROM promotion_tables pt
LEFT JOIN transaction_tables tt
    ON pt.id = tt.p_id
   AND tt.session = :session
   AND tt.cancel_status = 0
INNER JOIN m_classes mc
    ON mc.id = pt.class_id
INNER JOIN (
    SELECT
      ptm.class_id,
      ptm.section_name,
      SUM(fdm.amount_due) AS academic_fee,
      SUM(fdm.paid_subject) AS subject_fee,
      SUM(fdm.transport) AS transport_fee,
      SUM(fdm.exempt + fdm.paid_subject_exempt + fdm.transport_exempt) AS exempt
    FROM fee_due_month_wises fdm
    INNER JOIN promotion_tables ptm
      ON ptm.id = fdm.p_id
     AND ptm.session = :session
    WHERE (fdm.fee_month IN (:month)  OR fdm.is_paid = TRUE)
      AND ptm.status = 1
    GROUP BY ptm.class_id, ptm.section_name
) fd
  ON fd.class_id = pt.class_id
 AND fd.section_name = pt.section_name
WHERE pt.status = 1
${class_id ? ' AND pt.class_id = :class_id' : ''}
GROUP BY
    pt.class_name, pt.section_name, mc.class_serial,
    fd.academic_fee, fd.subject_fee, fd.transport_fee, fd.exempt
ORDER BY mc.class_serial,pt.section_name`


    const replacements = {
      session: session_year,
      month,
      from_date,
      to_date,
      ...(class_id && { class_id })
    };




    // AND tt.txn_date >= :from_date
    // AND tt.txn_date <= :to_date
    // const replacements = {
    //   session: session_year,
    //   month,
    //   from_date,
    //   to_date,
    //   ...(class_id && { class_id })
    // };

    const results = await new_conn.query(sql, {
      replacements,
      type: Sequelize.QueryTypes.SELECT
    });

    if (results) {
      res.send({ status: 1, message: "Data send", data: results });
    } else {
      res.send({ status: 0, message: "Data error" });
    }
  } catch (error) {
    console.error("Estimated Collection Error:", error);
    res.send({ status: 0, error: "Failed to fetch estimated collection" });
  }
};

const profit_loss_func = async (new_conn, req, res) => {
  const {
    // session = '2025-26',
    session_data,
  } = req.body;
  const { session_year } = session_data
  const sql = `SELECT
    head_name,
    head_type,
    SUM(amount) AS total_amount
 --   NULL AS fee
FROM account_ledgers
WHERE head_type IN ('Expense', 'Income')
GROUP BY head_name, head_type
UNION ALL
SELECT
    'Fee Collection' as head_name,
    'Income' head_type,
    SUM(paid_amt) AS total_amount
    --NULL AS fee
FROM transaction_tables
WHERE session = :session
UNION ALL
SELECT
    'Salary' as head_name,
    'Expense' head_type,
   158745 AS total_amount
UNION ALL
SELECT
    'Depriciation' as head_name,
    'Expense' head_type,
   1458 AS total_amount`
  const replacements = {
    session: session_year,
  };

  const results = await new_conn.query(sql, {
    replacements,
    type: Sequelize.QueryTypes.SELECT
  });
  res.status(200).json({ message: "Successfully imported data", results });

}
// const insert_visitor_func = async (new_conn, req, res) => {
//   const visitor = await new_conn.define("visitor", visitor_model);
//   const { image_name, phone, address, to_meet_whom, visiting_time, staff_id, visitor_name } = req.body;
//   visitor
//     .create({
//       image_name,
//       phone,
//       address,
//       to_meet_whom,
//       visiting_time,
//       staff_id,
//       visitor_name
//     })
//     .then((result) => {
//       res.send({ status: 1, result });
//     })
//     .catch((err) => {
//       console.error("Insert Error:", err);
//       res.send({ status: 0, error: "Failed to insert visitor." });
//     });
// };

// const insert_visitor_func = async (new_conn, req, res) => {
//   const visitor = await new_conn.define("visitor", visitor_model);
//   const { image_name, phone, address, to_meet_whom, visiting_time, staff_id, visitor_name } = req.body;
//   const { session_data } = req.body
//   const { db_name } = session_data
//   try {
//     const folderPath = `./Files/Schools/${db_name}/Visitor`;

//     // Generate random image name
//     const randomImageName = `${Math.floor(100000 + Math.random() * 900000)}.png`;

//     // Ensure the folder existaff
//     fs.mkdirSync(folderPath, { recursive: true });

//     // Extract base64 content
//     const base64Data = image_name?.includes(",") ? image_name.split(",")[1] : image_name;

//     const fullImagePath = path.join(folderPath, randomImageName);

//     if (base64Data) {
//       // Save image file
//       fs.writeFileSync(fullImagePath, base64Data, "base64");
//       console.log("✅ Image saved to:", fullImagePath);
//     } else {
//       console.warn("⚠️ No valid base64 image data found.");
//     }

//     // Now insert into DB
//     const result = await visitor.create({
//       image_name: randomImageName,
//       phone,
//       address,
//       to_meet_whom,
//       visiting_time,
//       staff_id,
//       visitor_name,
//     });

//     res.send({ status: 1, result });
//   } catch (err) {
//     console.error("❌ Insert Error:", err);
//     res.send({ status: 0, error: "Failed to insert visitor." });
//   }
// };

const insert_visitor_func = async (new_conn, req, res) => {
  const visitor = await new_conn.define("visitor", visitor_model);
  const { image_name, phone, address, to_meet_whom, visiting_time, staff_id, visitor_name } = req.body;
  const { session_data } = req.body;
  const { db_name } = session_data;

  try {
    const folderPath = `./Files/Schools/${db_name}/Visitor`;

    // Generate random image name
    const randomImageName = `${Math.floor(100000 + Math.random() * 900000)}.png`;

    // Ensure the folder existaff

    // Create folder if it doesn't exist
    fs.mkdirSync(folderPath, { recursive: true });

    // Extract base64 content
    const base64Data = image_name?.includes(",") ? image_name.split(",")[1] : image_name;
    const fullImagePath = path.join(folderPath, randomImageName);

    if (base64Data) {
      fs.writeFileSync(fullImagePath, base64Data, "base64");
      console.log("✅ Image saved to:", fullImagePath);
    } else {
      console.warn("⚠️ No valid base64 image data found.");
    }

    // Get current IST time as visit_in
    const visit_in = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));

    // Insert into DB
    const result = await visitor.create({
      image_name: randomImageName,
      phone,
      address,
      to_meet_whom,
      visiting_time,
      staff_id,
      visitor_name,
      visit_in // ⬅️ new IST datetime
    });

    res.send({ status: 1, result });
  } catch (err) {
    console.error("❌ Insert Error:", err);
    res.send({ status: 0, error: "Failed to insert visitor." });
  }
};


const update_visitor_out_time = async (new_conn, req, res) => {
  const visitor = await new_conn.define("visitor", visitor_model);
  const { id } = req.body;

  if (!id) {
    return res.status(400).json({ status: 0, message: "Visitor ID is required." });
  }

  try {
    // Get current IST time
    const visit_out = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));

    const [updatedCount] = await visitor.update(
      { visit_out },
      { where: { id } }
    );

    if (updatedCount === 0) {
      return res.send({ status: 0, message: "Visitor not found or visit_out not updated." });
    }

    res.send({
      status: 1,
      message: "Visitor 'visit_out' time updated successfully.",
      visit_out: visit_out.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", hour12: false })
    });

  } catch (error) {
    console.error("❌ Visit Out Update Error:", error);
    res.send({ status: 0, error: "Failed to update visit_out time." });
  }
};



const get_all_visitors_func = async (new_conn, req, res) => {
  try {
    const visitor = await new_conn.define("visitor", visitor_model);
    const staff = await new_conn.define("staffs", staff_modal); // import your staff model here

    // Define association (if not already defined globally)
    visitor.belongsTo(staff, { foreignKey: "staff_id" });

    const { start_date, end_date, dashboard, query, pageIndex, pageSize } = req.body;

    let whereClause = {};
    let queryMethod = 'findAll';

    const formatDateRange = (dateStr) => {
      const onlyDate = dateStr?.slice(0, 10);
      return {
        start: `${onlyDate} 00:00:00`,
        end: `${onlyDate} 23:59:59`
      };
    };

    const { start: formattedStart } = formatDateRange(start_date);
    const { end: formattedEnd } = formatDateRange(end_date);

    const dateFilter = dashboard == 1 && start_date && end_date
      ? {
        visiting_time: {
          [Op.between]: [formattedStart, formattedEnd],
        },
      }
      : {
        visiting_time: {
          [Op.between]: [
            moment().startOf("day").toDate(),
            moment().endOf("day").toDate(),
          ],
        },
      };

    const searchFilter = query
      ? {
        [Op.or]: [
          { phone: { [Op.like]: `%${query}%` } },
          { visitor_name: { [Op.like]: `%${query}%` } },
          { to_meet_whom: { [Op.like]: `%${query}%` } },
          { address: { [Op.like]: `%${query}%` } },
        ],
      }
      : null;

    if (searchFilter) {
      whereClause = {
        [Op.and]: [dateFilter, searchFilter],
      };
      queryMethod = 'findAndCountAll';
    } else {
      whereClause = dateFilter;
      if (dashboard == 1) queryMethod = 'findAndCountAll';
    }

    const offset = pageSize * pageIndex - pageSize;
    const modifications_query = pageSize > 0 ? { limit: pageSize, offset: offset || 0 } : {};

    // Execute query with staff include
    const result = await visitor[queryMethod]({
      where: whereClause,
      order: [['id', 'DESC']],
      attributes: [
        'id',
        'visitor_name',
        'phone',
        'address',
        'to_meet_whom',
        'visit_in',
        'visit_out',
        'staff_id',
        'visiting_time',
        "image_name"
      ],
      include: [
        {
          model: staff,
          attributes: ['name'], // Add other staff fields as needed
        },
      ],
      ...modifications_query,
    });

    const formatTimeWithDate = (date) =>
      date
        ? new Date(date).toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
        : null;

    const formattedData = result.rows
      ? result.rows.map((v) => ({
        ...v.dataValues,
        visit_in: formatTimeWithDate(v.dataValues.visit_in),
        visit_out: formatTimeWithDate(v.dataValues.visit_out),
      }))
      : result.map((v) => ({
        ...v.dataValues,
        visit_in: formatTimeWithDate(v.dataValues.visit_in),
        visit_out: formatTimeWithDate(v.dataValues.visit_out),
      }));

    res.send({
      status: 1,
      data: formattedData,
      count: result.count ?? formattedData.length,
    });
  } catch (err) {
    console.error("Fetch Error:", err);
    res.send({ status: 0, error: "Failed to fetch visitors." });
  }
};






// const staff_login_func = async (req, res) => {
//   const { email, password, school_code } = req.body;


//   if (!school_code) {
//     return res.status(200).json({ message: "Invalid school code" });
//   }

//   const schoolData = await Modal.m_school_database.findOne({
//     where: where(
//       fn("LOWER", col("branch_code")),
//       fn("LOWER", school_code)
//     ),
//     attributes: ["db_name"]
//   });

//   if (!schoolData || !schoolData.db_name) {
//     return res.status(400).json({ message: "Invalid school code" });
//   }

//   const db_name = schoolData.db_name;
//   const new_conn = db_connect(db_name);
//   const staff_schema = new_conn.define("staff", staff_modal);

//   // Helper to get current IST datetime
//   const getISTTime = () =>
//     new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));

//   const formatIST = (date) =>
//     new Date(date).toLocaleString("en-IN", {
//       timeZone: "Asia/Kolkata",
//       hour12: false,
//     });
//   // Define the model
//   const users_access_role = new_conn.define("users_access_role", users_access_role_modal);

//   // Setup association
//   staff_schema.hasMany(users_access_role, { foreignKey: "user_id", as: "access_roles" });

//   try {
//     const result = await staff_schema.findAll({
//       where: {
//         email,
//         department: 13,
//       },
//       attributes: [
//         "id",
//         "staff_id",
//         "name",
//         "profile_pic",
//         "gender",
//         "fcm_id",
//         "email",
//         "password",
//         "last_login" // this is the correct column now
//       ],
//     });

//     if (result.length === 0) {
//       return res.send({ status: 0, message: "Staff not found or not from department 13." });
//     }

//     const staff = result[0].dataValues;

//     const passwordMatch = await bcrypt.compare(password, staff.password);
//     if (!passwordMatch) {
//       return res.send({ status: 0, message: "Invalid password." });
//     }

//     const previousLogin = staff.last_login;

//     // Get current IST time and store as last_login
//     const nowIST = getISTTime();

//     await staff_schema.update(
//       { last_login: nowIST },
//       { where: { id: staff.id } }
//     );

//     // Clean response
//     delete staff.password;

//     return res.send({
//       status: 1,
//       message: "Login successful.",
//       staff: {
//         ...staff,
//         last_login: formatIST(nowIST),
//         previous_login: previousLogin ? formatIST(previousLogin) : null
//       },
//       db_name
//     });

//   } catch (error) {
//     console.error(error);
//     return res.send({ status: 0, message: "Login failed.", error });
//   }
// };

const staff_login_func = async (req, res) => {
  const { email, password, db_name } = req.body;



  const new_conn = db_connect(db_name);

  const staff_schema = new_conn.define("staff", staff_modal);
  const users_access_role = new_conn.define("users_access_role", users_access_role_modal);

  // Setup association
  staff_schema.hasMany(users_access_role, { foreignKey: "user_id", as: "access_roles" });

  // Helper to get current IST datetime
  const getISTTime = () =>
    new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));

  const formatIST = (date) =>
    new Date(date).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour12: false,
    });

  try {
    const staff = await staff_schema.findOne({
      where: {
        email,
      },
      attributes: [
        "id",
        "staff_id",
        "name",
        "profile_pic",
        "gender",
        "fcm_id",
        "email",
        "password",
        "last_login"
      ],
      include: [
        {
          model: users_access_role,
          as: "access_roles",
          where: {
            menu_id: 79
          },
          attributes: ["user_id"]
        }
      ]
    });

    console.log(staff);

    if (!staff) {
      return res.send({ status: 0, message: "Access denied for this staff." });
    }

    const passwordMatch = await bcrypt.compare(password, staff.password);
    if (!passwordMatch) {
      return res.send({ status: 0, message: "Invalid password." });
    }

    const previousLogin = staff.last_login;
    const nowIST = getISTTime();

    await staff_schema.update(
      { last_login: nowIST },
      { where: { id: staff.id } }
    );

    const staffData = staff.dataValues;
    delete staffData.password;

    return res.send({
      status: 1,
      message: "Login successful.",
      staff: {
        ...staffData,
        last_login: formatIST(nowIST),
        previous_login: previousLogin ? formatIST(previousLogin) : null
      },
      db_name
    });

  } catch (error) {
    console.error(error);
    return res.send({ status: 0, message: "Login failed.", error });
  }
};


const school_details_app = async (req, res) => {
  const { school_code } = req.body;

  if (!school_code) {
    return res.status(200).json({ message: "Invalid school code" });
  }

  const schoolData = await Modal.m_school_database.findOne({
    where: where(
      fn("LOWER", col("branch_code")),
      fn("LOWER", school_code?.replaceAll(" ", ""))
    ),
    attributes: [
      "db_name",
      "name",
      "board_name",
      "logo_name",
      "website",
      "address",
      "state",
      "city"
    ]
  });

  try {
    console.log("schoolData", schoolData);

    return res.send({
      status: 1,
      message: "Successful.",
      schoolData,

    });

  } catch (error) {
    console.error(error);
    return res.send({ status: 0, message: " failed.", error });
  }
};
const insert_assignment_submission_func = async (new_conn, req, res) => {
  const assignment_submissions = await new_conn.define('assignment_submissions', assignment_submission_modal);
  const { p_id, submitted_date, document, obtain_marks } = req.body;
  const { session_data } = req.body;
  const { db_name } = session_data;

  try {
    const folderPath = `./Files/Schools/${db_name}/Student_Assignments`;

    // Generate random file name (assumes .pdf or .png - update as needed)
    const fileExt = document?.startsWith('data:application/pdf') ? 'pdf' : 'png';
    const randomFileName = `${Math.floor(100000 + Math.random() * 900000)}.${fileExt}`;

    // Ensure folder existaff
    fs.mkdirSync(folderPath, { recursive: true });

    // Extract base64 content
    const base64Data = document?.includes(",") ? document.split(",")[1] : document;
    const fullPath = path.join(folderPath, randomFileName);

    if (base64Data) {
      fs.writeFileSync(fullPath, base64Data, "base64");
      console.log("✅ File saved to:", fullPath);
    } else {
      console.warn("⚠️ No valid base64 document found.");
    }

    // Get current IST time as submitted_date if not provided
    const finalSubmittedDate = submitted_date
      ? new Date(submitted_date)
      : new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));

    // Insert into DB
    const result = await assignment_submissions.create({
      p_id,
      submitted_date: finalSubmittedDate,
      document: randomFileName,
      obtain_marks: obtain_marks ?? 0
    });

    res.send({ status: 1, result });
  } catch (err) {
    console.error("❌ Assignment Insert Error:", err);
    res.send({ status: 0, error: "Failed to submit assignment." });
  }
};
const getBusWiseTransportReport = async (new_conn, req, res) => {
  try {
    const {
      qry = "",
      session_data,
      limit = 50,
      offset = 0
    } = req.body;

    const { session_year } = session_data;

    const [results] = await new_conn.query(`
      SELECT
        tt.vehicle_num,
        COALESCE(sf.name, 'N/A') AS driver_name,
        COUNT(DISTINCT st.id) AS student_count,
        MAX(tt.capacity) AS capacity,
        STRING_AGG(DISTINCT pk.location_name, ', ') AS routes,
        sf.local_phone AS phone,
        COUNT(*) OVER() AS total_count
      FROM transports_tables tt
      LEFT JOIN staffs sf ON sf.id = tt.driver
      LEFT JOIN routes_tables rt ON rt.vehicle_id = tt.id AND rt.deleted = false
      LEFT JOIN pickups_tables pk ON pk.id = rt.pickup_id AND pk.deleted = false
      LEFT JOIN student_transports st ON st.vehicle_id = tt.id AND st.deleted = false AND st.session = :session_year
      WHERE tt.deleted = false
        AND tt.session = :session_year
        AND (
          tt.vehicle_num ILIKE :search OR
          sf.name ILIKE :search OR
          pk.location_name ILIKE :search
        )
      GROUP BY tt.vehicle_num, sf.name, sf.local_phone
      ORDER BY sf.name
      LIMIT :limit OFFSET :offset
    `, {
      replacements: {
        session_year,
        search: `%${qry}%`,
        limit: parseInt(limit),
        offset: parseInt(offset)
      }
    });

    const formatted = results.map((item, index) => ({
      sno: offset + index + 1,
      vehicle_num: item.vehicle_num,
      driver_name: item.driver_name || "-",
      routes: item.routes || "-",
      student_summary: `${item.student_count} / ${item.capacity}`,
      phone: item?.phone
    }));

    const total_count = results.length > 0 ? Number(results[0].total_count) : 0;

    return res.send({
      status: 1,
      rows: formatted,
      count: formatted.length,
      total_count
    });
  } catch (error) {
    console.error("❌ Error in getBusWiseTransportReport:", error);
    return res.status(500).send({
      status: 0,
      message: "Internal server error"
    });
  }
};





const get_all_subjects_table = async (new_conn, req, res) => {
  try {

    const [results] = await new_conn.query(`
SELECT 
    c.id AS class_id,
    c.class_name,
    string_agg(s.subject, ', ' ORDER BY s.subject) AS subjects
FROM 
    m_subject_tables s
JOIN 
    m_classes c ON c.id = s.class_id
WHERE 
    s.deleted = false and c.session_year = '2025-26'
GROUP BY 
    c.id, c.class_name
ORDER BY 
    c.id;
    `);
    return res.send({
      status: 1,
      rows: results,
      count: results.length,
    });
  } catch (error) {
    console.error("❌ Error in getBusWiseTransportReport:", error);
    return res.status(500).send({
      status: 0,
      message: "Internal server error",
    });
  }
}
const formatDateRange = (dateStr) => {
  const onlyDate = dateStr.slice(0, 10); // e.g., '2025-07-23'
  return {
    start: onlyDate,
    end: onlyDate,
  };
};

const class_wise_attendence = async (new_conn, req, res) => {
  try {
    const { date, classes, section_id, session_data } = req.body;

    if (!date || !session_data) {
      return res.status(400).send({
        status: 0,
        message: "Missing date or session.",
      });
    }

    const { session_year } = session_data;
    const { start } = formatDateRange(date); // Assumes function returns start = YYYY-MM-DD

    // Prepare filters
    const replacements = [start, start, start, session_year];
    let conditions = [`pt.deleted = false`, `pt.session = ?`, `pt.status = 1`];

    if (Array.isArray(classes) && classes.length > 0) {
      conditions.push(`pt.class_id IN (${classes.map(() => '?').join(',')})`);
      replacements.push(...classes);
    }

    if (section_id) {
      conditions.push(`pt.section_id = ?`);
      replacements.push(section_id);
    }

    const sql = `
      SELECT
        CASE 
          WHEN EXTRACT(DOW FROM DATE ?) = 0 THEN 'S'
          WHEN EXISTS (
            SELECT 1 FROM school_calenders sc
            WHERE ? BETWEEN sc.start_date AND sc.end_date
            AND pt.class_id::text = ANY(string_to_array(sc.class_ids, ','))
          ) THEN 'H'
          ELSE 'A'
        END AS day_type,
        CONCAT(pt.class_name, ' / ', pt.section_name) AS class_section,
        COUNT(att.id) AS present,
        COUNT(pt.id) - COUNT(att.id) AS absent,
        COUNT(pt.id) AS total,
        pt.class_id,
        pt.section_id,
        ROUND((COUNT(att.id) * 100.0) / NULLIF(COUNT(pt.id), 0), 2) AS strength
      FROM promotion_tables pt
      INNER JOIN m_classes mc ON mc.id = pt.class_id
      LEFT JOIN m_attendances att ON att.p_id = pt.id AND att.present_date = ?
      WHERE ${conditions.join(" AND ")}
      GROUP BY pt.class_name, pt.section_name, pt.class_id, pt.section_id, mc.class_serial
      ORDER BY mc.class_serial;
    `;

    const [results] = await new_conn.query(sql, {
      replacements,
      logging: true,
    });

    // Check if all records are Holiday or Sunday
    const allHolidayOrSunday = results.every(r => r.day_type === 'H' || r.day_type === 'S');

    if (allHolidayOrSunday) {
      // Use first row's day_type as reference for message
      const day_type = results[0]?.day_type || 'A';
      return res.send({
        status: 0,
        type: day_type,
        message:
          day_type === 'S'
            ? "Where smart minds rest, and smarter systems prepare for the week."
            : "While you celebrate, we automate — School Mantra works behind the scenes.",
        rows: [],
        count: 0,
      });
    }

    // Else: filter only academic days
    const filtered = results
      .filter(r => r.day_type === 'A')
      .map(({ day_type, ...rest }) => ({
        ...rest,
        date: start,
      }));

    return res.send({
      status: 1,
      rows: filtered,
      count: filtered.length,
    });


  } catch (error) {
    console.error("❌ Error in class_wise_attendence:", error);
    return res.status(500).send({
      status: 0,
      message: "Internal server error",
    });
  }
};




const staff_wise_attendence = async (new_conn, req, res) => {
  try {
    const { date, session_data } = req.body;

    //  Validate input
    if (!date || !session_data?.db_name) {
      return res.status(400).send({
        status: 0,
        message: "Missing date or session data.",
      });
    }

    const dbName = session_data.db_name;
    const sessionYear = session_data.session_year;

    //  Define models dynamically from active DB connection
    const Staff = new_conn.define("staff", staff_modal);
    const StaffAttendance = new_conn.define(
      "staff_attendances",
      staff_attendance_modal
    );

    //  Define association (only once)
    if (!Staff.associations.staff_attendances) {
      Staff.hasMany(StaffAttendance, { foreignKey: "staff_id" });
      StaffAttendance.belongsTo(Staff, { foreignKey: "staff_id" });
    }

    //  Perform JOIN query
    const staffWithAttendance = await Staff.findAll({
      where: { status: 1 },
      attributes: ["id", "name", "staff_type"],
      include: [
        {
          model: StaffAttendance,
          required: false, // LEFT JOIN (includes absent too)
          where: { present_date: date },
          attributes: ["present_date"],
        },
      ],
      order: [["staff_type", "ASC"]],
    });

    //  Map for readable staff types
    const typeMap = { 1: "Teaching", 2: "Non-Teaching", 3: "Management" };
    const summary = {};

    //  Calculate summary by staff_type
    staffWithAttendance.forEach((staff) => {
      const typeLabel = typeMap[staff.staff_type] || "Unknown";
      if (!summary[typeLabel]) {
        summary[typeLabel] = { total: 0, present: 0, absent: 0 };
      }

      summary[typeLabel].total += 1;
      if (staff.staff_attendances && staff.staff_attendances.length > 0) {
        summary[typeLabel].present += 1;
      } else {
        summary[typeLabel].absent += 1;
      }
    });

    //  Send summary response
    return res.status(200).send({
      status: 1,
      message: "Staff attendance summary fetched successfully.",
      date,
      summary,

    });
  } catch (error) {
    console.error("❌ Error in staff_wise_attendence:", error);
    return res.status(500).send({
      status: 0,
      message: "Server error while fetching staff attendance summary.",
      error: error.message,
    });
  }
};




const student_wise_attendence = async (new_conn, req, res) => {
  const { start_date, end_date, session_data, qry = "", section_id, classes = [] } = req.body;
  const session_year = session_data?.session_year;

  if (!start_date || !end_date || !session_year) {
    return res.status(400).json({ error: "Missing start_date, end_date, or session_year" });
  }


  const query = `WITH date_series AS (
  SELECT generate_series($1::date, $2::date, INTERVAL '1 day')::date AS present_date
),
students_list AS (
  SELECT
    s.id AS stu_id,
    pt.id AS p_id,
    s.name,
    pt.class_name,
    s.scholar_no,
    pt.section_name,
    pt.class_id,
    pt.section_id
  FROM
    students s
    INNER JOIN promotion_tables pt ON s.id = pt.s_reg_no
  WHERE
    pt.session = $3 AND pt.status != 0 
    AND (
      $4 = '' OR
      s.name ILIKE '%' || $4 || '%' OR
      s.scholar_no::TEXT ILIKE '%' || $4 || '%' OR
      (s.id::TEXT || ' / ' || s.scholar_no::TEXT) ILIKE '%' || $4 || '%'
    )
    AND (cardinality($5::int[]) = 0 OR pt.class_id = ANY($5::int[]))
    AND ($6 = 0 OR pt.section_id = $6)
),
attendance_data AS (
  SELECT
    sl.stu_id,
    sl.p_id,
    sl.name,
    sl.class_name,
    hf.present_date,
    sl.scholar_no,
    sl.section_name,
    sl.class_id,
    CASE
      WHEN EXISTS (
        SELECT 1
        FROM school_calenders h
        WHERE hf.present_date BETWEEN h.start_date AND h.end_date
          AND sl.class_id::text = ANY(string_to_array(REPLACE(h.class_ids, ' ', ''), ','))
      ) THEN 'H'
      WHEN EXTRACT(DOW FROM hf.present_date) = 0 THEN 'S'
      ELSE 'W'
    END AS day_type,
    CASE 
      WHEN a.id IS NOT NULL THEN 'true' 
      ELSE 'false' 
    END AS is_present
  FROM
    students_list sl
    CROSS JOIN date_series hf
    LEFT JOIN m_attendances a
      ON a.p_id = sl.p_id AND a.present_date = hf.present_date
),
summary_data AS (
  SELECT
    stu_id,
    p_id,
    name,
    class_name,
    CONCAT(stu_id, ' / ', scholar_no) AS regno,        
    CONCAT(class_name, '/', section_name) AS class,
    STRING_AGG(
      TO_CHAR(present_date, 'YYYY-MM-DD') || ':' || day_type || ':' || is_present,
      ', ' ORDER BY present_date
    ) AS attendance_summary
  FROM attendance_data
  GROUP BY stu_id, p_id, name, class_name, scholar_no, section_name
)
SELECT * FROM summary_data
ORDER BY class_name ASC, name ASC;
`


  const replacements = [start_date, end_date, session_year, qry, classes, section_id];

  try {
    const result = await new_conn.query(query, {
      bind: replacements,
      type: new_conn.QueryTypes.SELECT,
    });

    return res.status(200).json({
      total: result.length,
      data: result,
    });
  } catch (err) {
    console.error("Error executing student_wise_attendence:", err);
    return res.status(500).json({ error: "Database error", details: err.message });
  }
};






const send_admin_otp_func = async (new_conn, req, res) => {

  const { email } = req.body;
  const staff_schema = new_conn.define("staff", staff_modal);
  const staff = await staff_schema.findOne({ where: { email } });
  console.log(req.body);
  console.log(staff);


  if (!staff) {
    return res.status(404).json({ error: "User not found", message: "Invalid Email" });
  }
  try {
    if (!email) {
      return res.status(400).send({
        status: 0,
        error: "Email is required",
      });
    }

    // Generate a 4-digit OTP
    const otp = Math.floor(1000 + Math.random() * 9000); // Range: 1000 to 9999

    // Email body
    const html_body = `
      <!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>SchoolMantra Email</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        padding: 20px;
        background-color: #f9f9f9;
        color: #333;
      }
      .email-wrapper {
        background: #fff;
        max-width: 600px;
        margin: auto;
        padding: 30px;
        border-radius: 8px;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
        text-align: center;
      }
      .logo {
        width: 180px;
        margin-bottom: 20px;
      }
      .powered-by {
        margin-top: 30px;
        font-size: 13px;
        color: #888;
      }
      .powered-by img {
        width: 120px;
        margin-top: 5px;
      }
    </style>
  </head>
  <body>
    <div class="email-wrapper">
      <img
        src="http://demo.schoolmantra.in/static/media/logo_SM.0239b0148b02c19647f8.png"
        alt="SchoolMantra Logo"
        class="logo"
      />

      <h2>Welcome to SchoolMantra</h2>
     <p>Your One-Time Password (OTP) for verification is:</p>
      <h1>${otp}</h1>
      <p>This OTP is valid for a limited time only. Please do not share it.</p>

      <div class="powered-by">
        Powered by<br />
        <img
          src="http://demo.schoolmantra.in/static/media/logo_infranix.43535688dca5f4cc48fb.png"
          alt="Infranix"
        />
      </div>
    </div>
  </body>
</html>

    `;

    // Send the OTP email
    sendEmail(html_body, email);



    return res.send({
      status: 1,
      message: "OTP sent successfully",
      otp,
      // For development/testing only — remove in production
    });
  } catch (error) {


    console.error("Error sending admin OTP:", error.message);
    return res.status(500).send({
      status: 0,
      error: error.message,
    });
  }
};


const send_admin_password_func = async (new_conn, req, res) => {

  const { email } = req.body;
  const staff_schema = new_conn.define("staff", staff_modal);
  const staff = await staff_schema.findOne({ where: { email } });
  console.log(req.body);
  console.log(staff);


  if (!staff) {
    return res.status(404).json({ error: "User not found", message: "Invalid Email" });
  }
  try {
    if (!email) {
      return res.status(400).send({
        status: 0,
        error: "Email is required",
      });
    }

    // Generate a 4-digit OTP
    const password = crypto.randomBytes(4).toString('hex');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Update password
    await staff.update({ password: hashedPassword });

    // Email body
    const html_body = `
      <!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>SchoolMantra Email</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        padding: 20px;
        background-color: #f9f9f9;
        color: #333;
      }
      .email-wrapper {
        background: #fff;
        max-width: 600px;
        margin: auto;
        padding: 30px;
        border-radius: 8px;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
        text-align: center;
      }
      .logo {
        width: 180px;
        margin-bottom: 20px;
      }
      .powered-by {
        margin-top: 30px;
        font-size: 13px;
        color: #888;
      }
      .powered-by img {
        width: 120px;
        margin-top: 5px;
      }
    </style>
  </head>
  <body>
    <div class="email-wrapper">
      <img
        src="http://demo.schoolmantra.in/static/media/logo_SM.0239b0148b02c19647f8.png"
        alt="SchoolMantra Logo"
        class="logo"
      />

      <h2>Welcome to SchoolMantra</h2>
     <p>Your password  is:</p>
      <h1>${password}</h1>
      <p> You can login through this password. Please do not share it.</p>

      <div class="powered-by">
        Powered by<br />
        <img
          src="http://demo.schoolmantra.in/static/media/logo_infranix.43535688dca5f4cc48fb.png"
          alt="Infranix"
        />
      </div>
    </div>
  </body>
</html>

    `;

    // Send the OTP email
    sendPassword(html_body, email);



    return res.send({
      status: 1,
      message: "password sent successfully",
      password, // For development/testing only — remove in production
    });
  } catch (error) {


    console.error("Error sending admin OTP:", error.message);
    return res.status(500).send({
      status: 0,
      error: error.message,
    });
  }
};

const reset_admin_password = async (new_conn, req, res) => {
  const staff_schema = new_conn.define("staff", staff_modal);

  const { email, new_password } = req.body;


  if (!email || !new_password) {
    return res.status(400).json({ error: "Email and new password are required." });
  }

  try {
    const staff = await staff_schema.findOne({ where: { email } });

    if (!staff) {
      return res.status(404).json({ error: "User not found" });
    }

    // Hash the new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(new_password, salt);

    // Update password
    await staff.update({ password: hashedPassword });

    // Email content
    const html_body = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Password Changed</title>
          <style>
              * { font-family: Arial, sans-serif; }
          </style>
      </head>
      <body>
          <h2>Hello ${staff.name},</h2>
          <p>Your password has been successfully changed.</p>
          <p>If you did not perform this action, please contact support immediately.</p>
      </body>
      </html>`;

    // Send confirmation email
    await sendEmail(html_body, email);

    res.status(200).json({ status: "1", message: "Password updated and confirmation sent." });

  } catch (error) {
    console.error("Password update error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
const get_monthly_class_attendance = async (new_conn, req, res) => {
  try {
    const { session_data } = req.body;

    if (!session_data) {
      return res.status(400).send({
        status: 0,
        message: "Missing session data.",
      });
    }

    const { session_year } = session_data;

    // Define date range: From 1 April to today
    const start_date = '2025-04-01';
    const end_date = new Date().toISOString().split('T')[0]; // Today's date (YYYY-MM-DD)

    const sql = `
      WITH 
      session_dates AS (
        SELECT generate_series(DATE ?, DATE ?, INTERVAL '1 day')::date AS dt
      ),
      working_days AS (
        SELECT dt
        FROM session_dates
        WHERE EXTRACT(DOW FROM dt) != 0  -- Exclude Sundays
          AND NOT EXISTS (
            SELECT 1
            FROM school_calenders sa
            WHERE dt BETWEEN sa.start_date AND sa.end_date
          )
      ),
      students AS (
        SELECT
          pt.id AS p_id,
       UPPER(
  CONCAT(
    REPLACE(
      REPLACE(
        REPLACE(LOWER(pt.class_name), 'science', 'SCI.'),
        'commerce', 'COM.'
      ),
      'humanities', 'HUM.'
    ),
    ' / ',
    pt.section_name
  )
) AS class_section
        FROM promotion_tables pt
        WHERE pt.deleted = false
          AND pt.session = ?
          AND pt.status = 1
      ),
      attendance_data AS (
        SELECT
          wd.dt AS present_date,
          s.class_section,
          CASE WHEN att.id IS NOT NULL THEN 1 ELSE 0 END AS is_present
        FROM working_days wd
        CROSS JOIN students s
        LEFT JOIN m_attendances att
          ON att.p_id = s.p_id AND att.present_date = wd.dt
      ),
      monthly_summary AS (
        SELECT
          TO_CHAR(present_date, 'Mon-YYYY') AS month,
          class_section,
          ROUND(SUM(is_present) * 100.0 / NULLIF(COUNT(*), 0), 2) AS strength
        FROM attendance_data
        GROUP BY TO_CHAR(present_date, 'Mon-YYYY'), class_section
      )
      SELECT *
      FROM monthly_summary
      ORDER BY TO_DATE(month, 'Mon-YYYY'), class_section;
    `;

    const [results] = await new_conn.query(sql, {
      replacements: [start_date, end_date, session_year],
      logging: true,
    });

    return res.send({
      status: 1,
      rows: results,
      count: results.length,
    });

  } catch (error) {
    console.error("❌ Error in get_monthly_class_attendance:", error);
    return res.status(500).send({
      status: 0,
      message: "Internal server error",
    });
  }
};
const update_logout_time = async (new_conn, req, res) => {
  const LoginHistory = new_conn.define("login_history", loginHistoryModal);

  const { login_id } = req.body;
  const token = req.token;

  if (!token) {
    return res.status(401).json({ message: "Logout failed", error: "No token provided" });
  }
  try {
    if (!login_id) {
      return res.status(400).send({ status: 0, message: "Missing login_id" });
    }

    // Update logout time
    await LoginHistory.update(
      { logout_date_time: new Date() },
      { where: { id: login_id } }
    );
    res.cookie("token", null, { expires: new Date(Date.now()) });
    return res.send({ status: 1, message: "Logout time updated" });
  } catch (err) {
    console.error(err);
    return res.send({ status: 0, error: err.message });
  }
};
const get_all_login_history = async (new_conn, req, res) => {
  const LoginHistory = new_conn.define("login_history", loginHistoryModal);
  const Staff = new_conn.define("staff", staff_modal);

  // Define association if not globally defined
  LoginHistory.belongsTo(Staff, { foreignKey: "user_id" });

  try {
    const { start_date, end_date, query, pageIndex = 1, pageSize = 10 } = req.body;

    // --- Date Filter ---
    const formatDateRange = (dateStr) => {
      const onlyDate = dateStr?.slice(0, 10);
      return {
        start: `${onlyDate} 00:00:00`,
        end: `${onlyDate} 23:59:59`,
      };
    };

    const { start: formattedStart } = formatDateRange(start_date || moment().format("YYYY-MM-DD"));
    const { end: formattedEnd } = formatDateRange(end_date || moment().format("YYYY-MM-DD"));

    const dateFilter = {
      // login_date_time: {
      //   [Op.between]: [formattedStart, formattedEnd],
      // },
    };

    // --- Search Filter ---
    const searchFilter = query
      ? {
        [Op.or]: [
          { "$staff.name$": { [Op.like]: `%${query}%` } },
          { request_ip: { [Op.like]: `%${query}%` } },
          { platform: { [Op.like]: `%${query}%` } },
        ],
      }
      : null;

    const whereClause = searchFilter
      ? { [Op.and]: [dateFilter, searchFilter] }
      : dateFilter;

    // --- Pagination ---
    const offset = pageSize * pageIndex - pageSize;
    const modifications_query = pageSize > 0 ? { limit: pageSize, offset: offset || 0 } : {};

    // --- Query ---
    const result = await LoginHistory.findAndCountAll({
      where: whereClause,
      attributes: {
        exclude: ["updatedAt", "user_id"], // keep createdAt for sorting
      },
      include: [
        {
          model: Staff,
          attributes: ["id", "name"],
        },
      ],
      order: [["login_date_time", "DESC"]],
      ...modifications_query,
    });

    res.send({
      status: 1,
      data: result.rows,
      count: result.count ?? result.rows.length,
    });
  } catch (err) {
    console.error("Fetch Error:", err);
    res.send({ status: 0, error: "Failed to fetch login history." });
  }
};




const get_student_report_card = async (new_conn, req, res) => {
  try {
    const { session_data, s_reg_no } = req.body;

    if (!session_data) {
      return res.status(400).send({
        status: 0,
        message: "Missing session data.",
      });
    }

    if (!Array.isArray(s_reg_no) || s_reg_no.length == 0) {
      return res.status(400).send({
        status: 0,
        message: "Missing or invalid s_reg_no array.",
      });
    }

    const { session_year } = session_data;

    // const sql = `
    //   SELECT 
    //     e.id as exam_id,
    //     st.name,
    //     concat(pt.class_name,'-',pt.section_name) as class_name,
    //     e.exam_name,
    //     sbm.subject,
    //     stm.obtained_marks,
    //     es.min_marks, 
    //     es.max_marks,
    //     st.father_name,
    //     st.mother_name,
    //     st.dob,
    //     st.profile_pic,
    //     st.st_id,
    //     st.scholar_no,
    //     CASE e.exam_term
    //         WHEN 1 THEN 'Term-1'
    //         WHEN 2 THEN 'Term-2'
    //         WHEN 3 THEN 'Term-3'
    //         ELSE CONCAT('Term-', e.exam_term)
    //     END AS exam_term
    //   FROM m_subject_tables sbm
    //   LEFT JOIN student_marks stm ON sbm.id = stm.subject_id
    //   INNER JOIN exam_schedules es ON stm.exam_schedule_id = es.id
    //   INNER JOIN exams e ON es.exam_id = e.id
    //   INNER JOIN promotion_tables pt ON pt.id = stm.promotion_id
    //   INNER JOIN students st ON st.id = pt.s_reg_no
    //   WHERE st.id IN (:s_reg_no)
    //     AND pt.session = :session_year
    //   ORDER BY e.exam_serial, sbm.subject
    // `;
    const sql = `SELECT 
    e.id AS exam_id,
    st.name,
    CONCAT(pt.class_name,'-',pt.section_name) AS class_name,
    e.exam_name,
    sbm.subject,
    COALESCE(stm.obtained_marks, -1) AS obtained_marks, -- -1 if not entered
    es.min_marks,
    es.max_marks,
    st.father_name,
    st.mother_name,
    st.dob,
    st.profile_pic,
    st.st_id,
    st.scholar_no,
    CASE e.exam_term
        WHEN 1 THEN 'Term-1'
        WHEN 2 THEN 'Term-2'
        WHEN 3 THEN 'Term-3'
        ELSE CONCAT('Term-', e.exam_term)
    END AS exam_term
FROM promotion_tables pt
INNER JOIN students st 
    ON st.id = pt.s_reg_no
INNER JOIN exam_schedules es 
    ON es.class_id = pt.class_id
    --AND es.section_id = pt.section_id  -- optional: if needed to filter by section
    --AND es.session = pt.session        -- optional: if schedules tied to session
INNER JOIN m_subject_tables sbm 
    ON sbm.id = es.subject_id
INNER JOIN exams e 
    ON e.id = es.exam_id
LEFT JOIN student_marks stm 
    ON stm.exam_schedule_id = es.id
    AND stm.subject_id = sbm.id
    AND stm.promotion_id = pt.id
WHERE st.id IN (:s_reg_no)
  AND pt.session = :session_year
ORDER BY e.exam_term, e.exam_serial, sbm.subject;
`

    const [results] = await new_conn.query(sql, {
      replacements: {
        s_reg_no,        // array of student ids
        session_year,
      },
      logging: true,
    });

    return res.send({
      status: 1,
      rows: results,
      count: results.length,
    });

  } catch (error) {
    console.error("❌ Error in get_student_report_card:", error);
    return res.status(500).send({
      status: 0,
      message: "Internal server error",
    });
  }
};

module.exports = {
  uploadLedgerImage,
  get_desgination_data,
  get_student_report_card,
  get_all_login_history,
  update_logout_time,
  upload_st_marks_func,
  get_monthly_class_attendance,
  reset_admin_password,
  send_admin_otp_func,
  send_admin_password_func,
  school_details_app,
  student_wise_attendence,
  class_wise_attendence,
  staff_wise_attendence,
  get_all_subjects_table,
  getBusWiseTransportReport,
  insert_assignment_submission_func,
  update_visitor_out_time,
  staff_login_func,
  insert_visitor_func,
  get_all_visitors_func,
  profit_loss_func,
  Estimated_Collection_func,
  Subject_Fee_Collection_Report_func,
  get_data_test_func,
  updateFeeDueRecordsFunc,
  storeAllStudentsFeeDueMonthWiseFunc,
  createLedgerEntry,
  getAllLedgerEntries,
  updateLedgerEntry,
  deleteLedgerEntry,
  createPayheadfunc,
  updatePayheadfunc,
  deletePayheadfunc,
  getAllPayheadsfunc,
  add_fee_due_monthWise_func,
  getStudentDetailedInfoById,
  create_master_school_activity_func,
  get_master_school_activity_func,
  update_staff_academic_details_func,
  edit_subject_func,
  delete_subject_func,
  get_master_subject_func,
  add_subject_func,
  get_all_subjects_func,
  add_system_role_func,
  getProspectusFollowupFunc,
  insertProspectusFollowupFunc,
  updateAdmissionTakenFunc,
  deleteUserAccessRolesFunc,
  get_staff_list_roles_func,
  getSystemUserMenuFunc,
  create_system_role_func,
  get_system_role_list_func,
  getUserResultFunc,
  saveAnswerFunc,
  getQuizDataBySessionFunc,
  create_allot_exam_func,
  get_assigned_user_role_func,
  getUserMenuFunc,
  getStudentTransportDetailsFunc,
  get_user_role_func,
  create_user_role_func,
  staff_search_func,
  get_menus_func,
  delete_m_questions_func,
  update_m_questions_func,
  update_driver_location_func,
  get_m_questions_func,
  send_driver_otp_func,
  update_driver_password_func,
  create_m_questions_func,
  reset_driver_password_func,
  driver_login_func,
  updateOrCreateDriverLocation,
  cancel_prospectus_func,
  get_login_landing_func,
  get_fee_header_prospectus,
  update_fee_header_prospectus,
  get_fee_setting_func,
  add_fee_setting_func,
  getDesignationAndSchoolPrefix,
  send_birthday_wish_func,
  get_staff_and_feedback_info,
  update_website_visibility_func,
  updateDesignationFunc,
  update_facility_media_func,
  updateAnnouncementStatus,
  updateAnnouncement,
  deleteAnnouncement,
  deleteBannersFunc,
  deleteExamValuesFunc,
  update_exam_status,
  getStudentsAndFeedback,
  getCancelledTransactions,
  get_event_and_staff_info,
  get_gallery_and_facilities_info,
  get_academic_and_news_info,
  getAllAnnouncements,
  addAnnouncement,
  get_school_info,
  insertSubscriberfunc,
  getSubscribersfunc,
  insert_school_details_functions,
  update_school_details_func,
  get_schools_func,
  update_school_contacts_func,
  update_school_settings_func,
  get_school_details_func,
  register_student_func,
  create_fee_profile_func,
  insert_fee_installments_func,
  update_student_contact_details_func,
  update_student_address_details_func,
  insert_student_documents,
  update_student_personal_details,
  get_students_func,
  getStudentsWithBirthdayToday_func,
  createParentFeedbackfunc,
  createClass_func,
  get_classes_func,
  delete_classes_func,
  create_subjects_func,
  create_chapters_func,
  create_chapter_topics_func,
  get_subjects_func,
  update_subjects_func,
  delete_chapter_topics_func,
  delete_chapters_func,
  update_chapters_func,
  update_chapter_topics_func,
  delete_subjects_func,
  create_fee_header_func,
  get_fee_header_func,
  delete_fee_header_func,
  update_fee_header_func,
  student_subjects_func,
  insert_student_fee_exemption_func,
  get_student_details_func,
  create_pickups_func,
  create_transports_func,
  get_pickups_func,
  create_routes_func,
  get_transports_func,
  get_routes_func,
  get_student_docs_func,
  delete_student_func,
  get_fee_profile_func,
  update_fee_profile_func,
  delete_fee_profile_func,
  update_fee_installments_func,
  get_fee_installments_func,
  delete_fee_installments_func,
  get_fee_installment_count_func,
  school_login_func,
  get_login_data_func,
  update_class_func,
  get_student_subjects_func,
  get_st_pickups_func,
  get_st_vehicles_func,
  create_student_transport_func,
  get_student_transport_details_func,
  create_st_paid_subjects_func,
  remove_st_paid_subjects_func,
  get_paid_student_subjects_func,
  get_st_paid_exemptions_func,
  delete_student_fee_exemption_func,
  update_student_transport_func,
  delete_student_transport_func,
  get_count_installment_no_func,
  get_student_fee_history_func,
  get_student_profile_func,
  add_fine_func,
  update_fine_func,
  get_fee_structure_func,
  add_late_fee_fine_func,
  update_late_fee_fine_func,
  add_other_fine_func,
  update_other_fine_func,
  get_late_fee_fine_func,
  get_other_fine_func,
  get_st_exemptions_func,
  save_fee_profile_func,
  get_first_installment_month_func,
  add_new_session_func,
  copy_fee_data_func,
  get_promotion_list_func,
  get_demotion_list_func,
  promote_student_func,
  demote_student_func,
  create_school_activity_func,
  delete_school_activity_func,
  get_school_activity_func,
  create_event_gallery_func,
  delete_event_gallery_func,
  delete_event_media_func,
  upload_assignment_documents_func,
  create_assignments_func,
  update_assignments_func,
  delete_assignments_func,
  delete_docs_func,
  get_assignments_func,
  get_st_assignments_func,
  add_new_media_func,
  update_event_gallery_func,
  get_event_gallery_func,
  upload_gallery_pics_func,
  update_school_activity_func,
  staff_registration_func,
  staff_contacts_func,
  staff_info_update_func,
  staff_documents_func,
  get_staff_list_func,
  get_staff_documents_func,
  delete_staff_func,
  get_leave_reqs_func,
  leave_action_func,
  create_m_boards_func,
  delete_m_boards_func,
  update_m_boards_func,
  get_m_boards_func,
  create_m_classes_func,
  delete_m_classes_func,
  update_m_classes_func,
  get_m_classes_func,
  save_all_classes_func,
  create_m_subjects_func,
  get_m_subjects_func,
  update_m_subjects_func,
  delete_m_subjects_func,
  create_m_chapters_func,
  update_m_chapters_func,
  get_m_chapters_func,
  delete_m_chapters_func,
  create_m_topics_func,
  get_m_topics_func,
  update_m_topics_func,
  delete_m_topics_func,
  create_exam_func,
  update_exam_func,
  delete_exam_func,
  get_exam_func,
  create_time_table_func,
  update_time_table_func,
  delete_time_table_func,
  get_time_table_func,
  get_school_schedule_func,
  create_teacher_subject_func,
  update_teacher_subject_func,
  get_teacher_subject_func,
  delete_teacher_subject_func,
  submit_teacher_subject_values_func,
  submit_exams_values_func,
  submit_exam_schedule_values_func,
  get_exam_schedule_func,
  get_st_marks_func,
  submit_st_marks_func,
  get_exams_and_schedule_func,
  get_exam_subjects_func,
  import_subject_from_board_func,
  import_classes_from_board_func,
  staff_bank_details_func,
  get_drivers_and_conductors_func,
  update_pickups_func,
  delete_pickups_func,
  update_transports_func,
  delete_transports_func,
  update_routes_func,
  delete_routes_func,
  get_school_contacts_func,
  update_school_schedule_func,
  get_class_students_func,
  get_staff_attendance_func,
  submit_attendance_values_func,
  submit_staff_attendance_values_func,

  create_notification_template_func,
  update_notification_template_func,
  get_notification_template_func,
  delete_notification_template_func,
  send_admin_notifications_func,
  get_st_list_func,
  get_staff_options_func,
  get_sent_notifications_func,
  get_subject_teacher_func,
  get_class_wise_fees_func,
  daily_fee_collection_func,
  get_balance_fee_func,
  get_fee_chart_report_func,
  get_st_marks_report_func,
  get_st_class_test_report_func,
  get_subject_names_func,
  get_annual_consolidated_report_func,
  get_exam_marks_report_func,
  get_class_exams_func,
  create_event_gallery_data_func,
  import_school_students_func,
  get_school_installment_count_func,
  create_houses_func,
  update_houses_func,
  delete_houses_func,
  get_houses_func,
  get_student_table_details_func,
  get_st_school_form_data_func,
  get_staff_details_func,
  get_staff_school_form_data_func,
  update_assignment_docs_func,
  get_recipt_details_func,
  get_multiple_classes_fee_profile_func,
  create_prospectus_func,
  update_prospectus_func,
  get_prospectus_func,
  delete_prospectus_func,
  get_prospectus_details_func,
  get_class_header_names_func,
  insert_marks_weightage_func,
  update_marks_weightage_func,
  get_marks_weightage_func,
  delete_marks_weightage_func,
  get_fee_installment_options_func,
  get_st_transport_report_func,
  get_st_subject_report_func,
  save_school_json_func,
  upd_student_status_func,
  delete_databases_func,
  get_st_annual_marks_func,
  create_m_prospectus_func,
  update_m_prospectus_func,
  delete_m_prospectus_func,
  get_m_prospectus_func,
  check_weightage_of_class_func,
  insert_banners_func,
  get_school_banners_func,
  insert_school_bio_func,
  get_school_bio_func,
  get_school_contact_options_func,
  insert_management_message_func,
  delete_management_message_func,
  insert_news_func,
  update_news_func,
  get_news_func,
  delete_news_func,
  insert_facilities_func,
  update_facilities_func,
  get_facilities_func,
  delete_facilities_func,
  submit_social_links_func,
  get_social_links_func,
  submit_locations_func,
  get_locations_func,
  insert_academics_func,
  update_academics_func,
  get_academics_func,
  delete_academics_func,
  web_configuration_func,
  get_web_configuration_func,
  delete_whole_st_data_func,
  getParentFeedbackfunc,
  createnewDesignationfunc,
  getDesignationfunc,
  insertexemptoptionfunc,
  getexemptoptionptfunc,
  updateExemptedReason,
  deleteexemptoptionfunc,
  get_alloted_schedule_func,
  getStudentTransactionByPID,
  inserSchoolContact,
  update_facilitiesstatus_func,
  update_social_link_status_func,
  updatestatus_academics_func,
  update_news_status_func,
  get_schools_masterDesig_func,
  update_event_gallery_status_func,
  //----------------------Student APIs-------------------------//
  student_login_func,
  reset_student_password,
  create_st_leaves_func,
  get_st_leaves_func,
  like_media_func,
  remove_liked_media_func,
  get_st_time_table_func,
  get_st_teachers_func,
  get_st_attendance_func,
  get_st_exams_func,
  get_st_marks_app_func,
  get_st_school_details_func,
  update_st_fcm_id_func,
  get_st_notifications_func,
  add_event_participants_func,
  remove_event_participants_func,
  fee_exemption_student_list_func,
  Fee_Balance_Report_func,
  Rebate_Report_Func,
  Exemption_Report_func,
  Transport_Fee_Collection_Report_func,
  get_event_details_func,
  Transport_Opted_Student_Listfunc,
  get_m_school_details_func,
  insertSchoolPrefix,
  getSchoolPrefix,
  createEnquiry,
  send_student_otp_func,
  update_student_password_func,
  get_students_table_list_func
};
