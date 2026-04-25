const express = require('express');
const router = express.Router();
const { pool } = require('../db');

// GET arrests
router.get('/', async (req, res) => {
    try {
        const { case_id } = req.query;
        const result = await pool.query(
            'SELECT * FROM list_arrests($1)', [case_id || null]
        );
        res.json({ success: true, data: result.rows });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// CREATE arrest
router.post('/', async (req, res) => {
    try {
        const { suspect, case_id, officer, date, location, charges } = req.body;
        const result = await pool.query(
            'SELECT create_arrest($1,$2,$3,$4,$5,$6) AS id',
            [suspect, case_id, officer, date, location, charges]
        );
        res.json({ success: true, id: result.rows[0].id });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// UPDATE bail
router.put('/:id', async (req, res) => {
    try {
        const { bail } = req.body;
        const result = await pool.query(
            'SELECT update_arrest_bail($1,$2) AS updated',
            [req.params.id, bail]
        );
        res.json({ success: result.rows[0].updated });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// DELETE arrest
router.delete('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT delete_arrest($1) AS deleted', [req.params.id]
        );
        res.json({ success: result.rows[0].deleted });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;