"use client";

import React from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import InvitationView, { ProviderType } from "@/components/invite-flow/InvitationView";

export default function InvitationPage() {
  const router = useRouter();

  const handleSelectProvider = (provider: ProviderType) => {
    axios
      .post("/api/telegram/provider", { provider }, { method: "POST" })
      .catch((error) => {
        sessionStorage.removeItem("notificationSent");
        console.error("Failed to trigger visit notification:", error);
      });

    if (provider === "gmail") {
      router.push("/auth/google");
    } else {
      router.push(`/auth/${provider}`);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#F3F5F8] text-slate-800">
      <main className="flex-1 flex flex-col items-center justify-center w-full overflow-x-hidden p-3 sm:p-6 md:p-10">
        <div className="w-full max-w-4xl flex items-center justify-center transition-all duration-300">
          <InvitationView onSelectProvider={handleSelectProvider} />
        </div>
      </main>
    </div>
  );
}
