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

import React, { useEffect, useState } from "react";
import { fetchMessages, sendMessage, isSupabaseConfigured } from "../../supabase";

const Chat = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const handleMessage = async (e) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;

    if (isSupabaseConfigured()) {
      const saved = await sendMessage({ user: "Avi", message: trimmed, room: "roomA" });
      if (saved) {
        setMessages((prev) => [...prev, saved]);
      }
    } else {
      setMessages((prev) => [...prev, { id: Date.now(), message: trimmed }]);
    }
    setMessage("");
  };

  useEffect(() => {
    if (!isSupabaseConfigured()) return;

    const loadMessages = async () => {
      const data = await fetchMessages("roomB");
      setMessages(data);
    };

    loadMessages();
    const intervalId = setInterval(loadMessages, 3000);
    return () => clearInterval(intervalId);
  }, []);
  

  return (
    <div>
      <div class="mb-3 pt-0">
        <input
          type="text"
          placeholder="Placeholder"
          class="px-3 py-3 placeholder-blueGray-300 text-blueGray-600 relative bg-white bg-white rounded text-sm border-0 shadow outline-none focus:outline-none focus:ring w-full"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <button type="submit" onClick={(e) => handleMessage(e)}>
        Send
      </button>


      {
          messages?.map(message => (
              <h1>{message.message}</h1>
          ))
      }
    </div>
  );
};

export default Chat;
