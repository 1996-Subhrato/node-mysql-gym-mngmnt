module.exports = (sequelize, Sequelize) => {
    var user_membership = sequelize.define('user_membership', {
        id: {type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true},
        userId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            }
        },
        packageId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'packages',
                key: 'id'
            }
        },
        start_date:{type:Sequelize.STRING,allowNull: false},
        end_date:{type:Sequelize.STRING,allowNull: false},
        status:{type:Sequelize.STRING,defaultValue:'Active'},
        amount:{type:Sequelize.INTEGER},
        payment_method:{type:Sequelize.STRING,allowNull:false ,defaultValue:'Online'},
    })
    return user_membership;
}