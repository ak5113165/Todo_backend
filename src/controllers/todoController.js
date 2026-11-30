const mongoose = require('mongoose');
const Todo = require('../models/Todo');

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// GET /api/todos?completed=true&priority=high&search=milk&page=1&limit=10
exports.getTodos = async (req, res, next) => {
  try {
    const { completed, priority, search } = req.query;
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);

    const filter = {};
    if (completed !== undefined) filter.completed = completed === 'true';
    if (priority) filter.priority = priority;
    if (search) filter.title = { $regex: search, $options: 'i' };

    const [todos, total] = await Promise.all([
      Todo.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Todo.countDocuments(filter),
    ]);

    res.json({ total, page, pages: Math.ceil(total / limit), data: todos });
  } catch (err) {
    next(err);
  }
};

// GET /api/todos/:id
exports.getTodo = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: 'Invalid todo id' });
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    next(err);
  }
};

// POST /api/todos
exports.createTodo = async (req, res, next) => {
  try {
    const { title, description, completed, priority, dueDate } = req.body;
    const todo = await Todo.create({ title, description, completed, priority, dueDate });
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
};

// PUT /api/todos/:id  (partial updates allowed)
exports.updateTodo = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: 'Invalid todo id' });
    const allowed = ['title', 'description', 'completed', 'priority', 'dueDate'];
    const updates = {};
    for (const key of allowed) if (req.body[key] !== undefined) updates[key] = req.body[key];

    const todo = await Todo.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/todos/:id/toggle
exports.toggleTodo = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: 'Invalid todo id' });
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/todos/:id
exports.deleteTodo = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: 'Invalid todo id' });
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.json({ message: 'Todo deleted', id: todo._id });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/todos/completed
exports.clearCompleted = async (req, res, next) => {
  try {
    const result = await Todo.deleteMany({ completed: true });
    res.json({ message: 'Completed todos cleared', deleted: result.deletedCount });
  } catch (err) {
    next(err);
  }
};
