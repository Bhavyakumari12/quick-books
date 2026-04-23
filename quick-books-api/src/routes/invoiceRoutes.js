import express from "express";
import {
  fullSync,
  fetchInvoices,
} from "../controllers/invoiceController.js";

const router = express.Router();

router.get("/", fetchInvoices);
router.post("/sync", fullSync);

export default router;
