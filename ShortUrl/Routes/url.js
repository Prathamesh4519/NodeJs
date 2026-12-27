const express=require('express');
const router=express.Router();
const {handleGenerateshortURL}=require('../Controllers/url');


router.post('/',handleGenerateshortURL);



module.exports=router;