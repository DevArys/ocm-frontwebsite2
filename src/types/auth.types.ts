// types.ts

// export interface LoginCredentials {
//   username: string;
//   password: string;
// }

// export interface OtpLogin {
//   mobile: string;
//   otp?: string; // OPTIONAL for sending OTP
// }

// export interface ApiResponse {
//   message: string;
//   success?: boolean;
//   token?: string;
//   user?: unknown; // backend returns object → safer
// }

export interface User {
	id: string;
	name?: string;
	email?: string;
	mobile?: string;
	username?: string;
	isNewUser?: boolean;
}

export interface SendOtpPayload {
	mobile: string;
}

export interface VerifyOtpPayload {
	mobile: string;
	otp: string;
}

export interface AuthResponse {
	accessToken: string;
	user: User;
	message: string;
}

export interface ApiResponse<T> {
	payload: T;
}

export interface LoginResponse {
	
	user: User;
	message: string;
}