var connection=require("../connection");
//getting the model for inserting the data
var db=require("../db.config");
const e = require("express");

var adminController={};
//to use in operator
var {Op}=require("sequelize");
var jwt=require('jsonwebtoken');
//for email sending
var nodemailer = require('nodemailer');

var AdminModel=db.admin;
var userModel=db.user;
var packageModel=db.package;
var trainerModel=db.trainer;
var workoutModel=db.workout_plan;
var user_membershipModel=db.user_memberships;
var assignPlanModel=db.assigned_workouts;
var secret_key='abcd#$%@12345678';
//making function to call in admin.js route directly
//adding data too the table

adminController.loginPage=(req,res)=>
{
    res.render('admin/login');
}
adminController.loginAdmin=async (req,res)=>
{
    try
    {
        var {email, password} = req.body;
        var result=await AdminModel.findAll({
            where:
                {
                    email:email,
                    password:password
                }
        });
        //console.log(result.length);
        if(result.length>0)
        {
            var payload={
                id:result[0].id,
                email:result[0].email,
                name:result[0].name
            }
            var token=jwt.sign(payload,secret_key,{expiresIn:'1D'});
            res.cookie('AdminToken',token);
            res.json({error:false,message:"Login Successful"});
        }
        else
        {
            res.json({error: true, message: "Wrong Email or Password"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.renderDashboard=(req,res)=>
{
    res.render('admin/dashboard');
}
adminController.renderpackagespage=(req,res)=>
{
    res.render('admin/addpackages');
}
adminController.addPackage=async (req,res)=>
{
    try
    {
        var {duration}=req.body;

        var records=await packageModel.findAll({where:{duration:duration}});
        if(records.length>0)
        {
            res.json({error:true,message:"Package Already Exists"});
        }
        else
        {
            var {photo}=req.files;
            var server_path=`public/packagePic/${photo.name}`;
            var db_path=`/packagePic/${photo.name}`;
            photo.mv(server_path, async (error) => {
                if (error)
                {
                    res.json({error: true, message: error.message});
                }
                else
                {
                    req.body.photo=db_path;
                    await packageModel.create(req.body);
                    res.json({error:false,message:"Package Created SuccessFully"});
                }
            })
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.renderViewPackage=(req,res)=>
{
    res.render('admin/viewpackages');
}
adminController.fetchPackages=async (req,res)=>
{
    try
    {
        var records=await packageModel.findAll();
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
adminController.deletePackage=async (req,res)=>
{
    try
    {
        await packageModel.destroy({where:{id:req.params.id}});
        res.json({error:false,message:"Package Deleted Successfully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
//change password
adminController.changePassword=async (req,res)=>
{
    res.render('admin/changePassword');
}
adminController.updatePassword=async (req,res)=>
{
    try
    {
        var {id}=req.admin;
        var {password,new_password}=req.body;
        var records=await AdminModel.findAll({where:{id:id,password:password}});
        if(records.length>0)
        {
            await AdminModel.update({password:new_password}, {where: {id: id}});
            //console.log(records);
            res.json({error: false, message: "Password Updated SuccessFully"});
        }
        else
        {
            res.json({error:true,message:"Invalid Password"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.logout=(req,res)=>
{
    res.clearCookie('AdminToken');
    res.redirect('/admin/login');
}
adminController.renderManageTrainer=(req,res)=>
{
    res.render('admin/manage_trainer');
}
adminController.addTrainer=async (req,res)=>
{
    try
    {
        var {email}=req.body;
        var record=await trainerModel.findAll({where :{email:email}});

        if(record.length>0)
        {
            res.json({error:true,message:"Trainer Already Exists"});
        }
        else {
            var {profile_picture} = req.files;
            var server_path = `public/trainerPic/${profile_picture.name}`;
            var db_path = `/trainerPic/${profile_picture.name}`;
            profile_picture.mv(server_path, async (error) => {
                if (error) {
                    res.json({error: true, message: error.message});
                } else {
                    try {
                        req.body.profile_picture = db_path;
                        await trainerModel.create(req.body);
                        res.json({error: false, message: "User added Successfully"});
                    } catch (e) {
                        res.json({error: true, message: e.message});
                    }
                }
            });
        }
    }
    catch(e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.fetchTrainer=async(req,res)=>
{
    try
    {
        var records=await trainerModel.findAll();
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
adminController.deleteTrainer=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        var record=await trainerModel.destroy({where:{id:id}});
        res.json({error:false,message:"Data Deleted SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.updateTrainer = async (req, res) => {
    try {
        var {id} = req.params;

        var {profile_picture} = req.files;
        var server_path = `public/trainerPic/${profile_picture.name}`;
        var db_path = `/trainerPic/${profile_picture.name}`;
        profile_picture.mv(server_path, async (error) => {
            if (error) {
                res.json({error: true, message: error.message});
            } else {
                try {
                    req.body.profile_picture = db_path;
                    await trainerModel.update(req.body,{where:{id:id}});
                    res.json({error: false, message: "Details Updated Successfully"});
                } catch (e) {
                    res.json({error: true, message: e.message});
                }
            }
        });
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}
adminController.updateTrainer2=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        //var {name,email,age}=req.body;
        var result=await trainerModel.update(req.body,{where:{id:id}});
        //result ka array ke 0 index pe yaato 0 value ayegi yaa 1
        //agar update hogya to 1 otherwise 0
        if(result[0]==1)
        {
            res.json({error: false, message: "data updated SuccessFully"});
        }
        else
        {
            res.json({error:true,message:"Invalid Id"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.renderManageWorkout=(req,res)=>
{
    res.render('admin/manage_workout_plans');
}
adminController.addWorkout=async (req,res)=>
{
    try
    {
        var {name}=req.body;
        var records=await workoutModel.findAll({where:{name:name}});
        if(records.length==0)
        {
            await workoutModel.create(req.body);
            res.json({error:false,message:'WorkOut Plan Created Successfully'});
        }
        else
        {
            res.json({error:true,message:"Plan Already Present"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.viewWorkout=async (req,res)=>
{
    try
    {
        var records=await workoutModel.findAll();
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.deleteWorkout=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        var record=await workoutModel.destroy({where:{id:id}});
        res.json({error:false,message:"Data Deleted SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.updateWorkout=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        var result=await workoutModel.update(req.body,{where:{id:id}});
        if(result[0]==1)
        {
            res.json({error: false, message: "data updated SuccessFully"});
        }
        else
        {
            res.json({error:true,message:"Invalid Id"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.RenderManageMemberships=(req,res)=>
{
    res.render("admin/manage_user_membership");
}
adminController.fetchMemberShips=async(req,res)=>
{
    try
    {
        var records=await user_membershipModel.findAll(
            {
                include:[
                    {
                        model:packageModel,
                        attributes:['name','fees']
                    },
                    {
                        model:userModel,
                        attributes:['first_name','last_name']
                    }
                ]
            }
        );
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
adminController.updateMemberShipStatus=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        var result=await user_membershipModel.update(req.body,{where:{id:id}});
        if(result[0]==1)
        {
            res.json({error: false, message: "data updated SuccessFully"});
        }
        else
        {
            res.json({error:true,message:"Invalid Id"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.assignPlan=async (req,res)=>
{
    try
    {
        var {workoutPlanId,userId}=req.body;
        var records=await assignPlanModel.findAll({where:{workoutPlanId:workoutPlanId,userId:userId}});
        if(records.length==0)
        {
            await assignPlanModel.create(req.body);
            res.json({error:false,message:'Plan Assigned Successfully'});
        }
        else
        {
            res.json({error:true,message:"Plan Already Assigned"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.viewWorkout2=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        var records=await workoutModel.findAll({where:{id:id}});
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.fetchAssignedPlan=async (req,res)=>
{
    try
    {
        var {userId}=req.params;
        var records=await assignPlanModel.findAll({where:{userId:userId},
        include:[{
            model:workoutModel,
            attributes:['name','duration']
        }]
        });
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
module.exports = adminController;
