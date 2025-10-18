const { Router } = require('express');
const CheckReport = require('../../models/generales/CheckReport');
const Usuario = require('../../models/generales/Usuario');
const Equipo = require('../../models/Biomedica/Equipo');
const { checkToken } = require('../../utilities/middleware');

const router = Router();

router.get('/reports', checkToken, async (req, res) => {
  try {
    const reports = await CheckReport.findAll({
      include: [
        { model: Usuario, as: 'User', attributes: ['id', 'nombres'] },
        { model: Equipo, as: 'Equipo'}
      ]
    });
    res.json(reports);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener reportes' });
  }
});

router.post('/addreport', checkToken, async (req, res) => {
  try {
    const { equipoId, userId, estado, observaciones } = req.body;
    const report = await CheckReport.create({ equipoId, userId, estado, observaciones });
    res.json(report);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear reporte' });
  }
});

module.exports = router;
