import express from 'express';
import mongoose from 'mongoose';
import Post from '../models/Post.js';
import protect from '../middleware/auth.js';

const router = express.Router();


// GET ALL POSTS
router.get('/', async(req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || '';

        const query = search ?
            { title: { $regex: search, $options: 'i' } } :
            {};

        const posts = await Post.find(query)
            .populate('author', 'username')
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        const total = await Post.countDocuments(query);

        res.json({
            posts,
            totalPages: Math.ceil(total / limit),
            currentPage: page
        });

    } catch (err) {
        res.status(500).json({
            message: 'Server error',
            error: err.message
        });
    }
});


// GET SINGLE POST
router.get('/:id', async(req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid post ID'
            });
        }

        const post = await Post.findById(req.params.id)
            .populate('author', 'username');

        if (!post) {
            return res.status(404).json({
                message: 'Post not found'
            });
        }

        res.json(post);

    } catch (err) {
        res.status(500).json({
            message: 'Server error',
            error: err.message
        });
    }
});


// CREATE POST
router.post('/', protect, async(req, res) => {
    try {
        const { title, content, category } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: 'Title and content are required'
            });
        }

        const post = await Post.create({
            title,
            content,
            category,
            author: req.userId
        });

        const populatedPost = await post.populate(
            'author',
            'username'
        );

        res.status(201).json(populatedPost);

    } catch (err) {
        res.status(500).json({
            message: 'Server error',
            error: err.message
        });
    }
});


// UPDATE POST
router.put('/:id', protect, async(req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: 'Post not found'
            });
        }

        if (post.author.toString() !== req.userId) {
            return res.status(403).json({
                message: 'Not authorized to edit this post'
            });
        }

        const { title, content, category } = req.body;

        if (title) post.title = title;
        if (content) post.content = content;
        if (category) post.category = category;

        await post.save();

        const updatedPost = await post.populate(
            'author',
            'username'
        );

        res.json(updatedPost);

    } catch (err) {
        res.status(500).json({
            message: 'Server error',
            error: err.message
        });
    }
});


// DELETE POST
router.delete('/:id', protect, async(req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: 'Post not found'
            });
        }

        if (post.author.toString() !== req.userId) {
            return res.status(403).json({
                message: 'Not authorized to delete this post'
            });
        }

        await post.deleteOne();

        res.json({
            message: 'Post deleted successfully'
        });

    } catch (err) {
        res.status(500).json({
            message: 'Server error',
            error: err.message
        });
    }
});

export default router;