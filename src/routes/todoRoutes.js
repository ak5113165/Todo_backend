const express = require('express');
const c = require('../controllers/todoController');

const router = express.Router();

router.route('/').get(c.getTodos).post(c.createTodo);
router.delete('/completed', c.clearCompleted); // must come before /:id
router.route('/:id').get(c.getTodo).put(c.updateTodo).delete(c.deleteTodo);
router.patch('/:id/toggle', c.toggleTodo);

module.exports = router;
