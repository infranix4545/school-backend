const { m_school_database } = require("./m_school_schema");
const { m_designations_databse } = require("./master_school_designation");

const { school_table } = require("./school_data_schema");
const { class_schema } = require("./class_schema");
const { fee_exemption } = require("./fee_exemption");
const { fee_installments } = require("./fee_installments_schema");
const { m_fee_schema } = require("./m_fee_schema");
const { m_transport } = require("./m_transport");
const { paid_student_installments } = require("./paid_student_installments");
const {
  m_fee_installments_months_schema,
} = require("./fee_installments_months");
const { student_schema } = require("./student_schema");
const { m_fee_months_schema } = require("./m_fee_months");
const { student_subject_transactions } = require("./student_subject");
const { student_transport } = require("./student_transport");
const { m_subject_schema } = require("./m_subject_schema");
// const { subject_schema } = require("./subject_schema");
const { shifts_table } = require("./school_shifts");
const { school_contacts } = require("./school_contact_schema");
const { class_sections_schema } = require("./class_sections");
const { student_documents_schema } = require("./students_documents");
const { subject_chapters_schema } = require("./subject_chapters");
const { promotion_schema } = require("./Promotion_table");
const { fee_headers } = require("./fee_headers");
const { transaction_schema } = require("./transaction_table");
const { transaction_detail_schema } = require("./transaction_detail_schema");
const { fine_late_table } = require("./fine_late_fee");
const { fine_other_table } = require("./fine_other");
const { school_sessions } = require("./school_sessions");
const { st_leaves } = require("./st_leaves");
const { school_activities } = require("./school_activity");
const { assignments } = require("./assignments");
const { event_gallery } = require("./event_gallery");
const { my_fav_media } = require("./my_fav_media");
const { event_media } = require("./event_media");
const { staff_documents_schema } = require("./staff_documents");
const { staff_schema } = require("./staff_modal");
const { m_classes_table } = require("./m_classes");
const { m_boards_table } = require("./m_boards");
const { m_chapters_schema } = require("./m_chapters_schema");
const { m_topics_schema } = require("./m_topics_schema");
const { time_table_schema } = require("./time_table");
const { time_table_description_schema } = require("./time_table_description");
const { attendance_schema } = require("./attendance");
const { notification_master } = require("./notification_master");
const { notification_user } = require("./notification_user");
const { notification_template } = require("./notification_template");

const { marks_weightage_modal } = require("./Marks_weightage");
const { menus_modal_schema } = require("./menus");

const { m_banner_modal } = require("./m_banners");
const { m_news_modal } = require("./m_news");
const { m_facilities_modal } = require("./m_facilities");
const { social_links_modal } = require("./social_links");
const { m_locations_modal } = require("./m_locations");
const { system_roles_schema } = require("./system_roles");
const { system_access_role_schema } = require("./system_access_roles");
const { exempt_options } = require("./exempt_options");
const { master_subjects_schema } = require("./master_subjects");


// const { fine_table } = require("./fine_modal");

module.exports = {
  system_access_role_schema,
  system_roles_schema,
  m_school_database,
  m_designations_databse,
  school_table,
  class_schema,
  fee_exemption,
  fee_installments,
  m_fee_schema,
  m_transport,
  paid_student_installments,
  student_schema,
  student_subject_transactions,
  student_transport,
  m_subject_schema,
  m_fee_installments_months_schema,
  m_fee_months_schema,
  shifts_table,
  school_contacts,
  class_sections_schema,
  student_documents_schema,
  subject_chapters_schema,
  promotion_schema,
  fee_headers,
  transaction_schema,
  transaction_detail_schema,
  fine_late_table,
  fine_other_table,
  school_sessions,
  st_leaves,
  school_activities,
  assignments,
  event_gallery,
  my_fav_media,
  event_media,
  staff_documents_schema,
  staff_schema,
  // subject_schema,
  m_classes_table,
  m_boards_table,
  m_chapters_schema,
  m_topics_schema,
  time_table_schema,
  time_table_description_schema,
  attendance_schema,
  notification_master,
  notification_template,
  notification_user,
  menus_modal_schema,
  exempt_options,
  master_subjects_schema
  // fine_table
};
