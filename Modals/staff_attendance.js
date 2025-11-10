const client = require("../db_config");
const { DataTypes } = require("sequelize");

const staff_attendance_modal = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    staff_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    },
    present_date: {
        type: DataTypes.DATEONLY,
    },
    RFIDCard_no: {
        type: DataTypes.STRING,
        allowNull: true,
        // defaultValue: null,
    },
    present: {
        type: DataTypes.VIRTUAL,
        get() {
            return true; // Always true when attendance exists
        },
    },
    session: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    }
};

const staff_attendance_schema = client.define("staff_attendances", staff_attendance_modal);

module.exports = { staff_attendance_schema, staff_attendance_modal };
