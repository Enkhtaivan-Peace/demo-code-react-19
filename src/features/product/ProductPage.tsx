import React, { useState } from "react";
import {
    useGetProductsQuery,
    useCreateProductMutation,
    useDeleteProductMutation,
} from "./product.api";

export default function ProductPage() {
    const { data: products, isLoading, error } = useGetProductsQuery();
    const [createProduct] = useCreateProductMutation();
    const [deleteProduct] = useDeleteProductMutation();

    const [form, setForm] = useState({
        name: "",
        sku: "",
        price: "",
        stock: 0,
        currency: "MNT",
    });

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error loading products</div>;

    const handleCreate = async () => {
        await createProduct(form);
        setForm({ name: "", sku: "", price: "", stock: 0, currency: "MNT" });
    };

    return (
        <div>
            <h1>Products</h1>

            <div style={{ marginBottom: "1rem" }}>
                <input
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                    placeholder="SKU"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                />
                <input
                    placeholder="Price"
                    value={form.price}
                    onChange={(e) =>
                        setForm({ ...form, price: e.target.value })
                    }
                />
                <input
                    type="number"
                    placeholder="Stock"
                    value={form.stock}
                    onChange={(e) =>
                        setForm({ ...form, stock: Number(e.target.value) })
                    }
                />
                <select
                    value={form.currency}
                    onChange={(e) =>
                        setForm({ ...form, currency: e.target.value })
                    }
                >
                    <option value="MNT">MNT</option>
                    <option value="USD">USD</option>
                </select>
                <button onClick={handleCreate}>Add Product</button>
            </div>

            <ul>
                {products?.map((p) => (
                    <li key={p.id}>
                        {p.name} ({p.sku}) - {p.price} {p.currency} | Stock:{" "}
                        {p.stock}{" "}
                        <button onClick={() => deleteProduct(p.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
