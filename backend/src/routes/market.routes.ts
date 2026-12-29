import { Router } from "express";

import {
  getDepth,
  getKlines,
  getTicker,
} from "../controllers/market.controllers";

const router = Router();

router.get("/depth", getDepth);
router.get("/ticker", getTicker);
router.get("/klines", getKlines);

export default router;
