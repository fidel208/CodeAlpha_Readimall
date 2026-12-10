import { prisma } from "../lib/prisma.js";

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .replace(/-+/g, "-");
}

function novelPayload(body) {
  const price = Number(body.price);
  const originalPrice =
    body.originalPrice === "" || body.originalPrice == null
      ? null
      : Number(body.originalPrice);
  const discountPercent =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  return {
    title: String(body.title || "").trim(),
    slug: slugify(String(body.slug || body.title || "")),
    author: String(body.author || "").trim(),
    description: String(body.description || "").trim(),
    price,
    originalPrice,
    discountPercent,
    category: String(body.category || "").trim(),
    isbn: String(body.isbn || "").trim() || null,
    pages: body.pages === "" || body.pages == null ? null : Number(body.pages),
    publishedYear:
      body.publishedYear === "" || body.publishedYear == null
        ? null
        : Number(body.publishedYear),
    coverImage: String(body.coverImage || "").trim(),
    stock: body.stock === "" || body.stock == null ? 25 : Number(body.stock),
    rating:
      body.rating === "" || body.rating == null ? 4.5 : Number(body.rating),
    reviewCount:
      body.reviewCount === "" || body.reviewCount == null
        ? 0
        : Number(body.reviewCount),
    isFeatured: Boolean(body.isFeatured),
    isDeal: Boolean(body.isDeal),
  };
}

function validateNovelPayload(payload) {
  if (!payload.title) return "Title is required";
  if (!payload.slug) return "A valid slug is required";
  if (!payload.author) return "Author is required";
  if (!payload.description) return "Description is required";
  if (!payload.category) return "Category is required";
  if (!payload.coverImage) return "Cover image URL or path is required";
  if (!Number.isFinite(payload.price) || payload.price < 0)
    return "Valid price is required";
  if (!Number.isFinite(payload.stock) || payload.stock < 0)
    return "Valid stock is required";
  if (
    !Number.isFinite(payload.rating) ||
    payload.rating < 0 ||
    payload.rating > 5
  ) {
    return "Rating must be between 0 and 5";
  }
  return null;
}

export async function getCategories(req, res) {
  try {
    const grouped = await prisma.novel.groupBy({
      by: ["category"],
      _count: { id: true },
      orderBy: { category: "asc" },
    });
    const categories = grouped.map((g) => ({
      name: g.category,
      count: g._count.id,
    }));
    res.json({ categories });
  } catch (err) {
    res.status(500).json({ error: "Failed to load categories" });
  }
}

export async function getNovels(req, res) {
  try {
    const { search, category, deal, featured, sort } = req.query;
    const where = {};

    if (search && search.trim()) {
      const q = search.trim();
      where.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { author: { contains: q, mode: "insensitive" } },
        { category: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
      ];
    }

    if (category && category !== "All") {
      where.category = category;
    }

    if (deal === "true") {
      where.isDeal = true;
    }

    if (featured === "true") {
      where.isFeatured = true;
    }

    let orderBy = { id: "asc" };
    if (sort === "price_asc") orderBy = { price: "asc" };
    else if (sort === "price_desc") orderBy = { price: "desc" };
    else if (sort === "rating") orderBy = { rating: "desc" };
    else if (sort === "newest") orderBy = { publishedYear: "desc" };

    const novels = await prisma.novel.findMany({ where, orderBy });
    res.json({ novels });
  } catch (err) {
    res.status(500).json({ error: "Failed to load novels" });
  }
}

export async function getNovelById(req, res) {
  try {
    const idParam = req.params.id;
    const numericId = Number(idParam);
    const novel = Number.isInteger(numericId)
      ? await prisma.novel.findUnique({ where: { id: numericId } })
      : await prisma.novel.findUnique({ where: { slug: idParam } });

    if (!novel) {
      return res.status(404).json({ error: "Novel not found" });
    }
    res.json({ novel });
  } catch (err) {
    res.status(500).json({ error: "Failed to load novel" });
  }
}

export async function createNovel(req, res) {
  const payload = novelPayload(req.body);
  const validationError = validateNovelPayload(payload);
  if (validationError) return res.status(400).json({ error: validationError });

  try {
    const novel = await prisma.novel.create({ data: payload });
    return res.status(201).json({ novel });
  } catch (err) {
    if (err?.code === "P2002") {
      return res
        .status(409)
        .json({ error: "A novel with this slug or ISBN already exists" });
    }
    return res.status(500).json({ error: "Failed to create novel" });
  }
}

export async function updateNovel(req, res) {
  const payload = novelPayload(req.body);
  const validationError = validateNovelPayload(payload);
  if (validationError) return res.status(400).json({ error: validationError });

  const id = Number(req.params.id);
  if (!Number.isInteger(id))
    return res.status(400).json({ error: "Invalid novel ID" });

  try {
    const novel = await prisma.novel.update({ where: { id }, data: payload });
    return res.json({ novel });
  } catch (err) {
    if (err?.code === "P2025")
      return res.status(404).json({ error: "Novel not found" });
    if (err?.code === "P2002") {
      return res
        .status(409)
        .json({ error: "A novel with this slug or ISBN already exists" });
    }
    return res.status(500).json({ error: "Failed to update novel" });
  }
}

export async function deleteNovel(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id))
    return res.status(400).json({ error: "Invalid novel ID" });

  try {
    await prisma.novel.delete({ where: { id } });
    return res.json({ ok: true });
  } catch (err) {
    if (err?.code === "P2025")
      return res.status(404).json({ error: "Novel not found" });
    if (err?.code === "P2003") {
      return res
        .status(409)
        .json({
          error:
            "This novel cannot be deleted because it is referenced by existing orders or cart items",
        });
    }
    return res.status(500).json({ error: "Failed to delete novel" });
  }
}
