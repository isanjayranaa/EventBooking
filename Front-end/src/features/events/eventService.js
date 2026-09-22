import api from "../../api/axios";

export const getAllEvents = async () => {
  const response = await api.get("/events");

  return response.data;
};


export const getEventById = async (eventId) => {
  const response = await api.get(`/events/${eventId}`);

  return response.data;
};


export const createEvent = async (formData) => {
    try {

        const response = await api.post(
            "/events/create-event",
            formData,
            {
                withCredentials: true
            }
        );

        return response.data;

    } catch (error) {
        throw error;
    }
};

export const updateEventApi = async (eventId, formData) => {
    try {
        const response = await api.patch(
            `/events/update-event/${eventId}`,
            formData,
            {
                withCredentials: true
            }
        );

        return response.data;

    } catch (error) {
        console.log("UPDATE SERVICE ERROR:", error);
        throw error;
    }
};

export const deleteEventApi = async (eventId) => {
    try {
        const response = await api.delete(
            `/events/delete-event/${eventId}`,
            {
                withCredentials: true
            }
        );

        return response.data;

    } catch (error) {
         throw error;
    }
};
