"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RootEntryPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/en/");
  }, [router]);

  // Pure matching #05070B obsidian frame so transition into WelcomeCurtain is 100% seamless
  return <div className="min-h-screen bg-[#05070B]" />;
}
