import { prisma } from "../lib/prisma.js";

// 1. Create Product (Keliya Admin)
export const createProduct = async (req, res) => {
  try {
    const { name, description, price } = req.body;

    if (!name || !price || !description) {
      return res.status(400).json({
        message: "please fill all fields",
      });
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
      },
    });

    res.status(201).json({
      message: "product created successfully",
      product,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "server error",
    });
  }
};

// 2. Get All Products
export const getAllProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany();

    if (!products) {
      return res.status(404).json({
        message: "products not found",
      });
    }

    res.status(200).json({
      message: "you have fetched all products",
      products,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "server error",
    });
  }
};

// 3. Delete Product (Keliya Admin)
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.product.delete({
      where: {
        id: +id,
      },
    });

    res.status(200).json({
      message: "product deleted successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "server error",
    });
  }
};
