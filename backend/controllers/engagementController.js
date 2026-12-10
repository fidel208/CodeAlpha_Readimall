import { validationResult } from "express-validator";
import { prisma } from "../lib/prisma.js";

export async function subscribeNewsletter(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  try {
    const { email } = req.body;
    await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: {},
      create: { email },
    });
    res.status(201).json({ message: "Subscribed to Readimall updates" });
  } catch (err) {
    res.status(500).json({ error: "Failed to subscribe" });
  }
}

export async function sendContactMessage(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  try {
    const { name, email, subject, message } = req.body;
    await prisma.contactMessage.create({
      data: { name, email, subject, message },
    });
    res.status(201).json({
      message: "Thank you for contacting Readimall. We will respond shortly.",
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to send message" });
  }
}
