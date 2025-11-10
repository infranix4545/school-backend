const { DataTypes } = require("sequelize");
const client = require("../db_config");

const m_news_modal = {
  title: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  description: {
    type: DataTypes.STRING(2000),
    defaultValue: "",
  },
  news_date: {
    type: DataTypes.DATEONLY,
  },
  news_img: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  status: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
};

const m_news = client.define("m_news", m_news_modal);

module.exports = { m_news, m_news_modal };
