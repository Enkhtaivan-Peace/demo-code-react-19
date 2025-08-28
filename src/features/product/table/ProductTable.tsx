import {
    Table,
    Checkbox,
    Group,
    Avatar,
    ScrollArea,
    Text,
    Paper,
    Button,
} from "@mantine/core";
import { useState } from "react";
import classes from "./productTable.module.css";
import cx from "clsx";
import { Product } from "../product.types";
import { timeStamp } from "@/common/day";
import { IconTrash } from "@tabler/icons-react";
import { useDeleteProductMutation } from "../product.api";
function ProductTable({ data }: { data: Product[] }) {
    const [deleteProduct] = useDeleteProductMutation();
    const [selection, setSelection] = useState(["1"]);

    const toggleRow = (id: string) =>
        setSelection((current) =>
            current.includes(id)
                ? current.filter((item) => item !== id)
                : [...current, id]
        );
    const toggleAll = () =>
        setSelection((current) =>
            current.length === data.length
                ? []
                : data.map((item: any) => item.id + "")
        );

    const printSelected = () => {
        const selectedRows = data.filter((item) =>
            selection.includes(item.id + "")
        );
        console.log("Selected rows:", selectedRows);
    };

    const rows = data.map((item) => {
        const selected = selection.includes(item.id + "");

        return (
            <Table.Tr
                key={item.id}
                className={cx({ [classes.rowSelected]: selected })}
            >
                <Table.Td>
                    <Checkbox
                        checked={selection.includes(item.id + "")}
                        onChange={() => toggleRow(item.id + "")}
                    />
                </Table.Td>
                <Table.Td>{item.name}</Table.Td>
                <Table.Td>{item.price}</Table.Td>
                <Table.Td>{item.sku}</Table.Td>
                <Table.Td>{item.stock}</Table.Td>
                <Table.Td>{timeStamp(item.createdAt)}</Table.Td>
                <Table.Td>
                    <IconTrash
                        cursor="pointer"
                        onClick={() => deleteProduct(item.id)}
                    />
                </Table.Td>
            </Table.Tr>
        );
    });

    return (
        <ScrollArea>
            <Paper shadow="sm" py="md">
                <Button onClick={printSelected}>
                    Сонгосон мөрүүдийг хэвлэх
                </Button>
            </Paper>
            <Table miw={800} verticalSpacing="sm">
                <Table.Thead>
                    <Table.Tr>
                        <Table.Th w={40}>
                            <Checkbox
                                onChange={toggleAll}
                                checked={selection.length === data.length}
                                indeterminate={
                                    selection.length > 0 &&
                                    selection.length !== data.length
                                }
                            />
                        </Table.Th>
                        <Table.Th>Бүтээгдэхүүн нэр</Table.Th>
                        <Table.Th>Үнэ</Table.Th>
                        <Table.Th>Код</Table.Th>
                        <Table.Th>Тоо/хэмжээ</Table.Th>
                        <Table.Th>Үүсгэсэн огноо</Table.Th>
                        <Table.Th>Үйлдэл</Table.Th>
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                    {rows.length > 0 ? (
                        rows
                    ) : (
                        <Table.Tr>
                            <Table.Td colSpan={4}>өгөгдөл байхгүй</Table.Td>
                        </Table.Tr>
                    )}
                </Table.Tbody>
            </Table>
        </ScrollArea>
    );
}
export default ProductTable;
