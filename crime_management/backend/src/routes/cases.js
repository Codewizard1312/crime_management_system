const express = require('express');
const router = express.Router();
const { pool } = require('../db');

// GET all cases (with optional filters)
router.get('/', async (req, res) => {
    try {
        const { status, priority, dept } = req.query;
        const result = await pool.query(
            'SELECT * FROM list_cases($1, $2, $3, NULL, NULL)',
            [status || null, priority || null, dept || null]
        );
        res.json({ success: true, data: result.rows });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// GET single case
router.get('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM get_case($1)', [req.params.id]
        );
        if (!result.rows.length)
            return res.status(404).json({ success: false, error: 'Not found' });
        res.json({ success: true, data: result.rows[0] });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// POST create case
router.post('/', async (req, res) => {
    try {
        const {
            case_number, title, description, incident_date,
            status, priority, crime_type_id, location_id,
            department_id, lead_officer_id
        } = req.body;
        const result = await pool.query(
            `SELECT create_case($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) AS case_id`,
            [case_number, title, description, incident_date, status,
                priority, crime_type_id, location_id, department_id, lead_officer_id]
        );
        res.status(201).json({ success: true, case_id: result.rows[0].case_id });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// PUT update case
router.put('/:id', async (req, res) => {
    try {
        const { title, description, status, priority, lead_officer_id } = req.body;
        const result = await pool.query(
            `SELECT update_case($1,$2,$3,$4,$5,$6) AS updated`,
            [req.params.id, title, description, status, priority, lead_officer_id]
        );
        res.json({ success: result.rows[0].updated });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// DELETE case
router.delete('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT delete_case($1) AS deleted', [req.params.id]
        );
        res.json({ success: result.rows[0].deleted });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;