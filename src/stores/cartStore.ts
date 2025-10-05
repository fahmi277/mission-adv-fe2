import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Course, CartItem } from '../types/course';

interface CartState {
  cartItems: CartItem[];
}

interface CartActions {
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  updateQuantity: (courseId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
  isInCart: (courseId: string) => boolean;
}

interface CartStore extends CartState, CartActions {}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      // Initial state
      cartItems: [],

      // Actions
      addToCart: (course: Course) => {
        const { cartItems } = get();
        const existingItem = cartItems.find(item => item.id === course.id);
        
        if (existingItem) {
          set({
            cartItems: cartItems.map(item =>
              item.id === course.id 
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          });
        } else {
          set({
            cartItems: [...cartItems, { ...course, quantity: 1 }]
          });
        }
      },

      removeFromCart: (courseId: string) => {
        const { cartItems } = get();
        set({
          cartItems: cartItems.filter(item => item.id !== courseId)
        });
      },

      updateQuantity: (courseId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeFromCart(courseId);
          return;
        }
        
        const { cartItems } = get();
        set({
          cartItems: cartItems.map(item =>
            item.id === courseId ? { ...item, quantity } : item
          )
        });
      },

      clearCart: () => {
        set({ cartItems: [] });
      },

      getTotalPrice: () => {
        const { cartItems } = get();
        return cartItems.reduce((total, item) => total + (item.price.current * item.quantity), 0);
      },

      getTotalItems: () => {
        const { cartItems } = get();
        return cartItems.reduce((total, item) => total + item.quantity, 0);
      },

      isInCart: (courseId: string) => {
        const { cartItems } = get();
        return cartItems.some(item => item.id === courseId);
      }
    }),
    {
      name: 'cart-storage',
    }
  )
);
