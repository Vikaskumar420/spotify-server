const userModel = require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')


// Register User Logic
async function registerUser(req, res) {

    const { username, email, password, role = 'user' } = req.body;

    const userAlreadyExist = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })

    if (userAlreadyExist) {
        return res.status(409).json({
            message: "user already exists"
        })
    }

    // hashing password
    const hashedPasword = await bcrypt.hash(password, 10);

    // create a new user
    const user = await userModel.create({
        username,
        email,
        password: hashedPasword,
        role
    })


    // generate token 
    const token = await jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET_KEY,
        {
            expiresIn: '7d'
        }
    )

    //save token in cookie
    res.cookie("token", token);

    res.status(201).json({
        message: "user registered successfully!",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }
    })



}

// Login User Logic
async function loginUser(req, res) {
    //recive data which us coming from frontend
    const { username, email, password } = req.body;

    //find user on the basis of username or email
    const user = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })

    //if user are not exist database then what to do?
    if (!user) {
        return res.status(401).json({
            message: "Invailid credentials!"
        })
    }

    // check password is matched or not
    const isMatchPassword = await bcrypt.compare(password, user.password)

    // if password are not matched then what to do?
    if(!isMatchPassword){
        return res.status(401).json({
            message:"Invailid credentials!",
            
        })
    }

    //generate token
    const token = await jwt.sign(
        {
            id:user._id,
            role: user.role
        },
        process.env.JWT_SECRET_KEY,
        {expiresIn:'7d'}
    );

    res.cookie('token', token);

    res.status(200).json({
        message:'user loged In successfully!',
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }
    })


}

// LogOut User Logic
async function logoutUser(req, res) {
    
    res.clearCookie("token")
    res.status(200).json({
        message:"user logOut successfully!"
    })

}


module.exports = {
    registerUser,
    loginUser,
    logoutUser
}