"use client";

import api from "@/lib/axios";
import { API_ROUTES } from "@/lib/apiRoutes";

export const cartService = {
  getCart: async (userId: string) => {
    const res = await api.get(API_ROUTES.cart.get(userId));
    return res.data;
  },

  addToCart: async (userId: string, productId: string, quantity: number) => {
    const res = await api.post(API_ROUTES.cart.add(userId), {
      productId,
      quantity,
    });
    return res.data;
  },

  updateCart: async (itemId: string, quantity: number) => {
    const res = await api.put(API_ROUTES.cart.update(itemId), { quantity });
    return res.data;
  },

  removeItem: async (itemId: string) => {
    const res = await api.delete(API_ROUTES.cart.remove(itemId));
    return res.data;
  },

  applyCoupon: async (code: string) => {
    const res = await api.post(API_ROUTES.cart.applyCoupon, { code });
    return res.data;
  },
};
