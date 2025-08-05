import express from 'express';
import { registerSender, loginSender, loginDriver, registerDriver, logoutUser } from '../controllers/authController.js';
import { singleUpload } from '../midddlewares/multer.js';{}
const router = express.Router();

router.post('/register-sender', singleUpload, registerSender);
router.post('/login-sender', loginSender);
router.post('/register-driver', singleUpload, registerDriver);
router.post('/login-driver', loginDriver);
router.post("/logout", logoutUser)


export default router;
