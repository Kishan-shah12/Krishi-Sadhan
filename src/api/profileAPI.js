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
import { API_BASE_URL } from "./baseUrl";
import {
  SUPABASE_URL,
  getSupabaseHeaders,
  isSupabaseConfigured,
} from "../supabase";

const url = API_BASE_URL;

export const getProfile = async ({ uuid, accessToken }) => {
  if (isSupabaseConfigured()) {
    try {
      const res = await axios.get(
        `${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(uuid)}&select=*`,
        { headers: getSupabaseHeaders(accessToken) }
      );
      return Promise.resolve({ data: res.data?.[0] || null });
    } catch (err) {
      return Promise.reject(err.response?.data?.msg);
    }
  }

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${accessToken}`,
  };
  try {
    const res = await instance.get(`${url}/users/${uuid}/`, { headers });
    return Promise.resolve(res.data);
  } catch (err) {
    return Promise.reject(err.response?.data?.msg);
  }
};
