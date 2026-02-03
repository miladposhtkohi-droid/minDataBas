const {Sequelize} = require("sequelize")

const sequelize = new Sequelize(
    'test_liibary' , 'postgres' , 'Milad1988' ,{host: 'localhost' , port: 5432 , dialect: 'postgres'}
)

module.exports = sequelize