import api from "../../api/axios";


// CREATE PAYMENT ORDER
export const createPaymentOrder = async (bookingId) => {

  const response = await api.post(
    `/payment/create-order/${bookingId}`
  );

  return response.data;

};


// VERIFY PAYMENT
export const verifyPaymentOrder = async (
  bookingId,
  paymentData
) => {

  const response = await api.post(
    `/payment/verify/${bookingId}`,
    paymentData
  );

  return response.data;

};

export const getPaymentStatus = async (bookingId) => {

    const response = await api.get(
        `/payment/status/${bookingId}`
    );

    return response.data;

};