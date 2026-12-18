import pool from '../config/db.config.js';

export const registerController = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const result = await pool.query(
            `INSERT INTO users (name, email, password)
             VALUES ($1, $2, $3)
             RETURNING id, name, email`,
            [name, email, password]
        );

        res.status(201).json({
            message: "User registered successfully",
            user: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Registration failed"
        });
    }
};