const client = require("../db_config");
const { DataTypes } = require("sequelize");

const staff_modal = {
  staff_id: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  staff_type: {
    type: DataTypes.INTEGER, //1=teaching,2=non-teaching
    defaultValue: 0,
  },
  // emp_code:{
  //     type: DataTypes.STRING,
  //     defaultValue: ''
  // },
  fcm_id: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  department: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  name: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  password: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  gender: {
    type: DataTypes.INTEGER,
    defaultValue: 0, //1=male,2=female,3= other
  },
  doj: {
    type: DataTypes.DATE,
    defaultValue: new Date(),
  },
  dob: {
    type: DataTypes.DATE,
    defaultValue: new Date(),
  },
  blood_group: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  nationality: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  adhaar: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  pan: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  email: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  religion: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  category: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  local_address: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  permanent_address: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  local_state: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  local_city: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  permanent_state: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  permanent_city: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  local_phone: {
    type: DataTypes.BIGINT,
    defaultValue: 0,
  },
  permanent_phone: {
    type: DataTypes.BIGINT,
    defaultValue: 0,
  },
  local_email: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  permanent_email: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  profile_pic: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  father_name: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  // mother_name: {
  //     type: DataTypes.STRING,
  //     defaultValue: '-'
  // },
  beneficiary_name: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  bank_name: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  pass_book_img: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  ifsc_code: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  acc_num: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  cancelled_cheque: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  status: {
    type: DataTypes.INTEGER,
    enum: [1, 2], //1=active,2=disabled
    defaultValue: 1,
  },
  website_visibility: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  role_type: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  academic_qualifications: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  deleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  last_login: {
    type: DataTypes.DATE,
    defaultValue: new Date(),
  },
  lastActiveAt: {
  type: DataTypes.BIGINT, 
   allowNull: true,      
},
};

const staff_schema = client.define("staff", staff_modal);

module.exports = { staff_schema, staff_modal };
