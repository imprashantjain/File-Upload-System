const express=require("express");
const router=express.Router();
const{localFileUpload,imageUpload,videoUpload,reduceImageUpload}=require("../controller/fileupload.controller");
router.post("/localFileUpload",localFileUpload);
router.post("/imageupload",imageUpload);
router.post("/videoupload",videoUpload);
router.post("/reduceimage",reduceImageUpload);
module.exports=router;