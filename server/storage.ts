import { db } from "./db";
import { products, orders, orderItems } from "@shared/schema";
import type { Product, Order, OrderItem, CreateOrderRequest } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  createOrder(orderData: CreateOrderRequest): Promise<Order>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(): Promise<Product[]> {
    return await db.select().from(products);
  }

  async createOrder(orderData: CreateOrderRequest): Promise<Order> {
    const [order] = await db.insert(orders).values({
      fullName: orderData.fullName,
      roomNumber: orderData.roomNumber,
      phoneNumber: orderData.phoneNumber,
      totalPrice: orderData.totalPrice,
      screenshotUrl: orderData.screenshotUrl,
    }).returning();

    if (orderData.items.length > 0) {
      await db.insert(orderItems).values(
        orderData.items.map(item => ({
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          priceAtTime: item.priceAtTime,
        }))
      );
    }

    return order;
  }
}

export const storage = new DatabaseStorage();
