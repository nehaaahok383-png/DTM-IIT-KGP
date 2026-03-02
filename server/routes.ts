import express, { type Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import multer from "multer";
import path from "path";
import fs from "fs";

// Setup multer for file uploads (screenshots)
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
const upload = multer({ dest: uploadDir });

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Serve uploaded files statically
  app.use("/uploads", express.static(uploadDir));

  app.get(api.products.list.path, async (req, res) => {
    const allProducts = await storage.getProducts();
    res.json(allProducts);
  });

  app.post(api.orders.create.path, async (req, res) => {
    try {
      const input = api.orders.create.input.parse(req.body);
      const order = await storage.createOrder(input);
      
      // Try sending webhook to Make.com asynchronously
      const webhookUrl = "[TERA MAKE.COM WEBHOOK LINK YAHAN DAAL]";
      if (webhookUrl && !webhookUrl.includes("TERA MAKE.COM WEBHOOK")) {
        fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: order.id,
            fullName: order.fullName,
            roomNumber: order.roomNumber,
            phoneNumber: order.phoneNumber,
            totalPrice: order.totalPrice,
            screenshotUrl: order.screenshotUrl ? `${req.protocol}://${req.get("host")}${order.screenshotUrl}` : null,
            items: input.items,
          })
        }).catch(err => console.error("Webhook failed:", err));
      }

      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post(api.files.upload.path, upload.single("file"), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }
    const url = `/uploads/${req.file.filename}`;
    res.json({ url });
  });

  return httpServer;
}
