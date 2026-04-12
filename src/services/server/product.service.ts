import { API_ROUTES } from "@/lib/apiRoutes";
import { serverFetch } from "@/lib/serverFetch";
import { ProductType, ApiListResponse } from "@/types/product.types";

const API_URL = process.env.API_URL!;

/* =============================
   PRODUCT SERVICE (SERVER)
============================= */
export const productService = {
  /* -----------------------------
     GET ALL PRODUCTS (ISR)
  ------------------------------ */
  getAll: async (): Promise<ProductType[]> => {
    const data = await serverFetch<ApiListResponse<ProductType>>(
      `${API_URL}${API_ROUTES.public.products}`,
      {
        next: { revalidate: 60 }, // ISR (revalidate every 60 sec)
      },
    );

    return data.data;
  },

  /* -----------------------------
     GET PRODUCT BY SLUG (SSR)
  ------------------------------ */
  getProductBySlug: async (slug: string): Promise<ProductType> => {
    const data = await serverFetch<{ data: ProductType }>(
      `${API_URL}${API_ROUTES.public.productBySlug(slug)}`,
      {
        cache: "no-store", // SSR
      },
    );

    return data.data;
  },

  /* -----------------------------
     GET PRODUCTS BY CATEGORY (ISR)
  ------------------------------ */
  getByCategory: async (slug: string): Promise<ProductType[]> => {
    const data = await serverFetch<ApiListResponse<ProductType>>(
      `${API_URL}${API_ROUTES.public.productsByCategory(slug)}`,
      {
        next: { revalidate: 60 },
      },
    );

    return data.data;
  },

  /* -----------------------------
     SEARCH PRODUCTS (SSR)
  ------------------------------ */
  search: async (query: string): Promise<ProductType[]> => {
    const data = await serverFetch<ApiListResponse<ProductType>>(
      `${API_URL}/products/search?q=${query}`,
      {
        cache: "no-store",
      },
    );

    return data.data;
  },

  /* -----------------------------
     GET FEATURED PRODUCTS (ISR)
  ------------------------------ */
  getFeatured: async (): Promise<ProductType[]> => {
    const data = await serverFetch<ApiListResponse<ProductType>>(
      `${API_URL}/products/featured`,
      {
        next: { revalidate: 120 },
      },
    );

    return data.data;
  },

  /* -----------------------------
     GET BEST SELLING (ISR)
  ------------------------------ */
  getBestSelling: async (): Promise<ProductType[]> => {
    const data = await serverFetch<ApiListResponse<ProductType>>(
      `${API_URL}/products/best-selling`,
      {
        next: { revalidate: 120 },
      },
    );

    return data.data;
  },

  /* -----------------------------
     GET NEW ARRIVALS (ISR)
  ------------------------------ */
  getNewArrivals: async (): Promise<ProductType[]> => {
    const data = await serverFetch<ApiListResponse<ProductType>>(
      `${API_URL}/products/new-arrivals`,
      {
        next: { revalidate: 120 },
      },
    );

    return data.data;
  },
};
