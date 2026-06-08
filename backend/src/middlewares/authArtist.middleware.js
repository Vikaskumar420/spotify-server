const jwt = require('jsonwebtoken')


async function authArtist(req, res, next) {
    

    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"Unothorized"
        })
    }

    try {

        const decoded = await jwt.verify(token, process.env.JWT_SECRET_KEY)

        if(decoded.role !== "artist"){
             return res.status(403).json({
            message:"you don't have access"
        })
        }

        req.user= decoded;

        next()
        
    } catch (error) {

        console.error('err', error);
        
        return res.status(401).json({
            message:"Unothorized"
        })

    }

}

async function authUser(req, res, next) {
    
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message:"unothorized"})
    }

    try {

        const decoded = await jwt.verify(token, process.env.JWT_SECRET_KEY)
        if(decoded.role !=="user" && decoded.role !=="artist"){
            return res.status(403).json({message:"you don't have access"})
        }

        req.user= decoded;
        next()
        
    } catch (error) {
         return res.status(401).json({message:"unothorized"})
    }

}

module.exports = {
    authArtist,
    authUser
}