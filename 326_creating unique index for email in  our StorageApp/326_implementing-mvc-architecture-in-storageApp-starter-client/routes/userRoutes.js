import express from "express";
import checkAuth from "../middlewares/authMiddleware.js";

import { getcurrentUser, login, logOut, register } from "../controllers/userController.js";

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.get("/", checkAuth, getcurrentUser);

router.post("/logout", logOut);

export default router;
