import { validationResult } from "express-validator";
import { prisma } from "../lib/prisma.js";

export async function getOrders(req, res) {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ error: "Failed to load orders" });
  }
}

export async function createOrder(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  try {
    const cartItems = await prisma.cartItem.findMany({
      where: { userId: req.user.id },
      include: { novel: true },
    });

    if (cartItems.length === 0) {
      return res.status(400).json({ error: "Your cart is empty" });
    }

    for (const item of cartItems) {
      if (item.novel.stock < item.quantity) {
        return res.status(400).json({
          error: `Insufficient stock for ${item.novel.title}`,
        });
      }
    }

    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.novel.price * item.quantity,
      0
    );
    const shippingFee = subtotal >= 35 ? 0 : 4.99;
    const totalAmount = Number((subtotal + shippingFee).toFixed(2));
    const orderNumber = `RM-${Date.now().toString().slice(-6)}-${Math.floor(
      100 + Math.random() * 900
    )}`;

    const order = await prisma.$transaction(async (tx) => {
      for (const item of cartItems) {
        await tx.novel.update({
          where: { id: item.novelId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      const created = await tx.order.create({
        data: {
          orderNumber,
          userId: req.user.id,
          status: "Confirmed",
          totalAmount,
          shippingFee,
          shippingName: req.body.shippingName.trim(),
          shippingEmail: req.body.shippingEmail.trim(),
          shippingAddress: req.body.shippingAddress.trim(),
          shippingCity: req.body.shippingCity.trim(),
          shippingPhone: req.body.shippingPhone.trim(),
          paymentMethod: req.body.paymentMethod || "Card",
          items: {
            create: cartItems.map((item) => ({
              novelId: item.novelId,
              title: item.novel.title,
              author: item.novel.author,
              coverImage: item.novel.coverImage,
              price: item.novel.price,
              quantity: item.quantity,
            })),
          },
        },
        include: { items: true },
      });

      await tx.cartItem.deleteMany({ where: { userId: req.user.id } });
      return created;
    });

    res.status(201).json({ order });
  } catch (err) {
    res.status(500).json({ error: "Failed to place order" });
  }
}

export async function getOrderById(req, res) {
  try {
    const id = Number(req.params.id);
    const order = await prisma.order.findFirst({
      where: { id, userId: req.user.id },
      include: { items: true },
    });
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json({ order });
  } catch (err) {
    res.status(500).json({ error: "Failed to load order" });
  }
}
