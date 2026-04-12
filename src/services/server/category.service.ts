// import api from "@/lib/axios";
import { API_ROUTES } from "@/lib/apiRoutes";
import {
  // ApiListResponse,
  Category,
  // CreateCategoryPayload,
  // UpdateCategoryPayload,
} from "@/types/category.types";

const API_URL = process.env.API_URL!;

export const categoryService = {
  getAll: async (): Promise<Category[]> => {
    const res = await fetch(`${API_URL}${API_ROUTES.public.categories}`, {
      next: { revalidate: 60 },
    });
    const data = await res.json();
    return data.data;
  },
};
