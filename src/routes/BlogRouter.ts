import express from "express"
import {
  createBlog,
  deleteBlog,
  getBlog,
  getBlogs,
  updateBlog
} from "../controllers/blogController"
import checkAuth from "../middleware/checkAuth"
import upload from "../middleware/fieldSize"

const router = express.Router()

router
  .route("/blogs-data")
  .get(getBlogs)
  .post(checkAuth, upload.single("image"), createBlog)
router
  .route("/blog-data/:id")
  // .get(getBlogs)
  .put(checkAuth, upload.single("image"), updateBlog)
  .delete(checkAuth, deleteBlog)
router.get("/blog/:id", getBlog)

export default router
