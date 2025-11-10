const { promotion_Modal } = require("../Modals/Promotion_table");
const { chapter_topics_modal } = require("../Modals/chapter_topics");
const { classModal } = require("../Modals/class_schema");
const { section_Modal } = require("../Modals/class_sections");
const {
  paid_student_installments_modal,
} = require("../Modals/paid_student_installments");
const { school_contacts_modal } = require("../Modals/school_contact_schema");
const { shifts_modal } = require("../Modals/school_shifts");
const { student_modal } = require("../Modals/student_schema");
const { fee_exemption_modal } = require("../Modals/fee_exemption");
const { fee_headers_modal } = require("../Modals/fee_headers");
const { m_fee_months_modal } = require("../Modals/m_fee_months");
const { fee_installments_modal } = require("../Modals/fee_installments_schema");
const { m_fee_modal } = require("../Modals/m_fee_schema");
// const { m_transport_modal } = require("../Modals/m_transport");
const { pickup_modal } = require("../Modals/pickUp_schema");
const { routes_modal } = require("../Modals/routes_schema");
const { school_modal } = require("../Modals/school_data_schema");
const {
  student_subject_transactions_modal,
} = require("../Modals/student_subject");
const { student_transport_modal } = require("../Modals/student_transport");
const { student_documents_modal } = require("../Modals/students_documents");
const { subject_chapters_modal } = require("../Modals/subject_chapters");
const { subject_modal } = require("../Modals/subject_schema");
const { transport_modal } = require("../Modals/transport_schema");
const { m_classes_modal } = require("../Modals/m_classes");
// const { m_subject_modal } = require("../Modals/m_subject_schema");
const { m_chapters_modal } = require("../Modals/m_chapters_schema");
const { m_topics_modal } = require("../Modals/m_topics_schema");

//-------------------------------------------------------------------//

const { student_subject_modal } = require("../Modals/student_subject");
const { transaction_modal } = require("../Modals/transaction_table");
const { fine_modal } = require("../Modals/fine_modal");
const { fine_late_modal } = require("../Modals/fine_late_fee");
const { fine_other_modal } = require("../Modals/fine_other");
const { school_sessions_modal } = require("../Modals/school_sessions");
const { st_leaves_modal } = require("../Modals/st_leaves");
const { school_activities_modal } = require("../Modals/school_activity");
const { event_gallery_modal } = require("../Modals/event_gallery");
const { event_media_modal } = require("../Modals/event_media");
const { assignments_modal } = require("../Modals/assignments");
const { my_fav_media_modal } = require("../Modals/my_fav_media");
const { staff_modal } = require("../Modals/staff_modal");
const { staff_documents_modal } = require("../Modals/staff_documents");
const { exams_modal } = require("../Modals/exam_schema");
const { time_table_modal } = require("../Modals/time_table");
const { m_school_subject_modal } = require("../Modals/m_school_subjects");
const { teacher_subjects_modal } = require("../Modals/teacher_subjects");
const { exam_schedule_modal } = require("../Modals/exam_schedule");
const { student_marks_modal } = require("../Modals/student_marks");
const { transaction_detail_schema } = require("../Modals");
const {
  transaction_detail_modal,
} = require("../Modals/transaction_detail_schema");
const { attendance_modal } = require("../Modals/attendance");
const { notification_master_modal } = require("../Modals/notification_master");
const { notification_user_modal } = require("../Modals/notification_user");
const {
  notification_template_modal,
} = require("../Modals/notification_template");
const { event_participants_modal } = require("../Modals/Event_participants");
const { house_modal } = require("../Modals/Houses");
const { prospectus_Modal } = require("../Modals/prospectus");
const { m_school_classes_modal } = require("../Modals/m_school_classes");
const { marks_weightage_modal } = require("../Modals/Marks_weightage");
const { m_prospectus_Modal } = require("../Modals/m_prospectus");
const { m_banner_modal } = require("../Modals/m_banners");
const { m_news_modal } = require("../Modals/m_news");
const { m_facilities_modal } = require("../Modals/m_facilities");
const { social_links_modal } = require("../Modals/social_links");
const { m_locations_modal } = require("../Modals/m_locations");
const { web_configuration_modal } = require("../Modals/Web_configuration");
const { m_academics_modal } = require("../Modals/m_academics");
const { parent_feedback_modal } = require("../Modals/parent_feedback");
const { m_subscriber_modal } = require("../Modals/m_subscriber");
const { m_designations_modal } = require("../Modals/m_designation");
const { m_school_modal_details } = require("../Modals/m_school_details");
const { m_school_modal } = require("../Modals/m_school_schema");
const { m_school_prefix_modal } = require("../Modals/m_school_prefix");
const { exempt_options_modal } = require("../Modals/exempt_options");
const { m_enquiry_modal } = require("../Modals/m_enquiry");
const { announcement_modal } = require("../Modals/announcement");
const { facility_media_modal } = require("../Modals/facility_media");
const { fee_settings_modal } = require("../Modals/fee_settings");
const { m_question_Modal } = require("../Modals/m_questions");
const { m_answer_Modal } = require("../Modals/m_answer");
const { user_exam_modal } = require("../Modals/user_exam");
const { user_exam_question_modal } = require("../Modals/user_exam_question");
const { menus_modal } = require("../Modals/menus");
const { users_access_role_modal } = require("../Modals/users_access_role");
const { system_roles_modal } = require("../Modals/system_roles");
const { system_access_roles_modal } = require("../Modals/system_access_roles");
const { staff_m_subjects_modal } = require("../Modals/staff_m_subjects");
const { staff_m_classes_modal } = require("../Modals/staff_m_classes");
const { ledger_payhead_modal } = require("../Modals/ledger_payhead");
const { visitor_model } = require("../Modals/visitorschema");
const { account_ledger_modal } = require("../Modals/account_ledger");
const { fee_due_month_wise_modal } = require("../Modals/fee_due_month_wise");
const { prospectus_followup_Modal } = require("../Modals/prospectus_followup");
const { loginHistoryModal } = require("../Modals/login_history");

const table_array = [
  { table_name: "student_subjects", modal: student_subject_modal },
  { table_name: "transaction_table", modal: transaction_modal },
  { table_name: "fine_table", modal: fine_modal },
  { table_name: "fine_late_fee", modal: fine_late_modal },
  { table_name: "fee_settings", modal: fee_settings_modal },
  { table_name: "fine_other_fee", modal: fine_other_modal },
  { table_name: "school_sessions", modal: school_sessions_modal },
  { table_name: "st_leaves", modal: st_leaves_modal },
  { table_name: "school_calenders", modal: school_activities_modal },
  { table_name: "event_gallery", modal: event_gallery_modal },
  { table_name: "event_media", modal: event_media_modal },
  { table_name: "facility_media", modal: facility_media_modal },
  { table_name: "assignments", modal: assignments_modal },
  { table_name: "my_fav_media", modal: my_fav_media_modal },
  { table_name: "staff", modal: staff_modal },
  { table_name: "exams", modal: exams_modal },
  { table_name: "time_table", modal: time_table_modal },
  { table_name: "staff_documents", modal: staff_documents_modal },
  { table_name: "shifts_table", modal: shifts_modal },
  { table_name: "school_contacts", modal: school_contacts_modal },
  { table_name: "students", modal: student_modal },
  {
    table_name: "paid_student_installments",
    modal: paid_student_installments_modal,
  },
  { table_name: "promotion_table", modal: promotion_Modal },
  { table_name: "chapter_topics_table", modal: chapter_topics_modal },
  { table_name: "class_table", modal: classModal },
  { table_name: "class_sections_table", modal: section_Modal },
  { table_name: "fee_exemption", modal: fee_exemption_modal },
  { table_name: "fee_headers", modal: fee_headers_modal },
  { table_name: "fee_installment", modal: fee_installments_modal },
  { table_name: "m_fee_months", modal: m_fee_months_modal },
  { table_name: "m_fee", modal: m_fee_modal },
  { table_name: "pickups_table", modal: pickup_modal },
  { table_name: "routes_table", modal: routes_modal },
  // { table_name: 'school_table', modal: school_modal },
  // { table_name: 'student_subjects', modal: student_subject_transactions_modal },
  { table_name: "student_transports", modal: student_transport_modal },
  { table_name: "student_documents", modal: student_documents_modal },
  { table_name: "subject_chapters_table", modal: subject_chapters_modal },
  { table_name: "subject_table", modal: subject_modal },
  { table_name: "transports_table", modal: transport_modal },
  { table_name: "m_classes", modal: m_school_classes_modal },
  { table_name: "m_subject_table", modal: m_school_subject_modal },
  { table_name: "m_chapters_table", modal: m_chapters_modal },
  { table_name: "m_topics_table", modal: m_topics_modal },
  { table_name: "teacher_subjects", modal: teacher_subjects_modal },
  { table_name: "exam_schedule", modal: exam_schedule_modal },
  { table_name: "student_marks", modal: student_marks_modal },
  { table_name: "transaction_detail_tables", modal: transaction_detail_modal },
  { table_name: "m_attendance", modal: attendance_modal },
  { table_name: "notification_master", modal: notification_master_modal },
  { table_name: "notification_user", modal: notification_user_modal },
  { table_name: "notification_template", modal: notification_template_modal },
  { table_name: "event_participants", modal: event_participants_modal },
  { table_name: "house_tables", modal: house_modal },
  { table_name: "prospectus", modal: prospectus_Modal },
  { table_name: "marks_weightage_table", modal: marks_weightage_modal },
  { table_name: "m_prospectus", modal: m_prospectus_Modal },
  { table_name: "m_banner", modal: m_banner_modal },
  { table_name: "m_news", modal: m_news_modal },
  { table_name: "m_facilities", modal: m_facilities_modal },
  { table_name: "social_links", modal: social_links_modal },
  { table_name: "m_locations", modal: m_locations_modal },
  { table_name: "m_academics", modal: m_academics_modal },
  { table_name: "web_configurations_table", modal: web_configuration_modal },

  { table_name: "parent_feedback", modal: parent_feedback_modal },
  { table_name: "m_designation", modal: m_designations_modal },

  { table_name: "subscriber", modal: m_subscriber_modal },
  { table_name: "m_school_details", modal: m_school_modal_details },
  { table_name: "m_school_prefix", modal: m_school_prefix_modal },
  { table_name: "exempt_option", modal: exempt_options_modal },
  { table_name: "m_enquiry", modal: m_enquiry_modal },
  { table_name: "announcements", modal: announcement_modal },
  { table_name: "m_questions", modal: m_question_Modal },
  { table_name: "m_answers", modal: m_answer_Modal },
  { table_name: "user_exams", modal: user_exam_modal },
  { table_name: "user_exam_questions", modal: user_exam_question_modal },
  { table_name: "menus", modal: menus_modal },
  { table_name: "users_access_role", modal: users_access_role_modal },
  { table_name: "system_roles", modal: system_roles_modal },
  { table_name: "system_access_roles", modal: system_access_roles_modal },
  { table_name: "staff_m_subjects", modal: staff_m_subjects_modal },
  { table_name: "staff_m_classes", modal: staff_m_classes_modal },
  { table_name: "account_payheads", modal: ledger_payhead_modal },
  { table_name: "account_ledgers", modal: account_ledger_modal },
  { table_name: "visitors", modal: visitor_model },
  { table_name: "fee_due_month_wises", modal: fee_due_month_wise_modal },
  { table_name: "prospectus_followups", modal: prospectus_followup_Modal },
  { table_name: "login_histories", modal: loginHistoryModal },


];

const sync_db = (db) => {
  let n = 1;
  return table_array.map(async (item) => {
    const inc_counter =
      item.table_name == "students"
        ? {
          initialAutoIncrement: 1000,
        }
        : {};
    try {
      // console.log(db);
      await db.define(item.table_name, item.modal, inc_counter);
      if (n == table_array.length) {
        db
          .sync
          ()
          .then((res) => {
            console.log("Successfully created and synced database!");
          })
          .catch((err) => {
            console.log(err);
          });
        return;
      } else {
        n = parseInt(n) + 1;
      }
    } catch (error) {
      console.log({ error, item });
    }
  });
};

module.exports = {
  sync_db,
  table_array,
};
