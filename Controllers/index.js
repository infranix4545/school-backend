const Razorpay = require("razorpay");
const razorpay = new Razorpay({
  key_id: "rzp_test_6gT2vefDQ9P6qA",
  key_secret: "HlzLgg9gEIngJRT1hZcepi6I",
});
const { Op, Sequelize } = require("sequelize");
const Modal = require("../Modals");
// const Schema = require('../Modals/Schema');
const connection = require("../Utilities/database_connection");
const new_conn = require("../db_config");
const generatePassword = require("../Utilities/Generate_password");
const makeOTP = require("../Utilities/Make_otp");
const bcrypt = require("bcrypt");
const db_connect = require("../Utilities/Db_connect");
const { school_modal } = require("../Modals/school_data_schema");
const { sync_db, table_array } = require("../Utilities/Sync_db");

const multer = require("multer");

const fs = require("fs");
const path = require("path");
const {
  insert_school_details_functions,
  update_school_details_func,
  update_school_contacts_func,
  update_school_settings_func,
  get_schools_func,
  get_school_details_func,
  register_student_func,
  create_fee_profile_func,
  insert_fee_installments_func,
  update_student_contact_details_func,
  update_student_address_details_func,
  insert_student_documents,
  update_student_personal_details,
  get_students_func,
  createClass_func,
  get_classes_func,
  delete_classes_func,
  create_subjects_func,
  create_chapters_func,
  create_chapter_topics_func,
  get_subjects_func,
  update_subjects_func,
  delete_subjects_func,
  update_chapters_func,
  delete_chapters_func,
  update_chapter_topics_func,
  delete_chapter_topics_func,
  create_fee_header_func,
  get_fee_header_func,
  update_fee_header_func,
  delete_fee_header_func,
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
  get_staff_attendance_func,
  delete_fee_profile_func,
  update_fee_installments_func,
  get_fee_installments_func,
  get_fee_installment_count_func,
  delete_fee_installments_func,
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
  get_late_fee_fine_func,
  get_all_fines_func,
  add_other_fine_func,
  update_other_fine_func,
  get_other_fine_func,
  get_st_exemptions_func,
  save_fee_profile_func,
  get_first_installment_month_func,
  student_login_func,
  add_new_session_func,
  copy_fee_data_func,
  get_promotion_list_func,
  get_demotion_list_func,
  promote_student_func,
  demote_student_func,
  create_st_leaves_func,
  get_st_leaves_func,
  create_school_activity_func,
  get_school_activity_func,
  delete_school_activity_func,
  create_event_gallery_func,
  delete_event_gallery_func,
  delete_event_media_func,
  upload_assignment_documents_func,
  get_st_assignments_func,
  create_assignments_func,
  update_assignments_func,
  delete_assignments_func,
  delete_docs_func,
  get_assignments_func,
  add_new_media_func,
  update_event_gallery_func,
  get_event_gallery_func,
  upload_gallery_pics_func,
  like_media_func,
  remove_liked_media_func,
  update_school_activity_func,
  staff_registration_func,
  staff_info_update_func,
  staff_contacts_func,
  staff_documents_func,
  get_staff_list_func,
  get_staff_documents_func,
  delete_staff_func,
  leave_action_func,
  get_leave_reqs_func,
  create_m_boards_func,
  delete_m_boards_func,
  update_m_boards_func,
  get_m_boards_func,
  create_m_classes_func,
  delete_m_classes_func,
  update_m_classes_func,
  get_m_classes_func,
  create_m_subjects_func,
  get_m_subjects_func,
  update_m_subjects_func,
  delete_m_subjects_func,
  create_m_chapters_func,
  get_m_chapters_func,
  update_m_chapters_func,
  delete_m_chapters_func,
  create_m_topics_func,
  get_m_topics_func,
  update_m_topics_func,
  delete_m_topics_func,
  create_exam_func,
  update_exam_func,
  get_exam_func,
  delete_exam_func,
  save_all_classes_func,
  create_time_table_func,
  update_time_table_func,
  delete_time_table_func,
  get_time_table_func,
  get_school_schedule_func,
  get_st_time_table_func,
  create_teacher_subject_func,
  get_teacher_subject_func,
  update_teacher_subject_func,
  delete_teacher_subject_func,
  submit_teacher_subject_values_func,
  submit_exams_values_func,
  get_exam_schedule_func,
  submit_exam_schedule_values_func,
  submit_st_marks_func,
  get_st_marks_func,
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
  get_st_teachers_func,
  get_class_students_func,
  submit_attendance_values_func,
  submit_staff_attendance_values_func,
  get_st_attendance_func,
  get_st_exams_func,
  get_st_marks_app_func,
  get_st_school_details_func,
  create_notification_template_func,
  update_notification_template_func,
  get_notification_template_func,
  delete_notification_template_func,
  update_st_fcm_id_func,
  send_admin_notifications_func,
  get_st_notifications_func,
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
  add_event_participants_func,
  remove_event_participants_func,
  get_event_details_func,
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
  delete_m_prospectus_func,
  update_m_prospectus_func,
  create_m_prospectus_func,
  get_m_prospectus_func,
  check_weightage_of_class_func,
  insert_banners_func,
  get_school_banners_func,
  insert_school_bio_func,
  get_school_bio_func,
  get_school_contact_options_func,
  insert_management_message_func,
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
  getStudentsWithBirthdayToday_func,
  createParentFeedbackfunc,
  getParentFeedbackfunc,
  insertSubscriberfunc,
  getSubscribersfunc,
  createnewDesignationfunc,
  getDesignationfunc,
  fee_exemption_student_list_func,
  Transport_Opted_Student_Listfunc,
  Fee_Balance_Report_func,
  Rebate_Report_Func,
  Exemption_Report_func,
  Transport_Fee_Collection_Report_func,
  get_m_school_details_func,
  insertSchoolPrefix,
  getSchoolPrefix,
  insertexemptoptionfunc,
  getexemptoptionptfunc,
  updateExemptedReason,
  deleteexemptoptionfunc,
  createEnquiry,
  get_alloted_schedule_func,
  getStudentTransactionByPID,
  inserSchoolContact,
  update_facilitiesstatus_func,
  update_social_link_status_func,
  updatestatus_academics_func,
  update_news_status_func,
  get_schools_masterDesig_func,
  reset_student_password,
  update_event_gallery_status_func,
  send_student_otp_func,
  update_student_password_func,
  get_school_info,
  addAnnouncement,
  getAllAnnouncements,
  get_academic_and_news_info,
  get_gallery_and_facilities_info,
  get_event_and_staff_info,
  getCancelledTransactions,
  getStudentsAndFeedback,
  update_exam_status,
  deleteExamValuesFunc,
  deleteBannersFunc,
  deleteAnnouncement,
  updateAnnouncement,
  updateAnnouncementStatus,
  update_facility_media_func,
  updateDesignationFunc,
  update_website_visibility_func,
  get_staff_and_feedback_info,
  send_birthday_wish_func,
  getDesignationAndSchoolPrefix,
  add_fee_setting_func,
  get_fee_setting_func,
  update_fee_header_prospectus,
  get_fee_header_prospectus,
  get_login_landing_func,
  cancel_prospectus_func,
  updateOrCreateDriverLocation,
  driver_login_func,
  reset_driver_password_func,
  create_m_questions_func,
  send_driver_otp_func,
  update_driver_password_func,
  get_m_questions_func,
  update_driver_location_func,
  update_m_questions_func,
  delete_m_questions_func,
  get_menus_func,
  staff_search_func,
  create_user_role_func,
  get_user_role_func,
  getStudentTransportDetailsFunc,
  getUserMenuFunc,
  get_assigned_user_role_func,
  create_allot_exam_func,
  getQuizDataBySessionFunc,
  saveAnswerFunc,
  getUserResultFunc,
  get_system_role_list_func,
  create_system_role_func,
  getSystemUserMenuFunc,
  get_staff_list_roles_func,
  deleteUserAccessRolesFunc,
  updateAdmissionTakenFunc,
  insertProspectusFollowupFunc,
  getProspectusFollowupFunc,
  add_system_role_func,
  get_students_table_list_func,
  get_all_subjects_func,
  add_subject_func,
  get_master_subject_func,
  delete_subject_func,
  edit_subject_func,
  update_staff_academic_details_func,
  get_master_school_activity_func,
  create_master_school_activity_func,
  getStudentDetailedInfoById,
  add_fee_due_monthWise_func,
  updatePayheadfunc,
  createPayheadfunc,
  deletePayheadfunc,
  getAllPayheadsfunc,
  createLedgerEntry,
  updateLedgerEntry,
  getAllLedgerEntries,
  deleteLedgerEntry,
  storeAllStudentsFeeDueMonthWiseFunc,
  updateFeeDueRecordsFunc,
  get_data_test_func,
  Subject_Fee_Collection_Report_func,
  Estimated_Collection_func,
  profit_loss_func,
  insert_visitor_func,
  get_all_visitors_func,
  staff_login_func,
  update_visitor_out_time,
  getBusWiseTransportReport,
  get_all_subjects_table,
  class_wise_attendence,
  staff_wise_attendence,
  student_wise_attendence,
  school_details_app,
  send_admin_otp_func,
  send_admin_password_func,

  reset_admin_password,
  get_monthly_class_attendance,
  upload_st_marks_func,
  update_logout_time,
  get_all_login_history,
  get_student_report_card,
  get_desgination_data,
  uploadLedgerImage,
  delete_management_message_func,
} = require("./Queries");
const { shifts_modal } = require("../Modals/school_shifts");
const { school_contacts_modal } = require("../Modals/school_contact_schema");
const e = require("cors");
const db_conn_name = require("../Utilities/DB_Name");
const { create_folder } = require("../Utilities/Create_folder");
const {
  transaction_detail_modal,
} = require("../Modals/transaction_detail_schema");
const {
  paid_student_installments_modal,
} = require("../Modals/paid_student_installments");
const { transaction_modal } = require("../Modals/transaction_table");
const client = require("../db_config");
const { createNumber } = require("../Utilities/Create_num_suffix");
const AdmZip = require("adm-zip");
const { log } = require("console");
const { m_designation } = require("../Modals/m_designation");
const {
  m_school_details,
  m_school_modal_details,
} = require("../Modals/m_school_details");
const { decryptData, sendPushNotification, logErrorToFile } = require("../Utilities/commonfunction");
const { fee_due_month_wise_modal } = require("../Modals/fee_due_month_wise");
const { messaging } = require("../Utilities/firebase");

//---------------------------------------Admin APIs-----------------------------------------//

const school_login = (req, res) => {
  school_login_func(req, res);
};

const get_login_data = (req, res) => {
  get_login_data_func(req, res);
};

const school_registration = async (req, res) => {
  const {
    name,
    affiliation_no,
    email,
    phone,
    website,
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
    login_image,
    admin_url,
    board_name,
  } = req.body;
  const logo_img_name = name.split(" ")[0] + "_logo" + makeOTP(6) + ".png";
  const cover_img_name = name.split(" ")[0] + "_cover" + makeOTP(6) + ".png";
  const login_img_name = name.split(" ")[0] + "_login" + makeOTP(6) + ".png";
  const lt = lat ? lat : 0;
  const lg = long ? long : 0;
  Modal.m_school_database
    .create({
      affiliation_no: affiliation_no > 0 ? parseInt(affiliation_no) : 0,
      name: name,
      password: "-",
      db_name: "",
      user_name: "-",
      website,
      board,
      short_name,
      branch_code,
      desc,
      address,
      state,
      city,
      lat: lt,
      long: lg,
      logo_name: logo_img_name,
      cover_name: cover_img_name,
      login_img: login_img_name,
      admin_url: admin_url,
      email,
      phone,
      board_name
    })
    .then((result) => {
      const db_name =
        short_name.split(" ")[0].toLowerCase() + result.dataValues.id;
      fs.mkdir("./Files/Schools/" + db_name, async (err) => {
        if (err) {
          if (err.code == "EEXIST") {
            console.error(`The folder '${db_name}' already exists.`);
          } else {
            console.error("Error creating folder:", err);
          }
        } else {
          try {
            // const jsonString = JSON.stringify(result.dataValues, null, 2);
            // const jsonData = {
            //   ...result.dataValues,
            //   transport_exempt: {
            //     exempt_month: "4,5",
            //   },
            //   rte: {
            //     amount: 500,
            //     fee_head: "-10",
            //     exemption: "0",
            //     fee_head_name: "Tuition Fee (RTE)",
            //   },
            // };
            // const jsonString = JSON.stringify(jsonData, null, 2);
            // if (jsonString) {
            //   fs.writeFile(
            //     "./Files/Schools/" + db_name + "/" + db_name + ".json",
            //     jsonString,
            //     "utf8",
            //     (err) => {
            //       if (err) {
            //         console.error("Error creating the file:", err);
            //       } else {
            //         console.log(
            //           `File '${db_name + ".json"
            //           }' created successfully in '${db_name}' folder.`
            //         );
            //       }
            //     }
            //   );
            // }
            const logo_path =
              "./Files/Schools/" + db_name + "/" + logo_img_name;
            fs.writeFile(
              logo_path,
              logo.split(",")[1],
              "base64",
              function (err) {
                if (err) {
                  console.log(err);
                }
              }
            );
            const cover_path =
              "./Files/Schools/" + db_name + "/" + cover_img_name;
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
            const login_path =
              "./Files/Schools/" + db_name + "/" + login_img_name;
            fs.writeFile(
              login_path,
              login_image?.split(",")[1],
              "base64",
              function (err) {
                if (err) {
                  console.log(err);
                }
              }
            );
            const folders_arr = [
              "./Files/Schools/" + db_name + "/Staff",
              // "./Files/Schools/" + db_name + "/Events",
              "./Files/Schools/" + db_name + "/Students",
              "./Files/Schools/" + db_name + "/Assignment_docs",
              // "./Files/Schools/" + db_name + "/Academics",
              // "./Files/Schools/" + db_name + "/Banners",
              // "./Files/Schools/" + db_name + "/Facilities",
              // "./Files/Schools/" + db_name + "/News",
              "./Files/Schools/" + db_name + "/Website",
            ];

            folders_arr.map((li) => {
              return create_folder(li);
            });
            const folders_arr_web = [
              `./Files/Schools/${db_name}/Website/News`,
              `./Files/Schools/${db_name}/Website/Facilities`,
              `./Files/Schools/${db_name}/Website/Banners`,
              `./Files/Schools/${db_name}/Website/Academics`,
              `./Files/Schools/${db_name}/Website/Events`,
            ];

            folders_arr_web.map((li) => {
              return create_folder(li);
            });

            await Modal.m_school_database.update(
              {
                db_name,
              },
              {
                where: {
                  id: result.dataValues.id,
                },
              }
            );

            res.send({
              data: result.dataValues,
              db_name,
              logo: logo_img_name,
              cover: cover_img_name,
              m_id: result.dataValues.id,
            });
          } catch (error) {
            console.log({ error });
          }
        }
      });
    })
    .catch((err) => {
      console.log(err);
    });
};

// const update_school_data = async (req, res) => {
//   const { reg_db_name, step, id, week_off_from, week_off_to, session_data } =
//     req.body;
//   if (step == 0) {
//     const { db_name } = session_data;
//     if (db_name != "admin") {
//       const new_conn = db_connect(db_name);
//       update_school_details_func(new_conn, req, res);
//     } else {
//       update_school_details_func("", req, res);
//     }
//     return
//   } else if (step == 1) {
//     update_school_contacts_func(req, res);
//     return
//   } else if (step == 2) {
//     const new_conn = db_connect(reg_db_name);
//     const shifts_table = new_conn.define("shifts_table", shifts_modal);
//     const school_details = new_conn.define(
//       "m_school_details",
//       m_school_modal_details
//     );
//     const existingRecord = await Modal.m_school_database.findOne({
//       where: {
//         deleted: false,
//         db_name: reg_db_name,
//       },
//     });
//     const {
//       affiliation_no: existingAffiliationNo,
//       name,
//       website,
//       board,
//       contact_person,
//       phone,
//       password,
//       short_name,
//       branch_code,
//       desc,
//       address,
//       state,
//       city,
//       lat,
//       long,
//       db_name,
//       logo_name,
//       cover_name,
//       email,
//       id,
//     } = existingRecord.dataValues;

//     // Validate that name is not null or undefined
//     if (!name) {
//       throw new Error("Name cannot be null or undefined");
//     }

//     const newRecord = await school_details.create({
//       m_school_id: id,
//       affiliation_no:
//         existingAffiliationNo > 0 ? parseInt(existingAffiliationNo) : 0,
//       name: name, // Ensure this is not null or undefined
//       password: password || "-", // Use a default value if password is not available
//       contact_person: contact_person || "-",
//       phone: phone || "0",
//       db_name: db_name || "-", // Use a default value if db_name is not available
//       user_name: "-", // Assuming user_name is not available in existingRecord
//       email: email,
//       website: website,
//       board: board,
//       short_name: short_name,
//       branch_code: branch_code,
//       desc: desc,
//       address: address,
//       state: state,
//       city: city,
//       lat: lat,
//       long: long,
//       logo_name: logo_name,
//       cover_name: cover_name,
//     });

//     update_school_settings_func(req, res, shifts_table);
//     return
//   }
// };
const update_school_data = async (req, res) => {
  try {
    const { reg_db_name, step, id, week_off_from, week_off_to, session_data } =
      req.body;

    if (step === 0) {
      const { db_name } = session_data;
      const new_conn = db_name !== "admin" ? db_connect(db_name) : null;
      await update_school_details_func(new_conn, req, res);
      return;
    }

    if (step === 1) {
      try {
        await update_school_contacts_func(req, res);
      } catch (error) {
        console.error("Error in update_school_contacts_func:", error);
        return res
          .status(500)
          .json({ error: "Failed to update school contacts" });
      }
      return;
    }

    if (step === 2) {
      const new_conn = db_connect(reg_db_name);
      const shifts_table = new_conn.define("shifts_table", shifts_modal);
      const school_details = new_conn.define(
        "m_school_details",
        m_school_modal_details
      );

      const existingRecord = await Modal.m_school_database.findOne({
        where: { deleted: false, db_name: reg_db_name },
      });

      if (!existingRecord) {
        return res.status(404).json({ error: "School record not found" });
      }

      const {
        affiliation_no: existingAffiliationNo,
        name,
        website,
        board,
        contact_person,
        phone,
        password,
        short_name,
        branch_code,
        desc,
        address,
        state,
        city,
        lat,
        long,
        db_name,
        logo_name,
        cover_name,
        email,
        id,
        board_name,
      } = existingRecord.dataValues;

      if (!name) {
        return res
          .status(400)
          .json({ error: "School name cannot be null or undefined" });
      }

      await school_details.create({
        m_school_id: id,
        affiliation_no:
          existingAffiliationNo > 0 ? parseInt(existingAffiliationNo) : 0,
        name,
        password: password || "-",
        contact_person: contact_person || "-",
        phone: phone || "0",
        db_name: db_name || "-",
        user_name: "-",
        email,
        website,
        board,
        short_name,
        branch_code,
        desc,
        address,
        state,
        city,
        lat,
        long,
        logo_name,
        cover_name,
        boardname: board_name
      });

      await update_school_settings_func(req, res, shifts_table, new_conn);
      return;
    }

    res.status(400).json({ error: "Invalid step value" });
  } catch (error) {
    console.error("Error in update_school_data:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const get_m_school = (req, res) => {
  get_schools_func(req, res);
};
const get_login_landing = (req, res) => {
  get_login_landing_func(req, res);
};
const get_m_school_designation = (req, res) => {
  get_schools_masterDesig_func(req, res);
};


const get_school_details = async (req, res) => {
  const { reg_db_name, id } = req.body;

  if (reg_db_name) {
    try {
      const new_conn = db_connect(reg_db_name);
      await get_school_details_func(req, res, new_conn);
    } catch (error) {


      try {
        const fallback_conn = db_connect("admin");
        await get_school_details_func(req, res, fallback_conn);
      } catch (fallbackError) {
        const school_data_response = await Modal.m_school_database.findAll({
          where: {
            id: id,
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
      }
    }

  } else {
    try {
      await get_school_details_func(req, res);
    } catch (err) {
      console.error("Error fetching school details without DB connection:", err);
      res.status(500).json({ error: "Internal server error." });
    }
  }
};

const delete_school = (req, res) => {
  const { ids, db_names } = req.body;
  const folderPath = "./Files/Schools/" + db_names[0];

  // Use path.resolve to get the absolute path of the folder
  // const absoluteFolderPath = path.resolve(folderPath);

  // Use fs.rmdir to remove the folder

  // ids.map((s_id) => {
  Modal.m_school_database
    .update(
      { deleted: true },
      {
        where: {
          id: ids[0],
        },
      }
    )
    .then(async (result) => {
      // const new_conn = await db_connect(db_names[0]);
      client.queryInterface
        .dropDatabase(db_names[0])
        .then(() => {
          console.log("Database dropped successfully.");
          fs.rmdir(folderPath, { recursive: true }, (err) => {
            if (err) {
              console.error("Error deleting folder:", err);
            } else {
              res.send(result);
              console.log("Folder deleted successfully.");
            }
          });
        })
        .catch((err) => {
          console.error("Error dropping database:", err);
        });
    })
    .catch((err) => {
      console.log(err);
    });
  // })
};

const upd_school_status = (req, res) => {
  const { id, status } = req.body;
  Modal.m_school_database
    .update(
      { status },
      {
        where: {
          id,
        },
      }
    )
    .then(async (result) => {
      res.send(result);
    })
    .catch((err) => {
      console.log(err);
    });
  // })
};

const upd_student_status = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  upd_student_status_func(new_conn, req, res);
};
const update_json_file = (req, res) => {
  const { session_data, transport_exempt, rte } = req.body;
  const { db_name } = session_data;

  const folderPath = "./Files/Schools/" + db_name + "/";
  const filePath = path.join(folderPath, db_name + ".json"); // Update with the path to your JSON file

  // Read the JSON file
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      return res
        .status(500)
        .json({ message: "Error reading file", error: err });
    }

    let jsonData;
    try {
      jsonData = JSON.parse(data);
    } catch (parseErr) {
      return res
        .status(500)
        .json({ message: "Error parsing JSON", error: parseErr });
    }

    // Add new objects to the JSON data
    jsonData.transport_exempt = transport_exempt;
    jsonData.rte = rte;

    // Write the updated JSON back to the file
    fs.writeFile(filePath, JSON.stringify(jsonData, null, 2), (writeErr) => {
      if (writeErr) {
        return res
          .status(500)
          .json({ message: "Error writing file", error: writeErr });
      }

      res.status(200).json({ message: "File updated successfully" });
    });
  });
};
const register_student = (req, res) => {
  // console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  register_student_func(new_conn, req, res);
};

const create_event_gallery_data = (req, res) => {
  // console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_event_gallery_data_func(new_conn, req, res);
};
const get_m_school_details_data = async (req, res) => {
  const { session_data, reg_db_name } = req.body;
  const { db_name } = session_data;
  let new_conn;
  try {
    new_conn = db_name == "admin" ? db_connect(reg_db_name) : db_connect(db_name);
    await get_m_school_details_func(new_conn, req, res);
  } catch (error) {
    console.log(error);
    try {
      new_conn = db_connect("admin");
      await get_m_school_details_func(new_conn, req, res);
    } catch (fallbackError) {
      console.error("Failed with fallback to admin DB:", fallbackError);
      res.status(500).json({ error: "Database connection failed (admin fallback also failed)." });
    }
  }
};

const import_school_students = (req, res) => {
  // console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  import_school_students_func(new_conn, req, res);
};

const get_school_installment_count = (req, res) => {
  // console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_school_installment_count_func(new_conn, req, res);
};

const create_houses = (req, res) => {
  // console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_houses_func(new_conn, req, res);
};

const update_houses = (req, res) => {
  // console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_houses_func(new_conn, req, res);
};

const delete_houses = (req, res) => {
  // console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_houses_func(new_conn, req, res);
};

const get_houses = (req, res) => {
  // console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_houses_func(new_conn, req, res);
};

const get_student_table_details = (req, res) => {
  // console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_student_table_details_func(new_conn, req, res);
};

const get_st_school_form_data = (req, res) => {
  // console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_school_form_data_func(new_conn, req, res);
};

const update_student_details = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  const { step } = req.body;
  if (step == 0) {
    update_student_personal_details(new_conn, req, res);
  } else if (step == 1) {
    update_student_contact_details_func(new_conn, req, res);
  } else if (step == 2) {
    update_student_address_details_func(new_conn, req, res);
  } else if (step == 3) {
    insert_student_documents(new_conn, req, res);
  }
};

const get_student_list = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_students_func(new_conn, req, res);
};


const add_fee_due_monthWise = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  add_fee_due_monthWise_func(new_conn, req, res);
};




const get_students_table_list = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_students_table_list_func(new_conn, req, res);
};
const getStudentDetailedInfoByIdFunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getStudentDetailedInfoById(new_conn, req, res);
};


const getStudentsWithBirthdayToday = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getStudentsWithBirthdayToday_func(new_conn, req, res);
};

const createParentFeedback = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  createParentFeedbackfunc(new_conn, req, res);
};
const getParentFeedback = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getParentFeedbackfunc(new_conn, req, res);
};
const createnewDesignation = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_name == "admin" ? db_name : db_connect(db_name);
  createnewDesignationfunc(new_conn, req, res);
};
const createnewSubject = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_name == "admin" ? db_name : db_connect(db_name);
  add_subject_func(new_conn, req, res);
};

const editSubject = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_name == "admin" ? db_name : db_connect(db_name);
  edit_subject_func(new_conn, req, res);
};

const deleteSubject = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_name == "admin" ? db_name : db_connect(db_name);
  delete_subject_func(new_conn, req, res);
};
const updateDesignation = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_name == "admin" ? db_name : db_connect(db_name);
  updateDesignationFunc(new_conn, req, res);
};

const getDesignation = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_name != "admin" ? db_connect(db_name) : db_name;
  getDesignationfunc(new_conn, req, res);
};

const get_student_docs = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_student_docs_func(new_conn, req, res);
};

const get_student_details = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_student_details_func(new_conn, req, res);
};

const delete_students = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_student_func(new_conn, req, res);
};

const createClass = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  createClass_func(new_conn, req, res);
};

const update_class = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_class_func(new_conn, req, res);
};

const create_fee_header = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_fee_header_func(new_conn, req, res);
};

const get_fee_header = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_fee_header_func(new_conn, req, res);
};
const update_fee_header_prospectus_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_fee_header_prospectus(new_conn, req, res);
};
const get_fee_header_prospectus_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_fee_header_prospectus(new_conn, req, res);
};
const delete_exemption_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  deleteexemptoptionfunc(new_conn, req, res);
};

const update_fee_header = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_fee_header_func(new_conn, req, res);
};

const delete_fee_header = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_fee_header_func(new_conn, req, res);
};

const create_fee_profile = (req, res) => {
  // const {db_name} = req.body;
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_fee_profile_func(new_conn, req, res);
};

const update_fee_profile = (req, res) => {
  // const {db_name} = req.body;
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_fee_profile_func(new_conn, req, res);
};

const get_fee_profile = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_fee_profile_func(new_conn, req, res);
};

const delete_fee_profile = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_fee_profile_func(new_conn, req, res);
};

const insert_fee_installments = (req, res) => {
  // const {db_name} = req.body;
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  insert_fee_installments_func(new_conn, req, res);
};

const update_fee_installments = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_fee_installments_func(new_conn, req, res);
};

const get_fee_installments = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_fee_installments_func(new_conn, req, res);
};

const get_fee_installment_count = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_fee_installment_count_func(new_conn, req, res);
};

const delete_fee_installments = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_fee_installments_func(new_conn, req, res);
};

const get_classes = (req, res) => {
  const { session_data, db_name_1 } = req.body;
  const { db_name } = session_data;
  //db_name_1
  const new_conn = db_connect(db_name_1 || db_name);
  get_classes_func(new_conn, req, res);
};

const delete_class = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_classes_func(new_conn, req, res);
};

const create_subject = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_subjects_func(new_conn, req, res);
};

const update_subject = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_subjects_func(new_conn, req, res);
};

const delete_subject = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_subjects_func(new_conn, req, res);
};

const create_chapter = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_chapters_func(new_conn, req, res);
};

const update_chapter = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_chapters_func(new_conn, req, res);
};

const delete_chapter = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_chapters_func(new_conn, req, res);
};

const create_topics = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_chapter_topics_func(new_conn, req, res);
};

const update_topic = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_chapter_topics_func(new_conn, req, res);
};

const delete_topic = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_chapter_topics_func(new_conn, req, res);
};

const get_subjects = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_subjects_func(new_conn, req, res);
};
const get_all_subjects = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_all_subjects_func(new_conn, req, res);
};




const student_settings = (req, res) => {
  const { tab } = req.body;
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  if (tab == "tab1") {
    student_subjects_func(new_conn, req, res);
  } else if (tab == "tab2") {
    return res.send({ status: 0 });
  } else {
    insert_student_fee_exemption_func(new_conn, req, res);
  }
};

const insert_student_fee_exemption = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  insert_student_fee_exemption_func(new_conn, req, res);
};

const create_pickups = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_pickups_func(new_conn, req, res);
};

const get_pickups = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_pickups_func(new_conn, req, res);
};

const create_transports = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_transports_func(new_conn, req, res);
};

const get_transports = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_transports_func(new_conn, req, res);
};

const create_routes = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_routes_func(new_conn, req, res);
};

const get_routes = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_routes_func(new_conn, req, res);
};

const get_student_subjects = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_student_subjects_func(new_conn, req, res);
};

const get_st_pickups = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_pickups_func(new_conn, req, res);
};

const get_st_transports = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_vehicles_func(new_conn, req, res);
};

const create_st_transports = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_student_transport_func(new_conn, req, res);
};

const get_student_transport_details = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_student_transport_details_func(new_conn, req, res);
};

const create_st_paid_subjects = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_st_paid_subjects_func(new_conn, req, res);
};

const remove_st_paid_subjects = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  remove_st_paid_subjects_func(new_conn, req, res);
};

const get_paid_student_subjects = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_paid_student_subjects_func(new_conn, req, res);
};

const get_st_paid_exemptions = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_paid_exemptions_func(new_conn, req, res);
};

const del_st_paid_exemptions = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_student_fee_exemption_func(new_conn, req, res);
};

const update_student_transport = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_student_transport_func(new_conn, req, res);
};

const delete_student_transport = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_student_transport_func(new_conn, req, res);
};

const get_student_fee_history = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_student_fee_history_func(new_conn, req, res);
};

const get_student_profile = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  // console.log(req.body);
  const new_conn = db_connect(db_name);
  get_student_profile_func(new_conn, req, res);
};

const create_m_boards = (req, res) => {
  create_m_boards_func(req, res);
};

const delete_m_boards = (req, res) => {
  delete_m_boards_func(req, res);
};

const update_m_boards = (req, res) => {
  update_m_boards_func(req, res);
};

const get_m_boards = (req, res) => {
  get_m_boards_func(req, res);
};

const create_m_classes = (req, res) => {
  create_m_classes_func(req, res);
};

const delete_m_classes = (req, res) => {
  delete_m_classes_func(req, res);
};

const update_m_classes = (req, res) => {
  update_m_classes_func(req, res);
};

const save_all_classes = (req, res) => {
  save_all_classes_func(req, res);
};

const get_m_classes = (req, res) => {
  get_m_classes_func(req, res);
};

const create_m_subjects = (req, res) => {
  create_m_subjects_func(req, res);
};

const get_m_subjects = (req, res) => {
  get_m_subjects_func(req, res);
};

const update_m_subjects = (req, res) => {
  update_m_subjects_func(req, res);
};

const delete_m_subjects = (req, res) => {
  delete_m_subjects_func(req, res);
};

const create_m_chapters = (req, res) => {
  create_m_chapters_func(req, res);
};

const update_m_chapters = (req, res) => {
  update_m_chapters_func(req, res);
};

const get_m_chapters = (req, res) => {
  get_m_chapters_func(req, res);
};

const delete_m_chapters = (req, res) => {
  delete_m_chapters_func(req, res);
};

const create_m_topics = (req, res) => {
  create_m_topics_func(req, res);
};

const get_m_topics = (req, res) => {
  get_m_topics_func(req, res);
};

const update_m_topics = (req, res) => {
  update_m_topics_func(req, res);
};

const delete_m_topics = (req, res) => {
  delete_m_topics_func(req, res);
};

const create_exam = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_exam_func(new_conn, req, res);
};

const update_exam = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_exam_func(new_conn, req, res);
};

const get_exam = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_exam_func(new_conn, req, res);
};

const delete_exam = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_exam_func(new_conn, req, res);
};

const create_time_table = (req, res) => {
  // console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_time_table_func(new_conn, req, res);
};

const update_time_table = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_time_table_func(new_conn, req, res);
};

const delete_time_table = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_time_table_func(new_conn, req, res);
};

const get_time_table = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_time_table_func(new_conn, req, res);
};

const get_school_schedule = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_school_schedule_func(new_conn, req, res);
};

//----------------------------Get fee Data dummy--------------------//

const get_fee_dummy_data = (req, res) => {
  const paid_stu_installments = Modal.paid_student_installments;
  const promotion_schema = Modal.promotion_schema;
  promotion_schema.hasMany(paid_stu_installments, {
    foreignKey: "reg_no",
    targetKey: "s_reg_no",
  });
  Modal.promotion_schema
    .findAll({
      include: [
        {
          model: paid_stu_installments,
          required: true,
        },
      ],
    })
    .then((result) => {
      return res.send(result);
    })
    .catch((err) => {
      console.log(err);
    });
};

//---------------------------Fees Raw Query --------------------------//

// const get_student_fee_profile = (req, res) => {
//   const { reg_no, session_data } = req.body;
//   const { session_year, db_name } = session_data;
//   const new_conn = db_connect(db_name);

//   const sql =
//     `select
//     (select CONCAT(fine_per_day,'~',deposite_date,'~',max_limit,'~',fine_status) from fine_late_fees) as fine_data,
//     now() as cur_date,
//     st.scholar_no,
//     pi.transaction_data,
//     st.profile_pic,st.st_id,st.id,st.name,pt.student_type_2,st.student_type,st.father_name,pt.section_name,pt.class_name,pi.fee_balance,pi.last_paid,pi.last_paid_amt,pi.last_receipt_no,
//     pt.id as p_id,pt.transport_opt,pt.paid_subject,pt.class_id,pt.exempted,
//     pi.max_installments,pi.paid_installments,pi.next_due_month,
//     fi.installment_no,fi.deposit_month,
//     fi.installment_months from students st
//     inner join promotion_tables pt on pt.s_reg_no = st.id and pt.session = '` +
//     session_year +
//     `'
//     inner join paid_student_installments pi on pt.id=pi.promotion_id
// 	inner join fee_installments fi on fi.session= pt.session and fi.class_id=pt.class_id
//     where pt.session= '` +
//     session_year +
//     `' and fi.deleted=false and st.id=` +
//     reg_no +
//     ` order by fi.installment_no`;
//   new_conn
//     .query(sql)
//     .then((result) => {
//       res.send(result[0]);
//     })
//     .catch((err) => {
//       console.log(err);
//     });
// };
const get_student_fee_profile = (req, res) => {
  // Extract required fields from request body
  const { reg_no, session_data } = req.body;
  const { session_year, db_name } = session_data;
  const new_conn = db_connect(db_name); // Connect to session-specific DB

  // Helper function to get the previous academic session
  const getPreviousSession = (currentSession) => {
    const [start, end] = currentSession.split('-').map((n) => parseInt(n.trim()));
    if (isNaN(start) || isNaN(end)) return null;
    // Example: currentSession = "2024-25" → previous = "2023-24"
    return `${start - 1}-${String(end - 1).slice(-2)}`;
  };

  // Previous session string based on current session
  const previousSession = getPreviousSession(session_year);

  // SQL query to fetch student's fee profile
  const sql = `
  SELECT 
    -- Previous year balance (calculated dynamically)
    (SELECT
       COALESCE(psi.fee_balance, 0) +
       (
         COALESCE(SUM(fd.amount_due), 0) - COALESCE(SUM(fd.exempt), 0) +
         COALESCE(SUM(fd.paid_subject), 0) - COALESCE(SUM(fd.paid_subject_exempt), 0) +
         COALESCE(SUM(fd.transport), 0) - COALESCE(SUM(fd.transport_exempt), 0)
       )
     FROM promotion_tables pt
     INNER JOIN paid_student_installments psi ON psi.promotion_id = pt.id
     LEFT JOIN fee_due_month_wises fd
       ON fd.p_id = pt.id AND fd.is_paid = FALSE
     WHERE pt.s_reg_no = $3 AND pt.session = $2
     GROUP BY psi.fee_balance
    ) AS prev_year_balance,

    -- Student details
    st.scholar_no,
    st.profile_pic,
    (SELECT CONCAT(fine_per_day,'~',deposite_date,'~',max_limit,'~',fine_status) 
     FROM fine_late_fees 
     ORDER BY deposite_date DESC 
     LIMIT 1) AS fine_data,   -- Latest fine details
    st.st_id,
    st.fcm_id,
    st.id,

    -- Append MGMT/RTE tag to name based on student type
    CASE 
      WHEN pt.student_type_2 = 1 THEN CONCAT(st.name, ' (MGMT)')
      WHEN pt.student_type_2 = 2 THEN CONCAT(st.name, ' (RTE)')
      ELSE st.name
    END AS name,

    pt.student_type_2,
    pt.is_new,
    st.student_type,
    st.father_name,
    pt.section_name,
    pt.class_name,

    -- Current session fee data
    pi.fee_balance,
    pi.last_paid,
    pi.last_paid_amt,
    pi.last_receipt_no,
    pt.id AS p_id,
    pt.transport_opt,
    pt.paid_subject,
    pt.class_id,
    st.deleted,
    pt.exempted,
    NOW() as cur_date,
    pi.max_installments,
    pi.paid_installments,
    pi.transaction_data,
    pi.next_due_month,
    pt.status,

    -- Check if previous session installments were fully paid
    CASE
      WHEN prev_pi.paid_installments = prev_pi.max_installments THEN true
      ELSE false
    END AS has_cleared_previous_session,

    -- Aggregate installment info into JSON array
    jsonb_agg(
      jsonb_build_object(
        'installment_no', fi.installment_no,
        'deposit_month', fi.deposit_month,
        'installment_months', fi.installment_months
      )
    ) AS installments

  FROM students st
  INNER JOIN promotion_tables pt 
      ON pt.s_reg_no = st.id AND pt.session = $1
  INNER JOIN paid_student_installments pi 
      ON pt.id = pi.promotion_id 
  INNER JOIN fee_installments fi 
      ON fi.session = pt.session AND fi.class_id = pt.class_id

  -- Join to previous session to check clearance
  LEFT JOIN promotion_tables prev_pt 
      ON prev_pt.s_reg_no = st.id AND prev_pt.session = $2
  LEFT JOIN paid_student_installments prev_pi 
      ON prev_pi.promotion_id = prev_pt.id

  WHERE pt.session = $1 
    AND fi.deleted = false 
    AND st.id = $3  
    AND st.deleted = false
    AND pt.status = 1

  GROUP BY 
    st.scholar_no, st.profile_pic, st.st_id, st.id, st.name, 
    pt.student_type_2, st.student_type, st.father_name, 
    pt.section_name, pt.class_name, pi.fee_balance, pi.last_paid, 
    pi.last_paid_amt, pi.last_receipt_no, pt.id, pt.transport_opt, 
    pt.paid_subject, pt.class_id, pt.exempted, pi.max_installments, 
    pi.paid_installments, pi.next_due_month, pi.transaction_data,
    st.deleted, pt.status, pt.is_new, prev_pi.paid_installments, prev_pi.max_installments;
  `;

  // Execute query with bindings
  new_conn
    .query(sql, {
      bind: [session_year, previousSession, reg_no], // $1 = session_year, $2 = previousSession, $3 = reg_no
      type: new_conn.QueryTypes.SELECT,
    })
    .then((result) => {
      if (result.length > 0) {
        // Return first row (student profile)
        res.send(result[0]);
      } else {
        // No student found for given reg_no
        res.status(200).send({ msg: "No student found with this registration number", status: 0 });
      }
    })
    .catch((err) => {
      console.error(err);
      res.status(500).send({ error: "Database query failed" });
    });
};


// const get_student_fee_details = (req, res) => {
//   const {
//     reg_no,
//     months,
//     class_id,
//     transport_opt,
//     paid_subject,
//     s_type,
//     promotion_id,
//     session_data,
//     student_type_2 = 2,
//     fee_setting_data,
//   } = req.body;
//   const { session_year, db_name } = session_data;
//   const new_conn = db_connect(db_name);
//   const parse_fee_setting_data = fee_setting_data;
//   const s_type_q = s_type == 2 ? `student_type != 1` : `student_type != 2`;
//   // const filePath = path.join(
//   //   "./Files/Schools/" + db_name + "/" + db_name + ".json"
//   // );

//   // fs.readFile(filePath, "utf8", (err, data) => {
//   //   if (err) {
//   //     console.error("Error reading file:", err);
//   //     return res
//   //       .status(500)
//   //       .json({ message: "Error reading file", error: err });
//   //   }

//   // let jsonData;
//   // try {
//   //   jsonData = JSON.parse(data);
//   // } catch (parseErr) {
//   //   console.error("Error parsing JSON:", parseErr);
//   //   return res
//   //     .status(500)
//   //     .json({ message: "Error parsing JSON", error: parseErr });
//   // }

//   const exemptMonths = parse_fee_setting_data
//     ?.filter((item) => item?.fee_type == "Transport")[0]
//     ?.particulars?.split(",");
//   const rte_data = parse_fee_setting_data?.filter(
//     (item) => item?.fee_type == "RTE"
//   )[0];
//   // jsonData.transport_exempt?.exempt_month.split(",").map(Number) || [];

//   const filteredMonths = months
//     .filter((li) => li !== "")
//     .map((el) => "'" + el + "'");
//   const filteredMonthstransport = months
//     .filter((li) => li !== "" && !exemptMonths.includes(Number(li)))
//     .map((el) => "" + el + "");
//   const m_string = filteredMonths;
//   if (m_string.length > 0) {
//     const transport_union =
//       // transport_opt === true && filteredMonthstransport.length > 0
//       //   ? `select (charge*${filteredMonthstransport.length}) as amount, 'Transport' as fee_head_name, '-2' as fee_head, exemption from student_transports where promotion_id = ${promotion_id} and deleted= false`
//       //   : "";
//       transport_opt === true
//         ? `
//     SELECT
//       (CASE
//          WHEN st.trip_type = 1 THEN rt.one_way_fare
//          WHEN st.trip_type = 2 THEN rt.two_way_fare
//          ELSE 0
//        END * ${filteredMonthstransport.length}) AS amount,
//       'Transport' AS fee_head_name,
//       '-2' AS fee_head,
//       st.exemption
//     FROM student_transports st
//     JOIN routes_tables rt ON st.route_id = rt.id
//     WHERE st.promotion_id = ${promotion_id}
//       AND st.deleted = false
//   `
//         : "";

//     const subject_union =
//       paid_subject === true
//         ? `select (st.price*${m_string.length}) as amount, st.subject as fee_head_name, '-5' as fee_head, exemption from student_subjects ss inner join m_subject_tables st on st.id=ss.subject_id where promotion_id = ${promotion_id} and st.deleted = false and ss.deleted = false`
//         : "";

//     let sql;

//     if (student_type_2 == 2) {
//       sql = `${transport_union} ${
//         transport_union && subject_union ? "UNION" : ""
//       } ${subject_union}`;
//     } else {
//       // sql = `select sum(mf.amount) as amount,
//       //       (select fee_header from fee_headers where id = mf.fee_head) as fee_head_name,
//       //       mf.fee_head,
//       //       COALESCE((select exemption from fee_exemptions where promotion_id = ${promotion_id} and deleted=false and fee_header_id=mf.fee_head),0) as exemption
//       //       from m_fees mf
//       //       inner join m_fee_months mfm on mfm.fee_id=mf.id and mf.class_id=${class_id}
//       //       where mf.session = '${session_year}' and ${s_type_q} and mf.extra_fee = false and mf.deleted=false and mfm.month in (${m_string})
//       //       group by mf.fee_head
//       //       ${transport_union ? `UNION ${transport_union}` : ""}
//       //       ${subject_union ? `UNION ${subject_union}` : ""}`;
//       sql = `
//   SELECT
//     SUM(mf.amount) AS amount,
//     (SELECT concat(fee_header,'~',fee_serial) as tt FROM fee_headers WHERE id = mf.fee_head) AS fee_head_name,
//     mf.fee_head,
//     COALESCE(
//       (SELECT exemption FROM fee_exemptions WHERE promotion_id = ${promotion_id} AND deleted = false AND fee_header_id = mf.fee_head),
//       0
//     ) AS exemption
//   FROM
//     m_fees mf
//     INNER JOIN m_fee_months mfm ON mfm.fee_id = mf.id AND mf.class_id = ${class_id}
//   WHERE
//     mf.session = '${session_year}'
//     AND ${s_type_q}
//     AND mf.extra_fee = false
//     AND mf.deleted = false
//     AND mfm.month IN (${m_string})
//   GROUP BY
//     mf.fee_head
//   ${transport_union ? `UNION ${transport_union}` : ""}
//   ${subject_union ? `UNION ${subject_union}` : ""}

// `;
//     }
//     new_conn
//       .query(sql)
//       .then((result) => {
//         let finalResult = result[0];
//         // student_type_2  == 2 means (RTE) and it call after this because of transport and paid sunject opted data to be get here
//         if (
//           student_type_2 == 2 &&
//           rte_data.particulars &&
//           m_string.length > 0
//         ) {
//           finalResult.push({
//             amount: parseInt(rte_data.particulars * m_string.length),
//             fee_head_name: "RTE",
//             fee_head: "0",
//             exemption: "0",
//           });
//         }

//         res.send(finalResult);
//       })
//       .catch((err) => {
//         console.error(err);
//         res.status(500).send("Error executing query");
//       });
//   } else {
//     res.send([]);
//   }
//   // });
// };


const get_student_fee_details = async (req, res) => {
  try {
    // Destructure request body
    const {
      reg_no,
      months,
      class_id,
      transport_opt,
      paid_subject,
      s_type,
      promotion_id,
      session_data,
      student_type_2 = 2,       // Default to 2 if not provided
      fee_setting_data = [],    // Default to empty array
      is_new,
      session_start
    } = req.body;

    // Extract session info
    const { session_year, db_name } = session_data;
    const new_conn = db_connect(db_name); // DB connection for that session

    // Set condition depending on student type
    const s_type_q = !is_new ? `student_type != 1` : `student_type != 2`;

    // Ensure fee_setting_data is an array
    const parse_fee_setting_data = Array.isArray(fee_setting_data)
      ? fee_setting_data
      : [];

    // Extract months exempted for Transport fees
    const exemptMonths =
      parse_fee_setting_data
        .find((item) => item.fee_type === "Transport")
        ?.particulars?.split(",") || [];

    // Extract RTE (Right To Education) data if any
    const rte_data =
      parse_fee_setting_data.find((item) => item.fee_type === "RTE") || {};

    // Filter months array, remove empty strings, wrap them in quotes
    const filteredMonths = months
      .filter((li) => li !== "")
      .map((el) => `'${el}'`);

    // Filter months for transport (exclude exempt months)
    const filteredMonthstransport = months
      .filter((li) => li !== "" && !exemptMonths.includes(li))
      .map((el) => `${el}`);

    // Function to reorder months starting from session start
    function reorderMonths(months, startMonth) {
      return months
        .map(m => {
          let num = parseInt(m, 10);
          if (num < startMonth) num += 12; // shift to next year if before session start
          return { num, original: m };
        })
        .sort((a, b) => a.num - b.num) // sort by adjusted number
        .map(m => m.original); // return original month values
    }

    // Reorder transport months based on session start
    const result = reorderMonths(filteredMonthstransport, session_start);

    // Proceed only if there are valid months
    if (filteredMonths.length > 0) {

      // SQL for transport fee calculation
      const transport_union = transport_opt && result?.length != 0
        ? `
    SELECT 
        st.charge * cardinality(
          ARRAY(
            SELECT m
            FROM unnest(ARRAY[${result?.map(m => `${m}`)}]) AS m
            WHERE (
                st.start_month <= m
            )
          )
        ) AS amount,
        'Transport' AS fee_head_name,
        '-2' AS fee_head,
        st.exemption
    FROM student_transports st
    JOIN routes_tables rt ON st.route_id = rt.id
    WHERE st.promotion_id = ${promotion_id} 
      AND st.deleted = false
  `
        : "";

      // SQL for subject fee calculation (only if paid_subject enabled)
      const subject_union = paid_subject
        ? `SELECT (st.price * ${filteredMonths.length}) AS amount, st.subject AS fee_head_name, '-5' AS fee_head, exemption 
           FROM student_subjects ss 
           INNER JOIN m_subject_tables st ON st.id = ss.subject_id 
           WHERE promotion_id = ${promotion_id} AND st.deleted = false AND ss.deleted = false AND st.price > 0`
        : "";

      let sql;
      if (student_type_2 == 2) {
        // For student_type_2 == 2, only transport and subject queries
        sql = `${transport_union} ${transport_union && subject_union ? "UNION" : ""} ${subject_union}`;
      } else {
        // General fee calculation from m_fees + optional unions
        sql = `
        SELECT 
          SUM(mf.amount) AS amount,
          (SELECT concat(fee_header,'~',fee_serial) FROM fee_headers WHERE id = mf.fee_head) AS fee_head_name,
          mf.fee_head,
          COALESCE(
            (SELECT exemption FROM fee_exemptions WHERE promotion_id = ${promotion_id} AND deleted = false AND fee_header_id = mf.fee_head),
            0
          ) AS exemption
        FROM 
          m_fees mf
          INNER JOIN m_fee_months mfm ON mfm.fee_id = mf.id AND mf.class_id = ${class_id}
        WHERE 
          mf.session = '${session_year}' 
          AND ${s_type_q} 
          AND mf.extra_fee = false 
          AND mf.deleted = false 
          AND mfm.month IN (${filteredMonths.join(",")})
        GROUP BY 
          mf.fee_head
        ${transport_union ? `UNION ${transport_union}` : ""}
        ${subject_union ? `UNION ${subject_union}` : ""}
      `;
      }

      // Run SQL query
      new_conn
        .query(sql)
        .then((result) => {
          // Remove zero amounts
          let finalResult = result[0]?.filter((item) => item?.amount != 0) || [];

          // Add RTE fee if applicable
          if (
            student_type_2 == 2 &&
            rte_data.particulars &&
            filteredMonths.length > 0
          ) {
            finalResult.push({
              amount: parseInt(rte_data.particulars * filteredMonths.length),
              fee_head_name: "RTE",
              fee_head: "0",
              exemption: "0",
            });
          }

          // Send final fees list
          res.send(finalResult);
        })
        .catch((err) => {
          console.error("Error executing query:", err);
          res.status(500).send("Error executing query");
        });
    } else {
      // If no valid months, send empty list
      res.send([]);
    }
  } catch (error) {
    console.error("Unexpected error:", error);
    res.status(500).send("Internal Server Error");
  }
};



const get_extra_fees = (req, res) => {
  const { reg_no, months, class_id, session_data } = req.body;
  const { session_year, db_name } = session_data;
  const new_conn = db_connect(db_name);
  const sql =
    `select mf.fee_head,fh.fee_header,mf.amount,mf.id,
    COALESCE((select exemption from fee_exemptions where reg_no=` +
    reg_no +
    `  and session = '` +
    session_year +
    `' and fee_header_id = mf.fee_head),0)
      as exemption
    from m_fees mf
    inner join fee_headers fh on fh.id = mf.fee_head
    where mf.class_id =` +
    class_id +
    ` and mf.session= '` +
    session_year +
    `' and mf.extra_fee = true and mf.deleted = false`;
  new_conn
    .query(sql)
    .then((result) => {
      res.send(result[0]);
    })
    .catch((err) => {
      console.log(err);
    });
};

const create_transaction = async (req, res) => {
  // Extract request body fields
  const {
    p_id,
    paid_amt,
    amt_due,
    rebate,
    exemption_amt,
    installments,
    session,
    balance,
    student_fee_details,
    next_due_month_arr,
    paid_install_inc,
    full_paid,
    promotion_id,
    installment_months,
    session_data,
    rct_prefix,
    transaction_date,
    collection_exec_id,
    payment_gateway,
    pay_mode,
    txn_no,
    fee_remark,
    fcm_id
  } = req.body;

  // Extract session data
  const { session_year, db_name } = session_data;

  // Connect to DB dynamically
  const new_conn = db_connect(db_name);

  // Define models for this DB connection
  const transaction_schema = await new_conn.define("transaction_table", transaction_modal);
  const transaction_detail_schema = await new_conn.define("transaction_detail_table", transaction_detail_modal);
  const paid_student_installments = await new_conn.define("paid_student_installments", paid_student_installments_modal);
  const fee_due_month_wise_schema = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);

  try {
    // Start transaction block
    await new_conn.transaction(async (t) => {
      // 1️⃣ Insert into transaction_table
      const transaction_response = await transaction_schema.create({
        p_id,
        paid_amt,
        amt_due,
        rebate,
        exemption_amt,
        installments,
        installment_months,
        session,
        balance,
        txn_no,
        pay_mode,
        txn_date: transaction_date,
        collection_exec_id,
        final_balance: balance,
        payment_gateway,
        fee_remark,
      }, { transaction: t });

      // 2️⃣ Generate receipt ID (prefix + padded transaction id)
      const rct_id = (rct_prefix?.prefix ? rct_prefix.prefix + "-" : "") +
        createNumber(transaction_response.id, rct_prefix?.digits);

      // 3️⃣ Determine next due month
      const next_due_month = next_due_month_arr.length > 0
        ? next_due_month_arr[0].deposit_month
        : 0;

      // 4️⃣ Prepare columns for paid installment updates
      const up_paid_installment_cols = full_paid ? {} : {
        paid_installments: new_conn.literal("paid_installments +" + paid_install_inc),
        next_due_month,
      };

      // 5️⃣ Update previous transactions’ final_balance to 0, assign receipt ID for current transaction
      await new_conn.query(
        `
        UPDATE transaction_tables
        SET
          final_balance = CASE
            WHEN id != :txn_id THEN 0
            ELSE final_balance
          END,
          rct_id = CASE
            WHEN id = :txn_id THEN :rct_id
            ELSE rct_id
          END
        WHERE
          p_id = :p_id AND
          session = :session
        `,
        {
          replacements: {
            txn_id: transaction_response.id,
            rct_id: rct_id,
            p_id: p_id,
            session: session_year,
          },
          transaction: t,
        }
      );

      // 6️⃣ Prepare fee details for bulk insert
      const trans_details_arr = student_fee_details.map((item) => {
        const fee_head_serial_base = item?.fee_head_name?.split("~")?.[1];
        const fee_head_serial = Number(item.fee_head) < 0
          ? Math.abs(item.fee_head) + 100
          : fee_head_serial_base;

        return {
          fee_collection_id: transaction_response.id,
          fee_head_id: item.fee_head,
          fee_head_name: item?.fee_head_name?.split("~")?.[0],
          amount: item.amount,
          exemption: item.exemption,
          fee_type: item.fee_type,
          createdAt: transaction_date,
          fee_head_serial,
        };
      });

      // Insert fee details
      await transaction_detail_schema.bulkCreate(trans_details_arr, { transaction: t });

      // 7️⃣ Prepare update data for installments
      const updateData = {
        fee_balance: balance,
        last_paid: transaction_date,
        last_paid_amt: parseInt(paid_amt),
        last_receipt_no: transaction_response.id,
        ...up_paid_installment_cols,
      };

      // Append transaction history string if next_due_month exists
      if (next_due_month !== 0) {
        updateData.transaction_data = new_conn.literal(
          `COALESCE(transaction_data, '') || '${transaction_response.id}~${installments}|'`
        );
      }

      // Update installment record
      await paid_student_installments.update(updateData, {
        where: { promotion_id },
        transaction: t,
      });

      // 8️⃣ Mark due months as paid
      const installmentMonthArr = installment_months
        ?.split(",")
        .map((m) => parseInt(m.trim()))
        .filter((m) => !isNaN(m));

      if (installmentMonthArr?.length > 0) {
        await fee_due_month_wise_schema.update(
          {
            is_paid: true,
            rct_no: transaction_response.id,
            updatedAt: new Date(),
          },
          {
            where: {
              p_id,
              fee_month: installmentMonthArr, // Sequelize converts array → IN (...)
              session: session_year,
            },
            transaction: t,
          }
        );
      }

      // 9️⃣ Send push notification to parent/student (if FCM ID exists)
      if (transaction_response?.id && fcm_id != '') {
        sendPushNotification(
          fcm_id,
          "Fee Payment",
          "Your fee has been successfully paid.",
          {}
        );
      }

      // 🔟 Success response
      return res.send({
        status: 1,
        transaction_response,
        transaction_id: transaction_response?.id,
      });
    });
  } catch (error) {
    // Rollback happens automatically if error occurs inside transaction
    console.error("❌ Rollback due to error:", error);
    logErrorToFile(db_name, error.code || 0, req, "create_transaction", error.message);
    return res.send({ status: 0, error: error.message });
  }
};


const cancel_latest_transaction = async (req, res) => {
  // Extract request body fields
  const {
    last_paid_amt,
    last_balance,
    last_paid_install_inc,
    full_paid,
    promotion_id,
    session_data,
    last_rct_id,
    next_due_month,
    cancel_rct_id,
    cancel_remark,
    cancelled_by_id,
    last_paid
  } = req.body;

  // Extract session details
  const { session_year, db_name } = session_data;

  // Connect to DB dynamically
  const new_conn = db_connect(db_name);

  // Begin Sequelize transaction
  const transaction = await new_conn.transaction();

  // Define models for this DB connection
  const fee_due_month_wise_schema = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);
  const transaction_schema = await new_conn.define("transaction_table", transaction_modal);
  const transaction_detail_schema = await new_conn.define("transaction_detail_table", transaction_detail_modal);
  const paid_student_installments = await new_conn.define("paid_student_installments", paid_student_installments_modal);

  // ✅ Step 1: Determine last paid installment
  // If no installments, set to 0; otherwise pick last element from CSV string
  const lastPaid = last_paid_install_inc == 0 ? 0 : last_paid_install_inc
    ?.split(",")
    ?.slice(-1)[0]; // Get last element from comma-separated string

  const isValidInteger = lastPaid && Number.isInteger(Number(lastPaid));

  // ✅ Step 2: Prepare update object for installments
  const up_paid_installment_cols =
    last_paid == null
      ? {
        paid_installments: 0,
        next_due_month: next_due_month,
      }
      : next_due_month == ''
        ? {} // If no due month provided, don’t overwrite
        : {
          paid_installments: Number(lastPaid),
          next_due_month: next_due_month,
        };

  try {
    // ✅ Step 3: Fetch current paid installment record
    const paid_installment = await paid_student_installments.findOne({
      where: { promotion_id },
      transaction,
    });

    if (!paid_installment) {
      throw new Error("Paid installment record not found");
    }

    // ✅ Step 4: Mark all due months linked to this receipt as unpaid
    await fee_due_month_wise_schema.update(
      {
        is_paid: false,
        rct_no: null,
      },
      {
        where: {
          rct_no: cancel_rct_id,
          session: session_year,
        },
        transaction,
      }
    );

    // ✅ Step 5: Clean transaction_data history
    // transaction_data format: "txnId~installments|txnId~installments|..."
    let transaction_data = paid_installment.transaction_data || "";
    let updated_transaction_data = transaction_data
      .split("|")
      .filter((entry) => {
        const [id] = entry.split("~");
        return id !== String(cancel_rct_id); // Remove the cancelled transaction
      })
      .join("|");

    // ✅ Step 6: Mark transaction details as cancelled
    const transaction_detail_response = await transaction_detail_schema.update(
      {
        cancel_status: 1,
      },
      {
        where: {
          fee_collection_id: cancel_rct_id,
        },
      },
      { transaction }
    );

    // ✅ Step 7: Mark main transaction as cancelled
    const transaction_schema_response = await transaction_schema.update(
      {
        cancel_status: 1,
        cancel_remark,
        cancelled_by_id,
        cancel_date: new Date(),
      },
      {
        where: {
          id: cancel_rct_id,
        },
      },
      { transaction }
    );

    // ✅ Step 8: Update paid_student_installments with last known state
    const paid_installment_response = await paid_student_installments.update(
      {
        fee_balance: last_balance,
        last_paid_amt: parseInt(last_paid_amt),
        last_receipt_no: last_rct_id,
        last_paid: last_paid,
        transaction_data: updated_transaction_data, // Replace cleaned transaction history
        ...up_paid_installment_cols, // Update installments + next due month
      },
      {
        where: {
          promotion_id,
        },
      },
      { transaction }
    );

    // ✅ Step 9: Commit transaction
    await transaction.commit();

    // Return success response
    return res.send({
      status: 1,
      transaction_detail_response,
      transaction_schema_response,
      paid_installment_response,
    });
  } catch (error) {
    // Rollback on error
    await transaction.rollback();
    console.error("Error cancelling transaction:", error);
    return res.send({ status: 0, error: error.message });
  }
};


const get_count_installment_no = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_count_installment_no_func(new_conn, req, res);
};

const add_fine = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  add_fine_func(new_conn, req, res);
};

const update_fine = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_fine_func(new_conn, req, res);
};

const get_fee_structure = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_fee_structure_func(new_conn, req, res);
};

const add_late_fee_fine = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  add_late_fee_fine_func(new_conn, req, res);
};

const update_late_fee_fine = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_late_fee_fine_func(new_conn, req, res);
};

const get_late_fee_fine = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_late_fee_fine_func(new_conn, req, res);
};

const get_all_fines = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_all_fines_func(new_conn, req, res);
};

const add_other_fee_fine = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  add_other_fine_func(new_conn, req, res);
};
const getStudentTransactionByPIDfunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getStudentTransactionByPID(new_conn, req, res);
};
const update_other_fee_fine = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_other_fine_func(new_conn, req, res);
};

const get_other_fee_fine = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_other_fine_func(new_conn, req, res);
};

const get_st_exemptions = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_exemptions_func(new_conn, req, res);
};

const save_fee_profile = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  save_fee_profile_func(new_conn, req, res);
};

const get_first_installment_month = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_first_installment_month_func(new_conn, req, res);
};

const add_new_session = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  add_new_session_func(new_conn, req, res);
};

const copy_fee_data = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  copy_fee_data_func(new_conn, req, res);
};

const get_promotion_list = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_promotion_list_func(new_conn, req, res);
};

const get_demotion_list = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_demotion_list_func(new_conn, req, res);
};

const promote_student = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  promote_student_func(new_conn, req, res);
};
const add_system_role = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;

  if (db_name == "admin") {
    add_system_role_func(null, req, res);
  } else {
    const new_conn = db_connect(db_name);
    add_system_role_func(new_conn, req, res);
  }
};

const demote_student = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  demote_student_func(new_conn, req, res);
};

const submit_teacher_subject_values = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  submit_teacher_subject_values_func(new_conn, req, res);
};

const submit_exams_values = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  submit_exams_values_func(new_conn, req, res);
};

const get_exam_schedule = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_exam_schedule_func(new_conn, req, res);
};

const submit_exam_schedule_values = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  submit_exam_schedule_values_func(new_conn, req, res);
};

const submit_st_marks = (req, res) => {
  // console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  submit_st_marks_func(new_conn, req, res);
};
const upload_st_marks = (req, res) => {
  // console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  upload_st_marks_func(new_conn, req, res);
};




const get_st_marks = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_marks_func(new_conn, req, res);
};

const get_exams_and_schedule = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_exams_and_schedule_func(new_conn, req, res);
};

const fee_exemption_student_list = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  fee_exemption_student_list_func(new_conn, req, res);
};
const Transport_Opted_Student_list = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  Transport_Opted_Student_Listfunc(new_conn, req, res);
};
const Fee_Balance_Report_List = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  Fee_Balance_Report_func(new_conn, req, res);
};
const Rebate_Report_List = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  Rebate_Report_Func(new_conn, req, res);
};
const Exemption_Report_List = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  Exemption_Report_func(new_conn, req, res);
};
const Transport_Fee_Collection_Report_List = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  Transport_Fee_Collection_Report_func(new_conn, req, res);
};
const Subject_Fee_Collection_Report_List = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  Subject_Fee_Collection_Report_func(new_conn, req, res);
};

const get_exam_subjects = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_exam_subjects_func(new_conn, req, res);
};

const import_subject_from_board = (req, res) => {
  import_subject_from_board_func(req, res);
};

const import_classes_from_board = (req, res) => {
  import_classes_from_board_func(req, res);
};

const staff_bank_details = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  staff_bank_details_func(new_conn, req, res);
};

const get_drivers_and_conductors = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_drivers_and_conductors_func(new_conn, req, res);
};

const update_pickups = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_pickups_func(new_conn, req, res);
};

const delete_pickups = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_pickups_func(new_conn, req, res);
};

const update_transports = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_transports_func(new_conn, req, res);
};

const delete_transports = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_transports_func(new_conn, req, res);
};

const update_routes = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_routes_func(new_conn, req, res);
};

const delete_routes = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_routes_func(new_conn, req, res);
};

const get_school_contacts = (req, res) => {
  get_school_contacts_func(req, res);
};

const update_school_schedule = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_school_schedule_func(new_conn, req, res);
};

const get_class_students = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_class_students_func(new_conn, req, res);
};


const get_staff_attendance_list = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_staff_attendance_func(new_conn, req, res);
};
const submit_attendance_values = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  submit_attendance_values_func(new_conn, req, res);
};
const submit_staff_attendance_values = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  submit_staff_attendance_values_func(new_conn, req, res);
};
                      
const create_notification_template = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_notification_template_func(new_conn, req, res);
};

const update_notification_template = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_notification_template_func(new_conn, req, res);
};

const get_notification_template = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_notification_template_func(new_conn, req, res);
};

const delete_notification_template = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_notification_template_func(new_conn, req, res);
};

const send_admin_notifications = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  send_admin_notifications_func(new_conn, req, res);
};

const get_st_list = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_list_func(new_conn, req, res);
};

const get_staff_options = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_staff_options_func(new_conn, req, res);
};

const get_sent_notifications = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_sent_notifications_func(new_conn, req, res);
};

const get_class_wise_fees = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_class_wise_fees_func(new_conn, req, res);
};

const daily_fee_collection = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  daily_fee_collection_func(new_conn, req, res);
};

const get_balance_fee = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_balance_fee_func(new_conn, req, res);
};

const get_fee_chart_report = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_fee_chart_report_func(new_conn, req, res);
};



const updatePayhead = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  updatePayheadfunc(new_conn, req, res);
};
const createPayhead = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  createPayheadfunc(new_conn, req, res);
};
const deletePayhead = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  deletePayheadfunc(new_conn, req, res);
};
const getAllPayheads = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getAllPayheadsfunc(new_conn, req, res);
};










const updateOrCreateDriverLocationfunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  updateOrCreateDriverLocation(new_conn, req, res);
};

const get_st_marks_report = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_marks_report_func(new_conn, req, res);
};

const get_st_class_test_report = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_class_test_report_func(new_conn, req, res);
};

const get_subject_names = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_subject_names_func(new_conn, req, res);
};

const get_annual_consolidated_report = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_annual_consolidated_report_func(new_conn, req, res);
};

const get_exam_marks_report = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_exam_marks_report_func(new_conn, req, res);
};

const get_class_exams = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_class_exams_func(new_conn, req, res);
};

const get_staff_details = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_staff_details_func(new_conn, req, res);
};

const get_staff_school_form_data = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_staff_school_form_data_func(new_conn, req, res);
};

const update_assignment_docs = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_assignment_docs_func(new_conn, req, res);
};

const get_recipt_details = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_recipt_details_func(new_conn, req, res);
};

const get_multiple_classes_fee_profile = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_multiple_classes_fee_profile_func(new_conn, req, res);
};

const create_prospectus = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_prospectus_func(new_conn, req, res);
};
const cancel_prospectus = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  cancel_prospectus_func(new_conn, req, res);
};

const update_prospectus = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_prospectus_func(new_conn, req, res);
};

const get_prospectus = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_prospectus_func(new_conn, req, res);
};


const insertProspectusFollowup = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  insertProspectusFollowupFunc(new_conn, req, res);
};
const getProspectusFollowup = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getProspectusFollowupFunc(new_conn, req, res);
};


const updateAdmissionTaken = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  updateAdmissionTakenFunc(new_conn, req, res);
};


const delete_prospectus = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_prospectus_func(new_conn, req, res);
};

const get_prospectus_details = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_prospectus_details_func(new_conn, req, res);
};

const get_class_header_names = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_class_header_names_func(new_conn, req, res);
};

const insert_marks_weightage = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  insert_marks_weightage_func(new_conn, req, res);
};

const update_marks_weightage = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_marks_weightage_func(new_conn, req, res);
};

const get_marks_weightage = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_marks_weightage_func(new_conn, req, res);
};

const delete_marks_weightage = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_marks_weightage_func(new_conn, req, res);
};

const class_wise_full_exam_report = (req, res) => {
  const {
    session_data,
    exam_id,
    class_id,
    section_id,
    start_date,
    end_date,
    print,
  } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  const limit_query = print ? ` ` : ` limit 50 `;
  const date_query =
    start_date && end_date
      ? ` and date_of_exam > '` +
      start_date +
      `' and date_of_exam <= '` +
      end_date +
      `'`
      : ``;
  const sql =
    `select st.id,st.st_id,pt.roll_num,pt.class_name,exams.exam_name,es.min_marks,es.max_marks,sm.exam_schedule_id,sm.subject_id,
    sm.obtained_marks,st.name,mst.subject,es.exam_id
        from student_marks sm
        join promotion_tables pt on pt.id = sm.promotion_id
        join students st on st.id = pt.s_reg_no
        join m_subject_tables mst on mst.id = sm.subject_id
        join exam_schedules es on es.id = sm.exam_schedule_id
        join exams on exams.id = es.exam_id
        where exams.exam_type = 2 and exams.id = ` +
    exam_id +
    ` and pt.class_id = ` +
    class_id +
    ` and pt.section_id = ` +
    section_id +
    date_query +
    limit_query;
  new_conn
    .query(sql)
    .then((result) => {
      return res.send({ status: 1, result: result[0] });
    })
    .catch((err) => {
      console.log(err);
    });
};

const class_wise_test_report = (req, res) => {
  const {
    session_data,
    subject_id,
    class_id,
    section_id,
    start_date,
    end_date,
    print,
  } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  const limit_query = print ? ` ` : ` limit 50 `;
  const subject_query = subject_id ? ` and sm.subject_id = ` + subject_id : ``;
  const sql =
    `SELECT st.id, st.st_id, pt.roll_num, es.min_marks, es.max_marks,
          sm.exam_schedule_id, sm.subject_id, sm.obtained_marks,
          st.name, mst.subject, es.exam_id, es.date_of_exam
   FROM student_marks sm
   JOIN promotion_tables pt ON pt.id = sm.promotion_id
   JOIN students st ON st.id = pt.s_reg_no
   JOIN m_subject_tables mst ON mst.id = sm.subject_id
   JOIN exam_schedules es ON es.id = sm.exam_schedule_id
   JOIN exams ON exams.id = es.exam_id
   WHERE exams.exam_type = 2
     AND pt.class_id = ${class_id}
     AND pt.section_id = ${section_id}
     ${subject_query}
   ORDER BY sm.subject_id ASC, pt.roll_num ASC
   ${limit_query}`;


  new_conn
    .query(sql)
    .then((result) => {
      return res.send({ status: 1, result: result[0] });
    })
    .catch((err) => {
      console.log(err);
    });
};

// const get_fee_defaulters = (req, res) => {
//   const {
//     session_data,
//     class_id,
//     section_id,
//     selected_installments,
//     print,
//     session_from,
//   } = req.body;

//   const { db_name } = session_data;
//   const new_conn = db_connect(db_name);
//   const session_year = session_data.session_year;
//   const section_query = section_id ? `AND pt.section_id = :section_id` : "";

//   const sql = `
//     SELECT
//       CONCAT(s.st_id, ' / ', s.scholar_no) AS regno,
//       s.name,
//       s.father_name,
//       CONCAT(pt.class_name, ' / ', pt.section_name) AS class_name,
//       psi.paid_installments,
//       psi.next_due_month AS due_from_month,
//       psi.fee_balance,
//       psi.last_paid
//     FROM paid_student_installments psi
//     INNER JOIN promotion_tables pt ON psi.promotion_id = pt.id
//     INNER JOIN students s ON pt.s_reg_no = s.id
//     WHERE pt.session = :session_year
//     AND psi.next_due_month > 0
//     AND (
//       CASE
//         WHEN psi.next_due_month < :session_from THEN (psi.next_due_month + 12)
//         ELSE psi.next_due_month
//       END
//     ) <= ANY(ARRAY[:selected_installments])
//     AND pt.class_id = :class_id
//     ${section_query}
//   `;

//   const replacements = {
//     session_year: session_year,
//     class_id: class_id,
//     section_id: section_id,
//     selected_installments: selected_installments.map((installment) =>
//       installment < session_from ? installment + 12 : installment
//     ),
//     session_from: session_from,
//   };

//   // Manually replace the values in the query for logging purposes
//   let logQuery = sql;
//   for (const [key, value] of Object.entries(replacements)) {
//     logQuery = logQuery.replace(
//       new RegExp(`:${key}`, "g"),
//       Array.isArray(value) ? `(${value.join(", ")})` : `'${value}'`
//     );
//   }

//   new_conn
//     .query(sql, {
//       replacements,
//     })
//     .then((result) => {
//       console.log(result);
//       return res.send({ status: 1, result: result[0] });
//     })
//     .catch((err) => {
//       console.log(err);
//       return res.send({ status: 0, error: err.message });
//     });
// };
// const get_fee_defaulters = async (req, res) => {
//   const {
//     session_data,
//     class_id,
//     section_id,
//     selected_installments,
//     print,
//     session_from,
//     skip,   // comes from req.body
//     limit,  // comes from req.body
//   } = req.body;

//   const { db_name } = session_data;
//   const new_conn = db_connect(db_name);
//   const session_year = session_data.session_year;
//   const section_query = section_id ? `AND pt.section_id = :section_id` : "";

//   const replacements = {
//     session_year: session_year,
//     class_id: class_id,
//     section_id: section_id,
//     selected_installments: selected_installments.map((installment) =>
//       installment < session_from ? installment + 12 : installment
//     ),
//     session_from: session_from,
//   };

//   try {
//     // Total count query
//     const countQuery = `
//       SELECT COUNT(*) AS total_count
//       FROM paid_student_installments psi
//       INNER JOIN promotion_tables pt ON psi.promotion_id = pt.id
//       INNER JOIN students s ON pt.s_reg_no = s.id
//       WHERE pt.session = :session_year
//       AND psi.next_due_month > 0
//       AND (
//         CASE
//           WHEN psi.next_due_month < :session_from THEN (psi.next_due_month + 12)
//           ELSE psi.next_due_month
//         END
//       ) <= ANY(ARRAY[:selected_installments])
//       AND pt.class_id = :class_id
//       ${section_query}
//     `;

//     const totalCountResult = await new_conn.query(countQuery, { replacements });
//     const totalCount = totalCountResult[0][0].total_count;

//     // Data query with pagination (LIMIT and OFFSET)
//     const dataQuery = `
//       SELECT
//         CONCAT(s.st_id, ' / ', s.scholar_no) AS regno,
//         s.name,
//         s.father_name,
//         CONCAT(pt.class_name, ' / ', pt.section_name) AS class_name,
//         psi.paid_installments,
//         psi.next_due_month AS due_from_month,
//         psi.fee_balance,
//         psi.last_paid
//       FROM paid_student_installments psi
//       INNER JOIN promotion_tables pt ON psi.promotion_id = pt.id
//       INNER JOIN students s ON pt.s_reg_no = s.id
//       WHERE pt.session = :session_year
//       AND psi.next_due_month > 0
//       AND (
//         CASE
//           WHEN psi.next_due_month < :session_from THEN (psi.next_due_month + 12)
//           ELSE psi.next_due_month
//         END
//       ) <= ANY(ARRAY[:selected_installments])
//       AND pt.class_id = :class_id
//       ${section_query}
//       LIMIT :limit OFFSET :skip
//     `;

//     // Add limit and skip to replacements
//     replacements.limit = limit;
//     replacements.skip = skip;

//     // Execute data query
//     const dataResult = await new_conn.query(dataQuery, { replacements });
//     const defaulters = dataResult[0];

//     // Return the result along with total count for pagination
//     return res.send({
//       status: 1,
//       result: defaulters,
//       total_count: totalCount,  // Send the total count for pagination
//     });
//   } catch (err) {
//     console.log(err);
//     return res.send({ status: 0, error: err.message });
//   }
// };
// const get_fee_defaulters = async (req, res) => {
//   const {
//     session_data,
//     class_id,
//     section_id,
//     selected_installments,
//     print,
//     session_from,
//     skip, // comes from req.body
//     limit, // comes from req.body
//   } = req.body;

//   const { db_name } = session_data;
//   const new_conn = db_connect(db_name);
//   const session_year = session_data.session_year;
//   const section_query = section_id ? `AND pt.section_id = :section_id` : "";

//   const replacements = {
//     session_year: session_year,
//     class_id: class_id,
//     section_id: section_id,
//     selected_installments: selected_installments.map((installment) =>
//       installment < session_from ? installment + 12 : installment
//     ),
//     session_from: session_from,
//   };
//   try {
//     // Total count query
//     const countQuery = `
//       SELECT COUNT(DISTINCT CONCAT(s.st_id, ' / ', s.scholar_no)) AS total_count
//       FROM paid_student_installments psi
//       INNER JOIN promotion_tables pt ON psi.promotion_id = pt.id
//       INNER JOIN students s ON pt.s_reg_no = s.id
//       WHERE pt.session = :session_year
//       AND psi.next_due_month > 0
//       AND (
//         CASE
//           WHEN psi.next_due_month < :session_from THEN (psi.next_due_month + 12)
//           ELSE psi.next_due_month
//         END
//       ) <= ANY(ARRAY[:selected_installments])
//       AND pt.class_id = :class_id
//       ${section_query}
//     `;

//     const totalCountResult = await new_conn.query(countQuery, { replacements });
//     const totalCount = totalCountResult[0][0].total_count;

//     // Data query with pagination and GROUP BY due_from_month
//     const dataQuery = `
//       SELECT
//         CONCAT(s.st_id, ' / ', s.scholar_no) AS regno,
//         s.name,
//         s.father_name,
//         CONCAT(pt.class_name, ' / ', pt.section_name) AS class_name,
//         psi.paid_installments,
//         psi.next_due_month AS due_from_month,
//         psi.fee_balance,
//         psi.last_paid
//       FROM paid_student_installments psi
//       INNER JOIN promotion_tables pt ON psi.promotion_id = pt.id
//       INNER JOIN students s ON pt.s_reg_no = s.id
//       WHERE pt.session = :session_year
//       AND psi.next_due_month > 0
//       AND (
//         CASE
//           WHEN psi.next_due_month < :session_from THEN (psi.next_due_month + 12)
//           ELSE psi.next_due_month
//         END
//       ) <= ANY(ARRAY[:selected_installments])
//       AND pt.class_id = :class_id
//       ${section_query}
//       GROUP BY due_from_month, s.st_id, s.scholar_no, s.name, s.father_name, pt.class_name, pt.section_name, psi.paid_installments, psi.fee_balance, psi.last_paid
//       ORDER BY due_from_month DESC
//       LIMIT :limit OFFSET :skip
//     `;

//     // Add limit and skip to replacements
//     replacements.limit = limit;
//     replacements.skip = skip;

//     // Execute data query
//     const dataResult = await new_conn.query(dataQuery, { replacements });
//     const defaulters = dataResult[0];

//     // Return the result along with total count for pagination
//     return res.send({
//       status: 1,
//       result: defaulters,
//       total_count: totalCount, // Send the total count for pagination
//     });
//   } catch (err) {
//     console.log(err);
//     return res.send({ status: 0, error: err.message });
//   }
// };


const get_fee_defaulters = async (req, res) => {
  const {
    session_data,
    class_id,
    section_id,
    selected_installments,
    print,
    session_from,
    skip,
    limit,
    flag
  } = req.body;

  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  const session_year = session_data.session_year;

  const section_query = section_id ? `AND pt.section_id = :section_id` : "";
  const getMonthRangeFromNumbers = (startMonth, endMonth) => {
    const result = [];
    let month = startMonth;

    while (true) {
      result.push(month);
      if (month === endMonth) break;
      month = (month % 12) + 1; // wrap around after 12
    }

    return result;
  };

  const transformedInstallments = selected_installments.map(month =>
    month < session_from ? month + 12 : month
  );

  const replacements = {
    session_year,
    class_id,
    section_id,
    session_from,
    selected_installments: transformedInstallments,
    limit,
    skip,
    fee_installments: getMonthRangeFromNumbers(session_from, flag),
  };


  try {
    // Count query
    // const countQuery = `
    //   SELECT COUNT(DISTINCT CONCAT(s.st_id, ' / ', s.scholar_no)) AS total_count
    //   FROM paid_student_installments psi
    //   INNER JOIN promotion_tables pt ON psi.promotion_id = pt.id
    //   INNER JOIN students s ON pt.s_reg_no = s.id
    //   WHERE pt.session = :session_year
    //     AND psi.next_due_month > 0
    //     AND pt.status = 1
    //        AND psi.next_due_month <= :selected_installments  and psi.next_due_month >= :session_from
    //     AND pt.class_id IN (:class_id)
    //     ${section_query}
    // `;

    // const totalCountResult = await new_conn.query(countQuery, {
    //   replacements,
    // });
    // const totalCount = totalCountResult[0][0].total_count;

    // Data query with total_due calculation
    //     const dataQuery = `
    //   SELECT
    //     CONCAT(s.st_id, ' / ', s.scholar_no) AS regno,
    //     CASE 
    //       WHEN pt.student_type_2 = 1 THEN CONCAT(s.name, ' (MGMT)')
    //       WHEN pt.student_type_2 = 2 THEN CONCAT(s.name, ' (RTE)')
    //       ELSE s.name
    //     END AS name,
    //     s.father_name,
    //     CONCAT(pt.class_name, ' / ', pt.section_name) AS class_name,
    //     psi.next_due_month AS due_from_month,
    //     psi.last_paid,
    // pt.id as p_id,
    //     (
    //       COALESCE(SUM(fd.amount_due), 0)
    //       + COALESCE(SUM(fd.paid_subject), 0)
    //       + COALESCE(SUM(fd.transport), 0)
    //       + psi.fee_balance
    //       - COALESCE(SUM(fd.exempt), 0)
    //       - COALESCE(SUM(fd.paid_subject_exempt), 0)
    //       - COALESCE(SUM(fd.transport_exempt), 0)
    //     ) AS fee_balance
    //   FROM paid_student_installments psi
    //   INNER JOIN promotion_tables pt ON psi.promotion_id = pt.id
    //   INNER JOIN students s ON pt.s_reg_no = s.id
    //   LEFT JOIN fee_due_month_wises fd 
    //     ON fd.p_id = pt.id 
    //     AND fd.is_paid = false 
    //     AND fd.fee_month IN (:fee_installments)
    //     AND fd.session = :session_year
    //   WHERE pt.session = :session_year
    //     AND pt.status = 1
    //     AND (
    //       (psi.next_due_month BETWEEN :session_from AND :selected_installments)
    //       OR psi.next_due_month = 0
    //       OR psi.fee_balance > 0
    //     )
    //     AND pt.class_id IN (:class_id)
    //     ${section_query}
    //   GROUP BY
    //     due_from_month,
    //     s.st_id, s.scholar_no, s.name, s.father_name,
    //     pt.class_name, pt.section_name,
    //     psi.paid_installments, psi.fee_balance, psi.last_paid, pt.class_id, pt.s_reg_no, pt.id
    //   HAVING (
    //     COALESCE(SUM(fd.amount_due), 0)
    //     + COALESCE(SUM(fd.paid_subject), 0)
    //     + COALESCE(SUM(fd.transport), 0)
    //     + psi.fee_balance
    //     - COALESCE(SUM(fd.exempt), 0)
    //     - COALESCE(SUM(fd.paid_subject_exempt), 0)
    //     - COALESCE(SUM(fd.transport_exempt), 0)
    //   ) > 0
    //   ORDER BY due_from_month ASC
    //   LIMIT :limit OFFSET :skip
    // `;

    const dataQueryUpd = `SELECT
    CONCAT(s.st_id, ' / ', s.scholar_no) AS regno,
     CASE 
      WHEN pt.student_type_2 = 1 THEN CONCAT(s.name, ' (MGMT)')
      WHEN pt.student_type_2 = 2 THEN CONCAT(s.name, ' (RTE)')
      ELSE s.name
    END AS name,
    s.father_name,
    pt.id as p_id,
    CONCAT(pt.class_name, ' / ', pt.section_name) AS class_name,
    psi.paid_installments,
    psi.next_due_month AS due_from_month,
    psi.last_paid,
    COALESCE(
        SUM(
            fd.amount_due
            + fd.paid_subject
            + fd.transport
            - fd.exempt
            - fd.paid_subject_exempt
            - fd.transport_exempt
        ),
        0
    ) + psi.fee_balance AS fee_balance
    ,mc.class_serial,
      COUNT(*) OVER() AS total_count 
FROM paid_student_installments psi
INNER JOIN promotion_tables pt
    ON psi.promotion_id = pt.id
INNER JOIN students s
    ON pt.s_reg_no = s.id
LEFT JOIN fee_due_month_wises fd
    ON fd.p_id = pt.id
    AND fd.is_paid = FALSE
    AND fd.fee_month IN (:fee_installments)    
  AND fd.session = :session_year
INNER JOIN m_classes mc
    ON mc.id = pt.class_id
WHERE pt.session = :session_year
  AND pt.status = 1
  AND (
    (psi.next_due_month BETWEEN :session_from AND :selected_installments)
      OR psi.next_due_month = 0
      OR psi.fee_balance > 0
      )
            AND pt.class_id IN (:class_id)
    ${section_query}
GROUP BY

    psi.next_due_month,
    s.st_id, s.scholar_no, s.name, s.father_name,
    pt.class_name, pt.section_name,
     pt.id,
    psi.paid_installments, psi.fee_balance, psi.last_paid
    ,mc.class_serial,pt.student_type_2
HAVING
    COALESCE(
        SUM(
            fd.amount_due
            + fd.paid_subject
            + fd.transport
            - fd.exempt
            - fd.paid_subject_exempt
            - fd.transport_exempt
        ),
        0
    ) + psi.fee_balance > 0
ORDER BY mc.class_serial, due_from_month
 LIMIT :limit OFFSET :skip;`

    // AND (
    //   CASE
    //     WHEN psi.next_due_month < :session_from THEN (psi.next_due_month + 12)
    //     ELSE psi.next_due_month
    //   END
    // ) <= ANY(ARRAY[:selected_installments])
    const dataResult = await new_conn.query(dataQueryUpd, { replacements });
    const defaulters = dataResult[0];

    return res.send({
      status: 1,
      result: defaulters,
      total_count: defaulters[0]?.total_count,
    });
  } catch (err) {
    console.log("Fee Defaulters Error:", err);
    return res.send({ status: 0, error: err.message });
  }
};


const get_school_fee_transactions = (req, res) => {
  const { session_data, start_date, end_date, classes, sections, print } =
    req.body;
  const limit_query = !print ? ` limit 50 ` : "";
  const { db_name, session_year } = session_data;
  const new_conn = db_connect(db_name);
  const class_query =
    classes && classes.length > 0
      ? (start_date && end_date ? ` AND ` : ` WHERE `) +
      `pt.class_id IN (${classes.join(",")})`
      : ``;
  const section_query =
    sections && sections.length > 0
      ? ` AND pt.section_id IN (${sections.join(",")})`
      : ``;
  //   const sql = `
  //   SELECT class_name, section_name,
  //          SUM(fee_balance) AS total_balance, SUM(recieved) AS recieved, SUM(amt_due) - sum(running_bal) + SUM(fee_balance) AS amt_due,
  //          SUM(rebate) AS rebate, SUM(exemption) AS exemption
  //   FROM (
  //     SELECT pt.class_name, pt.section_name,
  //            tt.paid_amt AS recieved, tt.amt_due AS amt_due, tt.rebate AS rebate, tt.exemption_amt AS exemption,tt.balance as running_bal,
  //            (CASE WHEN ROW_NUMBER() OVER (PARTITION BY psi.fee_balance) = 1 THEN fee_balance ELSE 0 END) AS fee_balance
  //     FROM transaction_tables tt
  //     JOIN promotion_tables pt ON pt.id = tt.p_id
  //     JOIN paid_student_installments psi ON psi.promotion_id = pt.id
  //     WHERE tt."txn_date" > '${start_date}' AND tt."txn_date" <= '${end_date}'
  //     ${class_query}
  //     ${section_query}
  //   ) x
  //   GROUP BY class_name, section_name
  //   LIMIT 50
  // `;
  // Parse original dates
  const originalStartDate = new Date(start_date);
  const originalEndDate = new Date(end_date);

  // Add 1 day to both
  originalStartDate.setDate(originalStartDate.getDate() + 1);
  originalEndDate.setDate(originalEndDate.getDate() + 1);

  // Format back to YYYY-MM-DD
  const adjustedStartDate = originalStartDate.toISOString().split('T')[0];
  const adjustedEndDate = originalEndDate.toISOString().split('T')[0];

  const conditions = [
    `tt.session = '${session_year}'`,                     // note quotes around session
    `tt.txn_date > '${start_date}'`,
    `tt.txn_date <= '${end_date}'`,
    `tt.cancel_status = 0`,
  ];

  // 2. Add class & section filters if provided
  if (classes?.length) {
    conditions.push(`pt.class_id IN (${classes.join(',')})`);
  }
  if (sections?.length) {
    conditions.push(`pt.section_id IN (${sections.join(',')})`);
  }

  // 3. Join them with AND
  const whereClause = `WHERE ` + conditions.join(' AND ');

  // 4. Put it all together
  const sql = `
  SELECT
    pt.class_name,
    pt.section_name,
    SUM(tt.final_balance) AS total_balance,
    SUM(tt.paid_amt)      AS received,
      ((SUM(tt.amt_due) + SUM(tt.final_balance))- SUM(tt.balance)) AS amt_due,
    SUM(tt.rebate)        AS rebate,
    SUM(tt.exemption_amt) AS exemption
  FROM transaction_tables tt
  JOIN promotion_tables pt
    ON pt.id = tt.p_id
    inner join m_classes mc on mc.id = pt.class_id
  JOIN paid_student_installments psi
    ON psi.promotion_id = pt.id
  ${whereClause}
  GROUP BY pt.class_name, pt.section_name,mc.class_serial  order by mc.class_serial;
`;


  new_conn
    .query(sql)

    .then((result) => {
      return res.send({ status: 1, result: result[0] });
    })
    .catch((err) => {
      console.log(err);
    });
};

const get_fee_installment_options = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_fee_installment_options_func(new_conn, req, res);
};

const get_st_transport_report = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_transport_report_func(new_conn, req, res);
};

const get_st_subject_report = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_subject_report_func(new_conn, req, res);
};

const save_school_json = (req, res) => {
  save_school_json_func(req, res);
};

const upload_zip_file = (req, res) => {
  try {
    const v_storage = multer.diskStorage({
      destination: function (req, file, cb) {
        const db_name = file.originalname.split("~")[0];
        cb(null, "Files/" + db_name + "/Students");
      },
      filename: function (req, file, cb) {
        // Use the original file name for the uploaded file
        cb(null, file.originalname.split("~")[1]);
      },
    });
    let upload = multer({ storage: v_storage }).single("zip-file");
    upload(req, res, function (err) {
      if (!req.file) {
        return res.send("Please select an image to upload");
      } else {
        const db_name = req.file.originalname.split("~")[0];
        const zip = new AdmZip(
          "Files/" +
          db_name +
          "/Students/" +
          req.file.originalname.split("~")[1]
        );
        zip.extractAllTo("Files/" + db_name + "/Students", /*overwrite*/ true);
        res.send("success");
      }
    });
  } catch (error) {
    console.error("Error:", error);
    res
      .status(500)
      .json({ error: "An error occurred while processing the files." });
  }
};

const delete_databases = (req, res) => {
  delete_databases_func(req, res);
};

const get_st_annual_marks = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_annual_marks_func(new_conn, req, res);
};

const create_m_prospectus = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_m_prospectus_func(new_conn, req, res);
};

const update_m_prospectus = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_m_prospectus_func(new_conn, req, res);
};

const delete_m_prospectus = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_m_prospectus_func(new_conn, req, res);
};

const get_m_prospectus = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_m_prospectus_func(new_conn, req, res);
};

const check_weightage_of_class = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  check_weightage_of_class_func(new_conn, req, res);
};

const insert_banners = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  insert_banners_func(new_conn, req, res);
};
const delete_banners = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  deleteBannersFunc(new_conn, req, res);
};

const get_school_banners = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_school_banners_func(new_conn, req, res);
};

const insert_school_bio = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  insert_school_bio_func(new_conn, req, res);
};

const get_school_bio = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_school_bio_func(new_conn, req, res);
};

const get_school_contact_options = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_school_contact_options_func(new_conn, req, res);
};

const insert_management_message = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  insert_management_message_func(new_conn, req, res);
};

const delete_management_func = (req, res) => {   
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_management_message_func(new_conn, req, res);
};

const insert_news = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  insert_news_func(new_conn, req, res);
};

const update_news = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_news_func(new_conn, req, res);
};

const get_news = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_news_func(new_conn, req, res);
};

const delete_news = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_news_func(new_conn, req, res);
};

const insert_facilities = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  insert_facilities_func(new_conn, req, res);
};

const update_facilities = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_facilities_func(new_conn, req, res);
};

const get_facilities = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_facilities_func(new_conn, req, res);
};

const delete_facilities = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_facilities_func(new_conn, req, res);
};

const submit_social_links = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  submit_social_links_func(new_conn, req, res);
};

const get_social_links = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_social_links_func(new_conn, req, res);
};

const submit_locations = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  submit_locations_func(new_conn, req, res);
};

const get_locations = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_locations_func(new_conn, req, res);
};

const insert_academics = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  insert_academics_func(new_conn, req, res);
};
const driver_login = (req, res) => {
  const { session_data } = req.body;
  // const { db_name } = session_data;
  // const new_conn = db_connect(db_name);
  driver_login_func(req, res);
};
const reset_driver_password = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  reset_driver_password_func(new_conn, req, res);
};
const reset_admin_password_func = (req, res) => {
  const { db_name } = req.body;
  const new_conn = db_connect(db_name);
  reset_admin_password(new_conn, req, res);
};

const insert_enquiry = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  createEnquiry(new_conn, req, res);
};

const update_academics = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_academics_func(new_conn, req, res);
};

const get_academics = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_academics_func(new_conn, req, res);
};

const delete_academics = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_academics_func(new_conn, req, res);
};

const web_configuration = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  web_configuration_func(new_conn, req, res);
};

const get_web_configuration = async (req, res) => {
  const { session_data, website } = req.body;

  if (website) {
    const schoolData = await Modal.m_school_database.findOne({
      where: { website },
      attributes: ["db_name"],
    });

    if (schoolData) {
      req.body.session_data = { ...session_data, db_name: schoolData.db_name };
      const new_conn = db_connect(schoolData.db_name);
      get_web_configuration_func(new_conn, req, res);
    } else {
      return res.status(404).json({ message: "School not found" });
    }
  } else {
    const { db_name } = session_data;
    const new_conn = db_connect(db_name);
    get_web_configuration_func(new_conn, req, res);
  }
};

const update_facilitiesstatus = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_facilitiesstatus_func(new_conn, req, res);
};
const update_social_link_status = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_social_link_status_func(new_conn, req, res);
};
const update_academic_status = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  updatestatus_academics_func(new_conn, req, res);
};
const update_news_status = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_news_status_func(new_conn, req, res);
};

const delete_whole_st_data = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_whole_st_data_func(new_conn, req, res);
};
const insert_prefix_details = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  insertSchoolPrefix(new_conn, req, res);
};

const get_prefix_details = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getSchoolPrefix(new_conn, req, res);
};
const get_alloted_schedule = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_alloted_schedule_func(new_conn, req, res);
};
const getDesignationAndSchoolPrefixfunc = (req, res) => {
  const { db_name } = req.body;
  const new_conn = db_connect(db_name);
  getDesignationAndSchoolPrefix(new_conn, req, res);
};
const get_desgination_dataFunc = (req, res) => {
  const { db_name } = req.body;
  const new_conn = db_connect(db_name);
  get_desgination_data(new_conn, req, res);
};


const send_driver_otp = async (req, res) => {
  const { session_data, school_code } = req.body;
  if (school_code) {
    const schoolData = await Modal.m_school_database.findOne({
      where: { branch_code: school_code },
      attributes: ["db_name"]
    });

    if (!schoolData || !schoolData.db_name) {
      return res.status(400).json({ error: "Invalid school code" });
    }
    const { db_name } = session_data;
    const new_conn = db_connect(db_name);
    send_driver_otp_func(new_conn, req, res);
  } else {
    const { db_name } = session_data;
    const new_conn = db_connect(db_name);
    send_driver_otp_func(new_conn, req, res);
  }
};

const update_driver_password = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_driver_password_func(new_conn, req, res);
};

//---------------------------------------------Student_API---------------------------------------------//

const student_login = (req, res) => {
  // const { user_name } = req.body;
  // const db_name = user_name.split(".")[0];
  // const new_conn = db_connect(db_name);
  student_login_func(req, res);
};

const create_st_leaves = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_st_leaves_func(new_conn, req, res);
};

const get_st_leaves = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_leaves_func(new_conn, req, res);
};

const like_media = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  like_media_func(new_conn, req, res);
};

const remove_liked_media = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  remove_liked_media_func(new_conn, req, res);
};

const create_school_activity = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_school_activity_func(new_conn, req, res);
};
const create_master_school_activity = (req, res) => {
  const { session_data } = req.body;
  create_master_school_activity_func(req, res);
};

const get_master_school_activity = (req, res) => {
  const { session_data } = req.body;
  get_master_school_activity_func(req, res);
};

const update_school_activity = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_school_activity_func(new_conn, req, res);
};

const get_school_activity = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_school_activity_func(new_conn, req, res);
};
const get_monthly_class_attendance_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_monthly_class_attendance(new_conn, req, res);
};
const delete_school_activity = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_school_activity_func(new_conn, req, res);
};

const create_event_gallery = (req, res) => {
  //  const { session_data } = req.body;
  // const { db_name } = session_data;
  // const new_conn = db_connect(db_name);
  create_event_gallery_func(req, res);
};

const delete_event_gallery = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_event_gallery_func(new_conn, req, res);
};

const delete_event_media = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_event_media_func(new_conn, req, res);
};

const get_event_gallery = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_event_gallery_func(new_conn, req, res);
};
const update_event_gallery_status = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_event_gallery_status_func(new_conn, req, res);
};

const upload_assignment_documents = (req, res) => {
  //  const { session_data } = req.body;
  // const { db_name } = session_data;
  // const new_conn = db_connect(db_name);
  upload_assignment_documents_func(req, res);
};

const get_st_assignments = (req, res) => {
  console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_assignments_func(new_conn, req, res);
};

const create_assignments = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_assignments_func(new_conn, req, res);
};


const update_assignments = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_assignments_func(new_conn, req, res);
};

const delete_assignments = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_assignments_func(new_conn, req, res);
};

const delete_docs = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_docs_func(new_conn, req, res);
};

const get_assignments = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_assignments_func(new_conn, req, res);
};

const add_new_media = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  add_new_media_func(req, res);
};

const update_event_gallery = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_event_gallery_func(new_conn, req, res);
};

const upload_gallery_pics = (req, res) => {
  // const { session_data } = req.body;
  // const { db_name } = session_data;
  // const new_conn = db_connect(db_name);
  upload_gallery_pics_func(req, res);
};

const staff_registration = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  staff_registration_func(new_conn, req, res);
};

const staff_contacts = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  staff_contacts_func(new_conn, req, res);
};

const staff_info_update = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  staff_info_update_func(new_conn, req, res);
};

const staff_documents = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  staff_documents_func(new_conn, req, res);
};

const get_staff_list = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_staff_list_func(new_conn, req, res);
};
const get_staff_list_roles = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_staff_list_roles_func(new_conn, req, res);
};

const create_user_role = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_user_role_func(new_conn, req, res);
};

const get_staff_documents = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_staff_documents_func(new_conn, req, res);
};

const delete_staff = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_staff_func(new_conn, req, res);
};

const get_leave_reqs = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_leave_reqs_func(new_conn, req, res);
};

const leave_action = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  leave_action_func(new_conn, req, res);
};

const get_st_time_table = (req, res) => {
  const { db_name } = req.body;
  // const db_name = user_name.split('.')[0];
  const new_conn = db_connect(db_name);
  get_st_time_table_func(new_conn, req, res);
};

const create_teacher_subject = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_teacher_subject_func(new_conn, req, res);
};

const get_teacher_subject = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_teacher_subject_func(new_conn, req, res);
};

const update_teacher_subject = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_teacher_subject_func(new_conn, req, res);
};

const delete_teacher_subject = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_teacher_subject_func(new_conn, req, res);
};

// const create_st_transaction = async (req, res) => {
//   // console.log(req.body);
//   const {
//     p_id,
//     paid_amt,
//     amt_due,
//     rebate,
//     exemption_amt,
//     installments,
//     session,
//     balance,
//     student_fee_details,
//     next_due_month_arr,
//     paid_install_inc,
//     full_paid,
//     promotion_id,
//     user_name,
//     txn_no,
//     rct_prefix,
//   } = req.body;
//   console.log(req.body);
//   const db_name = user_name.split(".")[0];

//   // const { session_year, db_name } = session_data;

//   try {
//     const new_conn = db_connect(db_name);
//     const transaction = await new_conn.transaction();
//     // console.log("next_due_month_arr=============>");
//     // console.log(next_due_month_arr);

//     const transaction_schema = await new_conn.define(
//       "transaction_table",
//       transaction_modal
//     );
//     const transaction_detail_schema = await new_conn.define(
//       "transaction_detail_table",
//       transaction_detail_modal
//     );
//     const paid_student_installments = await new_conn.define(
//       "paid_student_installments",
//       paid_student_installments_modal
//     );

//     const next_due_month =
//       next_due_month_arr.length > 0 ? next_due_month_arr[0].deposit_month : 0;

//     const up_paid_installment_cols = full_paid
//       ? {}
//       : {
//           paid_installments: new_conn.literal(
//             "paid_installments +" + paid_install_inc
//           ),
//           next_due_month: next_due_month,
//         };
//     const transaction_response = await transaction_schema.create({
//       p_id,
//       paid_amt,
//       amt_due,
//       rebate,
//       exemption_amt,
//       installments,
//       session,
//       balance,
//       txn_no,
//       payment_gateway: "Razor-Pay",
//       pay_mode: 4,
//     });
//     const rct_id =
//       (rct_prefix?.prefix ? rct_prefix?.prefix + "-" : "") +
//       createNumber(transaction_response.id, rct_prefix?.digits);
//     await transaction_schema.update(
//       {
//         rct_id,
//       },
//       {
//         where: {
//           id: transaction_response.id,
//         },
//       }
//     );
//     const trans_details_arr = student_fee_details.map((item) => {
//       return {
//         fee_collection_id: transaction_response.id,
//         fee_head_id: item.fee_head,
//         fee_head_name: item.fee_head_name,
//         amount: parseFloat(item.amount),
//         exemption: parseFloat(item.exemption),
//         fee_type: item.fee_type,
//       };
//     });

//     const transaction_details_response =
//       await transaction_detail_schema.bulkCreate(trans_details_arr, {
//         transaction,
//       });

//     const existingInstallment = await paid_student_installments.findOne({
//       where: { promotion_id },
//       attributes: ["transaction_data"],
//       transaction,
//     });

//     // Get the previous transaction_data or set it as an empty string if null
//     const previousTransactionData = existingInstallment?.transaction_data || "";

//     // Concatenate the new transaction data with the existing one
//     const newTransactionData =
//       previousTransactionData +
//       transaction_response.id +
//       "~" +
//       installments +
//       "|";

//     const updateData = {
//       fee_balance: balance,
//       last_paid: new Date(),
//       last_paid_amt: parseInt(paid_amt),
//       last_receipt_no: transaction_response.id,
//       ...up_paid_installment_cols,
//     };
//     if (next_due_month != 0) {
//       updateData.transaction_data = newTransactionData;
//     }
//     const paid_installment_response = await paid_student_installments.update(
//       { updateData },
//       {
//         where: {
//           promotion_id,
//         },
//       },
//       { transaction }
//     );
//     await transaction.commit();
//     // await razorpay.orders.create(options);
//     console.log({
//       status: 1,
//       transaction_response,
//       transaction_details_response,
//       paid_installment_response,
//     });
//     return res.send({
//       status: 1,
//       transaction_response,
//       transaction_details_response,
//       paid_installment_response,
//     });
//   } catch (error) {
//     console.log(error);
//     await transaction.rollback();
//     return res.send({ status: 0 });
//   }
// };

// const create_st_transaction = async (req, res) => {
//   const {
//     p_id,
//     paid_amt,
//     amt_due,
//     rebate,
//     exemption_amt,
//     installments,
//     session,
//     balance,
//     student_fee_details,
//     next_due_month_arr,
//     paid_install_inc,
//     full_paid,
//     promotion_id,
//     installment_months,
//     session_data,
//     rct_prefix,
//     transaction_date,
//     collection_exec_id,
//     payment_gateway,
//     pay_mode,
//     txn_no,
//     fee_remark,
//   } = req.body;
//   const { session_year, db_name } = session_data;
//   const new_conn = db_connect(db_name);
//   const transaction = await new_conn.transaction();

//   const next_due_month =
//     next_due_month_arr.length > 0 ? next_due_month_arr[0].deposit_month : 0;

//   const up_paid_installment_cols = full_paid
//     ? {}
//     : {
//       paid_installments: new_conn.literal(
//         "paid_installments +" + paid_install_inc
//       ),
//       next_due_month: next_due_month,
//     };

//   const transaction_schema = await new_conn.define(
//     "transaction_table",
//     transaction_modal
//   );
//   const transaction_detail_schema = await new_conn.define(
//     "transaction_detail_table",
//     transaction_detail_modal
//   );
//   const paid_student_installments = await new_conn.define(
//     "paid_student_installments",
//     paid_student_installments_modal
//   );

//   try {
//     const transaction_response = await transaction_schema.create({
//       p_id,
//       paid_amt,
//       amt_due: 0,
//       rebate,
//       exemption_amt,
//       installments,
//       installment_months,
//       session,
//       balance,
//       txn_no,
//       pay_mode: 4,
//       txn_date: transaction_date,
//       collection_exec_id,
//       payment_gateway: "Razor_pay",
//       fee_remark,
//     });

//     const rct_id =
//       (rct_prefix?.prefix ? rct_prefix?.prefix + "-" : "") +
//       createNumber(transaction_response.id, rct_prefix?.digits);
//     await transaction_schema.update(
//       {
//         rct_id,
//       },
//       {
//         where: {
//           id: transaction_response.id,
//         },
//       }
//     );

//     const trans_details_arr = student_fee_details.map((item) => {
//       const fee_head_serial_base = item?.fee_head_name?.split("~")?.[1];
//       const fee_head_serial =
//         item.fee_head < 0
//           ? Math.abs(item.fee_head) + 100
//           : fee_head_serial_base;

//       return {
//         fee_collection_id: transaction_response.id,
//         fee_head_id: item.fee_head,
//         fee_head_name: item?.fee_head_name?.split("~")?.[0],
//         amount: parseInt(item.amount),
//         exemption: item.exemption,
//         fee_type: item.fee_type,
//         createdAt: transaction_date,
//         fee_head_serial: fee_head_serial,
//       };
//     });

//     await transaction_detail_schema.bulkCreate(trans_details_arr, {
//       transaction,
//     });

//     const existingInstallment = await paid_student_installments.findOne({
//       where: { promotion_id },
//       attributes: ["transaction_data"],
//       transaction,
//     });

//     const previousTransactionData = existingInstallment?.transaction_data || "";
//     const newTransactionData =
//       previousTransactionData +
//       transaction_response.id +
//       "~" +
//       installments +
//       "|";

//     const updateData = {
//       fee_balance: balance,
//       last_paid: transaction_date,
//       last_paid_amt: parseInt(paid_amt),
//       last_receipt_no: transaction_response.id,
//       ...up_paid_installment_cols,
//     };
//     // if (next_due_month != 0) {
//     updateData.transaction_data = newTransactionData;
//     // }

//     await paid_student_installments.update(updateData, {
//       where: {
//         promotion_id,
//       },
//       transaction,
//     });
//     // sendPushNotification()
//     await transaction.commit();
//     return res.send({
//       status: 1,
//       transaction_response,
//       transaction_id: transaction_response?.id,
//     });
//   } catch (error) {
//     await transaction.rollback();
//     return res.send({ status: 0 });
//   }
// };


const create_st_transaction = async (req, res) => {
  const {
    p_id,
    paid_amt,
    amt_due,
    rebate,
    exemption_amt,
    installments,
    session,
    balance,
    student_fee_details,
    next_due_month_arr,
    paid_install_inc,
    full_paid,
    promotion_id,
    installment_months,
    session_data,
    rct_prefix,
    transaction_date,
    collection_exec_id,
    payment_gateway,
    pay_mode,
    txn_no,
    fee_remark,
  } = req.body;
  console.log("=======>", student_fee_details);

  const { session_year, db_name } = session_data;
  const new_conn = db_connect(db_name);
  const transaction = await new_conn.transaction();

  const next_due_month =
    next_due_month_arr.length > 0 ? next_due_month_arr[0].deposit_month : 0;

  const up_paid_installment_cols = full_paid
    ? {}
    : {
      paid_installments: new_conn.literal(
        "paid_installments +" + paid_install_inc
      ),
      next_due_month: next_due_month,
    };

  const transaction_schema = await new_conn.define(
    "transaction_table",
    transaction_modal
  );
  const transaction_detail_schema = await new_conn.define(
    "transaction_detail_table",
    transaction_detail_modal
  );
  const paid_student_installments = await new_conn.define(
    "paid_student_installments",
    paid_student_installments_modal
  );
  const fee_due_month_wise_schema = new_conn.define("fee_due_month_wise", fee_due_month_wise_modal);
  try {
    const transaction_response = await transaction_schema.create({
      p_id,
      paid_amt,
      amt_due: 0,
      rebate,
      exemption_amt,
      installments,
      installment_months,
      session,
      balance,
      txn_no,
      pay_mode: 4,
      txn_date: transaction_date,
      collection_exec_id,
      payment_gateway: "Razor_pay",
      fee_remark,
    });

    const rct_id =
      (rct_prefix?.prefix ? rct_prefix?.prefix + "-" : "") +
      createNumber(transaction_response.id, rct_prefix?.digits);
    await transaction_schema.update(
      {
        rct_id,
      },
      {
        where: {
          id: transaction_response.id,
        },
      }
    );

    const trans_details_arr = student_fee_details.map((item) => {
      const fee_head_serial_base = item?.fee_head_name?.split("~")?.[1];
      const fee_head_serial =
        item.fee_head < 0
          ? Math.abs(item.fee_head) + 100
          : fee_head_serial_base;

      return {
        fee_collection_id: transaction_response.id,
        fee_head_id: item.fee_head,
        fee_head_name: item?.fee_head_name?.split("~")?.[0],
        amount: parseInt(item.amount),
        exemption: item.exemption,
        fee_type: item.fee_type,
        createdAt: transaction_date,
        fee_head_serial: fee_head_serial,
      };
    });

    await transaction_detail_schema.bulkCreate(trans_details_arr, {
      transaction,
    });

    const existingInstallment = await paid_student_installments.findOne({
      where: { promotion_id },
      attributes: ["transaction_data"],
      transaction,
    });

    const previousTransactionData = existingInstallment?.transaction_data || "";
    const newTransactionData =
      previousTransactionData +
      transaction_response.id +
      "~" +
      installments +
      "|";

    const updateData = {
      fee_balance: balance,
      last_paid: transaction_date,
      last_paid_amt: parseInt(paid_amt),
      last_receipt_no: transaction_response.id,
      ...up_paid_installment_cols,
    };
    // if (next_due_month != 0) {
    updateData.transaction_data = newTransactionData;
    // }

    await paid_student_installments.update(updateData, {
      where: {
        promotion_id,
      },
      transaction,
    });
    const installmentMonthArr = installment_months
      ?.split(",")
      .map((m) => parseInt(m.trim()))
      .filter((m) => !isNaN(m));

    for (const month of installmentMonthArr) {
      await fee_due_month_wise_schema.update(
        {
          is_paid: true,
          rct_no: transaction_response.id,
          updatedAt: new Date(),
        },
        {
          where: {
            p_id,
            fee_month: month,
            session: session_year,
          },
          transaction,
        }
      );
    }
    // sendPushNotification()
    await transaction.commit();
    return res.send({
      status: 1,
      transaction_response,
      transaction_id: transaction_response?.id,
    });
  } catch (error) {
    logErrorToFile('', '1', req, 'create_st_transaction', error)
    await transaction.rollback();
    return res.send({ status: 0 });
  }
};
const get_st_teachers = (req, res) => {
  console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_teachers_func(new_conn, req, res);
};

const get_exam_scheme = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_exams_and_schedule_func(new_conn, req, res);
};

const get_st_attendance = (req, res) => {
  // console.log(JSON.stringify(req.body));
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_attendance_func(new_conn, req, res);
};

const get_st_event_gallery = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_event_gallery_func(new_conn, req, res);
};

const get_st_exams = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_exams_func(new_conn, req, res);
};

const get_st_marks_app = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_marks_app_func(new_conn, req, res);
};
const send_student_otp = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  send_student_otp_func(new_conn, req, res);
};
const update_student_password = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_student_password_func(new_conn, req, res);
};

const get_st_school_details = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_school_details_func(new_conn, req, res);
};
const add_subscriber = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  insertSubscriberfunc(new_conn, req, res);
};
const update_exemp_reason = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  updateExemptedReason(new_conn, req, res);
};
const add_exempt_option = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  insertexemptoptionfunc(new_conn, req, res);
};
const get_exempt_option = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getexemptoptionptfunc(new_conn, req, res);
};
const get_subscriber = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getSubscribersfunc(new_conn, req, res);
};

const update_st_fcm_id = (req, res) => {
  // console.log(req.body);
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_st_fcm_id_func(new_conn, req, res);
};

const get_st_notifications = (req, res) => {

  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_st_notifications_func(new_conn, req, res);
};

const pay_st = async (req, res) => {
  const { amount, currency } = req.body;
  try {
    const options = {
      amount: amount * 100, // in paise
      currency: currency || 'INR',
      receipt: 'order_' + Date.now(),
    };

    const order = await razorpay.orders.create(options);
    res.json({ orderId: order.id, amount });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    res.status(500).json({ error: "Could not create Razorpay order" });
  }
};

const add_event_participants = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;

  const new_conn = db_connect(db_name);
  add_event_participants_func(new_conn, req, res);
};

const remove_event_participants = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  remove_event_participants_func(new_conn, req, res);
};

const get_event_details = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_event_details_func(new_conn, req, res);
};
const insert_school_contacts_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  inserSchoolContact(new_conn, req, res);
};
const reset_student_password_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  reset_student_password(new_conn, req, res);
};
const get_school_info_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(decryptData(db_name));
  get_school_info(new_conn, req, res);
};
const get_school_news_and_acad_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(decryptData(db_name));
  get_academic_and_news_info(new_conn, req, res);
};
const addAnnouncementfunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  addAnnouncement(new_conn, req, res);
};
const deleteAnnouncementfunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  deleteAnnouncement(new_conn, req, res);
};
const updateAnnouncementfunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  updateAnnouncement(new_conn, req, res);
};
const updateAnnouncementStatusfunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  updateAnnouncementStatus(new_conn, req, res);
};
const getAllAnnouncementsfunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getAllAnnouncements(new_conn, req, res);
};
const update_facilities_media = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_facility_media_func(new_conn, req, res);
};
const get_gallery_and_facilities_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(decryptData(db_name));
  get_gallery_and_facilities_info(new_conn, req, res);
};
const get_staff_and_feedback_info_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(decryptData(db_name));
  get_staff_and_feedback_info(new_conn, req, res);
};
const get_event_and_staff_info_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(decryptData(db_name));
  get_event_and_staff_info(new_conn, req, res);
};
const update_website_visibility = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_website_visibility_func(new_conn, req, res);
};

const get_CancelledTransactions_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getCancelledTransactions(new_conn, req, res);
};
const getBirthdayAndLocationFunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(decryptData(db_name));
  getStudentsAndFeedback(new_conn, req, res);
};
const create_m_questions = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_m_questions_func(new_conn, req, res);
};
const create_allot_exam = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  create_allot_exam_func(new_conn, req, res);
};
const getQuizDataBySession = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getQuizDataBySessionFunc(new_conn, req, res);
};

const update_m_questions = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_m_questions_func(new_conn, req, res);
};
const get_menus = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  if (db_name != "admin") {
    const new_conn = db_connect(db_name);
    get_menus_func(new_conn, req, res);
  } else {
    get_menus_func(undefined, req, res);
  }
};
const get_system_role_list = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  if (db_name != "admin") {
    const new_conn = db_connect(db_name);
    get_system_role_list_func(new_conn, req, res);
  } else {
    get_system_role_list_func(undefined, req, res);
  }
};
const create_system_role = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  if (db_name != "admin") {
    const new_conn = db_connect(db_name);
    create_system_role_func(new_conn, req, res);
  } else {
    create_system_role_func(undefined, req, res);
  }
};
const getSystemUserMenu = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  if (db_name != "admin") {
    const new_conn = db_connect(db_name);
    getSystemUserMenuFunc(new_conn, req, res);
  } else {
    getSystemUserMenuFunc(undefined, req, res);
  }
};

const delete_m_questions = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  delete_m_questions_func(new_conn, req, res);
};
const staff_search = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  staff_search_func(new_conn, req, res);
};
const get_m_questions = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_m_questions_func(new_conn, req, res);
};

const update_exam_statusFunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_exam_status(new_conn, req, res);
};
const delete_exam_data = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  deleteExamValuesFunc(new_conn, req, res);
};
const send_birthday_wish = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  send_birthday_wish_func(new_conn, req, res);
};
const add_fee_setting = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  add_fee_setting_func(new_conn, req, res);
};
const get_fee_setting = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_fee_setting_func(new_conn, req, res);
};
const update_driver_location = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_driver_location_func(new_conn, req, res);
};
const get_user_role = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_user_role_func(new_conn, req, res);
};
const getStudentTransportDetails = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getStudentTransportDetailsFunc(new_conn, req, res);
};
const getUserMenu = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getUserMenuFunc(new_conn, req, res);
};
const get_assigned_user_role = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_assigned_user_role_func(new_conn, req, res);
};
const saveAnswer = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  saveAnswerFunc(new_conn, req, res);
};
const getUserResult = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getUserResultFunc(new_conn, req, res);
};
const deleteUserAccessRoles = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  deleteUserAccessRolesFunc(new_conn, req, res);
};

const get_master_subject = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_name == "admin" ? db_name : db_connect(db_name);
  get_master_subject_func(new_conn, req, res);
};
const update_staff_academic_details = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_staff_academic_details_func(new_conn, req, res);
};

const getAllLedgerEntriesFunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getAllLedgerEntries(new_conn, req, res);
};
const createLedgerEntryFunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  createLedgerEntry(new_conn, req, res);
};

const uploadLedgerImageFunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  uploadLedgerImage(new_conn, req, res);
};



const deleteLedgerEntryFunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  deleteLedgerEntry(new_conn, req, res);
};
const profit_loss = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  profit_loss_func(new_conn, req, res);
};

// const deletePayhead = (req, res) => {
//   const { session_data } = req.body;
//   const { db_name } = session_data;
//   const new_conn = db_connect(db_name);
//   deletePayheadfunc(new_conn, req, res);
// };
const updateLedgerEntryFunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  updateLedgerEntry(new_conn, req, res);
};
const storeAllStudentsFeeDueMonthWise = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  storeAllStudentsFeeDueMonthWiseFunc(new_conn, req, res);
};
const updateFeeDueRecords = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  updateFeeDueRecordsFunc(new_conn, req, res);
};
const get_data_test = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_data_test_func(new_conn, req, res);
};

const Estimated_Collection = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  Estimated_Collection_func(new_conn, req, res);
};



const insert_visitor = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  insert_visitor_func(new_conn, req, res);
};



const update_visitor_out_time_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_visitor_out_time(new_conn, req, res);
};

const get_all_visitors = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_all_visitors_func(new_conn, req, res);
};

const staff_login = (req, res) => {
  // const { session_data } = req.body;
  // const { db_name } = session_data;
  // const new_conn = db_connect(db_name);
  staff_login_func(req, res);
};
const school_details_app_func = (req, res) => {
  // const { session_data } = req.body;
  // const { db_name } = session_data;
  // const new_conn = db_connect(db_name);
  school_details_app(req, res);
};

const getBusWiseTransportReportFunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  getBusWiseTransportReport(new_conn, req, res);
};
const get_all_subjects_tableFunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_all_subjects_table(new_conn, req, res);
};
const class_wise_attendenceFunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  class_wise_attendence(new_conn, req, res);
};
const staff_wise_attendenceFunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  staff_wise_attendence(new_conn, req, res);
};

const student_wise_attendenceFunc = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  student_wise_attendence(new_conn, req, res);
};


const send_admin_otp = (req, res) => {
  const { db_name } = req.body;
  const new_conn = db_connect(db_name);
  send_admin_otp_func(new_conn, req, res);
};
const send_admin_password = (req, res) => {
  const { db_name } = req.body;
  const new_conn = db_connect(db_name);
  send_admin_password_func(new_conn, req, res);
};
const update_logout_time_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  update_logout_time(new_conn, req, res);
};
const get_all_login_history_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_all_login_history(new_conn, req, res);
};
const get_student_report_card_func = (req, res) => {
  const { session_data } = req.body;
  const { db_name } = session_data;
  const new_conn = db_connect(db_name);
  get_student_report_card(new_conn, req, res);
};





module.exports = {
  //----------------///\
  uploadLedgerImageFunc,
  get_desgination_dataFunc,
  get_student_report_card_func,
  get_all_login_history_func,
  update_logout_time_func,
  upload_st_marks,
  get_monthly_class_attendance_func,
  reset_admin_password_func,
  send_admin_otp,
  send_admin_password,
  school_details_app_func,
  student_wise_attendenceFunc,
  class_wise_attendenceFunc,
  staff_wise_attendenceFunc,

  get_all_subjects_tableFunc,
  getBusWiseTransportReportFunc,
  update_visitor_out_time_func,
  staff_login,
  insert_visitor,
  get_all_visitors,
  profit_loss,
  Estimated_Collection,
  Subject_Fee_Collection_Report_List,
  get_data_test,
  updateFeeDueRecords,
  storeAllStudentsFeeDueMonthWise,
  deleteLedgerEntryFunc,
  getAllLedgerEntriesFunc,
  updateLedgerEntryFunc,
  createLedgerEntryFunc,
  add_fee_due_monthWise,
  getStudentDetailedInfoByIdFunc,
  create_master_school_activity,
  get_master_school_activity,
  createPayhead,
  getAllPayheads,
  updatePayhead,
  deletePayhead,
  update_staff_academic_details,
  editSubject,
  deleteSubject,
  get_master_subject,
  createnewSubject,
  get_all_subjects,
  get_students_table_list,
  add_system_role,
  getProspectusFollowup,
  insertProspectusFollowup,
  updateAdmissionTaken,
  deleteUserAccessRoles,
  get_staff_list_roles,
  getSystemUserMenu,
  create_system_role,
  get_system_role_list,
  getUserResult,
  saveAnswer,
  getQuizDataBySession,
  create_allot_exam,
  get_assigned_user_role,
  getUserMenu,
  getStudentTransportDetails,
  get_user_role,
  create_user_role,
  staff_search,
  get_menus,
  delete_m_questions,
  update_m_questions,
  update_driver_location,
  get_m_questions,
  send_driver_otp,
  update_driver_password,
  create_m_questions,
  reset_driver_password,
  driver_login,
  updateOrCreateDriverLocationfunc,
  cancel_prospectus,
  get_login_landing,
  get_fee_header_prospectus_func,
  update_fee_header_prospectus_func,
  get_fee_setting,
  add_fee_setting,
  getDesignationAndSchoolPrefixfunc,
  send_birthday_wish,
  get_staff_and_feedback_info_func,
  update_website_visibility,
  updateDesignation,
  update_facilities_media,
  deleteAnnouncementfunc,
  updateAnnouncementStatusfunc,
  updateAnnouncementfunc,
  delete_banners,
  delete_exam_data,
  update_exam_statusFunc,
  getBirthdayAndLocationFunc,
  get_CancelledTransactions_func,
  get_event_and_staff_info_func,
  get_gallery_and_facilities_func,
  get_school_news_and_acad_func,
  getAllAnnouncementsfunc,
  addAnnouncementfunc,
  get_school_info_func,
  insert_school_contacts_func,
  get_extra_fees,
  get_student_fee_profile,
  get_student_fee_details,
  create_transaction,
  add_subscriber,
  get_subscriber,
  //----------------//
  school_registration,
  update_school_data,
  get_m_school,
  get_school_details,
  register_student,
  update_student_details,
  get_student_list,
  createClass,
  create_fee_profile,
  insert_fee_installments,
  get_classes,
  delete_class,
  create_subject,
  create_chapter,
  create_topics,
  get_subjects,
  update_subject,
  delete_subject,
  update_chapter,
  delete_chapter,
  update_topic,
  delete_topic,
  create_fee_header,
  get_fee_header,
  update_fee_header,
  delete_fee_header,
  student_settings,
  insert_student_fee_exemption,
  get_student_details,
  create_pickups,
  create_transports,
  get_pickups,
  create_routes,
  get_transports,
  get_routes,
  get_student_docs,
  delete_students,
  get_fee_profile,
  update_fee_profile,
  delete_fee_profile,
  update_fee_installments,
  get_fee_installments,
  get_fee_installment_count,
  delete_fee_installments,
  school_login,
  get_login_data,
  delete_school,
  update_class,
  get_fee_dummy_data,
  get_student_subjects,
  get_st_pickups,
  get_st_transports,
  create_st_transports,
  get_student_transport_details,
  create_st_paid_subjects,
  remove_st_paid_subjects,
  get_paid_student_subjects,
  get_st_paid_exemptions,
  del_st_paid_exemptions,
  update_student_transport,
  delete_student_transport,
  get_count_installment_no,
  get_student_fee_history,
  get_student_profile,
  add_fine,
  update_fine,
  get_fee_structure,
  add_late_fee_fine,
  update_late_fee_fine,
  get_late_fee_fine,
  get_all_fines,
  add_other_fee_fine,
  update_other_fee_fine,
  get_other_fee_fine,
  get_st_exemptions,
  save_fee_profile,
  get_first_installment_month,
  add_new_session,
  copy_fee_data,
  get_promotion_list,
  get_demotion_list,
  promote_student,
  demote_student,
  create_school_activity,
  get_school_activity,
  delete_school_activity,
  create_event_gallery,
  delete_event_gallery,
  delete_event_media,
  upload_assignment_documents,
  get_st_assignments,
  create_assignments,
  update_assignments,
  delete_assignments,
  delete_docs,
  get_assignments,
  add_new_media,
  update_event_gallery,
  get_event_gallery,
  upload_gallery_pics,
  update_school_activity,
  staff_registration,
  staff_contacts,
  staff_info_update,
  staff_documents,
  get_staff_list,
  get_staff_documents,
  delete_staff,
  get_leave_reqs,
  leave_action,
  create_m_boards,
  delete_m_boards,
  update_m_boards,
  get_m_boards,
  create_m_classes,
  delete_m_classes,
  update_m_classes,
  get_m_classes,
  save_all_classes,
  create_m_subjects,
  get_m_subjects,
  update_m_subjects,
  delete_m_subjects,
  create_m_chapters,
  update_m_chapters,
  get_m_chapters,
  delete_m_chapters,
  create_m_topics,
  get_m_topics,
  update_m_topics,
  delete_m_topics,
  create_exam,
  get_exam,
  update_exam,
  delete_exam,
  create_time_table,
  update_time_table,
  delete_time_table,
  get_time_table,
  get_school_schedule,
  get_st_time_table,
  create_teacher_subject,
  get_teacher_subject,
  update_teacher_subject,
  delete_teacher_subject,
  submit_teacher_subject_values,
  submit_exams_values,
  get_exam_schedule,
  submit_exam_schedule_values,
  submit_st_marks,
  get_st_marks,
  get_exams_and_schedule,
  get_exam_subjects,
  import_subject_from_board,
  import_classes_from_board,
  staff_bank_details,
  get_drivers_and_conductors,
  update_pickups,
  delete_pickups,
  update_transports,
  delete_transports,
  update_routes,
  delete_routes,
  get_school_contacts,
  update_school_schedule,
  get_class_students,
  get_staff_attendance_list,
  submit_attendance_values,
  submit_staff_attendance_values,
  create_notification_template,
  update_notification_template,
  get_notification_template,
  delete_notification_template,
  send_admin_notifications,
  get_st_list,
  get_staff_options,
  get_sent_notifications,
  get_class_wise_fees,
  daily_fee_collection,
  get_balance_fee,
  get_fee_chart_report,
  get_st_marks_report,
  get_st_class_test_report,
  get_subject_names,
  get_annual_consolidated_report,
  get_exam_marks_report,
  get_class_exams,
  upd_school_status,
  create_event_gallery_data,
  import_school_students,
  get_school_installment_count,
  create_houses,
  update_houses,
  delete_houses,
  get_houses,
  get_student_table_details,
  get_st_school_form_data,
  get_staff_details,
  get_staff_school_form_data,
  update_assignment_docs,
  get_recipt_details,
  get_multiple_classes_fee_profile,
  create_prospectus,
  update_prospectus,
  get_prospectus,
  delete_prospectus,
  get_prospectus_details,
  get_class_header_names,
  insert_marks_weightage,
  update_marks_weightage,
  get_marks_weightage,
  delete_marks_weightage,
  class_wise_full_exam_report,
  class_wise_test_report,
  get_fee_defaulters,
  get_school_fee_transactions,
  get_fee_installment_options,
  get_st_transport_report,
  get_st_subject_report,
  save_school_json,
  upload_zip_file,
  upd_student_status,
  delete_databases,
  get_st_annual_marks,
  create_m_prospectus,
  update_m_prospectus,
  delete_m_prospectus,
  get_m_prospectus,
  check_weightage_of_class,
  insert_banners,
  get_school_banners,
  insert_school_bio,
  get_school_bio,
  get_school_contact_options,
  insert_management_message,
   delete_management_func,
  insert_news,
  update_news,
  get_news,
  delete_news,
  insert_facilities,
  update_facilities,
  get_facilities,
  delete_facilities,
  submit_social_links,
  get_social_links,
  submit_locations,
  get_locations,
  insert_academics,
  update_academics,
  get_academics,
  delete_academics,
  web_configuration,
  get_web_configuration,
  delete_whole_st_data,
  getStudentsWithBirthdayToday,
  createParentFeedback,
  cancel_latest_transaction,
  add_exempt_option,
  get_exempt_option,
  update_exemp_reason,
  delete_exemption_func,
  update_json_file,
  insert_enquiry,
  get_alloted_schedule,
  getStudentTransactionByPIDfunc,
  update_facilitiesstatus,
  update_social_link_status,
  update_academic_status,
  update_news_status,
  get_m_school_designation,
  //----------------------Student APIs------------------------//
  student_login,
  reset_student_password_func,
  create_st_leaves,
  get_st_leaves,
  like_media,
  remove_liked_media,
  create_st_transaction,
  get_st_teachers,
  get_exam_scheme,
  get_st_attendance,
  get_st_event_gallery,
  get_st_exams,
  get_st_marks_app,
  get_st_school_details,
  update_st_fcm_id,
  get_st_notifications,
  pay_st,
  get_event_details,
  fee_exemption_student_list,
  Transport_Opted_Student_list,
  Fee_Balance_Report_List,
  Rebate_Report_List,
  Exemption_Report_List,
  Transport_Fee_Collection_Report_List,
  remove_event_participants,
  add_event_participants,
  getParentFeedback,
  createnewDesignation,
  getDesignation,
  get_m_school_details_data,
  insert_prefix_details,
  get_prefix_details,
  update_event_gallery_status,
  send_student_otp,
  update_student_password,
};
