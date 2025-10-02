import {
    useCreateNotificationMutation,
    useDeleteNotificationMutation,
    useGetNotificationsQuery,
} from "./notification.api";
import {
    Button,
    Group,
    Pagination,
    Select,
    Table,
    TextInput,
} from "@mantine/core";
import { TNotification } from "./notification.types";
import { useEffect, useState } from "react";
import { socket } from "@/common/socket/socket";

function NotificationPage() {
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [sortField, setSortField] = useState<keyof TNotification>("id");
    const [sortOrder, setSortOrder] = useState<"ASC" | "DESC">("DESC");
    const [filterTitle, setFilterTitle] = useState("");

    // Query params
    const queryParams: any = {
        page,
        limit,
        sortField,
        sortOrder,
    };
    if (filterTitle.trim() !== "") {
        queryParams.name = filterTitle;
    }

    const { data, isLoading, error } = useGetNotificationsQuery(queryParams);
    const [createNotification] = useCreateNotificationMutation();
    const [deleteNotification] = useDeleteNotificationMutation();

    const [notifications, setNotifications] = useState<TNotification[]>([]);
    const [newTitle, setNewTitle] = useState("");
    const [newDescription, setNewDescription] = useState("");

    useEffect(() => {
        if (data?.data) setNotifications(data.data);
    }, [data]);

    // // Socket-оор real-time sync
    useEffect(() => {
        socket.on("notification:new", (payload) => {
            setNotifications((prev) => [payload.data, ...prev]);
        });

        socket.on("notification:updated", (payload) => {
            setNotifications((prev) =>
                prev.map((n) => (n.id === payload.data.id ? payload.data : n))
            );
        });

        socket.on("notification:deleted", ({ id }) => {
            setNotifications((prev) => prev.filter((n) => n.id !== id));
        });

        return () => {
            socket.off("notification:new");
            socket.off("notification:updated");
            socket.off("notification:deleted");
        };
    }, []);

    if (isLoading) return <p>Loading...</p>;

    const handleAddNotification = async () => {
        if (!newTitle) return;

        try {
            const created = await createNotification({
                name: newTitle,
                description: newDescription,
                ownerId: 1,
            }).unwrap();

            setNewTitle("");
            setNewDescription("");
            // Бид энд socket emit хийхгүй, backend нь emit хийнэ гэж үзэж байна
        } catch (err) {
            console.error(err);
        }
    };

    const rows = notifications?.map((element: TNotification) => (
        <Table.Tr key={element.name}>
            <Table.Td>{element.name}</Table.Td>
            <Table.Td>{element.ownerId}</Table.Td>
            <Table.Td>{element.boards?.map((b) => b.name)}</Table.Td>
            <Table.Td>{element.description}</Table.Td>
        </Table.Tr>
    ));

    return (
        <div>
            <Group mb="md">
                <TextInput
                    placeholder="Title"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.currentTarget.value)}
                />
                <TextInput
                    placeholder="Description"
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.currentTarget.value)}
                />
                <Button onClick={handleAddNotification}>Add</Button>
            </Group>

            {/* Filter */}
            <Group mb="md" align="flex-end">
                <TextInput
                    placeholder="Filter by title"
                    value={filterTitle}
                    onChange={(e) => setFilterTitle(e.currentTarget.value)}
                />
                <Select
                    label="Limit"
                    value={limit.toString()}
                    onChange={(val) => setLimit(Number(val))}
                    data={["5", "10", "20", "50"]}
                />
            </Group>
            <Table stickyHeader stickyHeaderOffset={60}>
                <Table.Thead>
                    <Table.Tr>
                        <Table.Th>Title</Table.Th>
                        <Table.Th>Owner</Table.Th>
                        <Table.Th>Boards</Table.Th>
                        <Table.Th>Description</Table.Th>
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>{rows}</Table.Tbody>
                <Table.Caption>Scroll page to see sticky thead</Table.Caption>
            </Table>
            <Group mt="md">
                <Pagination
                    value={page}
                    onChange={setPage}
                    total={data?.pagination?.totalPages || 1}
                />
            </Group>
        </div>
    );
}

export default NotificationPage;
