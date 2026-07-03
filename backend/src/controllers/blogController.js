import mongoose from 'mongoose';
import Blog from '../models/Blog.js';
import { blogsData } from '../seed/data.js';

// Get all blogs
export const getAllBlogs = async (req, res, next) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;

    if (isDbConnected) {
      const blogs = await Blog.find({});
      if (blogs.length > 0) {
        return res.status(200).json({ source: 'database', data: blogs });
      }
    }

    // Fallback/Mock mode
    return res.status(200).json({ source: 'local_memory', data: blogsData });
  } catch (error) {
    next(error);
  }
};

// Get single blog by ID (slug)
export const getBlogById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const isDbConnected = mongoose.connection.readyState === 1;

    if (isDbConnected) {
      const blog = await Blog.findOne({ id });
      if (blog) {
        return res.status(200).json({ source: 'database', data: blog });
      }
    }

    // Fallback/Mock mode
    const blog = blogsData.find(b => b.id === id);
    if (!blog) {
      return res.status(404).json({ message: `Blog post with ID '${id}' not found.` });
    }

    return res.status(200).json({ source: 'local_memory', data: blog });
  } catch (error) {
    next(error);
  }
};
