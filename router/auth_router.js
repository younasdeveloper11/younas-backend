import express from "express";
import { home, registration, login, userData} from "../controllers/auth_controller.js";
// import { contact } from "../controllers/contact_controller.js";
import validator from "../middleWares/validators_middleWares.js";
import { user } from "../validators/auth_validators.js";
import userauthmiddleware from "../middleWares/authMiddleware.js"

const app = express();

// app.get('/', (req, res) => {
//   res.send('Hello World')
// })

app.route("/").get(home);
app.route("/registration").post(validator(user),registration);
app.route("/login").post(login);
// app.route("/contact").post(validator(contactData),contact);
app.route("/userData").get(userauthmiddleware,userData);

export default app;
