import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { getDashboardStats } from "./adminService";


export const fetchDashboardStats = createAsyncThunk(
    "admin/fetchDashboardStats",

    async (_, { rejectWithValue }) => {

        try {

            const response = await getDashboardStats();

            return response.stats;

        } catch (error) {

            return rejectWithValue(

                error.response?.data?.message ||
                error.message ||
                "Failed to fetch dashboard statistics"

            );

        }

    }
);


const initialState = {

    stats: null,

    loading: false,

    error: null

};


const adminSlice = createSlice({

    name: "admin",

    initialState,

    reducers: {},

    extraReducers: (builder) => {

        builder

            .addCase(
                fetchDashboardStats.pending,
                (state) => {

                    state.loading = true;

                    state.error = null;

                }
            )

            .addCase(
                fetchDashboardStats.fulfilled,
                (state, action) => {

                    state.loading = false;

                    state.stats = action.payload;

                }
            )

            .addCase(
                fetchDashboardStats.rejected,
                (state, action) => {

                    state.loading = false;

                    state.error = action.payload;

                }
            );

    }

});


export default adminSlice.reducer;