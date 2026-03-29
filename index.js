const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve Home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve Services page
app.get('/services', (req, res) => {
    res.sendFile(path.join(__dirname, 'services.html'));
});

// Serve Contact page
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'contact.html'));
});

// Time-check middleware (Mon-Fri, 09:00-17:00)
const workingHoursMiddleware = (req, res, next) => {
    const now = new Date();
    const day = now.getDay();   // 0 = Sun, 1 = Mon, ..., 6 = Sat
    const hour = now.getHours(); // 0-23

    const isWeekday = day >= 1 && day <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;

    if (isWeekday && isWorkingHour) {
        return next();
    }

    return res.status(403).send('The web application is only available Monday to Friday, from 09:00 to 17:00.');
};

app.use(workingHoursMiddleware);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});