"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reservations from "@/components/Reservations";
import CateringHero from "@/components/catering/CateringHero";
import CateringWhatWeDo from "@/components/catering/CateringWhatWeDo";
import CateringProcess from "@/components/catering/CateringProcess";
import CateringInquiry from "@/components/catering/CateringInquiry";

export default function CateringPage() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Header onReserve={() => setOpen(true)} />
      <CateringHero />
      <CateringWhatWeDo />
      <CateringProcess />
      <CateringInquiry />
      <Footer />
      <Reservations open={open} onClose={() => setOpen(false)} />
    </>
  );
}
