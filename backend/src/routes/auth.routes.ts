import { Router } from "express";
import { logout, me, singin, singup } from "../controllers/auth.controller";
import { requireUser } from "../middlewares/auth.middleware";

const router = Router();

router.post("/signup", singup);
router.post("/signin", singin);
router.get("/me", requireUser, me);
router.post("/logout", logout);

export default router;
