export interface DisplayCardProps {
    id: number |string;
    title: string;
    imageUrl: string;
    description?: string;
    linkUrl?: string;
    price?: number;
    discountPrice?: number;
    discountPercent: number;
    rating?: number;
    category?: string;
    deliveryTime?: string;
}