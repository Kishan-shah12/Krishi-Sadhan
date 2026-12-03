/**
 * ==============================================================================
 * Copyright (c) 2026 Kishan Sah. All Rights Reserved.
 *
 * PROPRIETARY & CONFIDENTIAL NOTICE:
 * This software, source code, and associated documentation are the proprietary
 * property of Kishan Sah. Unauthorized copying, distribution, modification,
 * reproduction, or reverse engineering of this project via any medium is
 * strictly prohibited without explicit prior written permission from Kishan Sah.
 *
 * Founder & Author: Kishan Sah
 * LinkedIn: https://www.linkedin.com/in/kishan-sah-b97a73315/
 * ==============================================================================
 */

import axios from "axios";
import instance from "./config";
import Cookies from "js-cookie";
import { API_BASE_URL } from "./baseUrl";
import {
  SUPABASE_URL,
  getSupabaseHeaders,
  isSupabaseConfigured
} from "../supabase";

const url = API_BASE_URL;
// const url = "http://localhost:5000";

export const postRegisterData = async ({
  first_name,
  email,
  password,
  last_name,
  pin_code,
  phone_number
}) => {
  if (isSupabaseConfigured()) {
    try {
      const res = await axios.post(
        `${SUPABASE_URL}/auth/v1/signup`,
        {
          email,
          password,
          data: { first_name, last_name, pin_code, phone_number }
        },
        { headers: getSupabaseHeaders() }
      );
      const userId = res.data?.user?.id || res.data?.id;
      const accessToken = res.data?.access_token;
      if (userId) {
        await axios
          .post(
            `${SUPABASE_URL}/rest/v1/profiles`,
            {
              id: userId,
              first_name,
              last_name,
              email,
              pin_code,
              phone_number
            },
            {
              headers: {
                ...getSupabaseHeaders(accessToken),
                Prefer: "resolution=merge-duplicates"
              }
            }
          )
          .catch(() => {});
      }
      return Promise.resolve({
        success: true,
        message: "Registration successful! Please verify OTP.",
        data: res.data
      });
    } catch (err) {
      return Promise.reject(
        err.response?.data?.msg ||
          err.response?.data?.error_description ||
          "Registration failed"
      );
    }
  }

  try {
    const res = await axios.post(`${url}/users/signup/`, {
      first_name,
      last_name,
      email,
      password,
      pin_code,
      phone_number
    });
    return Promise.resolve(res.data);
  } catch (err) {
    return Promise.reject(err.response?.data?.msg);
  }
};

export const postLoginDataEmail = async ({ email, password }) => {
  if (isSupabaseConfigured()) {
    try {
      const res = await axios.post(
        `${SUPABASE_URL}/auth/v1/token?grant_type=password`,
        { email, password },
        { headers: getSupabaseHeaders() }
      );
      const user = res.data.user;
      const meta = user?.user_metadata || {};
      return Promise.resolve({
        success: true,
        message: "Login successful!",
        data: {
          uuid: user.id,
          email: user.email,
          first_name: meta.first_name || "",
          last_name: meta.last_name || "",
          pin_code: meta.pin_code || "",
          phone_number: meta.phone_number || "",
          tokens: {
            access: res.data.access_token,
            refresh: res.data.refresh_token
          }
        }
      });
    } catch (err) {
      return Promise.reject(
        err.response?.data?.error_description ||
          err.response?.data?.msg ||
          "Invalid email or password"
      );
    }
  }

  try {
    console.log(email, password);
    const res = await instance.post(`/users/login/email`, {
      email,
      password
    });
    return Promise.resolve(res.data);
  } catch (err) {
    console.log(err);
    return Promise.reject(err.response?.data?.msg);
  }
};

export const postLoginDataPhone = async ({ phone_number }) => {
  if (isSupabaseConfigured()) {
    return Promise.resolve({
      success: true,
      message: "Prototype OTP ready (enter any 4-6 digit code, e.g. 1234)."
    });
  }

  try {
    const res = await axios.post(`${url}/users/login/otp`, {
      phone_number
    });
    return Promise.resolve(res.data);
  } catch (err) {
    return Promise.reject(err.response?.data?.msg);
  }
};

export const verifyOtp = async ({ phone_number, otp }) => {
  if (isSupabaseConfigured()) {
    if (otp && otp.trim().length >= 4) {
      return Promise.resolve({
        success: true,
        message: "OTP verified successfully!"
      });
    }
    return Promise.resolve({
      success: false,
      message: "Invalid OTP"
    });
  }

  try {
    const res = await axios.post(`${url}/users/signup/verify-otp`, {
      phone_number,
      otp
    });
    return Promise.resolve(res.data);
  } catch (err) {
    return Promise.reject(err.response?.data?.msg);
  }
};

export const verifyOtpLogin = async ({ phone_number, otp }) => {
  try {
    const res = await axios.post(`${url}/users/login/verify-otp`, {
      phone_number: phone_number,
      otp: otp
    });
    return Promise.resolve(res.data);
  } catch (err) {
    return Promise.reject(err.response?.data?.msg);
  }
};

export const renewAccessToken = async () => {
  const refresh_token = Cookies.get("refresh-token");
  if (isSupabaseConfigured() && refresh_token) {
    try {
      const res = await axios.post(
        `${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`,
        { refresh_token },
        { headers: getSupabaseHeaders() }
      );
      return Promise.resolve({ access: res.data.access_token });
    } catch (err) {
      return Promise.reject(err.response?.data?.error_description);
    }
  }

  try {
    const res = await axios.post(`${url}/api/token/refresh/`, {
      refresh: refresh_token
    });
    return Promise.resolve(res.data);
  } catch (err) {
    return Promise.reject(err.response?.data?.msg);
  }
};

export const logoutUser = async () => {
  try {
    const res = await axios.get(`${url}/api/auth/logout`);
    return Promise.resolve(res.data);
  } catch (err) {
    return Promise.reject(err.response?.data?.msg);
  }
};

export const forgotPassword = async (email) => {
  try {
    const res = await axios.post(`${url}/api/auth/forgot-password`, { email });
    return Promise.resolve(res.data);
  } catch (err) {
    return Promise.reject(err.response?.data?.msg);
  }
};

export const resetPassword = async (password, accessToken) => {
  try {
    const res = await instance.post(
      `${url}/api/auth/reset-password`,
      { password },
      {
        headers: { Authorization: accessToken }
      }
    );
    return Promise.resolve(res.data);
  } catch (err) {
    return Promise.reject(err.response?.data?.msg);
  }
};

export const updateProfile = async ({ formData, accessToken }) => {
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${accessToken}`
  };
  try {
    const uuid = Cookies.get("uuid");
    const res = await instance.put(`${url}/users/${uuid}/`, formData, {
      headers
    });
    return Promise.resolve(res.data);
  } catch (err) {
    return Promise.reject(err.response?.data?.msg);
  }
};

export const updatePassword = async (password, accessToken) => {
  try {
    const res = await instance.post(
      `${url}/api/auth/reset-password`,
      { password },
      {
        headers: { Authorization: accessToken }
      }
    );
    return Promise.resolve(res.data);
  } catch (err) {
    return Promise.reject(err.response?.data?.msg);
  }
};

export const postDisputeData = async ({
  partner_id,
  email,
  name,
  phone_number,
  description,
  topic,
  equipment_id
}) => {
  try {
    const res = await axios.post(`${url}/enquiry/partner-dispute`, {
      partner_id,
      email,
      name,
      phone_number,
      description,
      topic,
      equipment_id
    });
    return Promise.resolve(res.data);
  } catch (err) {
    return Promise.reject(err.response?.data?.msg);
  }
};

export const postCancellationData = async ({
  booking_id,
  cancel_reason,
  description,
  token
}) => {
  try {
    const headers = {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    };
    const res = await instance.post(
      `${url}/enquiry/cancel-form`,
      {
        booking_id,
        cancel_reason,
        description
      },
      { headers }
    );
    return Promise.resolve(res.data);
  } catch (err) {
    return Promise.reject(err.response?.data?.msg);
  }
};
