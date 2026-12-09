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
import { DEMO_EQUIPMENTS } from "./demoEquipments";

const url = API_BASE_URL;
const LOCAL_BOOKINGS_KEY = "krishi_demo_bookings";

const readLocalBookings = () => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_BOOKINGS_KEY) || "[]");
  } catch {
    return [];
  }
};

const saveLocalBooking = (booking) => {
  try {
    const existing = readLocalBookings();
    localStorage.setItem(
      LOCAL_BOOKINGS_KEY,
      JSON.stringify([booking, ...existing])
    );
  } catch {
    // ignore storage errors
  }
};

const enrichBookings = async (bookings = []) => {
  let equipMap = new Map(
    DEMO_EQUIPMENTS.map((item) => [String(item.id), item])
  );

  if (isSupabaseConfigured()) {
    try {
      const equipRes = await axios.get(
        `${SUPABASE_URL}/rest/v1/equipments?select=*`,
        { headers: getSupabaseHeaders() }
      );
      if (Array.isArray(equipRes.data)) {
        equipRes.data.forEach((item) => equipMap.set(String(item.id), item));
      }
    } catch {
      // fallback to demo map
    }
  }

  return bookings.map((b) => {
    const equipObj =
      typeof b.equipment === "object" && b.equipment !== null
        ? b.equipment
        : equipMap.get(String(b.equipment)) || {
            id: b.equipment,
            title: `Equipment #${b.equipment}`,
            manufacturer: "Krishi Sadhan",
          };
    return {
      ...b,
      booking_id: b.booking_id || `KS-${b.id}`,
      equipment: equipObj,
    };
  });
};

export const getBooking = async () => {
  const localBookings = readLocalBookings();
  if (isSupabaseConfigured()) {
    try {
      const uuid = Cookies.get("uuid");
      const token = Cookies.get("access-token");
      const filter = uuid ? `&user_id=eq.${encodeURIComponent(uuid)}` : "";
      const res = await axios.get(
        `${SUPABASE_URL}/rest/v1/bookings?select=*${filter}&order=id.desc`,
        { headers: getSupabaseHeaders(token) }
      );
      const dbRows = Array.isArray(res.data) ? res.data : [];
      const merged = dbRows.length > 0 ? dbRows : localBookings;
      return { ...res, data: await enrichBookings(merged) };
    } catch (error) {
      console.log("Error while calling getBooking Supabase API", error);
      return { data: await enrichBookings(localBookings) };
    }
  }
  try {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${Cookies.get("access-token")}`,
    };
    const res = await instance.get("/api/booking/", { headers });
    return res?.data ? res : { data: await enrichBookings(localBookings) };
  } catch (error) {
    console.log("Error while calling getBookings API", error);
    return { data: await enrichBookings(localBookings) };
  }
};

export const getBookingOwner = async () => {
  const localBookings = readLocalBookings();
  if (isSupabaseConfigured()) {
    try {
      const token = Cookies.get("access-token");
      const res = await axios.get(
        `${SUPABASE_URL}/rest/v1/bookings?select=*&order=id.desc`,
        { headers: getSupabaseHeaders(token) }
      );
      const dbRows = Array.isArray(res.data) ? res.data : [];
      const merged = dbRows.length > 0 ? dbRows : localBookings;
      return { ...res, data: await enrichBookings(merged) };
    } catch (error) {
      console.log("Error while calling getBookingOwner Supabase API", error);
      return { data: await enrichBookings(localBookings) };
    }
  }
  try {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${Cookies.get("access-token")}`,
    };
    return await instance.get("/api/booking/request/", { headers });
  } catch (error) {
    console.log("Error while calling getBookings API", error);
    return { data: await enrichBookings(localBookings) };
  }
};

export const createBooking = async (
  equipment,
  start_date,
  end_date,
  start_time,
  end_time
) => {
  const userId = Cookies.get("uuid") || null;
  const fallbackBooking = {
    id: Date.now(),
    equipment: String(equipment),
    user_id: userId,
    start_date,
    end_date,
    start_time,
    end_time,
    status: "Pending",
    created_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    try {
      const token = Cookies.get("access-token");
      const res = await axios.post(
        `${SUPABASE_URL}/rest/v1/bookings`,
        {
          equipment: String(equipment),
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
      if (Array.isArray(res.data) && res.data.length > 0) {
        return res;
      }
    } catch (error) {
      console.log("Error while calling createBooking Supabase API", error);
    }
    saveLocalBooking(fallbackBooking);
    return { data: [fallbackBooking] };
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
    saveLocalBooking(fallbackBooking);
    return { data: [fallbackBooking] };
  }
};

export const getBookingDetail = async (id) => {
  const localMatch = readLocalBookings().find(
    (b) => String(b.id) === String(id)
  );
  if (isSupabaseConfigured()) {
    try {
      const res = await axios.get(
        `${SUPABASE_URL}/rest/v1/bookings?id=eq.${encodeURIComponent(id)}&select=*`,
        { headers: getSupabaseHeaders(Cookies.get("access-token")) }
      );
      const row = res.data?.[0] || localMatch || null;
      const enriched = row ? (await enrichBookings([row]))[0] : null;
      return { ...res, data: enriched };
    } catch (error) {
      console.log("Error while calling getBookingDetail Supabase API", error);
      const enriched = localMatch ? (await enrichBookings([localMatch]))[0] : null;
      return { data: enriched };
    }
  }
    try {
        const headers = {
            "Content-Type": "application/json",
            Authorization: `Bearer ${Cookies.get('access-token')}`
        };
        const res = await instance.get(`/api/booking/detail/${id}/` , { headers });
        return res?.data ? res : { data: localMatch ? (await enrichBookings([localMatch]))[0] : null };
    } catch(error) {
        console.log('Error while calling getBookingDetail API', error);
        const enriched = localMatch ? (await enrichBookings([localMatch]))[0] : null;
        return { data: enriched };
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
