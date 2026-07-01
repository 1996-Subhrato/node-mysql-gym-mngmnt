
module.exports=(sequelize,Sequelize)=>
{
    //admin table name
    var trainer=sequelize.define('trainer',{
        id:{type:Sequelize.INTEGER,primaryKey:true,autoIncrement:true},//primary key
        full_name:{type:Sequelize.STRING,allowNull:false}, //name email age column name
        email:{type:Sequelize.STRING,allowNull:false},
        phone:{type:Sequelize.STRING,allowNull:false},
        experience:{type:Sequelize.INTEGER,allowNull:false},
        specialization:{type:Sequelize.STRING,allowNull:false},
        profile_picture:{type:Sequelize.STRING,allowNull:false},
    })
    return trainer;
}