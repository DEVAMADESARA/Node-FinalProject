const Category = require('../models/Category');

exports.listCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.render('categories', {
      title: 'Categories',
      categories,
      user: req.user,
      error: null,
      message: req.query.message || null,
    });
  } catch (error) {
    res.status(500).render('error', {
      title: 'Error',
      message: error.message,
      user: req.user,
    });
  }
};

exports.createCategory = async (req, res) => {
  try {
    await Category.create({
      name: req.body.name,
      description: req.body.description || '',
    });
    res.redirect('/categories?message=Category created');
  } catch (error) {
    const categories = await Category.find().sort({ name: 1 });
    res.render('categories', {
      title: 'Categories',
      categories,
      user: req.user,
      error: error.message,
      message: null,
    });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.redirect('/categories?message=Category deleted');
  } catch (error) {
    res.status(500).render('error', {
      title: 'Error',
      message: error.message,
      user: req.user,
    });
  }
};
