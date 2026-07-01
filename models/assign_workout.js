module.exports = (sequelize, Sequelize) => {
    var assign_workout = sequelize.define('assign_workout', {
        id: {type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true},
        userId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            }
        },
        workoutPlanId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'workout_plans',
                key: 'id'
            }
        },
        start_date:{type:Sequelize.STRING,allowNull: false},
        end_date:{type:Sequelize.STRING,allowNull: false},

    })
    return assign_workout;
}