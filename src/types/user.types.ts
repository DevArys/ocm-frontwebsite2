export type Address = {
	id: number;
	fullName: string;
	email: string;
	phone: string;
	pincode: string;
	city: string;
	state: string;
	address: string;
	landmark?: string;
	type: "Home" | "Office" | "Other";
	primary: boolean;
};

export type FormState = {
	fullName: string;
	email: string;
	phone: string;
	pincode: string;
	city: string;
	state: string;
	address: string;
	landmark?: string;
	type: "Home" | "Office" | "Other";
};
//new Types Added
export interface User {
	id: string;
	name: string;
	email: string;
	isNewUser?: boolean;
	createdAt?: string;
	updatedAt?: string;
}

export interface CreateUserPayload {
	name: string;
	email: string;
	password: string;
}

export interface UpdateUserPayload {
	name?: string;
	email?: string;
}

