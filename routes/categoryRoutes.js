const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { verifyToken } = require('../middleware/auth');

router.use(verifyToken);

router.get('/', categoryController.listCategories);
router.post('/', categoryController.createCategory);
router.post('/:id/delete', categoryController.deleteCategory);

module.exports = router;
