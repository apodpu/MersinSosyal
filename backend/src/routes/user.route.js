import express from 'express';
import { getUserProfiile } from '../controllers/user.controller.js';

const router =express.Router();

router.get("/profile/:username",getUserProfiile);

router.post("/sync",projectRoute,syncUser);
router.post("/me",projectRoute,getCurrentUser);

router.put("/profile",projectRoute,updateProfiile);
router.post("/follow/:targetUserId",projectRoute,updateProfiile);

export default router;