import api from "../../api/axios";

// COMMON ERROR HANDLER
const handleError = (error) => {
  console.log("API Error:", error.response?.data || error.message);

  throw {
    message:
      error.response?.data?.message ||
      "Something went wrong. Please try again.",
  };
};


// REGISTER
export const registerUser = async (userData) => {
  try {
    const response = await api.post("/auth/register", userData);

    return response.data;
  } catch (error) {
    handleError(error);
  }
};


// LOGIN
export const loginUser = async (userData) => {
  try {
    const response = await api.post("/auth/login", userData);

    return response.data;
  } catch (error) {
    handleError(error);
  }
};


// VERIFY OTP
export const verifyOtp = async (otpData) => {
  try {
    const response = await api.post("/auth/verify-otp", otpData);

    return response.data;
  } catch (error) {
    handleError(error);
  }
};


// GET PROFILE
export const getProfile = async () => {
  try {
    const response = await api.get("/auth/profile");

    return response.data;
  } catch (error) {
    handleError(error);
  }
};


// LOGOUT
export const logoutUser = async () => {
  try {
    const response = await api.post("/auth/logout");

    return response.data;
  } catch (error) {
    handleError(error);
  }
};