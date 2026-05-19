"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reservations from "@/components/Reservations";
import MenuHero from "@/components/menu/MenuHero";
import MenuFullTabs from "@/components/menu/MenuFullTabs";
import MenuKey from "@/components/menu/MenuKey";
import MenuCTA from "@/components/menu/MenuCTA";

export default function MenuPage() {
  const [open, setOpen] = useState(false);
  const reserve = () => setOpen(true);
  return (
    <>
      <Header onReserve={reserve} />
      <MenuHero />
      <MenuFullTabs />
      <MenuKey />
      <MenuCTA onReserve={reserve} />
      <Footer />
      <Reservations open={open} onClose={() => setOpen(false)} />
    </>
  );
}
