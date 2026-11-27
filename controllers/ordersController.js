import { prisma } from "../lib/prisma.js";

// 1. Create Order (Samaynta dalab cusub)
export const createOrder = async (req, res) => {
  try {
    const id = req.user.id;
    const { items } = req.body; // [{ productId: 1, quantity: 2 }]

    if (!items || items.length === 0) {
      return res.status(400).json({
        message: "please fill all fields",
      });
    }

    let total = 0;
    const orderItemsData = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: +item.productId },
      });

      if (!product || product.stock < item.quantity) {
        return res.status(400).json({
          message: `Product ${product?.name || item.productId} is out of stock`,
        });
      }

      total += product.price * item.quantity;
      orderItemsData.push({
        productId: product.id,
        quantity: +item.quantity,
        price: product.price,
      });
    }

    const order = await prisma.order.create({
      data: {
        userId: +id,
        total,
        items: {
          create: orderItemsData,
        },
      },
      include: {
        items: true,
      },
    });

    res.status(201).json({
      message: "order created successfully",
      order,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "server error",
    });
  }
};

// 2. Get My Orders (Arag dalabaadkaaga)
export const getMyOrders = async (req, res) => {
  try {
    const id = req.user.id;

    const orders = await prisma.order.findMany({
      where: {
        userId: +id,
      },
      include: {
        user: { select: { id: true, username: true, email: true } },
        items: { include: { product: true } },
      },
    });

    res.status(200).json({
      message: "you have fetched your orders",
      orders,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "server error",
    });
  }
};

// 3. Delete Order (Sida deleteComment-ka macallinkaaga: hubi inuu leeyahay dalabka)
export const deleteOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const order = await prisma.order.findUnique({
      where: {
        id: +id,
      },
    });

    if (!order) {
      return res.status(404).json({
        message: "order not found",
      });
    }

    if (userId !== order.userId) {
      return res.status(403).json({
        message: "forbidden to delete this order",
      });
    }

    // Marka hore tirtir alaabta ku dhex jirta dalabka (OrderItems), ka dibna dalabka
    await prisma.orderItem.deleteMany({
      where: { orderId: +id },
    });

    await prisma.order.delete({
      where: {
        id: +id,
      },
    });

    res.status(200).json({
      message: "order deleted successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "server error",
    });
  }
};
