const { Router } = require('express');
const { adoptions } = require('../mocks/data');

const router = Router();

// GET: Obtener todas las adopciones
router.get('/', (req, res) => {
    res.status(200).json({ status: 'success', payload: adoptions });
});

// GET: Obtener una adopción por ID
router.get('/:id', (req, res) => {
    const adoption = adoptions.find(a => a.id === req.params.id);
    if (!adoption) return res.status(404).json({ status: 'error', error: 'Adopción no encontrada' });
    res.status(200).json({ status: 'success', payload: adoption });
});

// POST: Crear una nueva adopción
router.post('/', (req, res) => {
    const { petName, ownerName } = req.body;
    
    // Validación de campos faltantes
    if (!petName || !ownerName) {
        return res.status(400).json({ status: 'error', error: 'Faltan campos obligatorios' });
    }

    const newAdoption = {
        id: Date.now().toString(), // ID falso generado rápido
        petName,
        ownerName,
        status: "pending"
    };

    adoptions.push(newAdoption);
    res.status(201).json({ status: 'success', payload: newAdoption });
});

module.exports = router;