// User data storage
let users = JSON.parse(localStorage.getItem('users')) || [];

// DOM elements for login
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// Initialize auth when the page loads
document.addEventListener('DOMContentLoaded', initAuth);

// Initialize authentication
function initAuth() {
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'index.html';
    } else {
        alert('Invalid username or password');
    }
}

// Handle signup
function handleSignup(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    if (users.find(u => u.username === username)) {
        alert('Username already exists');
        return;
    }
    
    const newUser = {
        id: Date.now().toString(),
        username,
        email,
        password
    };
    
    users.push(newUser);
    saveUsers();
    
    alert('Account created successfully! Please login.');
    window.location.href = 'login.html';
}

// Save users to localStorage
function saveUsers() {
    localStorage.setItem('users', JSON.stringify(users));
}
