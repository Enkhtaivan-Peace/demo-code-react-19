import { Select, Group } from "@mantine/core";
interface SortControlsProps {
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
        <Group p="sm">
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
        </Group>
    );
}
