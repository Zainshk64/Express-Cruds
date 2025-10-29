import {
  addContact,
  addContactPost,
  deleteContact,
  getContact,
  showContact,
  updateContact,
  updateContactId,
} from "../controller/contacts.controller.js";
import express from "express";

const router = express.Router();

// routes
router.get("/", getContact);

router.get("/add-contact", addContact);

router.post("/add-contact", addContactPost);

router.get("/show-contact/:id", showContact);

router.get("/update-contact/:id", updateContact);

router.post("/update-contact/:id", updateContactId);

router.get("/delete-contact/:id", deleteContact);

export default router;
