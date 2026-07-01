var express = require('express');
var adminRouter = express.Router();

var jwt=require('jsonwebtoken');
var secret_key='abcd#$%@12345678';

//json get krne ke liye
adminRouter.use(express.urlencoded({extended:true}));
adminRouter.use(express.json());

var cookieParser=require('cookie-parser');
adminRouter.use(cookieParser());

var connection=require("../connection");
var adminController = require("../controllers/adminController");
const indexcontroller = require("../controllers/indexController");
const userController = require("../controllers/userController");

function AuthorizeAdmin(req,res,next)
{

    //console.log(req.cookies);
    var token=req.cookies.AdminToken;
    if(!token) //agar token nahi hai toh seedha login page pe lae jao
    {
        res.redirect('/login');
    }
    else {
        try //token manually change hua hai yaa nahi verify krna hai
        {
            req.admin=jwt.verify(token,secret_key); //data nikalo payload wala
            next();
        }
        catch(e)
        {
            res.redirect('/login');
        }
    }
}
//json value k liye middleware
function AuthorizeAdmin_HTTP(req,res,next)
{
        //console.log(req.cookies);
    var token=req.cookies.AdminToken;
    if(!token) //agar token nahi hai toh seedha login page pe lae jao
    {
        res.json({error:true,message:'Unautherized Access'});
    }
    else {
        try //token manually change hua hai yaa nahi verify krna hai
        {
            req.admin=jwt.verify(token,secret_key); //data nikalo payload wala
            next();
        }
        catch(e)
        {
            res.json({error:true,message:'Unautherized Access'});
        }
    }
}

//create new Admin
// adminRouter.get('/signup',adminController.renderAdminPage);
// adminRouter.post('/signup',adminController.createNewAdmin);

//login admin
adminRouter.get('/login',adminController.loginPage);
adminRouter.post('/login',adminController.loginAdmin);

//render dashboard
adminRouter.get('/dashboard',AuthorizeAdmin,adminController.renderDashboard);
adminRouter.get('/package',AuthorizeAdmin,adminController.renderpackagespage);
adminRouter.post('/package',AuthorizeAdmin_HTTP,adminController.addPackage);
//render view package
adminRouter.get('/viewpackage',AuthorizeAdmin,adminController.renderViewPackage);
adminRouter.get('/viewpackages',AuthorizeAdmin_HTTP,adminController.fetchPackages);
//delete package
adminRouter.delete('/deletepackage/:id',AuthorizeAdmin_HTTP,adminController.deletePackage);
//change password
adminRouter.get('/changePassword',AuthorizeAdmin_HTTP,adminController.changePassword);
//fetch passsword
adminRouter.put('/changePassword',AuthorizeAdmin_HTTP,adminController.updatePassword);
adminRouter.get('/logout',AuthorizeAdmin_HTTP,adminController.logout);
//manage trainer
adminRouter.get('/manage-trainer',AuthorizeAdmin_HTTP,adminController.renderManageTrainer);
//trainer
adminRouter.post('/add_trainer',AuthorizeAdmin_HTTP,adminController.addTrainer);
adminRouter.get('/viewtrainer',AuthorizeAdmin_HTTP,adminController.fetchTrainer);
adminRouter.delete('/delete_trainer/:id',AuthorizeAdmin_HTTP,adminController.deleteTrainer);
adminRouter.put('/updateTrainer/:id', AuthorizeAdmin_HTTP, adminController.updateTrainer);
adminRouter.put('/update_trainer/:id', AuthorizeAdmin_HTTP, adminController.updateTrainer2);
//workout plans
adminRouter.get('/manage-workout_plans',AuthorizeAdmin_HTTP,adminController.renderManageWorkout);
adminRouter.post('/add_workout_plans',AuthorizeAdmin_HTTP,adminController.addWorkout);
adminRouter.get('/viewworkout',AuthorizeAdmin_HTTP,adminController.viewWorkout);
adminRouter.delete('/delete_workout/:id',AuthorizeAdmin_HTTP,adminController.deleteWorkout);
adminRouter.put('/update_workout/:id',AuthorizeAdmin_HTTP,adminController.updateWorkout);
//user-memberships
adminRouter.get('/user_memberships',AuthorizeAdmin_HTTP,adminController.RenderManageMemberships);
adminRouter.get('/fetchmemberships',AuthorizeAdmin_HTTP,adminController.fetchMemberShips);
adminRouter.put('/updateUserMembership/:id',AuthorizeAdmin_HTTP,adminController.updateMemberShipStatus);
//assign plan
adminRouter.post('/assignPlan',AuthorizeAdmin_HTTP,adminController.assignPlan);
adminRouter.get('/viewWorkout/:id',AuthorizeAdmin_HTTP,adminController.viewWorkout2);
//assigned plan
adminRouter.get('/fetchAssignedPlan/:userId',AuthorizeAdmin_HTTP,adminController.fetchAssignedPlan);
module.exports = adminRouter;