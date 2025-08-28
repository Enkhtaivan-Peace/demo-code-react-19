import React, { useState } from "react";
import {
    useGetProductsQuery,
    useCreateProductMutation,
    useDeleteProductMutation,
} from "./product.api";
import ProductCreateForm from "./form/ProductCreateForm";
import ProductTable from "./table/ProductTable";
import { Filters } from "./table/Filter";
import { SortControls } from "./table/SortControls";
import { Divider, Flex, Pagination } from "@mantine/core";

export default function ProductPage() {
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [filters, setFilters] = useState({
        name: "",
        minPrice: undefined,
        maxPrice: undefined,
        currency: "",
    });
    const [sort, setSort] = useState({
        field: "price",
        order: "DESC",
    });
    const { data, isLoading, error } = useGetProductsQuery({
        page,
        limit,
        ...filters,
        sortField: sort.field,
        sortOrder: sort.order,
    });

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error loading products</div>;

    return (
        <div>
            <h1>Products</h1>
            <ProductCreateForm />
            <Divider my={20} />
            <Flex justify="space-around" align="flex-end">
                <Filters filters={filters} onChange={setFilters} />
                <SortControls sort={sort} onChange={setSort} />
            </Flex>
            <Divider my={20} />
            <ProductTable data={data?.data ?? []} />
            <Pagination
                value={page}
                onChange={setPage}
                total={data?.totalPages!}
            />
        </div>
    );
}
