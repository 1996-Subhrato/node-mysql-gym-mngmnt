var Sequelize = require("sequelize");
var dbName = 'gym_website'; //database name
var dbUser = 'root';
var dbPassword = '';

var sequelize = new Sequelize(dbName, dbUser, dbPassword, {
    host: 'localhost',
    port: 3306,
    dialect: 'mysql',
});

var db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

/* MODELS */

db.user=require('./models/user')(sequelize,Sequelize);
db.admin=require('./models/admin')(sequelize,Sequelize);
db.package=require('./models/package')(sequelize,Sequelize);
db.trainer=require('./models/trainer')(sequelize,Sequelize);
db.workout_plan=require('./models/workout_plans')(sequelize,Sequelize);
db.user_memberships=require('./models/user_membership')(sequelize,Sequelize);
db.assigned_workouts=require('./models/assign_workout')(sequelize,Sequelize);
//association
db.user.hasMany(db.user_memberships,{foreignKey:'userId'});
db.user_memberships.belongsTo(db.user);

db.package.hasMany(db.user_memberships,{foreignKey:'packageId'});
db.user_memberships.belongsTo(db.package);

db.user.hasMany(db.assigned_workouts,{foreignKey:'userId'});
db.assigned_workouts.belongsTo(db.user);

db.workout_plan.hasMany(db.assigned_workouts,{foreignKey:'workoutPlanId'});
db.assigned_workouts.belongsTo(db.workout_plan);



/*
db.student = require('./models/Student')(sequelize, Sequelize);
db.course = require('./models/Course')(sequelize, Sequelize);
db.student_course = require('./models/StudentCourse')(sequelize, Sequelize);
db.usersPic = require('./models/User')(sequelize, Sequelize);
db.user_contact = require('./models/UserContacts')(sequelize, Sequelize);

// usersPic association
db.usersPic.hasMany(db.user_contact, {foreignKey: 'userId'});
db.user_contact.belongsTo(db.usersPic);

// student association
db.student.hasMany(db.student_course, {foreignKey: 'studentId'});
db.student_course.belongsTo(db.student);

// course association
db.course.hasMany(db.student_course, {foreignKey: 'courseId'});
db.student_course.belongsTo(db.course);
*/
module.exports = db;