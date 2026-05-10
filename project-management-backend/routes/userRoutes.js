import express from "express";
import {
  createUser,
  getUsers,
  updateUser,
  deleteUser,
  login, 
} from "../controllers/userController.js";

const router = express.Router();

/**
 * @route   POST /api/users/login
 * @desc    Verify user email and simulate a login session
 */
router.post("/login", login);

/**
 * @route   POST /api/users
 * @desc    Create a new team member
 */
router.post("/", createUser);

/**
 * @route   GET /api/users
 * @desc    Retrieve all registered team members
 */
router.get("/", getUsers);

/**
 * @route   PUT /api/users/:id
 * @desc    Update user details (name, email, role)
 */
router.put("/:id", updateUser);

/**
 * @route   DELETE /api/users/:id
 * @desc    Remove a user and unassign their active tasks
 */
router.delete("/:id", deleteUser);

export default router;