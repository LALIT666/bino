import { Router } from "express";

import {
  createOrder,
  getDepth,
  getKlines,
  getTicker,
} from "../controllers/market.controllers";

const router = Router();

router.get("/depth", getDepth);
router.get("/ticker", getTicker);
router.get("/klines", getKlines);
router.post("/order", createOrder);

export default router;
