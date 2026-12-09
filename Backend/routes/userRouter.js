const express = require('express');
const userRouter = express.Router();
const { userlogin, usersignup } = require('../controllers/userController');

userRouter.post('/login',userlogin)
userRouter.post('/signup',usersignup)

module.exports = userRouter;