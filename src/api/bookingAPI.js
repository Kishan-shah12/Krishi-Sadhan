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

import instance from "./config";
import Cookies from "js-cookie";
import axios from "axios";
import { API_BASE_URL } from "./baseUrl";
import {
  SUPABASE_URL,
  getSupabaseHeaders,
  isSupabaseConfigured,
} from "../supabase";

const url = API_BASE_URL;

export const getBooking = async () => {
  if (isSupabaseConfigured()) {
    try {
      const uuid = Cookies.get("uuid");
      const token = Cookies.get("access-token");
      const filter = uuid ? `&user_id=eq.${encodeURIComponent(uuid)}` : "";
      return await axios.get(
        `${SUPABASE_URL}/rest/v1/bookings?select=*${filter}&order=id.desc`,
        { headers: getSupabaseHeaders(token) }
      );
    } catch (error) {
      console.log("Error while calling getBooking Supabase API", error);
    }
  }
  try {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${Cookies.get("access-token")}`,
    };
    return await instance.get("/api/booking/", { headers });
  } catch (error) {
    console.log("Error while calling getBookings API", error);
  }
};

export const getBookingOwner = async () => {
  try {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${Cookies.get("access-token")}`,
    };
    return await instance.get("/api/booking/request/", { headers });
  } catch (error) {
    console.log("Error while calling getBookings API", error);
  }
};

export const createBooking = async (
  equipment,
  start_date,
  end_date,
  start_time,
  end_time
) => {
  if (isSupabaseConfigured()) {
    try {
      const token = Cookies.get("access-token");
      const userId = Cookies.get("uuid");
      return await axios.post(
        `${SUPABASE_URL}/rest/v1/bookings`,
        {
          equipment,
          user_id: userId,
          start_date,
          end_date,
          start_time,
          end_time,
          status: "Pending",
        },
        {
          headers: {
            ...getSupabaseHeaders(token),
            Prefer: "return=representation",
          },
        }
      );
    } catch (error) {
      console.log("Error while calling createBooking Supabase API", error);
    }
  }
  try {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${Cookies.get("access-token")}`,
    };
    return await instance.post(
      "/api/booking/create/",
      {
        equipment,
        start_date,
        end_date,
        start_time,
        end_time,
      },
      { headers }
    );
  } catch (error) {
    console.log("Error while calling createBooking API", error);
  }
};

export const getBookingDetail = async (id) => {
  if (isSupabaseConfigured()) {
    try {
      const res = await axios.get(
        `${SUPABASE_URL}/rest/v1/bookings?id=eq.${encodeURIComponent(id)}&select=*`,
        { headers: getSupabaseHeaders(Cookies.get("access-token")) }
      );
      return { ...res, data: res.data?.[0] || null };
    } catch (error) {
      console.log("Error while calling getBookingDetail Supabase API", error);
    }
  }
    try {
        const headers = {
            "Content-Type": "application/json",
            Authorization: `Bearer ${Cookies.get('access-token')}`
        };
        return await instance.get(`/api/booking/detail/${id}/` , { headers });
    } catch(error) {
        console.log('Error while calling getBookingDetail API', error);
    }
}


export const BookingListRequest = async () => {
  if (isSupabaseConfigured()) {
    try {
      return await axios.get(
        `${SUPABASE_URL}/rest/v1/bookings?select=*&order=id.desc`,
        { headers: getSupabaseHeaders(Cookies.get("access-token")) }
      );
    } catch (error) {
      console.log("Error while calling BookingListRequest Supabase API", error);
    }
  }
    try {
        const headers = {
            "Content-Type": "application/json",
            Authorization: `Bearer ${Cookies.get('access-token')}`
        };
        return await instance.get('/api/booking/request/' , { headers });
    } catch(error) {
        console.log('Error while calling getBookingDetail API', error);
    }
};

export const BookingUpdate = async (status, id) => {
  if (isSupabaseConfigured()) {
    try {
      return await axios.patch(
        `${SUPABASE_URL}/rest/v1/bookings?id=eq.${encodeURIComponent(id)}`,
        { status },
        {
          headers: {
            ...getSupabaseHeaders(Cookies.get("access-token")),
            Prefer: "return=representation",
          },
        }
      );
    } catch (error) {
      console.log("Error while calling BookingUpdate Supabase API", error);
    }
  }
  try {
      const headers = {
          "Content-Type": "application/json",
          Authorization: `"Bearer ${Cookies.get('access-token')}`
      };
      return await axios.patch(`${url}/api/booking/update/${id}/` , { status }, { headers });
  } catch(error) {
      console.log('Error while calling getBookingDetail API', error);
  }
};
