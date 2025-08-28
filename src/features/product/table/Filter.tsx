import { Flex, Group, NumberInput, Select, TextInput } from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { useState, useEffect, Dispatch, SetStateAction } from "react";
interface FiltersProps {
    filters: {
        name: string;
        minPrice?: number;
        maxPrice?: number;
        currency?: string;
    };
    onChange: Dispatch<SetStateAction<any>>;
}
const currencies = ["USD", "MNT", "EUR"];
export function Filters({ filters, onChange }: FiltersProps) {
    const [localFilters, setLocalFilters] = useState(filters);
    const [debouncedFilters] = useDebouncedValue(localFilters, 500);

    useEffect(() => {
        onChange(debouncedFilters);
    }, [debouncedFilters]);

    return (
        <Group p="sm" grow>
            <TextInput
                placeholder="Product name"
                label="Name"
                value={localFilters.name}
                onChange={(e) =>
                    setLocalFilters({ ...localFilters, name: e.target.value })
                }
            />
            <NumberInput
                placeholder="Min Price"
                label="Min Price"
                value={localFilters.minPrice}
                onChange={(value) =>
                    setLocalFilters({
                        ...localFilters,
                        minPrice: +value || undefined,
                    })
                }
                min={0}
            />
            <NumberInput
                placeholder="Max Price"
                label="Max Price"
                value={localFilters.maxPrice}
                onChange={(value) =>
                    setLocalFilters({
                        ...localFilters,
                        maxPrice: +value || undefined,
                    })
                }
                min={0}
            />
            <Select
                label="Currency"
                placeholder="Select currency"
                data={currencies}
                value={localFilters.currency}
                onChange={(value) =>
                    setLocalFilters({ ...localFilters, currency: value + "" })
                }
            />
        </Group>
    );
}
