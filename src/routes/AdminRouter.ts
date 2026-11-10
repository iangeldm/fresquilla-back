import express from "express"
import { adminProfile, login } from "../controllers/adminController"
import checkAuth from "../middleware/checkAuth"

const router = express.Router()
router.post("/login", login)
router.get("/", checkAuth, adminProfile)

export default router
