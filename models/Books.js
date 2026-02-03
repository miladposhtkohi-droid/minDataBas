const sequelize = require('../config/config')
const {DataTypes} = require('sequelize')
const Authors = require('./Authors')


const Books = sequelize.define(
    'books',
    {
        id: {
            type: DataTypes.INTEGER , primaryKey: true , autoIncrement: true
        },
        name: {
            type: DataTypes.STRING , allowNull:false , unique: true
        } , 
        price: {
            type: DataTypes.DECIMAL(10,2) , allowNull: false
        } , 
        stock:{
            type: DataTypes.DECIMAL(10,2) , allowNull: false
        } , 
        author_id: {
            type: DataTypes.INTEGER , allowNull: false , references: {model: Authors , key: 'id' }
        }
    },
    {
        tableName: 'books' ,
        timestamps: true
    }

)


Authors.hasMany(Books , {foreignKey: "author_id" })
Books.belongsTo(Authors , {foreignKey: "author_id" })


module.exports = Books