const Post = require("../models/post.model");

const PostService = {};

PostService.getAllPosts = async (filters) => {
    try {
        const result = await Post.findAll(filters);
        return result;
    } catch (error) {
        throw new Error(`PostService.getAllPosts: ${error.message}`);
    }
};

PostService.getPostById = async (id) => {
    try {
        const post = await Post.findOne(id);
        if (!post) {
            throw new Error("Post not found");
        }

        return post;
    } catch (error) {
        throw error;
    }
};

PostService.createPost = async (postData) => {
    try {
        if (!postData.user_id || !postData.title || !postData.slug) {
            throw new Error("Missing required fields: user_id, title, slug");
        }

        const newPost = await Post.create(postData);
        return newPost;
    } catch (error) {
        throw error;
    }
};

PostService.updatePost = async (id, postData) => {
    try {
        const affectedRows = await Post.update(id, postData);
        if (affectedRows === 0) {
            throw new Error("Post not found or no changes made");
        }

        //Lấy lại post sau khi update
        const updatePost = await Post.findOne(id);
        return updatePost;
    } catch (error) {
        throw error;
    }
};

PostService.deletePost = async (id) => {
    try {
        const affectedRows = await Post.destroy(id);
        if (affectedRows === 0) {
            throw new Error("Post not found");
        }

        return { message: "Post deleted successfully" };
    } catch (error) {
        throw error;
    }
};

module.exports = PostService;
