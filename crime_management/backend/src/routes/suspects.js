const express = require('express');
const router = express.Router();
const { pool } = require('../db');

// GET all suspects
router.get('/', async (req, res) => {
    try {
        const { case_id } = req.query;
        const result = await pool.query(
            'SELECT * FROM list_suspects($1)',
            [case_id || null]
        );
        res.json({ success: true, data: result.rows });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// GET single suspect
router.get('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM get_suspect($1)', [req.params.id]
        );
        res.json({ success: true, data: result.rows[0] });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// CREATE suspect
router.post('/', async (req, res) => {
    try {
        const { first, last, dob, gender, phone, alias, threat, history, phys } = req.body;
        const result = await pool.query(
            'SELECT create_suspect($1,$2,$3,$4,$5,$6,$7,$8,$9) AS id',
            [first, last, dob, gender, phone, alias, threat, history, phys]
        );
        res.json({ success: true, id: result.rows[0].id });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// UPDATE suspect
router.put('/:id', async (req, res) => {
    try {
        const { alias, threat, history, phys, arrested, date } = req.body;
        const result = await pool.query(
            'SELECT update_suspect($1,$2,$3,$4,$5,$6,$7) AS updated',
            [req.params.id, alias, threat, history, phys, arrested, date]
        );
        res.json({ success: result.rows[0].updated });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// DELETE suspect
router.delete('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT delete_suspect($1) AS deleted', [req.params.id]
        );
        res.json({ success: result.rows[0].deleted });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;