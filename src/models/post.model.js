const { pool } = require("../config/database");

const Post = {};

Post.findAll = async (filters = {}) => {
    try {
        const { page = 1, limit = 20, user_id = null } = filters;

        //Validate
        const perPage = Math.min(parseInt(limit), 500);
        const currentPage = parseInt(page) > 0 ? parseInt(page) : 1;
        const offset = (currentPage - 1) * perPage;

        //WHERE
        let whereClause = "WHERE deleted_at IS NULL";
        const queryParams = [];

        if (user_id) {
            whereClause += " AND user_id = ?";
            queryParams.push(user_id);
        }

        //Query đến tổng số records
        const countQuery = `SELECT COUNT(*) as total FROM posts ${whereClause}`;
        const [countResult] = await pool.query(countQuery, queryParams);
        const total = countResult[0].total;

        const dataQuery = `
          SELECT 
                id, 
                user_id, 
                title, 
                slug, 
                description, 
                content, 
                status, 
                published_at, 
                created_at, 
                updated_at
            FROM posts
            ${whereClause}
            ORDER BY created_at DESC
            LIMIT ? OFFSET ?
        `;

        const [rows] = await pool.query(dataQuery, [
            ...queryParams,
            perPage,
            offset,
        ]);

        //Tính pagination metadata
        const from = total > 0 ? offset + 1 : 0;
        const to = Math.min(offset + perPage, total);

        return {
            data: rows,
            pagination: {
                total: total,
                per_page: perPage,
                current_page: currentPage,
                from: from,
                to: to,
                last_page: Math.ceil(total / perPage),
            },
        };
    } catch (error) {
        throw error;
    }
};

//Lấy post theo 1 ID
Post.findOne = async (id) => {
    try {
        const [rows] = await pool.query(
            "SELECT * FROM posts WHERE id = ? AND deleted_at IS NULL",
            [id]
        );
        return rows.length > 0 ? rows[0] : null;
    } catch (error) {
        throw error;
    }
};

//Tạo post mới
Post.create = async (postData) => {
    try {
        const {
            user_id,
            title,
            slug,
            description,
            content,
            status = "draft",
        } = postData;

        const published_at = status === "published" ? new Date() : null;

        const [result] = await pool.query(
            `INSERT INTO posts 
            (user_id, title, slug, description, content, status, published_at) 
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [user_id, title, slug, description, content, status, published_at]
        );

        const newPost = await Post.findOne(result.insertId);
        return newPost;
    } catch (error) {
        throw error;
    }
};

//Update
Post.update = async (id, postData) => {
    try {
        const { title, slug, description, content, status } = postData;

        const [result] = await pool.query(
            `UPDATE posts 
            SET title = ?, slug = ?, description = ?, content = ?, status = ?
            WHERE id = ? AND deleted_at IS NULL`,
            [title, slug, description, content, status, id]
        );

        return result.affectedRows;
    } catch (error) {
        throw error;
    }
};

//Xóa post
Post.destroy = async (id) => {
    try {
        const [result] = await pool.query(
            "UPDATE posts SET deleted_at = NOW() WHERE id = ?",
            [id]
        );
    } catch (error) {
        throw error;
    }
};

module.exports = Post;
