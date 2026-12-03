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

export const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL;
export const SUPABASE_ANON_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = () =>
  Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const getSupabaseHeaders = (accessToken) => ({
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${accessToken || SUPABASE_ANON_KEY}`,
  "Content-Type": "application/json",
});

export const fetchMessages = async (room = "roomB") => {
  if (!isSupabaseConfigured()) {
    return [];
  }
  try {
    const res = await axios.get(
      `${SUPABASE_URL}/rest/v1/messages?room=eq.${encodeURIComponent(room)}&select=id,user_name,message,created_at&order=created_at.asc`,
      { headers: getSupabaseHeaders() }
    );
    return res.data || [];
  } catch (err) {
    console.log("Error fetching messages from Supabase", err);
    return [];
  }
};

export const sendMessage = async ({ user = "Avi", message, room = "roomA" }) => {
  if (!isSupabaseConfigured()) {
    return null;
  }
  try {
    const res = await axios.post(
      `${SUPABASE_URL}/rest/v1/messages`,
      { user_name: user, message, room },
      {
        headers: {
          ...getSupabaseHeaders(),
          Prefer: "return=representation",
        },
      }
    );
    return res.data?.[0] || null;
  } catch (err) {
    console.log("Error sending message to Supabase", err);
    return null;
  }
};
