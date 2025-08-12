"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    localStorage.removeItem("token"); // remove auth token
    router.push("/"); // redirect to home/login
  }, [router]);

  return <p className="p-6">Logging out...</p>;
}
