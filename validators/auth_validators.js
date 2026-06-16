import { z } from "zod/v3";

//creating an object of schema
const user = z.object({
  username: z
    .string({ required_error: "username is required." })
    .trim()
    .min(6, { message: "name must be atleast 6 characters long" })
    .max(30, { message: "name cannot be longer then 30 characters." }),

  email: z
    .string({ required_error: "email is required." })
    .trim()
    .min(8, { message: "email must be atleast 8 characters long" })
    .max(50, { message: "email cannot be longer then 50 characters." }),

  phone: z
    .string({ required_error: "phone  is required." })
    .trim()
    .min(11, { message: "phone must be atleast 11 characters long" })
    .max(11, { message: "phone cannot be longer then 11 characters." }),

  adress: z
    .string({ required_error: "adress is required." })
    .trim()
    .min(3, { message: "adress must be atleast 3 characters long" })
    .max(250, { message: "adress cannot be longer then 250 characters." }),

  password: z
    .string({ required_error: "password is required." })
    .trim()
    .min(3, { message: "password must be atleast 3 characters long" })
    .max(30, { message: "password cannot be longer then 30 characters." })
});


//validation for contact form
const contactData = z.object({
  username: z
    .string({ required_error: "username is required." })
    .trim()
    .min(3, { message: "name must be atleast 3 characters long" })
    .max(30, { message: "name cannot be longer then 30 characters." }),

  email: z
    .string({ required_error: "email is required." })
    .trim()
    .email({ message: "Invalid email format" }),

  message: z
    .string({ required_error: "message is required." })
    .trim()
    .min(10, { message: "message must be atleast 10 characters long" }) 
})

export { user, contactData };
