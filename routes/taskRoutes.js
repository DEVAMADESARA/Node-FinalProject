const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { verifyToken, requireAdmin } = require('../middleware/auth');

router.use(verifyToken);

router.get('/', taskController.listMyTasks);
router.get('/all', requireAdmin, taskController.listAllTasks);
router.get('/new', taskController.showTaskForm);
router.post('/', taskController.createTask);
router.get('/:id/edit', taskController.showTaskForm);
router.post('/:id', taskController.updateTask);
router.post('/:id/delete', taskController.deleteTask);

module.exports = router;
