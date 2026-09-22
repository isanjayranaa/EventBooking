import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
  requestBookingOtp,
  verifyBookingOtp,
  createBooking as createBookingApi,
  getSingleBooking,
  getMyBookings,
  getAdminBookingsApi,
  cancelBookingApi,
} from "./bookingService";


// ================= CREATE BOOKING =================

export const createBooking = createAsyncThunk(
  "booking/createBooking",

  async ({ eventId, quantity }, { rejectWithValue }) => {
    try {

      const response = await createBookingApi(
        eventId,
        quantity
      );

      return response;

    } catch (error) {

      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Booking failed"
      );

    }
  }
);


// ================= REQUEST OTP =================

export const requestOtp = createAsyncThunk(
  "booking/requestOtp",

  async ({ eventId, quantity }, { rejectWithValue }) => {
    try {

      const response = await requestBookingOtp(eventId, quantity);

      return response;

    } catch (error) {

      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Failed to send OTP"
      );

    }
  }
);


// ================= VERIFY OTP =================

export const verifyOtp = createAsyncThunk(
  "booking/verifyOtp",

  async ({ eventId, otp }, { rejectWithValue }) => {
    try {

      const response = await verifyBookingOtp(
        eventId,
        otp
      );

      return response;

    } catch (error) {

      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "OTP verification failed"
      );

    }
  }
);

export const fetchSingleBooking = createAsyncThunk(
  "booking/fetchSingleBooking",
  async (bookingId, { rejectWithValue }) => {
    try {

      const response =
        await getSingleBooking(bookingId);

      return response.booking;

    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        "Failed to fetch booking"
      );

    }
  }
);

export const fetchMyBookings = createAsyncThunk(
  "booking/fetchMyBookings",
  async (_, { rejectWithValue }) => {
    try {

      const response =
        await getMyBookings();
      return response.bookings;

    } catch (error) {

      return rejectWithValue(
        error.response?.data?.message ||
        "Failed to fetch bookings"
      );

    }
  }
);

export const getAdminBookings = createAsyncThunk(
  "bookings/adminAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getAdminBookingsApi();

      return response;

    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch bookings"
      );
    }
  }
);

export const cancelBooking = createAsyncThunk(
  "bookings/adminCancel",
  async (bookingId, { rejectWithValue }) => {
    try {
      const response = await cancelBookingApi(
        bookingId
      );

      return response;

    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Failed to cancel booking"
      );
    }
  }
);


// ================= INITIAL STATE =================

const initialState = {
  loading: false,
  error: null,
  otpSent: false,
  booking: null,
  selectedBooking: null,
  myBookings: [],
  bookings:[]
};


// ================= SLICE =================

const bookingSlice = createSlice({

  name: "booking",
  initialState,
  reducers: {

    resetBookingState: (state) => {

      state.loading = false;

      state.error = null;

      state.otpSent = false;

      state.booking = null;

    },

  },


  extraReducers: (builder) => {

    builder


      // ================= REQUEST OTP =================

      .addCase(requestOtp.pending, (state) => {

        state.loading = true;

        state.error = null;

        state.otpSent = false;

      })


      .addCase(requestOtp.fulfilled, (state) => {

        state.loading = false;

        state.otpSent = true;

      })


      .addCase(requestOtp.rejected, (state, action) => {

        state.loading = false;

        state.otpSent = false;

        state.error =
          action.payload ||
          "Failed to send OTP";

      })


      // ================= VERIFY OTP =================

      .addCase(verifyOtp.pending, (state) => {

        state.loading = true;

        state.error = null;

      })


      .addCase(verifyOtp.fulfilled, (state, action) => {

        state.loading = false;

        state.booking = action.payload.booking;

      })


      .addCase(verifyOtp.rejected, (state, action) => {

        state.loading = false;

        state.error =
          action.payload ||
          "OTP verification failed";

      })


      // ================= CREATE BOOKING =================

      .addCase(createBooking.pending, (state) => {

        state.loading = true;

        state.error = null;

      })


      .addCase(createBooking.fulfilled, (state, action) => {

        state.loading = false;

        state.booking = action.payload.booking;

      })

      // GET MY BOOKINGS
      .addCase(fetchMyBookings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchMyBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.myBookings = action.payload;
      })

      .addCase(fetchMyBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      .addCase(createBooking.rejected, (state, action) => {

        state.loading = false;
        state.error =
          action.payload ||
          "Booking failed";
      })
      .addCase(fetchSingleBooking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchSingleBooking.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedBooking = action.payload;
      })

      .addCase(fetchSingleBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getAdminBookings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(getAdminBookings.fulfilled, (state, action) => {
        state.loading = false;

        state.bookings =
          action.payload.bookings || [];
      })

      .addCase(getAdminBookings.rejected, (state, action) => {
        state.loading = false;

        state.error =
          action.payload ||
          "Failed to fetch bookings";
      })


      .addCase(cancelBooking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(cancelBooking.fulfilled, (state, action) => {
        state.loading = false;

        const cancelledBooking =
          action.payload.booking;

        state.bookings = state.bookings.map(
          (booking) =>
            booking._id === cancelledBooking._id
              ? {
                ...booking,
                status: "CANCELLED"
              }
              : booking
        );
      })

      .addCase(cancelBooking.rejected, (state, action) => {
        state.loading = false;

        state.error =
          action.payload ||
          "Failed to cancel booking";
      })

  },

});




// ================= EXPORT =================

export const {
  resetBookingState,
} = bookingSlice.actions;


export default bookingSlice.reducer;