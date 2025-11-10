const { DataTypes } = require("sequelize");
const client = require("../db_config");

const social_links_modal = {
  link_type: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  link_text: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  status: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
};

const social_links = client.define("social_links", social_links_modal);

module.exports = { social_links, social_links_modal };
