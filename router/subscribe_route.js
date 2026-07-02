import express from "express";
const router = express.Router();
import { subscribe } from "../controllers/subscribe_controller.js";

router.post("/subscribe", subscribe);

export default router;
