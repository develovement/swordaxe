const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('trust proxy', true);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.redirect('/id');
});

// Indonesian 
app.get('/id', (req, res) => res.render('id/index'));
app.get('/id/services', (req, res) => res.render('id/services'));
app.get('/id/about', (req, res) => res.render('id/about'));
app.get('/id/payment', (req, res) => res.render('id/payment'));
app.get('/id/contact', (req, res) => res.render('id/contact'));

// English 
app.get('/en', (req, res) => res.render('en/index'));
app.get('/en/services', (req, res) => res.render('en/services'));
app.get('/en/about', (req, res) => res.render('en/about'));
app.get('/en/payment', (req, res) => res.render('en/payment'));
app.get('/en/contact', (req, res) => res.render('en/contact'));


app.use((req, res) => {
    res.status(404).redirect('/id');
});

app.listen(PORT, () => {
    console.log(`Swordaxe website running on port ${PORT}`);
});
