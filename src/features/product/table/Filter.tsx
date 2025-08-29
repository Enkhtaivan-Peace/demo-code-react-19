import {
    Flex,
    Grid,
    Group,
    NumberInput,
    Select,
    TextInput,
} from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { useState, useEffect, Dispatch, SetStateAction } from "react";
export interface FiltersProps {
    filters: {
        name: string;
        minPrice?: number;
        maxPrice?: number;
        currency?: string;
    };
    sort: {
        field: string;
        order: "ASC" | "DESC";
    };
    onChangeFilter: Dispatch<SetStateAction<any>>;
    onChangeSort: (sort: FiltersProps["sort"]) => void;
}
const currencies = ["USD", "MNT", "EUR"];
const sortOrders = [
    { value: "ASC", label: "Ascending" },
    { value: "DESC", label: "Descending" },
];
const sortFields = [
    { value: "name", label: "Name" },
    { value: "price", label: "Price" },
    { value: "createdAt", label: "Created At" },
];

export function Filters({
    filters,
    onChangeFilter,
    sort,
    onChangeSort,
}: FiltersProps) {
    const [localFilters, setLocalFilters] = useState(filters);
    const [debouncedFilters] = useDebouncedValue(localFilters, 500);

    useEffect(() => {
        onChangeFilter(debouncedFilters);
    }, [debouncedFilters]);

    return (
        <Flex direction="column">
            <h4>Шүүлт хийх хэсэг</h4>
            <Grid p="sm">
                <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
                    <TextInput
                        placeholder="Product name"
                        label="Name"
                        value={localFilters.name}
                        onChange={(e) =>
                            setLocalFilters({
                                ...localFilters,
                                name: e.target.value,
                            })
                        }
                    />
                </Grid.Col>

                <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
                    <NumberInput
                        placeholder="Min Price"
                        label="Min Price"
                        value={localFilters.minPrice}
                        onChange={(value) =>
                            setLocalFilters({
                                ...localFilters,
                                minPrice: +value! || undefined,
                            })
                        }
                        min={0}
                    />
                </Grid.Col>

                <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
                    <NumberInput
                        placeholder="Max Price"
                        label="Max Price"
                        value={localFilters.maxPrice}
                        onChange={(value) =>
                            setLocalFilters({
                                ...localFilters,
                                maxPrice: +value! || undefined,
                            })
                        }
                        min={0}
                    />
                </Grid.Col>

                <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
                    <Select
                        label="Currency"
                        placeholder="Select currency"
                        data={currencies}
                        value={localFilters.currency}
                        onChange={(value) =>
                            setLocalFilters({
                                ...localFilters,
                                currency: value ?? undefined,
                            })
                        }
                    />
                </Grid.Col>

                <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
                    <Select
                        label="Sort by"
                        data={sortFields}
                        value={sort.field}
                        onChange={(value) =>
                            value && onChangeSort({ ...sort, field: value })
                        }
                    />
                </Grid.Col>

                <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
                    <Select
                        label="Order"
                        data={sortOrders}
                        value={sort.order}
                        onChange={(value) =>
                            value &&
                            onChangeSort({
                                ...sort,
                                order: value as "ASC" | "DESC",
                            })
                        }
                    />
                </Grid.Col>
            </Grid>
        </Flex>
    );
}
