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

import axios from "./config";
import rawAxios from "axios";
import instance from "./config";
import Cookies from "js-cookie";
import {
  SUPABASE_URL,
  getSupabaseHeaders,
  isSupabaseConfigured,
} from "../supabase";
import { DEMO_EQUIPMENTS } from "./demoEquipments";

export const getEquips = async () => {
  if (isSupabaseConfigured()) {
    try {
      const res = await rawAxios.get(
        `${SUPABASE_URL}/rest/v1/equipments?select=*&order=id.desc`,
        { headers: getSupabaseHeaders() }
      );
      if (Array.isArray(res.data) && res.data.length > 0) {
        return res;
      }
      return { data: DEMO_EQUIPMENTS };
    } catch (error) {
      console.log("Error while calling getEquips Supabase API", error);
      return { data: DEMO_EQUIPMENTS };
    }
  }
  try {
    const res = await axios.get("/api/equipment");
    if (Array.isArray(res?.data) && res.data.length > 0) {
      return res;
    }
    return { data: DEMO_EQUIPMENTS };
  } catch (error) {
    console.log("Error while calling getEquips API", error);
    return { data: DEMO_EQUIPMENTS };
  }
};

export const getBrands = async () => {
  if (isSupabaseConfigured()) {
    try {
      return await rawAxios.get(`${SUPABASE_URL}/rest/v1/brands?select=*`, {
        headers: getSupabaseHeaders(),
      });
    } catch (error) {
      console.log("Error while calling getBrands Supabase API", error);
    }
  }
  try {
    return await axios.get("/api/brand/");
  } catch (error) {
    console.log("Error while calling getEquips API", error);
  }
};
// /api/brand/

export const getEquip = async (id) => {
  const demoMatch = DEMO_EQUIPMENTS.find((item) => String(item.id) === String(id));
  if (isSupabaseConfigured()) {
    try {
      const res = await rawAxios.get(
        `${SUPABASE_URL}/rest/v1/equipments?id=eq.${encodeURIComponent(id)}&select=*`,
        { headers: getSupabaseHeaders() }
      );
      return { ...res, data: res.data?.[0] || demoMatch || null };
    } catch (error) {
      console.log("Error while calling getEquip Supabase API", error);
      return { data: demoMatch || null };
    }
  }
  try {
    const res = await axios.get(`/api/equipment/${id}`);
    return res?.data ? res : { data: demoMatch || null };
  } catch (error) {
    console.log("Error while calling getEquip API", error);
    return { data: demoMatch || null };
  }
};

export const getEquipsList = async () => {
  if (isSupabaseConfigured()) {
    try {
      return await rawAxios.get(
        `${SUPABASE_URL}/rest/v1/equipment_types?select=*`,
        { headers: getSupabaseHeaders() }
      );
    } catch (error) {
      console.log("Error while calling getEquipsList Supabase API", error);
    }
  }
  try {
    return await axios.get("/api/equipment_type");
  } catch (error) {
    console.log("Error while calling getEquipsList API", error);
  }
};

export const createEquipmentReport = async ({
  equipment,
  report_reason,
  description,
}) => {
  if (isSupabaseConfigured()) {
    try {
      return await rawAxios.post(
        `${SUPABASE_URL}/rest/v1/equipment_reports`,
        { equipment, report_reason, description },
        {
          headers: {
            ...getSupabaseHeaders(Cookies.get("access-token")),
            Prefer: "return=representation",
          },
        }
      );
    } catch (error) {
      console.log("Error while calling createEquipmentReport Supabase API", error);
    }
  }
  try {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${Cookies.get("access-token")}`,
    };
    return await instance.post(
      "/enquiry/report-equipment",
      {
        equipment,
        report_reason,
        description,
      },
      { headers }
    );
  } catch (error) {
    console.log("Error while calling createBooking API", error);
  }
};

export const createEquipment = async ({
  owner,
  manufacturer,
  title,
  description,
  equipment_type,
  available_start_time,
  available_end_time,
  equipment_location,
  daily_rental,
  hourly_rental,
  manufacturing_year,
  model,
  condition,
  horsepower,
  width,
  height,
}) => {
  const payload = {
    owner,
    manufacturer,
    title,
    description,
    equipment_type,
    available_start_time,
    available_end_time,
    equipment_location,
    daily_rental,
    hourly_rental,
    manufacturing_year,
    model,
    condition,
    horsepower,
    width,
    height,
  };
  if (isSupabaseConfigured()) {
    try {
      return await rawAxios.post(
        `${SUPABASE_URL}/rest/v1/equipments`,
        payload,
        {
          headers: {
            ...getSupabaseHeaders(Cookies.get("access-token")),
            Prefer: "return=representation",
          },
        }
      );
    } catch (error) {
      console.log("Error while calling createEquipment Supabase API", error);
    }
  }
  try {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${Cookies.get("access-token")}`,
    };
    return await instance.post("/api/equipment/create/", payload, { headers });
  } catch (error) {
    console.log("Error while calling createBooking API", error);
  }
};

// Booking api

// export const getBookings = async () => {
//     try {
//         const headers = {
//             "Content-Type": "application/json",
//             Authorization: `"Bearer ${Cookies.get('access-token')}`
//         };
//         return await axios.get('/api/booking' , { headers });
//     } catch(error) {
//         console.log('Error while calling getBookings API', error);
//     }
// }

// export const getBookingDetail = async (id) => {
//     try {
//         const headers = {
//             "Content-Type": "application/json",
//             Authorization: `"Bearer ${Cookies.get('access-token')}`
//         };
//         return await axios.get(`/api/booking/detail/${id}` , { headers });
//     } catch(error) {
//         console.log('Error while calling getBookingDetail API', error);
//     }
// }

// export const updateBooking = async (data, id) => {
//     try {
//         const headers = {
//             "Content-Type": "application/json",
//             Authorization: `"Bearer ${Cookies.get('access-token')}`
//         };
//         return await axios.get(`/api/booking/update/${id}` , { data }, { headers });
//     } catch(error) {
//         console.log('Error while calling getBookingDetail API', error);
//     }
// }

//  Feedback
export const submitFeedback = async ({ name, phone_number, description }) => {
  if (isSupabaseConfigured()) {
    try {
      return await rawAxios.post(
        `${SUPABASE_URL}/rest/v1/feedback`,
        { name, phone_number, description },
        {
          headers: {
            ...getSupabaseHeaders(Cookies.get("access-token")),
            Prefer: "return=representation",
          },
        }
      );
    } catch (error) {
      console.log("Error while calling submitFeedback Supabase API", error);
    }
  }
  try {
    return await axios.post("/enquiry/feedback", {
      name,
      phone_number,
      description,
    });
  } catch (error) {
    console.log("Error while calling submitFeedback API", error);
  }
};
