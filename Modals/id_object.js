const { DataTypes } = require("sequelize")

const id_object = {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    }
}

module.exports = id_object;