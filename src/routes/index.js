const express = require("express");
const router = express.Router();

const postsRoute = require("./posts.route");

router.get("/", (req, res) => {
    res.success({ message: "Welcome to API" });
});

//Mount posts routes tại /posts để dễ kiểm soát các phân cấp /post/:id/...
router.use("/posts", postsRoute);

module.exports = router;
