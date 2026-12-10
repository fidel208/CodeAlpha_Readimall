import { prisma } from "../lib/prisma.js";

async function getFormattedCart(userId) {
  const items = await prisma.cartItem.findMany({
    where: { userId },
    include: { novel: true },
    orderBy: { createdAt: "asc" },
  });
  return items.map((item) => ({
    novelId: item.novelId,
    quantity: item.quantity,
    novel: item.novel,
  }));
}

export async function getCart(req, res) {
  try {
    const items = await getFormattedCart(req.user.id);
    res.json({ items });
  } catch (err) {
    res.status(500).json({ error: "Failed to load cart" });
  }
}

export async function addToCart(req, res) {
  try {
    const novelId = Number(req.body.novelId);
    const quantity = Math.max(1, Number(req.body.quantity) || 1);

    const novel = await prisma.novel.findUnique({ where: { id: novelId } });
    if (!novel) {
      return res.status(404).json({ error: "Novel not found" });
    }

    const existing = await prisma.cartItem.findUnique({
      where: { userId_novelId: { userId: req.user.id, novelId } },
    });

    const nextQty = Math.min(novel.stock, (existing ? existing.quantity : 0) + quantity);

    await prisma.cartItem.upsert({
      where: { userId_novelId: { userId: req.user.id, novelId } },
      update: { quantity: nextQty },
      create: { userId: req.user.id, novelId, quantity: nextQty },
    });

    const items = await getFormattedCart(req.user.id);
    res.json({ items });
  } catch (err) {
    res.status(500).json({ error: "Failed to update cart" });
  }
}

export async function syncCart(req, res) {
  try {
    const incoming = Array.isArray(req.body.items) ? req.body.items : [];
    for (const entry of incoming) {
      const novelId = Number(entry.novelId);
      const qty = Math.max(1, Number(entry.quantity) || 1);
      if (!Number.isInteger(novelId)) continue;

      const novel = await prisma.novel.findUnique({ where: { id: novelId } });
      if (!novel || novel.stock < 1) continue;

      const existing = await prisma.cartItem.findUnique({
        where: { userId_novelId: { userId: req.user.id, novelId } },
      });
      const nextQty = Math.min(novel.stock, (existing ? existing.quantity : 0) + qty);
      await prisma.cartItem.upsert({
        where: { userId_novelId: { userId: req.user.id, novelId } },
        update: { quantity: nextQty },
        create: { userId: req.user.id, novelId, quantity: nextQty },
      });
    }
    const items = await getFormattedCart(req.user.id);
    res.json({ items });
  } catch (err) {
    res.status(500).json({ error: "Failed to sync cart" });
  }
}

export async function updateCartQuantity(req, res) {
  try {
    const novelId = Number(req.params.novelId);
    const quantity = Number(req.body.quantity);

    if (quantity <= 0) {
      await prisma.cartItem.deleteMany({
        where: { userId: req.user.id, novelId },
      });
    } else {
      const novel = await prisma.novel.findUnique({ where: { id: novelId } });
      if (!novel) {
        return res.status(404).json({ error: "Novel not found" });
      }
      const clamped = Math.min(novel.stock, quantity);
      await prisma.cartItem.updateMany({
        where: { userId: req.user.id, novelId },
        data: { quantity: clamped },
      });
    }

    const items = await getFormattedCart(req.user.id);
    res.json({ items });
  } catch (err) {
    res.status(500).json({ error: "Failed to update quantity" });
  }
}

export async function removeCartItem(req, res) {
  try {
    const novelId = Number(req.params.novelId);
    await prisma.cartItem.deleteMany({
      where: { userId: req.user.id, novelId },
    });
    const items = await getFormattedCart(req.user.id);
    res.json({ items });
  } catch (err) {
    res.status(500).json({ error: "Failed to remove item" });
  }
}

export async function clearCart(req, res) {
  try {
    await prisma.cartItem.deleteMany({ where: { userId: req.user.id } });
    res.json({ items: [] });
  } catch (err) {
    res.status(500).json({ error: "Failed to clear cart" });
  }
}
