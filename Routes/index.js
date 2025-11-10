const express = require("express");
const router = express.Router();
const Controller = require("../Controllers");
const userauth = require("../auth/jwt");

router.get("/", async (req, res) => {
  res.send("Welcome to School App");
});



// router.post("/school-login",userauth,Controller.school_login);
router.post("/delete-exam-ById",userauth,Controller.delete_exam_data);
router.post("/staff-search",userauth,Controller.staff_search);
router.post("/get-system-user-menu",userauth,Controller.getSystemUserMenu);

router.post("/create-user-role",userauth,Controller.create_user_role);
router.post("/create-system-role",userauth,Controller.create_system_role);

router.post("/get-user-role",userauth,Controller.get_user_role);
router.post("/get-user-assigned-menu",userauth,Controller.getUserMenu);
router.post("/get-assigned-users",userauth,Controller.get_assigned_user_role);
router.post("/delete-assigned-users",userauth,Controller.deleteUserAccessRoles);



router.post("/get-bus-report-data",userauth,Controller.getBusWiseTransportReportFunc);

router.post("/get-student-transportDetails",userauth,Controller.getStudentTransportDetails);




router.post("/driver-login",userauth,Controller.driver_login);
router.post("/send-driver-otp",userauth,Controller.send_driver_otp);
router.post("/update-driver-password",userauth,Controller.update_driver_password);

router.post("/reset-driver-password",userauth,Controller.reset_driver_password);
router.post("/reset-admin-password",userauth,Controller.reset_admin_password_func);

router.post("/create-question-bank",userauth,Controller.create_m_questions);
router.post("/allot-exam",userauth,Controller.create_allot_exam);
router.post("/get-question-list",userauth,Controller.getQuizDataBySession);
router.post("/saveAnswer",userauth,Controller.saveAnswer);
router.post("/get-user-result",userauth,Controller.getUserResult);




router.post("/update-question",userauth,Controller.update_m_questions);
router.post("/get-menus",userauth,Controller.get_menus);
router.post("/get-system-roles",userauth,Controller.get_system_role_list);



router.post("/delete-question-by-id",userauth,Controller.delete_m_questions);




router.post("/update-driver-location",userauth,Controller.update_driver_location);

router.post("/get-question-bank",userauth,Controller.get_m_questions);




router.post("/login-landing",Controller.get_login_landing);
router.post("/delete-event-image",userauth,Controller.delete_event_media);
// router.post("/update-driver-location",userauth,Controller.updateOrCreateDriverLocationfunc);


router.post(
  "/get-fee-header-prospectus",
  Controller.get_fee_header_prospectus_func
);

router.post(
  "/update-fee-header-prospectus",
  Controller.update_fee_header_prospectus_func
);

router.post("/add-fee-settings",userauth,Controller.add_fee_setting);
router.post("/get-fee-settings",userauth,Controller.get_fee_setting);

router.post("/staff-website-visibility",userauth,Controller.update_website_visibility);

router.post("/update-designation",userauth,Controller.updateDesignation);
router.post(
  "/get-designation-prefix",
  Controller.getDesignationAndSchoolPrefixfunc
);
router.post(
  "/get-designation-data",
  Controller.get_desgination_dataFunc
);


router.post("/add-announcement",userauth,Controller.addAnnouncementfunc);
router.post("/delete-announcement",userauth,Controller.deleteAnnouncementfunc);
router.post("/update-announcement",userauth,Controller.updateAnnouncementfunc);
router.post(
  "/update-status-announcement",
  Controller.updateAnnouncementStatusfunc
);
router.post("/update-facility-media",userauth,Controller.update_facilities_media);

router.post("/get-announcement",userauth,Controller.getAllAnnouncementsfunc);
router.post("/update-exam-status",userauth,Controller.update_exam_statusFunc);

router.post("/school-info",userauth,Controller.get_school_info_func);
router.post("/news-academic-info",userauth,Controller.get_school_news_and_acad_func);
router.post(
  "/gallery-facilities-info",
  Controller.get_gallery_and_facilities_func
);
router.post("/event-staff-info",userauth,Controller.get_event_and_staff_info_func);
router.post("/birthday-location-info",userauth,Controller.getBirthdayAndLocationFunc);
router.post("/send-birthday-wish",userauth,Controller.send_birthday_wish);

router.post(
  "/staff-feedback-info",
  Controller.get_staff_and_feedback_info_func
);

router.post(
  "/get-cancel-transaction",
  Controller.get_CancelledTransactions_func
);

router.post("/school-registration",userauth,Controller.school_registration);
router.post("/update-school-data",userauth,Controller.update_school_data);
router.post("/get-m-schools",userauth,Controller.get_m_school);
router.post("/get-m-designation",userauth,Controller.get_m_school_designation);

router.post("/delete-school",userauth,Controller.delete_school);
router.post("/get-school-data",userauth,Controller.get_school_details);
router.post("/register-student",userauth,Controller.register_student);
router.post("/update-student",userauth,Controller.update_student_details);
router.post("/get-student-list",userauth,Controller.get_student_list);
router.post("/get-student-table-list",userauth,Controller.get_students_table_list);
router.post("/get-all-subjects",userauth,Controller.get_all_subjects);
router.post("/get-classwise-attendence",userauth,Controller.class_wise_attendenceFunc);
router.post("/get-studentwise-attendence",userauth,Controller.student_wise_attendenceFunc);
router.post("/get-staffwise-attendance",Controller.staff_wise_attendenceFunc);




router.post("/get-studentselected-data",userauth,Controller.getStudentDetailedInfoByIdFunc);



router.post("/add-new-subjects",userauth,Controller.createnewSubject);
router.post("/edit-subjects",userauth,Controller.editSubject);
router.post("/delete-subjects",userauth,Controller.deleteSubject);


router.post("/get-all-master-subjects",userauth,Controller.get_master_subject);
router.post("/update-academic-details",userauth,Controller.update_staff_academic_details);
// router.post("/staff-table",userauth,Controller.update_staff_academic_details);









router.post("/get-student-Bday-list",userauth,Controller.getStudentsWithBirthdayToday);
router.post("/add-parent-feedBack",userauth,Controller.createParentFeedback);
router.post("/get-parent-feedBack",userauth,Controller.getParentFeedback);
router.post("/add-designation",userauth,Controller.createnewDesignation);
router.post("/get-designation",userauth,Controller.getDesignation);

router.post("/create-class",userauth,Controller.createClass);
router.post("/update-class",userauth,Controller.update_class);
router.post("/get-classes",Controller.get_classes);
router.post("/delete-class",userauth,Controller.delete_class);
router.post("/create-fee-profile",userauth,Controller.create_fee_profile);
router.post("/create-fee-header",userauth,Controller.create_fee_header);
router.post("/get-fee-header",userauth,Controller.get_fee_header);
router.post("/insert-fee-installments",userauth,Controller.insert_fee_installments);
router.post("/create-subject",userauth,Controller.create_subject);
router.post("/create-chapter",userauth,Controller.create_chapter);
router.post("/create-topic",userauth,Controller.create_topics);
router.post("/get-subjects",userauth,Controller.get_subjects);
router.post("/get-class-subjects-table",userauth,Controller.get_all_subjects_tableFunc);




router.post("/delete-subject",userauth,Controller.delete_subject);
router.post("/update-subject",userauth,Controller.update_subject);
router.post("/delete-topic",userauth,Controller.delete_topic);
router.post("/update-topic",userauth,Controller.update_topic);
router.post("/update-chapter",userauth,Controller.update_chapter);
router.post("/delete-chapter",userauth,Controller.delete_chapter);
router.post("/student-settings",userauth,Controller.student_settings);
router.post("/get-student-details",userauth,Controller.get_student_details);
router.post("/create-pickups",userauth,Controller.create_pickups);
router.post("/get-pickups",userauth,Controller.get_pickups);
router.post("/create-transports",userauth,Controller.create_transports);
router.post("/get-transports",userauth,Controller.get_transports);
router.post("/create-routes",userauth,Controller.create_routes);
router.post("/get-routes",userauth,Controller.get_routes);
router.post("/get-student-docs",userauth,Controller.get_student_docs);
router.post("/delete-students",userauth,Controller.delete_students);
router.post("/get-fee-profile",userauth,Controller.get_fee_profile);
router.post("/update-fee-profile",userauth,Controller.update_fee_profile);
router.post("/delete-fee-profile",userauth,Controller.delete_fee_profile);
router.post("/get-fee-installments",userauth,Controller.get_fee_installments);
router.post("/update-fee-installments",userauth,Controller.update_fee_installments);
router.post(
  "/get-fee-installments-count",
  Controller.get_fee_installment_count
);
router.post("/delete-fee-installments",userauth,Controller.delete_fee_installments);
router.post("/update-fee-header",userauth,Controller.update_fee_header);
router.post("/delete-fee-header",userauth,Controller.delete_fee_header);
router.post("/school-login",Controller.school_login);
router.get("/school-login",Controller.get_login_data);
router.post("/school-logout",userauth,Controller.update_logout_time_func);

router.post("/get-school-details",Controller.get_m_school_details_data);
router.post("/insert-school-prefix",userauth,Controller.insert_prefix_details);
router.post("/get-school-prefix",userauth,Controller.get_prefix_details);

router.post("/get-fee-dummy-data",userauth,Controller.get_fee_dummy_data);
router.post("/get-student-subjects",userauth,Controller.get_student_subjects);
router.post("/get-st-pickups",userauth,Controller.get_st_pickups);
router.post("/get-st-transports",userauth,Controller.get_st_transports);
router.post("/create-student-transport",userauth,Controller.create_st_transports);
router.post(
  "/get-student-transport-details",
  Controller.get_student_transport_details
);
router.post("/remove-st-paid-subjects",userauth,Controller.remove_st_paid_subjects);
router.post("/create-st-paid-subjects",userauth,Controller.create_st_paid_subjects);
router.post("/get-st-paid-subjects",userauth,Controller.get_paid_student_subjects);
router.post("/get-st-paid-exemptions",userauth,Controller.get_st_paid_exemptions);
router.post(
  "/insert-st-fee-exemptions",
  Controller.insert_student_fee_exemption
);
router.post("/update-exemption-status",userauth,Controller.update_exemp_reason);

router.post("/delete-st-fee-exemptions",userauth,Controller.del_st_paid_exemptions);
router.post("/update-st-transport",userauth,Controller.update_student_transport);
router.post("/delete-st-transport",userauth,Controller.delete_student_transport);
router.post("/get-count-installment-no",userauth,Controller.get_count_installment_no);
router.post("/get-student-fee_history",userauth,Controller.get_student_fee_history);
router.post("/get-student-profile",userauth,Controller.get_student_profile);
router.post("/add-fine",userauth,Controller.add_fine);
router.post("/update-fine",userauth,Controller.update_fine);
router.post("/get-fee-structure",userauth,Controller.get_fee_structure);
router.post("/add-late-fine",userauth,Controller.add_late_fee_fine);
router.post("/update-late-fine",userauth,Controller.update_late_fee_fine);
router.post("/get-late-fine",userauth,Controller.get_late_fee_fine);
router.post("/add-other-fine",userauth,Controller.add_other_fee_fine);
router.post(
  "/get-feeExemption-StudentList",
  Controller.fee_exemption_student_list
);
router.post(
  "/get-TransportOp-StudentList",
  Controller.Transport_Opted_Student_list
);
router.post("/get-FeeBalanceReoprt",userauth,Controller.Fee_Balance_Report_List);
router.post("/get-RebateReport",userauth,Controller.Rebate_Report_List);
router.post(
  "/get-TransportFeeCollectionReport",
  Controller.Transport_Fee_Collection_Report_List
);
router.post(
  "/get-StudentSubjectPaidReport",
  Controller.Subject_Fee_Collection_Report_List
);
router.post("/get-ExemptionReportList",userauth,Controller.Exemption_Report_List);
router.post("/update-other-fine",userauth,Controller.update_other_fee_fine);
router.post("/get-other-fine",userauth,Controller.get_other_fee_fine);
router.post("/get-st-exemptions",userauth,Controller.get_st_exemptions);
router.post("/save-fee-profile",userauth,Controller.save_fee_profile);
router.post("/get-login-history",userauth,Controller.get_all_login_history_func);



router.post(
  "/get-first-installment-month",
  Controller.get_first_installment_month
);
router.post("/add-new-session",userauth,Controller.add_new_session);
router.post("/copy-fee-data",userauth,Controller.copy_fee_data);
router.post("/get-promotion-list",userauth,Controller.get_promotion_list);
router.post("/get-demotion-list",userauth,Controller.get_demotion_list);
router.post("/promote-student",userauth,Controller.promote_student);
router.post("/add-system-role-type",userauth,Controller.add_system_role);

router.post("/demote-student",userauth,Controller.demote_student);
router.post("/create-school-activity",userauth,Controller.create_school_activity);
router.post("/create-master-school-activity",userauth,Controller.create_master_school_activity);
router.post("/get-master-school-activity",userauth,Controller.get_master_school_activity);

router.post("/get-school-activity",userauth,Controller.get_school_activity);
router.post("/get-monthly-class-attendance",userauth,Controller.get_monthly_class_attendance_func);



router.post("/delete-school-activity",userauth,Controller.delete_school_activity);
router.post("/update-school-activity",userauth,Controller.update_school_activity);
router.post("/create-event-gallery",userauth,Controller.create_event_gallery);
router.post("/create-assignments",userauth,Controller.create_assignments);
router.post("/send-otp",userauth,Controller.send_student_otp);
router.post("/update-student-pass",userauth,Controller.update_student_password);

router.post(
  "/upload-assignment-documents",userauth,
  Controller.upload_assignment_documents
);
router.post("/update-assignments",userauth,Controller.update_assignments);
router.post("/delete-assignments",userauth,Controller.delete_assignments);
router.post("/delete-docs",userauth,Controller.delete_docs);
router.post("/get-assigments",userauth,Controller.get_assignments);
router.post("/add-new-media",userauth,Controller.add_new_media);
router.post("/update-event-gallery",userauth,Controller.update_event_gallery);
router.post("/delete-event-gallery",userauth,Controller.delete_event_gallery);
router.post("/get-event-gallery",userauth,Controller.get_event_gallery);
router.post("/upload-gallery-pics",userauth,Controller.upload_gallery_pics);
router.post("/staff-registration",userauth,Controller.staff_registration);
router.post("/staff-contacts-update",userauth,Controller.staff_contacts);
router.post("/staff-info-update",userauth,Controller.staff_info_update);
router.post("/staff_documents",userauth,Controller.staff_documents);
router.post("/get-staff-list",Controller.get_staff_list);
router.post("/get-staff-list-roles",Controller.get_staff_list_roles);

router.post("/get-staff-documents",userauth,Controller.get_staff_documents);
router.post("/delete-staff",userauth,Controller.delete_staff);
router.post("/get-leave-reqs",userauth,Controller.get_leave_reqs);
router.post("/leave-action",userauth,Controller.leave_action);
router.post("/create-m-boards",userauth,Controller.create_m_boards);
router.post("/delete-m-boards",userauth,Controller.delete_m_boards);
router.post("/update-m-boards",userauth,Controller.update_m_boards);
router.post("/get-m-boards",userauth,Controller.get_m_boards);
router.post("/create-m-classes",userauth,Controller.create_m_classes); //--
router.post("/delete-m-classes",userauth,Controller.delete_m_classes);
router.post("/update-m-classes",userauth,Controller.update_m_classes);
router.post("/get-m-classes",userauth,Controller.get_m_classes);
router.post("/save-all-m-classes",userauth,Controller.save_all_classes);
router.post("/create-m-subjects",userauth,Controller.create_m_subjects); //--
router.post("/get-m-subjects",userauth,Controller.get_m_subjects);
router.post("/update-m-subjects",userauth,Controller.update_m_subjects);
router.post("/delete-m-subjects",userauth,Controller.delete_m_subjects);
router.post("/create-m-chapters",userauth,Controller.create_m_chapters); //--
router.post("/get-m-chapters",userauth,Controller.get_m_chapters);
router.post("/update-m-chapters",userauth,Controller.update_m_chapters);
router.post("/delete-m-chapters",userauth,Controller.delete_m_chapters);
router.post("/create-m-topics",userauth,Controller.create_m_topics); //--
router.post("/get-m-topics",userauth,Controller.get_m_topics);
router.post("/update-m-topics",userauth,Controller.update_m_topics);
router.post("/delete-m-topics",userauth,Controller.delete_m_topics);
router.post("/create-exam",userauth,Controller.create_exam);
router.post("/get-exam",userauth,Controller.get_exam);
router.post("/update-exam",userauth,Controller.update_exam);
router.post("/delete-exam",userauth,Controller.delete_exam);
router.post("/create-time-table",userauth,Controller.create_time_table);
router.post("/update-time-table",userauth,Controller.update_time_table);
router.post("/delete-time-table",userauth,Controller.delete_time_table);
router.post("/get-time-table",userauth,Controller.get_time_table);
router.post("/get-school-schedule",userauth,Controller.get_school_schedule);
router.post("/create-teacher-subject",userauth,Controller.create_teacher_subject);
router.post("/update-teacher-subject",userauth,Controller.update_teacher_subject);
router.post("/get-teacher-subject",userauth,Controller.get_teacher_subject);
router.post("/delete-teacher-subject",userauth,Controller.delete_teacher_subject);
router.post(
  "/submit-teacher-subject-values",
  Controller.submit_teacher_subject_values
);
router.post("/submit-exam-values",userauth,Controller.submit_exams_values);
router.post(
  "/submit-exam-schedule-values",
  Controller.submit_exam_schedule_values
);
router.post("/get-exam-schedule",userauth,Controller.get_exam_schedule);
router.post("/get-st-marks",userauth,Controller.get_st_marks);
router.post("/submit-st-marks",userauth,Controller.submit_st_marks);
router.post("/upload-st-marks",userauth,Controller.upload_st_marks);

router.post("/get-exams-and-schedule",userauth,Controller.get_exams_and_schedule);
router.post("/get-exams-subjects",userauth,Controller.get_exam_subjects);
router.post("/import-subject-from-board",userauth,Controller.import_subject_from_board);
router.post("/import-classes-from-board",userauth,Controller.import_classes_from_board);
router.post("/staff-bank-details",userauth,Controller.staff_bank_details);
router.post(
  "/get-drivers-and-conductors",
  Controller.get_drivers_and_conductors
);
router.post("/update-pickups",userauth,Controller.update_pickups);
router.post("/test-data",userauth,Controller.get_data_test);

router.post("/delete-pickups",userauth,Controller.delete_pickups);
router.post("/update-transports",userauth,Controller.update_transports);
router.post("/delete-transports",userauth,Controller.delete_transports);
router.post("/update-routes",userauth,Controller.update_routes);
router.post("/delete-routes",userauth,Controller.delete_routes);
router.post("/get-school-contacts",userauth,Controller.get_school_contacts);
router.post("/update-school-schedule",userauth,Controller.update_school_schedule);
router.post("/get-class-students",userauth,Controller.get_class_students);
router.post("/submit-attendance-values",Controller.submit_attendance_values);
router.post("/submit-staff-attendance-values",Controller.submit_staff_attendance_values);
router.post("/get-staff-attendance-list",Controller.get_staff_attendance_list)

router.post(
  "/create-notification-template",
  Controller.create_notification_template
);
router.post(
  "/update-notification-template",
  Controller.update_notification_template
);
router.post("/get-notification-template",userauth,Controller.get_notification_template);
router.post(
  "/delete-notification-template",
  Controller.delete_notification_template
);
router.post("/send-admin-notifications",userauth,Controller.send_admin_notifications);
router.post("/get-st-list",userauth,Controller.get_st_list);
router.post("/get-staff-options",userauth,Controller.get_staff_options);
router.post("/get-sent-notifications",userauth,Controller.get_sent_notifications);
router.post("/get-class-wise-fees",userauth,Controller.get_class_wise_fees);
router.post("/daily-fee-collection",userauth,Controller.daily_fee_collection);
router.post(
  "/fee-collection-stundet",
  Controller.getStudentTransactionByPIDfunc
);

router.post("/get-balance-fee",userauth,Controller.get_balance_fee);
router.post("/add-payhead",userauth,Controller.createPayhead);
router.post("/edit-payhead",userauth,Controller.updatePayhead);
router.post("/delete-payhead",userauth,Controller.deletePayhead);
router.post("/get-all-payhead",userauth,Controller.getAllPayheads);
router.post("/ledger-create",userauth,Controller.createLedgerEntryFunc);
router.post("/ledger-update-image",userauth,Controller.uploadLedgerImageFunc);

router.post("/get-all-ledger",Controller.getAllLedgerEntriesFunc);
router.post("/delete-ledger-entry",userauth,Controller.deleteLedgerEntryFunc);
router.post("/profit-loss-data",userauth,Controller.profit_loss);




router.post("/get-fee-chart-report",userauth,Controller.get_fee_chart_report);
router.post("/get-st-marks-report",userauth,Controller.get_st_marks_report);
router.post("/get-st-class-test-report",userauth,Controller.get_st_class_test_report);
router.post("/get-subject-names",userauth,Controller.get_subject_names);
router.post(
  "/get-annual-consolidated-report",
  Controller.get_annual_consolidated_report
);
router.post("/get-exam-marks-report",userauth,Controller.get_exam_marks_report);
router.post("/get-class-exams",userauth,Controller.get_class_exams);
router.post("/upd-school-status",userauth,Controller.upd_school_status);
router.post("/create-event-gallery-data",userauth,Controller.create_event_gallery_data);
router.post("/import-school-students",userauth,Controller.import_school_students);
router.post("/insert-fee_due_month_wises-students",userauth,Controller.storeAllStudentsFeeDueMonthWise);
router.post("/update-rct-fee_due_month_wise",userauth,Controller.updateFeeDueRecords);





router.post(
  "/get-school-installment-count",
  Controller.get_school_installment_count
);
router.post("/create-houses",userauth,Controller.create_houses);
router.post("/update-houses",userauth,Controller.update_houses);
router.post("/delete-houses",userauth,Controller.delete_houses);
router.post("/get-houses",userauth,Controller.get_houses);
router.post("/get-student-table-details",userauth,Controller.get_student_table_details);
router.post("/get-st-school-form-data",userauth,Controller.get_st_school_form_data);
router.post("/get-staff-details",userauth,Controller.get_staff_details);
router.post(
  "/get-staff-school-form-data",
  Controller.get_staff_school_form_data
);
router.post("/update-assignment-docs",userauth,Controller.update_assignment_docs);
router.post("/get-recipt-details",userauth,Controller.get_recipt_details);
router.post(
  "/get-multiple-classes-fee-profile",
  Controller.get_multiple_classes_fee_profile
);
router.post("/create-prospectus",userauth,Controller.create_prospectus);
router.post("/cancel-prospectus",userauth,Controller.cancel_prospectus);
router.post("/update-prospectus-admission",userauth,Controller.updateAdmissionTaken);


router.post("/update-prospectus",userauth,Controller.update_prospectus);
router.post("/get-prospectus",userauth,Controller.get_prospectus);
router.post("/insert-prospectus-follow-up",userauth,Controller.insertProspectusFollowup);
router.post("/get-prospectus-follow-up",userauth,Controller.getProspectusFollowup);



router.post("/delete-prospectus",userauth,Controller.delete_prospectus);
router.post("/get-prospectus-details",userauth,Controller.get_prospectus_details);
router.post("/get-class-header-names",userauth,Controller.get_class_header_names);
router.post("/insert-marks-weightage",userauth,Controller.insert_marks_weightage);
router.post("/update-marks-weightage",userauth,Controller.update_marks_weightage);
router.post("/get-marks-weightage",userauth,Controller.get_marks_weightage);
router.post("/delete-marks-weightage",userauth,Controller.delete_marks_weightage);
router.post(
  "/get-fee-installment-options",
  Controller.get_fee_installment_options
);
router.post("/get-st-transport-report",userauth,Controller.get_st_transport_report);
router.post("/get-st-subject-report",userauth,Controller.get_st_subject_report);
router.post("/save-school-json",userauth,Controller.save_school_json);
router.post("/upload-zip-file",userauth,Controller.upload_zip_file);
router.post("/upd-student-status",userauth,Controller.upd_student_status);
router.post("/delete-databases",userauth,Controller.delete_databases);
router.post("/get-st-annual-marks",userauth,Controller.get_st_annual_marks);
router.post("/create-m-prospectus",userauth,Controller.create_m_prospectus);
router.post("/update-m-prospectus",userauth,Controller.update_m_prospectus);
router.post("/delete-m-prospectus",userauth,Controller.delete_m_prospectus);
router.post("/get-m-prospectus",userauth,Controller.get_m_prospectus);
router.post("/check-weightage-of-class",userauth,Controller.check_weightage_of_class);
router.post("/insert-banners",userauth,Controller.insert_banners);
router.post("/delete-banners",userauth,Controller.delete_banners);

router.post("/get-school-banners",userauth,Controller.get_school_banners);
router.post("/insert-school-bio",userauth,Controller.insert_school_bio);
router.post("/get-school-bio",userauth,Controller.get_school_bio);
router.post("/delete-whole-st-data",userauth,Controller.delete_whole_st_data);
router.post("/get-parents-feedBack",userauth,Controller.delete_whole_st_data);
router.post("/add-subscriber",userauth,Controller.add_subscriber);
router.post("/get-subscriber",userauth,Controller.get_subscriber);
router.post("/add-exemptoption",userauth,Controller.add_exempt_option);
router.post("/get-exemptoption",userauth,Controller.get_exempt_option);
router.post("/delete-exemptoption",userauth,Controller.delete_exemption_func);
router.post("/get-alloted-exams",userauth,Controller.get_alloted_schedule);
router.post("/update-event-status",userauth,Controller.update_event_gallery_status);
router.post("/send-admin-otp",Controller.send_admin_otp);
router.post("/send-admin-password",Controller.send_admin_password);



//-------------------------Student APIs-----------------------------------//

router.post("/student-login",userauth,Controller.student_login);
router.post("/student-reset-password",userauth,Controller.reset_student_password_func);

router.post("/like-media",userauth,Controller.like_media);
router.post("/remove-liked-media",userauth,Controller.remove_liked_media);
router.post("/create-st-leaves",userauth,Controller.create_st_leaves);
router.post("/get-st-leaves",userauth,Controller.get_st_leaves);
router.post("/get-st-assignments",userauth,Controller.get_st_assignments);
router.post("/get-st-time-table",userauth,Controller.get_st_time_table);
router.post("/create-st-transaction",userauth,Controller.create_st_transaction);
router.post("/get-st-teachers",userauth,Controller.get_st_teachers);
router.post("/get-exam-scheme",userauth,Controller.get_exam_scheme);
router.post("/get-st-attendance",userauth,Controller.get_st_attendance);
router.post("/get-st-event-gallery",userauth,Controller.get_st_event_gallery);
router.post("/get-st-exams",userauth,Controller.get_st_exams);
router.post("/get-st-marks-app",userauth,Controller.get_st_marks_app);
router.post("/get-st-school-details",userauth,Controller.get_st_school_details);
router.post("/update-st-fcm-id",userauth,Controller.update_st_fcm_id);
router.post("/get-st-notifications",userauth,Controller.get_st_notifications);
router.post("/pay-st",userauth,Controller.pay_st);
router.post("/add-event-participants",userauth,Controller.add_event_participants);
router.post("/remove-event-participants",userauth,Controller.remove_event_participants);
router.post("/get-event-details",userauth,Controller.get_event_details);
router.post(
  "/class-wise-full-exam-report",
  Controller.class_wise_full_exam_report
);
router.post("/class-wise-test-report",userauth,Controller.class_wise_test_report);
router.post("/get-fee-defaulters",userauth,Controller.get_fee_defaulters);
router.post(
  "/get-school-fee-transactions",
  Controller.get_school_fee_transactions
);
router.post(
  "/get-school-contact-options",
  Controller.get_school_contact_options
);
router.post("/insert-management-message",userauth,Controller.insert_management_message);
router.post("/delete-management-message",userauth,Controller.delete_management_func); 

router.post("/insert-news",userauth,Controller.insert_news);
router.post("/Estimated-Collection",userauth,Controller.Estimated_Collection);

router.post("/update-facilites-status",userauth,Controller.update_facilitiesstatus);

router.post("/update-sociallink-status",userauth,Controller.update_social_link_status);
router.post("/update-academic-status",userauth,Controller.update_academic_status);
router.post("/update-news-status",userauth,Controller.update_news_status);

router.post("/update-news",userauth,Controller.update_news);
router.post("/get-news",userauth,Controller.get_news);
router.post("/delete-news",userauth,Controller.delete_news);
router.post("/insert-facilities",userauth,Controller.insert_facilities);
router.post("/update-facilities",userauth,Controller.update_facilities);
router.post("/get-facilities",userauth,Controller.get_facilities);
router.post("/delete-facilities",userauth,Controller.delete_facilities);
router.post("/submit-social-links",userauth,Controller.submit_social_links);
router.post("/get-social-links",userauth,Controller.get_social_links);
router.post("/submit-locations",userauth,Controller.submit_locations);
router.post("/get-locations",userauth,Controller.get_locations);
router.post("/insert-academics",userauth,Controller.insert_academics);
router.post("/insert-enquiry",userauth,Controller.insert_enquiry);

router.post("/update-academics",userauth,Controller.update_academics);
router.post("/get-academics",userauth,Controller.get_academics);
router.post("/delete-academics",userauth,Controller.delete_academics);
router.post("/web-configuration",userauth,Controller.web_configuration);
router.post("/get-web-configuration",userauth,Controller.get_web_configuration);
router.post("/update-json-data",userauth,Controller.update_json_file);
router.post("/insert-school-contacts",userauth,Controller.insert_school_contacts_func);
router.post("/insert-visitors",userauth,Controller.insert_visitor);
router.post("/get-visitors",userauth,Controller.get_all_visitors);
router.post("/staff-login",userauth,Controller.staff_login);
router.post("/update-visitor-out",userauth,Controller.update_visitor_out_time_func);
router.post("/get-schooldetails-app",userauth,Controller.school_details_app_func);





//--------------------------Raw Query---------------------------//
router.post("/get-student-fee-profile",userauth,Controller.get_student_fee_profile);
router.post("/get-student-fee-details",userauth,Controller.get_student_fee_details);
router.post("/create-transaction",userauth,Controller.create_transaction);
router.post("/cancel-latest-transaction",userauth,Controller.cancel_latest_transaction);
router.post("/get-student-report-card",userauth,Controller.get_student_report_card_func);


router.post("/get-extra-fee",userauth,Controller.get_extra_fees);
//--------------------------------------------------------------//

module.exports = router;
