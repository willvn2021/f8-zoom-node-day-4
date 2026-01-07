const PostService = require("../services/post.service");

const PostController = {};

//GET /api/posts?page=1&limit=20&user_id=2
PostController.getAllPosts = async (req, res, next) => {
    try {
        const { page, limit, user_id } = req.query;

        const filters = {
            page: page || 1,
            limit: limit || 20,
            user_id: user_id || null,
        };

        const result = await PostService.getAllPosts(filters);

        //Trả về res với format chuẩn
        return res.success({
            posts: result.data,
            pagination: result.pagination,
        });
    } catch (error) {
        next(error);
    }
};

// GET /api/posts/:id
PostController.getPostById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const post = await PostService.getPostById(id);

        return res.success({ post });
    } catch (error) {
        next(error);
    }
};

// POST /api/posts
PostController.createPost = async (req, res, next) => {
    try {
        const postData = req.body;
        const newPost = await PostService.createPost(postData);

        return res.success({ post: newPost }, 201);
    } catch (error) {}
};

// PUT /api/posts/:id

PostController.updatePost = async (req, res, next) => {
    try {
        const { id } = req.params;
        const postData = req.body;

        const updatePost = await PostService.updatePost(id, postData);

        return res.success({ post: updatePost });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/posts/:id
PostController.deletePost = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await PostService.deletePost(id);

        return res.success(result);
    } catch (error) {
        next(error);
    }
};

module.exports = PostController;
