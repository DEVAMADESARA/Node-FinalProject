const jwt = require('jsonwebtoken');
const User = require('../models/User');

const COOKIE_OPTIONS = {
  httpOnly: true,
  maxAge: 24 * 60 * 60 * 1000,
};

const createToken = (user) => {
  return jwt.sign(
    { id: user._id, username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
};

exports.showRegister = (req, res) => {
  res.render('register', { title: 'Register', error: null, user: null });
};

exports.register = async (req, res) => {
  try {
    const { username, password, role } = req.body;

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.render('register', {
        title: 'Register',
        error: 'Username already exists.',
        user: null,
      });
    }

    const user = new User({
      username,
      password,
      role: role === 'admin' ? 'admin' : 'user',
    });

    await user.save();
    res.redirect('/login');
  } catch (error) {
    res.render('register', {
      title: 'Register',
      error: error.message,
      user: null,
    });
  }
};

exports.showLogin = (req, res) => {
  res.render('login', { title: 'Login', error: null, user: null });
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user || !(await user.comparePassword(password))) {
      return res.render('login', {
        title: 'Login',
        error: 'Invalid username or password.',
        user: null,
      });
    }

    const token = createToken(user);
    res.cookie('token', token, COOKIE_OPTIONS);
    res.redirect('/tasks');
  } catch (error) {
    res.render('login', {
      title: 'Login',
      error: error.message,
      user: null,
    });
  }
};

exports.logout = (req, res) => {
  res.clearCookie('token');
  res.redirect('/login');
};
