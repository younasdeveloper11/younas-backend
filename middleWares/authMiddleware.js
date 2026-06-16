import jwt from "jsonwebtoken";
import product from "../models/user-model.js";

const userauthmiddleware = async (req, res, next) => {
  const token = req.header("Authorization");

  if (!token) {
    return res
      .status(400)
      .json({ msg: "token value not provided.unauthorized access" });
  } else {
    //removing the "Beara" prefix
    const jwttoken = token.replace("Bearer", "").trim();

    console.log("token value is : ", jwttoken);
    try {
        const isVerified = jwt.verify(jwttoken,process.env.JWT_SECRET_KEY);
       
        const userData = await product.findOne({email:isVerified.userEmail}).select({password:0,phone:0,adress:0});
      
        //custom properties
        req.user = userData;
        req.token = token;
        req.userID = userData._id;

       next(); 
    } catch (error) {
      return  res.status(401).json({msg:"invalid Token value"})
    }
    
  }
};

export default userauthmiddleware;
