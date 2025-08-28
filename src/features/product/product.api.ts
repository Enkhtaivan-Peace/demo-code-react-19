import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product } from "./product.types";

export const productApi = createApi({
    reducerPath: "productApi",
    baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3000/api" }),
    tagTypes: ["Product"],
    endpoints: (builder) => ({
        getProducts: builder.query<
            { data: Product[]; total: number; totalPages: number },
            any
        >({
            query: (params) => ({
                url: "/products",
                method: "GET",
                params,
            }),
            providesTags: ["Product"],
        }),
        getProductById: builder.query<Product, number>({
            query: (id) => `/products/${id}`,
            providesTags: (result, error, id) => [{ type: "Product", id }],
        }),
        createProduct: builder.mutation<Product, Partial<Product>>({
            query: (product) => ({
                url: "/products",
                method: "POST",
                body: product,
            }),
            invalidatesTags: ["Product"],
        }),
        updateProduct: builder.mutation<
            Product,
            { id: number; product: Partial<Product> }
        >({
            query: ({ id, product }) => ({
                url: `/products/${id}`,
                method: "PUT",
                body: product,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: "Product", id },
            ],
        }),
        deleteProduct: builder.mutation<void, number>({
            query: (id) => ({
                url: `/products/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Product"],
        }),
    }),
});

export const {
    useGetProductsQuery,
    useGetProductByIdQuery,
    useCreateProductMutation,
    useUpdateProductMutation,
    useDeleteProductMutation,
} = productApi;
