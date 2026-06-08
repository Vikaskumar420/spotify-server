const express = require('express');
const authController = require('../controllers/auth.controller');
const validationRules = require('../middlewares/validation.middleware')


const router = express.Router();


// create api
router.post("/register",validationRules.registerUservalidationRules, authController.registerUser)
router.post("/login",authController.loginUser)
router.post("/logout",authController.logoutUser) 





module.exports = router;