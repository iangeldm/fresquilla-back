import express from "express"
import {
  createClaim,
  deleteClaim,
  getClaims
} from "../controllers/claimController"
import checkAuth from "../middleware/checkAuth"

const router = express.Router()
router.route("/").post(createClaim).get(checkAuth, getClaims)

router.delete("/:id", checkAuth, deleteClaim)

export default router
