import { createSlice } from "@reduxjs/toolkit";
import { authApi } from "../api/authApi";
import { User } from "../models/User";

const authSlice = createSlice({
    name: "auth",
    initialState: {
        token: localStorage.getItem("token") || null,
        user: null,
        loading: false,
    },
    reducers: {
        setCredentials: (state, action) => {
            console.log("Setting credentials:", action.payload);
            
            const { accessToken } = action.payload;

            console.log("Token:", accessToken);
            
            state.token = accessToken;
            state.user = User.create(action.payload);

            console.log("User set to:", state.user);
            
            localStorage.setItem("token", accessToken);
        },
        logout: (state) => {
            state.token = null;
            state.user = null;
            localStorage.removeItem("token");
        }
    },
    extraReducers: (builder) => {
        // Add cases for async thunks if needed
        builder.addMatcher(authApi.endpoints.me.matchPending, (state) => {
            state.loading = true;
        });
        builder.addMatcher(authApi.endpoints.me.matchFulfilled, (state, action) => {
            state.user = action.payload;
            state.loading = false;
        });
    }
}); 

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;