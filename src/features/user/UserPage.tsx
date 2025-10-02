import React from "react";
import {
    useGetUsersQuery,
    useCreateUserMutation,
    useDeleteUserMutation,
} from "./user.api";

function UserPage() {
    const { data: users, isLoading, error } = useGetUsersQuery();
    const [createUser] = useCreateUserMutation();
    const [deleteUser] = useDeleteUserMutation();

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error loading users</div>;

    return (
        <div>
            <h1>Users</h1>
            <button
                onClick={() =>
                    createUser({ username: "newuser", fullName: "New User" })
                }
            >
                Add User
            </button>
            <ul>
                {users?.data?.map((u) => (
                    <li key={u.id}>
                        {u.username} ({u.fullName}){" "}
                        {/* <button onClick={() => deleteUser(u.id)}>Delete</button> */}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default UserPage;
