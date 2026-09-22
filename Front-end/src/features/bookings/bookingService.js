import api from "../../api/axios";

export const requestBookingOtp = async (eventId,quantity) => {

  const response = await api.post(
    `/booking/request-otp/${eventId}`,{quantity}
  );

  return response.data;

};


export const verifyBookingOtp = async (
  eventId,
  otp
) => {

  const response = await api.post(
    `/booking/verify-otp/${eventId}`,
    { otp }
  );

  return response.data;

};


export const createBooking = async (
  eventId,
  quantity
) => {

  const response = await api.post(
    `/booking/create/${eventId}`,
    { quantity }
  );

  return response.data;

};

export const getMyBookings = async () => {

    const response = await api.get(
        "/booking/my-bookings"
    );

    return response.data;
};

export const getSingleBooking = async (bookingId)=>{
  const response = await api.get(
        `/booking/${bookingId}`,
        {
            withCredentials: true
        }
    );

    return response.data;
}

export const getAdminBookingsApi = async () => {
    try {
        const response = await api.get(
            "/booking/admin/all",
            {
                withCredentials: true
            }
        );

        return response.data;

    } catch (error) {
  
        throw error;
    }
};


export const cancelBookingApi = async (bookingId) => {
    try {
        const response = await api.patch(
            `/booking/admin/cancel/${bookingId}`,
            {},
            {
                withCredentials: true
            }
        );

        return response.data;

    } catch (error) {
        throw error;
    }
};