import {Router} from 'express'
import { verifyJwt } from '../middleware/auth.middleware.js'
import {loginUser, registerUser,logOut,changePassword,getCurrentUser,updateAccountDetails} from '../controllers/user.controller.js'


const router = Router()
router.route("/register").post(registerUser)
router.route("/login").post(loginUser)
router.route("/logout").post(verifyJwt,logOut)
router.route("/changePassword").post(verifyJwt,changePassword)
router.route("/getCurrentUser").get(verifyJwt,getCurrentUser)
router.route("/update").post(verifyJwt,updateAccountDetails)

export default router