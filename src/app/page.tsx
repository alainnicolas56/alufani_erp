import React from "react";
import Footer from "@/components/home/Footer";
import HeroSection from "@/components/home/hero-section";
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const { userId } = await auth();
  const user = await currentUser();

  // Si l'utilisateur est connecté, rediriger vers le dashboard
  if (userId && user) {
    redirect("/dashboard");
  }

  return (
    <>
      <div className="w-full min-h-screen">
        <main className="space-y-6">
          <HeroSection />
        </main>
      </div>
      <div>
        <Footer />
      </div>
    </>
  );
}
