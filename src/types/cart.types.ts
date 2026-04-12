import { ProductType } from "@/types/product.types";
import { Coupon } from "./coupon.types";

/* Single item inside cart */
export interface CartItem {
	id: string;
	product: ProductType;
	type: string; //e.g., eggless, egg
	msgOnCake?: string;
	deliveryDate?: string;
	deliveryTimeSlot?: string;
	deliveryCity?: string;
	deliveryPincode?: string;
	deliveryCost?: number;
	quantity: number;
	price: number;
}

/* Full cart */
export interface Cart {
	id: string;
	userId: string;
	items: CartItem[];
	subtotal: number;
	discount: number;
	totalPrice: number;
	coupon?: Coupon | null;
	totalItems: number;
	updatedAt: string;
}
export interface ApplyCouponPayload {
	couponCode: string;
}

/* Payloads */
export interface AddToCartPayload {
	productId: string;
	quantity: number;
	type: string; //e.g., eggless, egg
	msgOnCake?: string;
	deliveryDate?: string;
	deliveryTimeSlot?: string;
	deliveryCity?: string;
	deliveryPincode?: string;
	deliveryCost?: number;
	price: number;
}

export interface UpdateCartPayload {
	quantity: number;
}

/* API wrapper */
export interface ApiResponse<T> {
	data: T;
}
