import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { AUTH_ENDPOINTS } from "../../../shared/api/endpoints";

export const authApi = createApi({
    reducerPath: "authApi",
    baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_BASE_API_URL||'', prepareHeaders: (header) => {
        const token = localStorage.getItem("token");
        if (token) {
            header.set("Authorization", `Bearer ${token}`);
        }
        return header;
    }}),
    endpoints: (builder) => ({
        login : builder.mutation({
            query: (credentials) => ({
                url: AUTH_ENDPOINTS.login,
                method: 'POST',
                body: credentials
            }),
        }),
        me : builder.query({
            query: () => AUTH_ENDPOINTS.me,
        }),
    })
});

export const { useLoginMutation, useMeQuery } = authApi;