import express from "express";
import { verifyProduct } from "../controllers/verificationController.js";

const router = express.Router();

router.get("/:id", verifyProduct);

export default router;