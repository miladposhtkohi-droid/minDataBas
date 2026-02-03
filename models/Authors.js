const sequelize = require('../config/config')
const {DataTypes} = require('sequelize')


const Authors = sequelize.define(
    'authors',
    {
        id: {
            type: DataTypes.INTEGER , primaryKey: true , autoIncrement: true
        },
        name: {
            type: DataTypes.STRING , allowNull:false , unique: true
        } , 
        year_of_birth: {
            type: DataTypes.INTEGER , allowNull:false
        }
    },
    {
        tableName: 'authors' ,
        timestamps: true
    }

)

module.exports = Authors

