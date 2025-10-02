import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { TNotification } from "./notification.types";
import { PaginatedResponse } from "@/common/common.types";

export type NotificationQueryParams = {
    page?: number;
    limit?: number;
    sortField?: keyof TNotification;
    sortOrder?: "asc" | "desc";
    name?: string; // filter example
    ownerId?: number;
};

const tagType = "Notification";
const notificationUrl = "notifications";
export const notificationApi = createApi({
    reducerPath: "notificationApi",
    baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_BACKEND_URL }),
    tagTypes: [tagType],
    endpoints: (builder) => ({
        getNotifications: builder.query<
            PaginatedResponse<TNotification>,
            NotificationQueryParams
        >({
            query: (params) => ({
                url: `/${notificationUrl}`,
                params,
            }),
            providesTags: [tagType],
        }),
        getNotificationById: builder.query<TNotification, number>({
            query: (id) => `/${notificationUrl}/${id}`,
            providesTags: (result, error, id) => [{ type: tagType, id }],
        }),
        createNotification: builder.mutation<
            TNotification,
            Partial<TNotification>
        >({
            query: (user) => ({
                url: `/${notificationUrl}`,
                method: "POST",
                body: user,
            }),
            invalidatesTags: [tagType],
        }),
        updateNotification: builder.mutation<
            TNotification,
            { id: number; user: Partial<TNotification> }
        >({
            query: ({ id, user }) => ({
                url: `/${notificationUrl}/${id}`,
                method: "PUT",
                body: user,
            }),
            invalidatesTags: (result, error, { id }) => [{ type: tagType, id }],
        }),
        deleteNotification: builder.mutation<void, number>({
            query: (id) => ({
                url: `/${notificationUrl}/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: [tagType],
        }),
    }),
});

export const {
    useGetNotificationsQuery,
    useGetNotificationByIdQuery,
    useCreateNotificationMutation,
    useUpdateNotificationMutation,
    useDeleteNotificationMutation,
} = notificationApi;
