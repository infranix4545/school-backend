const { DataTypes } = require('sequelize');
const client = require('../db_config');

const m_transport_modal = {
    vehicle_num: {
        type: DataTypes.STRING,
        allowNull: false
    },
    type: {
        type: DataTypes.STRING,
        allowNull: false
    },
    location: {
        type: DataTypes.STRING,
        allowNull: false
    },
    driver: {
        type: DataTypes.STRING,
        allowNull: false
    },
    conductor: {
        type: DataTypes.STRING,
        allowNull: false
    },
    gps_id: {
        type: DataTypes.STRING,
        allowNull: false
    },
    status: {
        type: DataTypes.INTEGER,
        defaultValue: 1 //1 = active,0=inactive
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

const m_transport = client.define('m_transport', m_transport_modal);

module.exports = { m_transport,m_transport_modal }