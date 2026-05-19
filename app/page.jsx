"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AddressMarquee from "@/components/AddressMarquee";
import Intro from "@/components/Intro";
import Specialties from "@/components/Specialties";
import DinnerBlock from "@/components/DinnerBlock";
import MenuTabs from "@/components/MenuTabs";
import StoryBlock from "@/components/StoryBlock";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import Reservations from "@/components/Reservations";

export default function HomePage() {
  const [reserveOpen, setReserveOpen] = useState(false);
  const reserve = () => setReserveOpen(true);

  return (
    <>
      <Header onReserve={reserve} />
      <Hero onReserve={reserve} />
      <AddressMarquee />
      <Intro />
      <Specialties />
      <DinnerBlock onReserve={reserve} />
      <MenuTabs />
      <StoryBlock />
      <Visit onReserve={reserve} />
      <Footer />
      <Reservations open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </>
  );
}
