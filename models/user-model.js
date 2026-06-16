import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const productSchema = new mongoose.Schema({
  username: {
    type: String,
    require: true,
  },

  email: {
    type: String,
    require: true,
  },

  phone: {
    type: String,
    require: true,
  },

  adress: {
    type: String,
    require: true,
  },

  password: {
    type: String,
    require: true,
  },

  isAdmin: {
    type: Boolean,
    require: false,
  },
});

//password hashing by pre method

productSchema.pre("save", async function (next) {
  const user = this;

  if (!user.isModified("password")) {
    next();
  }

  try {
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(user.password, salt);
    user.password = hash;
  } catch (error) {
    next(error);
  }
});

//token body

productSchema.methods.generatetoken = async function () {
  try {
    return jwt.sign(
      {
        // => this is our header

        userID: this._id.toString(),
        userEmail: this.email,
        isAdmin: this.isAdmin,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "2d",
      }
    );
  } catch (error) {
    console.log(" token error", error);
  }
};

//model

const registrationData = new mongoose.model("Registration", productSchema);

export default registrationData;
