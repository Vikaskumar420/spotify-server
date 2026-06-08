const {body, validationResult} = require('express-validator')


async function validateResult(req, res ,next) {
    
    const errors = validationResult(req)

    if(!errors.isEmpty()){
        return res.status(400).json({
            errors: errors.array()
        })
    }

    next()


}



const registerUservalidationRules = [
    body('username')
    .isString()
    .withMessage("username must be a string!")
    .isLength({min:3, max:20})
    .withMessage("username must be between 3 and 20 characters!"),

    body("email")
    .isEmail()
    .withMessage("Invalid email address!"),

    body("password")
    .isLength({min:8})
    .withMessage("password must be atleast 8 characters long!"),


    validateResult
]

module.exports = {
    registerUservalidationRules
}