"use client";

import api from "@/lib/axios";
import { API_ROUTES } from "@/lib/apiRoutes";
import {
  SendOtpPayload,
  VerifyOtpPayload,
  AuthResponse,
  ApiResponse,
  User,
  LoginResponse,
} from "@/types/auth.types";
import { authStorage } from "@/lib/authStorage";

export const authService = {
  sendOtp: async (payload: SendOtpPayload): Promise<void> => {
    await api.post(API_ROUTES.auth.sendOtp, payload);
  },

  verifyOtp: async (payload: VerifyOtpPayload): Promise<LoginResponse> => {
    const res = await api.post<ApiResponse<AuthResponse>>(
      API_ROUTES.auth.verifyOtp,
      payload,
    );
    console.log(res, "response");
    const { accessToken, user, message } = res.data.payload;

    authStorage.setSession(accessToken, user);

    return { user, message };
  },

  getCurrentUser: async (): Promise<User> => {
    const res = await api.get<ApiResponse<User>>(API_ROUTES.auth.me);
    return res.data.payload;
  },

  logout: (): void => {
    authStorage.clear();
  },
};
