import express from "express"
import {
  createContact,
  deleteContact,
  getContacts
} from "../controllers/contactController"
import checkAuth from "../middleware/checkAuth"

const router = express.Router()
router.route("/").post(createContact).get(checkAuth, getContacts)

router.delete("/:id", checkAuth, deleteContact)

export default router
