// file: src/models/issues.js

const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const Issue = sequelize.define("Issue", {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    category: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: "open"
    },
    votes: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },

});

module.exports = Issue;