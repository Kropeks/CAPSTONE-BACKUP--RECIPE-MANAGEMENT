const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3001;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from dist directory
app.use(express.static(path.join(__dirname, 'dist')));

// Simple in-memory user storage (in production, use a proper database)
const users = [
  { id: 1, username: 'admin', email: 'admin@savoryfeeds.com', password: 'admin123', fullname: 'Administrator' }
];
let userIdCounter = 2;

// Authentication routes
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    res.json({ 
      success: true, 
      message: 'Login successful',
      user: { id: user.id, username: user.username, email: user.email, fullname: user.fullname }
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid username or password' });
  }
});

app.post('/api/signup', (req, res) => {
  const { fullname, email, username, password } = req.body;
  
  // Check if user already exists
  const existingUser = users.find(u => u.username === username || u.email === email);
  
  if (existingUser) {
    return res.status(400).json({ 
      success: false, 
      message: existingUser.email === email ? 'Email already registered' : 'Username already taken'
    });
  }
  
  // Create new user
  const newUser = {
    id: userIdCounter++,
    fullname,
    email,
    username,
    password
  };
  
  users.push(newUser);
  
  res.json({ 
    success: true, 
    message: 'Account created successfully',
    user: { id: newUser.id, username: newUser.username, email: newUser.email, fullname: newUser.fullname }
  });
});

// Route to serve the login page (redirect from root)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'login.html'));
});

// Route to serve the main application (after login)
app.get('/main', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'main.html'));
});

// Route to handle FitSavory integration
app.get('/fitsavory', (req, res) => {
  // Redirect to the capstone React app dashboard
  res.redirect('http://localhost:3000/dashboard');
});

// API endpoint to check if FitSavory (capstone React app) is running
app.get('/api/fitsavory/status', async (req, res) => {
  try {
    const response = await fetch('http://localhost:3000/api/health').catch(() => null);
    if (response && response.ok) {
      res.json({ status: 'online', url: 'http://localhost:3000/dashboard' });
    } else {
      res.json({ status: 'offline', message: 'FitSavory app is not running on localhost:3000' });
    }
  } catch (error) {
    res.json({ status: 'offline', message: 'Unable to connect to FitSavory app' });
  }
});

// API endpoint to load JavaScript modules dynamically
app.get('/api/module/:moduleName', (req, res) => {
  const moduleName = req.params.moduleName;
  const modulePath = path.join(__dirname, 'dist', `${moduleName}.js`);
  
  if (fs.existsSync(modulePath)) {
    res.sendFile(modulePath);
  } else {
    res.status(404).json({ error: 'Module not found' });
  }
});

// Route to get list of available modules
app.get('/api/modules', (req, res) => {
  const distPath = path.join(__dirname, 'dist');
  const jsFiles = fs.readdirSync(distPath)
    .filter(file => file.endsWith('.js') && file !== 'convert-html-to-js.js')
    .map(file => file.replace('.js', ''));
  
  res.json({ modules: jsFiles });
});

app.listen(PORT, () => {
  console.log(`🚀 SavoryFeeds server running on http://localhost:${PORT}`);
  console.log(`📁 Serving files from: ${path.join(__dirname, 'dist')}`);
  console.log(`🌐 Main app: http://localhost:${PORT}`);
});
