import express from "express";
import { getStreamToken } from "../controllers/chatController.js";
import {protectRoute} from "../middleware/protectRoute.js";

const router=express.Router();

<<<<<<< HEAD
router.get("/token", protectRoute ,getStreamToken)
=======
router.get("/token", protectRoute ,getStreamToken);
>>>>>>> a834ed64143a09bc846c97289986a765740123f6

export default router;