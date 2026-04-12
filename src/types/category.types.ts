export interface Category {
	id: string;
	type: string;
	title: string;
	customUrl: string;
	imageUrl: string;
	metaTitle: string;
	metaKeywords: string;
	metaDescription: string;
	isActive: boolean;
	isParent: boolean;
	isDeleted: boolean;
	description?: string;
	createdAt: Date | string;
	updatedAt: Date | string;
	hpStatus?: boolean | string | number;
}

export interface CreateCategoryPayload {
	name: string;
	description?: string;
}

export interface UpdateCategoryPayload {
	name?: string;
	description?: string;
}

/* Generic API response wrapper */
export interface ApiListResponse<T> {
	data: T[];
}
