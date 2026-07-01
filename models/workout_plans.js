// var {sequelize,Sequelize} = require("../db.config");
module.exports=(sequelize,Sequelize)=>
{
    //customer table name
    var workout_plan=sequelize.define('workout_plan',{
        id:{type:Sequelize.INTEGER,autoIncrement:true,primaryKey:true},
        name:{type:Sequelize.STRING,allowNull:false}, //name email age column name
        description:{type:Sequelize.STRING,allowNull:false},
        duration:{type:Sequelize.INTEGER,allowNull:false},
    })
    return workout_plan;
}