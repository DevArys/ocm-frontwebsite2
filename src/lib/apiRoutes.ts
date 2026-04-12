export const API_ROUTES = {
  // ================= AUTH =================
  auth: {
    login: "/auth/login",
    refresh: "/auth/refresh",
    logout: "/auth/logout",
    sendOtp: "/api/auth/sendOTP",
    verifyOtp: "/api/auth/verifyOTP",
    me: "/auth/me",
  },

  // ================= PUBLIC =================
  public: {
    categories: "/api/admin/findAllActiveCategory",
    products: "/api/admin/findAllActiveProduct",
    productsByCategory: (categoryId: string) =>
      `/api/admin/findProductByCategoryId/${categoryId}`,
    productsByCategorySlug: (slug: string) =>
      `/api/admin/findProductByCategoryCustomUrl/${slug}`,
    productBySlug: (slug: string) => `/api/admin/findOneProductUrl/${slug}`,
  },

  // ================= CART =================
  cart: {
    get: (userId: string) => `/api/admin/getMyCart/${userId}`,
    add: (userId: string) => `/api/admin/addToCart/${userId}`,
    update: (itemId: string) => `/api/admin/updateCartItem/${itemId}`,
    remove: (itemId: string) => `/api/admin/removeCartItem/${itemId}`,
    clear: "/api/admin/clearMyCart",
    applyCoupon: "/api/admin/applyCoupon",
    removeCoupon: "/api/admin/removeCoupon",
  },

  // ================= ORDER =================
  order: {
    getMyOrders: "/api/user/getOrder",
    placeOrder: "/api/user/placeOrder",
  },
} as const;
