export interface Product {
    id: number;
    name: string;
    sku?: string;
    price: string; // decimal string
    stock: number;
    currency: string;
    createdAt: string;
    updatedAt?: string;
}
