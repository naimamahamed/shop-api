import { prisma } from "../lib/prisma.js";
import bcrypt from "bcryptjs";
import { tokenGenarator } from "../config/jwt.js";

const salt = bcrypt.genSaltSync(10);

// 1. Register User / Admin
export const registerUser = async (req, res) => {
  const { username, email, password, } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      message: "all fields are required",
    });
  }

  const isUser = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });

  if (isUser) {
    return res.status(400).json({
      message: "email already exists",
    });
  }

  const hashedPassword = bcrypt.hashSync(password, salt);

  const user = await prisma.user.create({
    data: {
      username,
      email,
      password: hashedPassword,
       
    },
  });

  const token = tokenGenarator(user);

  res.status(201).json({
    message: "created successfully",
    user,
    token,
  });
};

// 2. Login User
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "all fields are required",
      });
    }

    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (!user) {
      return res.status(400).json({
        message: "email or password is incorrect",
      });
    }

    const dehashedPassword = bcrypt.compareSync(password, user.password);

    if (!dehashedPassword) {
      return res.status(400).json({
        message: "email or password is incorrect",
      });
    }

    const token = tokenGenarator(user);

    res.status(200).json({
      message: "login successfully",
      user,
      token,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error" });
  }
};

// 3. Get User Profile
export const getUserProfile = async (req, res) => {
  const id = req.user.id;

  const user = await prisma.user.findUnique({
    where: {
      id: +id,
    },
    select: {
      id: true,
      email: true,
      username: true,
      role: true,
    },
  });

  if (!user) {
    return res.status(404).json({
      message: "user not found",
    });
  }

  res.status(200).json({
    message: "user profile fetched",
    user,
  });
};
