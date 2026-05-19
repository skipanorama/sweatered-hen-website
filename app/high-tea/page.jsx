"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reservations from "@/components/Reservations";
import TeaHero from "@/components/tea/TeaHero";
import TeaService from "@/components/tea/TeaService";
import TeaTiers from "@/components/tea/TeaTiers";
import TeaDates from "@/components/tea/TeaDates";
import TeaCTA from "@/components/tea/TeaCTA";

export default function HighTeaPage() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Header onReserve={() => setOpen(true)} />
      <TeaHero />
      <TeaService />
      <TeaTiers />
      <TeaDates onReserve={() => setOpen(true)} />
      <TeaCTA onReserve={() => setOpen(true)} />
      <Footer />
      <Reservations open={open} onClose={() => setOpen(false)} />
    </>
  );
}
