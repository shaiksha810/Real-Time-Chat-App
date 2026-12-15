import { createSlice } from "@reduxjs/toolkit";


const authSlice = createSlice({
    name: "auth",

    initialState: {
        user: null,
        accessToken: null,
        isAuthenticated: false,
        loading: true
    },

    reducers: {
        setCredentials: (state, action) => {
            state.user = action.payload.user;
            state.accessToken = action.payload.accessToken;
            state.isAuthenticated = true;
            setLoading
        },

        setAccessToken: (state, action) => {
            state.accessToken = action.payload;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },

        clearCredentials: (state) => {
            state.user = null;
            state.accessToken = null;
            state.isAuthenticated = false;
        }
    }
});

export const {
    setCredentials,
    setAccessToken,
    clearCredentials,
    setLoading
} = authSlice.actions;

export default authSlice.reducer;