var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Yakshi Gandhi', year: new Date().getFullYear() });
});

/* GET /about */
router.get('/about', (req, res) => {
  res.render('about', {
    title: 'About Me', year: new Date().getFullYear()
  })
} )

/* GET /projects */
router.get('/projects', (req, res) => {
  res.render('projects', {
    title: 'Projects', year: new Date().getFullYear()
  })
} )

/* GET /contact */
router.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Contact Me', year: new Date().getFullYear()
  })
} )

module.exports = router;
