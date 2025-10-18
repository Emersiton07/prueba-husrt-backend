const { DataTypes } = require('sequelize');
const sequelize = require('../../config/configDb');
const Usuario = require('../generales/Usuario');
const Equipo = require('../Biomedica/Equipo');

const CheckReport = sequelize.define('CheckReport', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  estado: { type: DataTypes.STRING, allowNull: false },
  observaciones: { type: DataTypes.TEXT, allowNull: true },
  fecha_hora: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  userId: { type: DataTypes.INTEGER, allowNull: false},
  equipoId: { type: DataTypes.INTEGER, allowNull: false}
}, {
  tableName: 'check_reports',
  timestamps: false
});



CheckReport.belongsTo(Usuario, { foreignKey: 'userId', as: 'User' });
CheckReport.belongsTo(Equipo, { foreignKey: 'equipoId', as: 'Equipo' });

Usuario.hasMany(CheckReport, { foreignKey: 'userId', as: 'reports' });
Equipo.hasMany(CheckReport, { foreignKey: 'equipoId', as: 'reports' });



module.exports = CheckReport;
