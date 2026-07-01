var express = require('express');
var router = express.Router();
router.use(express.json());
//post method wala object get krne ke liye
router.use(express.urlencoded({extended: true}));


var indexcontroller = require('../controllers/indexController');
const userController = require("../controllers/userController");

router.get('/signup',indexcontroller.renderSignUpPage);
router.get('/login',indexcontroller.renderLoginPage);
// router.post('/register', indexcontroller.registerUser);
// router.post('/login', indexcontroller.loginUser);

router.get('/',indexcontroller.renderIndexPage);
//fetch package
router.get('/plans',indexcontroller.renderPlansPage);
router.get('/fetchpackage',indexcontroller.fetchPackage);
router.get('/about',indexcontroller.renderAboutPage);
router.get('/contact',indexcontroller.renderContactPage);
module.exports = router;