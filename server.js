const express = require('express');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = 'ayush_portal_secret_key_2026';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Test Users
const users = [
    { id: 1, email: 'student@ayush.edu', passwordHash: bcrypt.hashSync('student123', 8), role: 'Student' },
    { id: 2, email: 'industry@company.com', passwordHash: bcrypt.hashSync('industry123', 8), role: 'Industry' },
    { id: 3, email: 'faculty@aiia.edu', passwordHash: bcrypt.hashSync('academia123', 8), role: 'Academia' },
    { id: 4, email: 'admin@gov.in', passwordHash: bcrypt.hashSync('admin123', 8), role: 'Admin' }
];

// Login API Endpoint
app.post('/api/login', (req, res) => {
    const { email, password, role } = req.body;

    const user = users.find(u => u.email === email && u.role === role);
    if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid credentials or role mismatch.' });
    }

    const isPasswordValid = bcrypt.compareSync(password, user.passwordHash);
    if (!isPasswordValid) {
        return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '2h' });

    const dashboardRoutes = {
        Student: '/dashboards/student.html',
        Industry: '/dashboards/industry.html',
        Academia: '/dashboards/academia.html',
        Admin: '/dashboards/admin.html'
    };

    res.json({
        success: true,
        token: token,
        redirectUrl: dashboardRoutes[user.role]
    });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));