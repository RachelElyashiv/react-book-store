// src/types.ts

export interface Book {
    id: number;
    name: string;
    category: number; // מזהה קטגוריה
    price: number;
    description: string;
    image: string;
    purchaseCount: number;
    reviews: number[]; // מערך של מזהי ביקורות
  }
  
  export type BookCreate = Omit<Book, 'id'>;
  
  export interface Review {
    id?: number;
    bookId: number;
    reviewerId: number;
    text: string;
    author?: string;
    rating?: number;
  }
  
  export interface Category {
    id: string; // או number, תלוי איך ה-API שלך מגדיר מזהי קטגוריות
    name: string;
  }
  
  export interface User {
    id: number;
    name: string;
    email: string;
    isAdmin: boolean;
    password?: string; // נניח שזה יכול להיות קיים באובייקט המשתמש
  }
  
  export interface UserProfile { // משמש ספציפית לקומפוננטת הפרופיל
    id: number;
    name: string;
    email: string;
    password?: string;
    address?: string;
    createdAt?: string;
  }
  
  // ⭐️ טיפוסים חדשים למערכת ההודעות
  export type MessageType = 'success' | 'error' | 'info' | 'warning';
  
  export interface MessageState {
    type: MessageType;
    text: string;
  }
  
  // ממשק למצב המשתמש ב-Redux
  export interface UserState {
    currentUser: User | null;
    isLoggedIn: boolean;
  }
  
  // ממשק למצב עגלת הקניות ב-Redux
  export interface CartState {
    items: CartItem[];
  }
  
  export interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
  }