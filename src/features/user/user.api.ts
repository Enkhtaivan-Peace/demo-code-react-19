import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { User } from "./user.types";
import { PaginatedResponse } from "@/common/common.types";

export const userApi = createApi({
    reducerPath: "userApi",
    baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_BACKEND_URL }),
    tagTypes: ["User"],
    endpoints: (builder) => ({
        getUsers: builder.query<PaginatedResponse<User>, void>({
            query: () => "/users",
            providesTags: ["User"],
        }),
        getUserById: builder.query<User, number>({
            query: (id) => `/users/${id}`,
            providesTags: (result, error, id) => [{ type: "User", id }],
        }),
        createUser: builder.mutation<User, Partial<User>>({
            query: (user) => ({
                url: "/users",
                method: "POST",
                body: user,
            }),
            invalidatesTags: ["User"],
        }),
        updateUser: builder.mutation<User, { id: number; user: Partial<User> }>(
            {
                query: ({ id, user }) => ({
                    url: `/users/${id}`,
                    method: "PUT",
                    body: user,
                }),
                invalidatesTags: (result, error, { id }) => [
                    { type: "User", id },
                ],
            }
        ),
        deleteUser: builder.mutation<void, number>({
            query: (id) => ({
                url: `/users/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["User"],
        }),
    }),
});

export const {
    useGetUsersQuery,
    useGetUserByIdQuery,
    useCreateUserMutation,
    useUpdateUserMutation,
    useDeleteUserMutation,
} = userApi;
