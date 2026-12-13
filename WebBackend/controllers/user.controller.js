import User from "../models/user.model.js";
import Admin from "../models/admin.model.js";
import Instructor  from "../models/instructor.model.js"
import createTokenAndSaveCookie from "../jwt/generateToken.js";

import bcrypt from "bcrypt";

//  Register API
export const register = async (req, res) => {
  const { fullname, email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ error: "User already registered" });
    }

    // Hashing the password
    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = await new User({
      fullname,
      email,
      password: hashPassword
    });
    await newUser.save();
    if (newUser) {
       createTokenAndSaveCookie(newUser.id, res);
      res.status(201).json({
        message: "User created successfully",
        user: {
          id: newUser.id,
          fullname: newUser.fullname,
          email: newUser.email,
        },
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Log In API

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email }) || await Admin.findOne({ email }) || await Instructor.findOne({ email });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!user) {
      return res.status(400).json({ error: "Invalid user email id" });
    }
    else if(!isMatch){
      return res.status(400).json({ error: "Invalid user password" });
    }
     createTokenAndSaveCookie(user.id, res);
    res.status(201).json({
      message: "User logged in successfully",
      user: {
        id: user.id,
        fullname: user.fullname,
        email: user.email,
        role:user.role
      },

    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "User not registered" });
  }
};

// Logout API
export const logout = async (req, res) => {
  try {
     res.clearCookie("OLMS_Key");
    res.status(201).json({ message: "User log out successfully.." });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "User not log out.. " });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

// DELETE user by ID
export const deleteUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User deleted successfully",
      deletedUserId: id,
    });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Failed to delete user" });
  }
};
