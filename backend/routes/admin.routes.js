import express from "express";

import { isAuthenticated } from "../middleware/isAuthenticated.js";
import { isAdmin } from "../middleware/admin.middileware.js";

import { blockUser, deleteUser, getAllEvents, getAllUsers } from "../controller/adminController.js";

const router = express.Router();

router.get(
  "/users",
  isAuthenticated,
  isAdmin,
  getAllUsers
);

router.patch(
  "/users/:userId/block",
  isAuthenticated,
  isAdmin,
  blockUser
);

router.delete(
  "/users/:userId",
  isAuthenticated,
  isAdmin,
  deleteUser
);

router.get(
  "/events",
  isAuthenticated,
  isAdmin,
  getAllEvents
);

export default router;