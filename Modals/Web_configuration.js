const { DataTypes } = require("sequelize");
const client = require("../db_config");

const web_configuration_modal = {
  banner_comp: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  about_school_comp: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  management_message_comp: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  news_comp: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  facilities_comp: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  social_links_comp: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  location_comp: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  academics_comp: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  gallery_comp: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  staff_comp: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  birthday_comp: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  feedback_comp: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  event_comp: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  announcement_comp: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
};

const web_configuration_schema = client.define(
  "web_configurations_table",
  web_configuration_modal
);

module.exports = {
  web_configuration_modal,
  web_configuration_schema,
};
