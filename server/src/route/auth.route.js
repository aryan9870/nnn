import express from "express";
const router = express.Router();
import { registerController } from "../controller/auth.controller.js";

router.post("/login", (req, res) => {
  // Handle login logic here
  res.send("Login route");
});

router.post("/register", registerController);

router.post("/logout", (req, res) => {
  // Handle logout logic here
  res.send("Logout route");
});

export default router;