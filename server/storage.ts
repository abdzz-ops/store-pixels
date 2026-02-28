import { db } from "./db";
import {
  users, products, reviews,
  type User, type InsertUser,
  type Product, type InsertProduct,
  type Review, type InsertReview,
  type ReviewWithUser
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: number, updates: Partial<InsertProduct>): Promise<Product | undefined>;
  
  getReviewsByProduct(productId: number): Promise<ReviewWithUser[]>;
  getAllReviews(): Promise<(ReviewWithUser & { product: { name: string } })[]>;
  createReview(review: InsertReview & { userId: number; productId: number }): Promise<Review>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getProducts(): Promise<Product[]> {
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }

  async updateProduct(id: number, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const [updated] = await db.update(products).set(updates).where(eq(products.id, id)).returning();
    return updated;
  }

  async getReviewsByProduct(productId: number): Promise<ReviewWithUser[]> {
    const rows = await db
      .select({
        review: reviews,
        user: users,
      })
      .from(reviews)
      .leftJoin(users, eq(reviews.userId, users.id))
      .where(eq(reviews.productId, productId))
      .orderBy(desc(reviews.createdAt));
      
    return rows.map(r => ({
      ...r.review,
      user: { username: r.user?.username || "Unknown" }
    }));
  }

  async getAllReviews(): Promise<(ReviewWithUser & { product: { name: string } })[]> {
    const rows = await db
      .select({
        review: reviews,
        user: users,
        product: products,
      })
      .from(reviews)
      .leftJoin(users, eq(reviews.userId, users.id))
      .leftJoin(products, eq(reviews.productId, products.id))
      .orderBy(desc(reviews.createdAt));

    return rows.map(r => ({
      ...r.review,
      user: { username: r.user?.username || "Unknown" },
      product: { name: r.product?.name || "Unknown Product" }
    }));
  }

  async createReview(review: InsertReview & { userId: number; productId: number }): Promise<Review> {
    const [newReview] = await db.insert(reviews).values(review).returning();
    return newReview;
  }
}

export const storage = new DatabaseStorage();
