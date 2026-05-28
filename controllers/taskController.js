const Task = require('../models/Task');
const User = require('../models/User');
const Category = require('../models/Category');

const canAccessTask = (task, user) => {
  return user.role === 'admin' || task.user.toString() === user.id;
};

exports.listMyTasks = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate({
      path: 'tasks',
      populate: { path: 'category', select: 'name' },
    });

    res.render('taskList', {
      title: 'My Tasks',
      tasks: user.tasks,
      listType: 'my',
      user: req.user,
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

exports.listAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate('user', 'username role')
      .populate('category', 'name')
      .sort({ createdAt: -1 });

    res.render('taskList', {
      title: 'All User Tasks',
      tasks,
      listType: 'all',
      user: req.user,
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

exports.showTaskForm = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    let task = null;

    if (req.params.id) {
      task = await Task.findById(req.params.id).populate('category');
      if (!task || !canAccessTask(task, req.user)) {
        return res.status(403).render('error', {
          title: 'Forbidden',
          message: 'You cannot edit this task.',
          user: req.user,
        });
      }
    }

    const users =
      req.user.role === 'admin'
        ? await User.find({ role: 'user' }).select('username')
        : [];

    res.render('taskForm', {
      title: task ? 'Edit Task' : 'New Task',
      task,
      categories,
      users,
      user: req.user,
      from: req.query.from || null,
      error: null,
    });
  } catch (error) {
    res.status(500).render('error', {
      title: 'Error',
      message: error.message,
      user: req.user,
    });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { title, description, status, category, assignUser } = req.body;

    let ownerId = req.user.id;
    if (req.user.role === 'admin' && assignUser) {
      ownerId = assignUser;
    }

    const task = await Task.create({
      title,
      description,
      status: status || 'pending',
      category: category || undefined,
      user: ownerId,
    });

    await User.findByIdAndUpdate(ownerId, { $push: { tasks: task._id } });

    res.redirect('/tasks?message=Task created successfully');
  } catch (error) {
    const categories = await Category.find().sort({ name: 1 });
    const users =
      req.user.role === 'admin'
        ? await User.find({ role: 'user' }).select('username')
        : [];

    res.render('taskForm', {
      title: 'New Task',
      task: req.body,
      categories,
      users,
      user: req.user,
      error: error.message,
    });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task || !canAccessTask(task, req.user)) {
      return res.status(403).render('error', {
        title: 'Forbidden',
        message: 'You cannot update this task.',
        user: req.user,
      });
    }

    const { title, description, status, category, assignUser } = req.body;

    task.title = title;
    task.description = description;
    task.status = status;
    task.category = category || undefined;

    if (req.user.role === 'admin' && assignUser && assignUser !== task.user.toString()) {
      await User.findByIdAndUpdate(task.user, { $pull: { tasks: task._id } });
      task.user = assignUser;
      await User.findByIdAndUpdate(assignUser, { $push: { tasks: task._id } });
    }

    await task.save();

    const redirectTo = req.user.role === 'admin' && req.body.from === 'all' ? '/tasks/all' : '/tasks';
    res.redirect(`${redirectTo}?message=Task updated successfully`);
  } catch (error) {
    res.status(500).render('error', {
      title: 'Error',
      message: error.message,
      user: req.user,
    });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task || !canAccessTask(task, req.user)) {
      return res.status(403).render('error', {
        title: 'Forbidden',
        message: 'You cannot delete this task.',
        user: req.user,
      });
    }

    await User.findByIdAndUpdate(task.user, { $pull: { tasks: task._id } });
    await Task.findByIdAndDelete(req.params.id);

    const redirectTo = req.user.role === 'admin' && req.query.from === 'all' ? '/tasks/all' : '/tasks';
    res.redirect(`${redirectTo}?message=Task deleted successfully`);
  } catch (error) {
    res.status(500).render('error', {
      title: 'Error',
      message: error.message,
      user: req.user,
    });
  }
};
