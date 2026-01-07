const { pool } = require("../config/database");

const Task = {};

Task.finAll = async () => {
    try {
        const [rows] = await pool.query(
            "SELECT * FROM tasks ORDER BY created_at DESC"
        );
        return rows;
    } catch (error) {
        throw error;
    }
};

Task.findOne = async (id) => {
    try {
        const [rows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [
            id,
        ]);
        // Trả về object đầu tiên hoặc null
        return rows.length > 0 ? rows[0] : null;
    } catch (error) {
        throw error;
    }
};

Task.create = async (taskData) => {
    try {
        const { title, completed = false } = taskData;

        const [result] = await pool.query(
            "INSERT INTO tasks (title, completed) VALUES (?, ?)",
            [title, completed]
        );

        const newTask = await Task.findOne(result.insertId);
        return newTask;
    } catch (error) {
        throw error;
    }
};

Task.update = async (id, taskData) => {
    try {
        const { title, completed } = taskData;

        const [result] = await pool.query(
            "UPDATE tasks SET title = ?, completed = ? WHERE id = ?",
            [title, completed, id]
        );

        // Trả về số dòng bị ảnh hưởng
        return result.affectedRows;
    } catch (error) {
        throw error;
    }
};

Task.destroy = async (id) => {
    try {
        const [result] = await pool.query("DELETE FROM tasks WHERE id = ?", [
            id,
        ]);

        // Trả về số dòng bị xóa
        return result.affectedRows;
    } catch (error) {
        throw error;
    }
};

module.exports = Task;
