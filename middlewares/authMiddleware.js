const jwt = require("jsonwebtoken");
const authMiddleware = (allowedRoles = []) => {
    return(req,res,next) => {
        //Request the token from headers
        const authHeaders = req.headers.authorization;
        //token validation
        if(!authHeaders || !authHeaders.startsWith("Bearer ")){
            return res.status(401).json({message: "Unauthorized: No token Provided"});
        }
        //Bearer token
        const token = authHeaders.split(" ")[1];
        try{
            const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY);
            req.user = decoded;
            //condt for accessing API
            if(allowedRoles.length === 0){
                return next();
            }
            //Authoriation for API (for some role have access)
            if(!allowedRoles.includes(decoded.role)){
                return res.status(403).json({message:"Forbidden: You don't have access tothis api"});
            }
            next();
        }
        catch(err){
            res.status(401).json({message:"Invalid or expired token provided"});
        }
    }
}



module.exports = authMiddleware;