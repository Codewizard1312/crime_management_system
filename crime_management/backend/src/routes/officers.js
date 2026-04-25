const express = require('express');
const router = express.Router();
const { pool } = require('../db');

// GET all officers
router.get('/', async (req, res) => {
    try {
        const { dept, status } = req.query;
        const result = await pool.query(
            'SELECT * FROM list_officers($1, $2)',
            [dept || null, status || null]
        );
        res.json({ success: true, data: result.rows });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// GET single officer
router.get('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM get_officer($1)', [req.params.id]
        );
        res.json({ success: true, data: result.rows[0] });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// CREATE officer
router.post('/', async (req, res) => {
    try {
        const { badge, first, last, dob, gender, email, phone, hire, rank, dept } = req.body;
        const result = await pool.query(
            'SELECT create_officer($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) AS id',
            [badge, first, last, dob, gender, email, phone, hire, rank, dept]
        );
        res.json({ success: true, id: result.rows[0].id });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// UPDATE officer
router.put('/:id', async (req, res) => {
    try {
        const { badge, first, last, email, phone, status, rank, dept } = req.body;
        const result = await pool.query(
            'SELECT update_officer($1,$2,$3,$4,$5,$6,$7,$8,$9) AS updated',
            [req.params.id, badge, first, last, email, phone, status, rank, dept]
        );
        res.json({ success: result.rows[0].updated });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// DELETE officer
router.delete('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT delete_officer($1) AS deleted', [req.params.id]
        );
        res.json({ success: result.rows[0].deleted });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;