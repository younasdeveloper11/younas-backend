import registrationData from "../models/user-model.js";
import bcrypt from "bcryptjs";

const home = async (_req, res) => {
  try {
    res.send("from route page which in try and catch");
  } catch (error) {
    console.log(error);
  }
};

//registratio function

const registration = async (req, res) => {
  try {
    const { username, email, phone, adress, password } = req.body;

    //email checking

    const emailCheck = await registrationData.findOne({ email });

    if (emailCheck) {
      return res
        .status(400)
        .json({ messsage: "the email is already exists in database" });
    } else {
      const bycryptData = await registrationData.create({
        username,
        email,
        phone,
        adress,
        password,
      });

      //token function
      res.status(200).json({
        messsage: bycryptData,
        token: await bycryptData.generatetoken(),
        userID: bycryptData._id.toString(),
      });
    }
  } catch (error) {
   // res.status(500).json("something went wrong.");
   next(error);
  }
};
//###############

// login function

//###############

const login = async (req, res,next) => {
  try {
    const { email, password } = req.body;

    //email checking
    const emailCheck = await registrationData.findOne({ email: email });

    if (!emailCheck) {
      return res.status(400).json({ messsage: "Invalid credentials" });
    } else {
      console.log(emailCheck.password);
      const user = await bcrypt.compare(password, emailCheck.password);

      if (user) {
        res.status(200).json({
          messsage: "login succesfully",
          token: await emailCheck.generatetoken(),
          userID: emailCheck._id.toString(), 
        });
      } else {
        res.status(400).json({ messsage: "Invalid credentials" });
      }
    }
  } catch (error) {
    // res.status(500).json("something went wrong.");
    next(error);
  }
};

//###############
// user data function
//###############

const userData = async (req, res) => {
  try {
    const userData = req.user;
    console.log(userData);
    return res.status(200).json(userData)
  } catch (error) {
    console.log(`Error in userData: ${error}`);
  }
}


export { home, registration, login,userData };
