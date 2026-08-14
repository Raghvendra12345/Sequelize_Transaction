

const {DataTypes,Sequelize}=require("sequelize")

const sequelize=require("../config/db")


const User=sequelize.define('User',{
    
    name:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    balance:{
        type:DataTypes.INTEGER,
        allowNull:false,
        defaultValue:0.0
    }
})

module.exports=User