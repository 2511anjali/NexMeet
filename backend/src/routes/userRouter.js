import { Router } from "express";
import { addToHistory, getUserHistory, login, register } from "../controllers/user.controllers.js";

const router = Router();
router.route("/login").post(login)
router.route("/register").post(register)
router.route("/add_all_activity").post(addToHistory)
router.route("/Get_all_activity").get(getUserHistory)
export default router;