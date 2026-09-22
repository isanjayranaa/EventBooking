import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAllEvents, getEventById, createEvent as createEventApi, updateEventApi, deleteEventApi } from "./eventService";

const initialState = {
  events: [],
  selectedEvent: null,
  loading: false,
  error: null,
};

export const getEvents = createAsyncThunk(
  "events/getAll",

  async (_, { rejectWithValue }) => {
    try {
      const response = await getAllEvents();

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch events"
      );
    }
  }
);

export const getSingleEvent = createAsyncThunk(
  "events/getSingle",

  async (eventId, { rejectWithValue }) => {
    try {
      const response = await getEventById(eventId);

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch event"
      );
    }
  }
);

export const createEvent = createAsyncThunk(
  "events/create",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await createEventApi(formData);

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Failed to create event"
      );
    }
  }
);

export const updateEvent = createAsyncThunk(
  "events/update",
  async ({ eventId, formData }, { rejectWithValue }) => {
    try {
      const response = await updateEventApi(eventId, formData);

      return response;

    } catch (error) {
      console.log("UPDATE EVENT ERROR:", error);

      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Failed to update event"
      );
    }
  }
);

export const deleteEvent = createAsyncThunk(
  "events/delete",
  async (eventId, { rejectWithValue }) => {
    try {
      const response = await deleteEventApi(eventId);
      return {
        ...response,
        eventId
      };

    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Failed to delete event"
      );
    }
  }
);
const eventSlice = createSlice({
  name: "events",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder

      // GET ALL EVENTS
      .addCase(getEvents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(getEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.events = action.payload.events;
      })

      .addCase(getEvents.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Failed to fetch events";
      })


      // GET SINGLE EVENT
      .addCase(getSingleEvent.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.selectedEvent = null;
      })

      .addCase(getSingleEvent.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedEvent = action.payload.event;
      })

      .addCase(getSingleEvent.rejected, (state, action) => {
        state.loading = false;

        state.error =
          action.payload || "Failed to fetch event";
      })

      // CREATE EVENT
      .addCase(createEvent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(createEvent.fulfilled, (state, action) => {
        state.loading = false;

        if (action.payload.event) {
          state.events.unshift(action.payload.event);
        }
      })

      .addCase(createEvent.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Failed to create event";
      })

      .addCase(updateEvent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(updateEvent.fulfilled, (state, action) => {
        state.loading = false;

        if (action.payload.event) {
          const updatedEvent = action.payload.event;

          state.events = state.events.map((event) =>
            event._id === updatedEvent._id
              ? updatedEvent
              : event
          );

          state.selectedEvent = updatedEvent;
        }
      })

      .addCase(updateEvent.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Failed to update event";
      })

      //delete event 
      .addCase(deleteEvent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(deleteEvent.fulfilled, (state, action) => {
        state.loading = false;

        const deletedEventId = action.payload.eventId;

        // Remove deleted event from events list
        state.events = state.events.filter(
          (event) => event._id !== deletedEventId
        );

        // Clear selected event if it was deleted
        if (
          state.selectedEvent &&
          state.selectedEvent._id === deletedEventId
        ) {
          state.selectedEvent = null;
        }
      })

      .addCase(deleteEvent.rejected, (state, action) => {
        state.loading = false;

        state.error =
          action.payload || "Failed to delete event";
      })
  },
});

export default eventSlice.reducer;
