import { User } from "../models/userModel.js";
import bcrypt, { hash } from "bcrypt";
import httpStatus from "http-status";
import crypto from "crypto";

const login = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Please Provide Details" });
  }

  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res
        .status(httpStatus.NOT_FOUND)
        .json({ message: "User not found!" });
    }

    const isMatchPassword = await bcrypt.compare(password, user.password);

    if (isMatchPassword) {
      let token = crypto.randomBytes(20).toString("hex");

      user.token = token;
      await user.save();
      return res
        .status(httpStatus.OK)
        .json({ message: "User Logged In!", token: token });
    } else {
      return res
        .status(httpStatus.UNAUTHORIZED)
        .json({ message: "Invalid username or password" });
    }
  } catch (e) {
    return res.status(500).json({ message: `Something went wrong ${e}` });
  }
};

const register = async (req, res) => {
  const { name, username, password } = req.body;

  try {
    const existingUser = await User.findOne({ username });

    if (existingUser) {
      return res
        .status(httpStatus.FOUND)
        .json({ message: "User Already Exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name: name,
      username: username,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(httpStatus.CREATED).json({ message: "User Registered!" });
  } catch (e) {
    res.json({ message: `Something went Wrong -> ${e}` });
  }
};

export { login, register };
