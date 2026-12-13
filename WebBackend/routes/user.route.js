import express from 'express';
import { register , login , logout, getAllUsers, deleteUserById } from "../controllers/user.controller.js";


const router = express.Router();
// User API
router.post("/register", register)
router.post("/login", login)
router.post("/logout", logout)
router.get("/all-users", getAllUsers);
router.delete("/:id", deleteUserById);

export default router;