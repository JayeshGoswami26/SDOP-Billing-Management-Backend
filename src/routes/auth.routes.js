import express from "express";
import * as controller from "../controllers/auth.controller.js";
import { uploadUserProfile } from "../middlewares/upload.middleware.js";


const router = express.Router();

router.post(
  "/register",
  uploadUserProfile.single("profileImage"),
  controller.register
);
router.post("/login", controller.login);

export default router;
