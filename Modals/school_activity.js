const client = require("../db_config");
const { DataTypes } = require("sequelize");
const school_activities_modal = {
  title: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  start_date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  end_date: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  activity_time: {
    type: DataTypes.TIME,
  },
  school_activity: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  session: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  class_ids: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
};

const school_activities = client.define(
  "school_calenders",
  school_activities_modal
);

module.exports = { school_activities, school_activities_modal };
