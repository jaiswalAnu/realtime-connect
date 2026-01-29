import express from "express";
import { callStatus } from "../controllers/call.controller.js";

const router = express.Router();

router.get("/", callStatus);

export default router;
