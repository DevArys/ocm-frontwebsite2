import { Category } from "./category.types";
export type SEOType = {
	title?: string;
	description?: string;
	keywords?: string;
	ogTitle?: string;
	ogDescription?: string;
	ogImage?: string;
};

export type ProductType = {
	id: string;
	slug: string;
	name: string;
	short: string;
	discount: number;
	category: string;
	customUrl?: string;
	averageRating?: number;	
	//categoryId?: string;
	description?: string;
	discountPrice?: number;
    discountPercent?: number;
	images?: string[];
	mrp?: number;
	categoryId?: Category[];
	seo?: SEOType;
};
// export type ProductsType = {
// 	id: number;
// 	slug: string;
// 	name: string;
// 	short: string;
// 	price: number;
// 	discount: number;
// 	images?: string;
// 	customUrl?: string;
// 	categoryId: string;
// 	description?: string;
// 	seo?: SEOType;
// };


// New tupes
export interface Product {
	id: string;
	name: string;
	description?: string;
	price: number;
	categoryId: string;
	createdAt: string;
	updatedAt: string;
}

export interface CreateProductPayload {
	name: string;
	description?: string;
	price: number;
	categoryId: string;
}

export interface UpdateProductPayload {
	name?: string;
	description?: string;
	price?: number;
	categoryId?: string;
}
export interface ApiListResponse<T> {
	data: T[];
}
