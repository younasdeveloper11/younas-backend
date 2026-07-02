import express from "express";
import cors from "cors";
import contactRouter from "./router/contact_route.js";
import subscribeRouter from "./router/subscribe_route.js";
import "dotenv/config";
import connectDB from "./utils/db.js";
import error_middleware from "./middleWares/error_middleware.js";

const app = express();

//cors configration
var corsOptions = {
  origin: 'http://localhost:5173',
  methods : "GET,POST,PUT,DELETE,PATCH,HEAD",
  Credential:true,
}

//cor use
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://your-frontend-name.vercel.app"
    ],
    credentials: true
  })
);

app.use(express.json());
app.use("/api/form", contactRouter);
app.use("/api", subscribeRouter);
app.use(error_middleware);

connectDB().then(() => {
  console.log("Database connection established.");
  app.listen(5000, () => {
    console.log("✓ Server listening on port 5000");
  });
}).catch((err) => {
  console.error("Failed to connect to MongoDB:", err.message);
  console.log("Server startup failed. Please check MongoDB connection.");
  process.exit(1);
});
