"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/cheap-discord-boosts-nitro-360126");
  }, [router]);

  return null;
}