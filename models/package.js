module.exports = (sequelize, Sequelize) =>
{
    var packages = sequelize.define('package', {
        id:{type:Sequelize.INTEGER,autoIncrement: true,primaryKey: true},
        name:{type:Sequelize.STRING,allowNull:false},
        duration:{type:Sequelize.INTEGER,allowNull:false},
        fees:{type:Sequelize.INTEGER,allowNull:false},
        photo:{type:Sequelize.STRING,allowNull:false},
        detail:{type:Sequelize.STRING,allowNull:false}
    });
    return packages;
}