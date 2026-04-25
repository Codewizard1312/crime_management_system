const express = require('express');
const router = express.Router();
const { pool } = require('../db');

// GET evidence by case
router.get('/', async (req, res) => {
    try {
        const { case_id } = req.query;
        const result = await pool.query(
            'SELECT * FROM list_evidence($1)', [case_id]
        );
        res.json({ success: true, data: result.rows });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// CREATE evidence
router.post('/', async (req, res) => {
    try {
        const { case_id, type, desc, date, officer, storage, chain } = req.body;
        const result = await pool.query(
            'SELECT create_evidence($1,$2,$3,$4,$5,$6,$7) AS id',
            [case_id, type, desc, date, officer, storage, chain]
        );
        res.json({ success: true, id: result.rows[0].id });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// UPDATE evidence
router.put('/:id', async (req, res) => {
    try {
        const { status, storage, chain } = req.body;
        const result = await pool.query(
            'SELECT update_evidence($1,$2,$3,$4) AS updated',
            [req.params.id, status, storage, chain]
        );
        res.json({ success: result.rows[0].updated });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// DELETE evidence
router.delete('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT delete_evidence($1) AS deleted', [req.params.id]
        );
        res.json({ success: result.rows[0].deleted });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;