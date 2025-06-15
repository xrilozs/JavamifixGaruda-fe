export interface Product {
    id: number;
    name: string;
    category: string;
    image?: string;
    price: number;
    discount?: number;
    rating: number;
    booked: number;
}