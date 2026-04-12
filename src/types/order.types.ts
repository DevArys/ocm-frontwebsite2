import { Cart, CartItem } from "./cart.types";

/* ======================
   Address
====================== */
export interface OrderAddress {
	firstName: string;
	lastName: string;
	email: string;
	phone: string;

	address: string;
	city: string;
	state: string;
	country: string;
	pincode: string;

	company?: string;
}

/* ======================
   Order Item
====================== */
export interface OrderItem {
	cartItemId: string;
	productId: string;
	name: string;
	image?: string;
	quantity: number;
	price: number;

	type?: string;
	deliveryDate?: string;
	deliveryTimeSlot?: string;
	message?: string;
}

/* ======================
   Order Summary
====================== */
export interface OrderSummary {
	subtotal: number;
	discount: number;
	deliveryCharge: number;
	grandTotal: number;
}

/* ======================
   Place Order Payload
====================== */
export interface PlaceOrderPayload {
	address: OrderAddress;
	paymentMethod: "BANK_TRANSFER" | "PAYTM" | "COD";
	items: CartItem[];
}

/* ======================
   Order Response
====================== */
export interface OrderResponse {
	cart: Cart;
	summary: OrderSummary;
}
