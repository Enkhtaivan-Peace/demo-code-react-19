import { Select, Group, Flex } from "@mantine/core";
export interface SortControlsProps {
    sort: {
        field: string;
        order: "ASC" | "DESC";
    };
    onChange: (sort: SortControlsProps["sort"]) => void;
}

const sortFields = [
    { value: "name", label: "Name" },
    { value: "price", label: "Price" },
    { value: "createdAt", label: "Created At" },
];

const sortOrders = [
    { value: "ASC", label: "Ascending" },
    { value: "DESC", label: "Descending" },
];
export function SortControls({ sort, onChange }: SortControlsProps) {
    return (
        <Flex justify="center" align="center" gap="md">
            <Select
                label="Sort by"
                data={sortFields}
                value={sort.field}
                onChange={(value) =>
                    value && onChange({ ...sort, field: value })
                }
            />
            <Select
                label="Order"
                data={sortOrders}
                value={sort.order}
                onChange={(value) =>
                    value &&
                    onChange({ ...sort, order: value as "ASC" | "DESC" })
                }
            />
        </Flex>
    );
}
