const client = require('../db_config');
const { DataTypes } = require('sequelize');

const assignment_submission_modal = { 
    p_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    submitted_date: {
        type: DataTypes.DATE,
        allowNull: false
    },
    document: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    obtain_marks: {
        type: DataTypes.DOUBLE,
        defaultValue: 0
    },
}

const assignment_submissions = client.define('assignment_submissions', assignment_submission_modal)

module.exports = { assignment_submissions, assignment_submission_modal }