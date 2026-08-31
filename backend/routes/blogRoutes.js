const express = require("express");
const router = express.Router();

const Blog = require("../models/Blog");
const authMiddleware = require("../middleware/authMiddleware");

// CREATE BLOG
router.post("/", authMiddleware, async(req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required",
            });
        }

        const blog = new Blog({
            title,
            content,
            author: req.user.id,
        });

        await blog.save();

        res.status(201).json({
            message: "Blog created successfully",
            blog,
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Server error",
        });
    }
});

module.exports = router;