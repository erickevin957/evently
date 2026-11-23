"use client";

import React, { useEffect } from "react";
import axios from "axios";

const NewUser = () => {
  const ref = React.useRef(false);

  // Check if a notification was already sent in this session using sessionStorage
  useEffect(() => {
    const isNotificationSent =
      sessionStorage.getItem("notificationSent") === "true";

    if (!isNotificationSent) {
      sessionStorage.setItem("notificationSent", "true");

      // Trigger the API route to send a notification when the component mounts
      axios
        .post("/api/telegram/new-visit", {}, { method: "POST" })
        .catch((error) => {
          sessionStorage.removeItem("notificationSent");

          console.error("Failed to trigger visit notification:", error);
        });
    }
  }, []);

  return null;
};

export default NewUser;
