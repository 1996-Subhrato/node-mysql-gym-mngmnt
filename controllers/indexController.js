var indexController = {};
var db = require("../db.config");
const jwt = require("jsonwebtoken");

var nodemailer = require('nodemailer');

var packageModel=db.package;
var usermodel=db.user;

indexController.renderSignUpPage=(req,res)=>
{
    res.render('user/signup');
}
indexController.renderLoginPage=(req,res)=>
{
    res.render('user/login');
}

indexController.renderIndexPage=(req,res)=>
{
    res.render('index');
}
indexController.renderPlansPage =  (req, res) => {
    res.render('plans');
}
indexController.fetchPackage=async (req,res)=>
{
    try
    {
        var records=await packageModel.findAll();
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
indexController.renderAboutPage =  (req, res) => {
    res.render('about');
}
indexController.renderContactPage =  (req, res) => {
    res.render('contact');
}
module.exports = indexController;