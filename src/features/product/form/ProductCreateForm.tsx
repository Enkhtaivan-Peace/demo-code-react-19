import React from "react";
import {
    Box,
    Button,
    TextInput,
    NumberInput,
    Select,
    Group,
    Textarea,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import { useCreateProductMutation } from "../product.api";
import { z } from "zod/v4";

const currencies = ["MNT", "USD", "EUR"];

const productSchema = z.object({
    name: z.string().min(1, "Product name is required"),
    sku: z.string().min(3, "sku is required"),
    price: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
        message: "Price must be a positive number",
    }),
    description: z.string().min(3, "Тайлбар багадаа 3 тэмдэгт байх"),
    stock: z.number().min(0, "Stock cannot be negative"),
    currency: z.string(),
});
type ProductFormValues = z.infer<typeof productSchema>;

function ProductCreateForm() {
    const [createProduct, { isLoading }] = useCreateProductMutation();
    const form = useForm<ProductFormValues>({
        initialValues: {
            name: "",
            sku: "",
            price: "",
            description: "",
            stock: 0,
            currency: "MNT",
        },
        validate: zod4Resolver(productSchema),
    });

    return (
        <Box maw={500} mx="auto">
            <form
                onSubmit={form.onSubmit(
                    async (values: ProductFormValues) => {
                        await createProduct(values).unwrap();
                        form.reset();
                    },
                    (error) => {
                        console.log(error);
                    }
                )}
            >
                <TextInput
                    label="Product Name"
                    placeholder="Enter product name"
                    {...form.getInputProps("name")}
                />

                <TextInput
                    label="SKU"
                    placeholder="Enter SKU"
                    mt="md"
                    {...form.getInputProps("sku")}
                />

                <TextInput
                    label="Price"
                    placeholder="Enter price"
                    mt="md"
                    {...form.getInputProps("price")}
                />

                <NumberInput
                    label="Stock"
                    placeholder="Enter stock quantity"
                    mt="md"
                    {...form.getInputProps("stock")}
                    min={0}
                />

                <Select
                    label="Currency"
                    data={currencies}
                    mt="md"
                    {...form.getInputProps("currency")}
                />
                <Box mt="md">
                    <Textarea
                        label="Currency"
                        placeholder="Тайлбар бичнэ үү"
                        mt="md"
                        {...form.getInputProps("description")}
                    />
                </Box>
                <Group mt="xl">
                    <Button type="submit" loading={isLoading}>
                        Create Product
                    </Button>
                </Group>
            </form>
        </Box>
    );
}

export default ProductCreateForm;
