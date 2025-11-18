const express = require('express');
const { body, param, validationResult } = require('express-validator');
const Task = require('../models/Task');
const router = express.Router();

/**
 * Helper to return validation errors
 */
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

/**
 * GET /api/tasks
 * optional query params: completed=true|false
 */
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.completed === 'true') filter.completed = true;
    if (req.query.completed === 'false') filter.completed = false;

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * GET /api/tasks/:id
 */
router.get('/:id',
  param('id', 'Invalid task id').isMongoId(),
  handleValidation,
  async (req, res) => {
    try {
      const task = await Task.findById(req.params.id);
      if (!task) return res.status(404).json({ message: 'Task not found' });
      res.json(task);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server error' });
    }
  });

/**
 * POST /api/tasks
 */
router.post('/',
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 200 }).withMessage('Title too long'),
  body('description').optional().isLength({ max: 1000 }).withMessage('Description too long'),
  body('dueDate').optional().isISO8601().toDate().withMessage('Invalid date'),
  handleValidation,
  async (req, res) => {
    try {
      const { title, description, dueDate, completed } = req.body;
      const task = new Task({ title, description, dueDate, completed });
      await task.save();
      res.status(201).json(task);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server error' });
    }
  });

/**
 * PUT /api/tasks/:id
 */
router.put('/:id',
  param('id', 'Invalid task id').isMongoId(),
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty').isLength({ max: 200 }).withMessage('Title too long'),
  body('description').optional().isLength({ max: 1000 }).withMessage('Description too long'),
  body('dueDate').optional().isISO8601().toDate().withMessage('Invalid date'),
  body('completed').optional().isBoolean().withMessage('Completed must be boolean'),
  handleValidation,
  async (req, res) => {
    try {
      const updates = {};
      ['title', 'description', 'dueDate', 'completed'].forEach(k => {
        if (req.body[k] !== undefined) updates[k] = req.body[k];
      });

      const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
      if (!task) return res.status(404).json({ message: 'Task not found' });
      res.json(task);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server error' });
    }
  });

/**
 * DELETE /api/tasks/:id
 */
router.delete('/:id',
  param('id', 'Invalid task id').isMongoId(),
  handleValidation,
  async (req, res) => {
    try {
      const task = await Task.findByIdAndDelete(req.params.id);
      if (!task) return res.status(404).json({ message: 'Task not found' });
      res.json({ message: 'Task deleted', id: req.params.id });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server error' });
    }
  });

module.exports = router;
