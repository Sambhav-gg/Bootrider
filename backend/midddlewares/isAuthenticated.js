import jwt from "jsonwebtoken";

 const isAuthenticated =async(req,res,next)=>{
    try{
        const token =req.cookies.token;
        // console.log(token);
        if(!token){
            return res.status(400).json({
                message:"User is not authenticated ",
                success:false
            })
        }
        //ab hum token ko decode krenge 
        const decode =jwt.verify(token,process.env.JWT_SECRET);
        if(!decode){
            return res.status(400).json({
                message:"Invalid token data",
                status:false
            })
        };

        // console.log(decode);

        

        
        req.user = decode;        // console.log(req.user);
        next();
         
    }
    catch(error){
        console.log(error);

    }
 }
 export default isAuthenticated;
