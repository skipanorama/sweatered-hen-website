"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reservations from "@/components/Reservations";
import VisitHero from "@/components/visit/VisitHero";
import VisitHours from "@/components/visit/VisitHours";
import VisitDetails from "@/components/visit/VisitDetails";
import VisitMap from "@/components/visit/VisitMap";
import VisitCTA from "@/components/visit/VisitCTA";

export default function VisitPage() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Header onReserve={() => setOpen(true)} />
      <VisitHero />
      <VisitHours />
      <VisitDetails />
      <VisitMap />
      <VisitCTA onReserve={() => setOpen(true)} />
      <Footer />
      <Reservations open={open} onClose={() => setOpen(false)} />
    </>
  );
}
