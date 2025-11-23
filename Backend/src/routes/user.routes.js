import { Router } from "express";
import { verifyJWT } from "../middleware/auth.middleware.js"

const router = Router();

import {loginUser, refreshAccessToken, registerUser, getCurrentUser} from "../controllers/user.controllers.js"


router.route("/login").post(loginUser)
router.route("/register").post(registerUser)
router.route("/refreshAccessToken").post(refreshAccessToken)
router.route("/user").get(verifyJWT, getCurrentUser)

export default router;