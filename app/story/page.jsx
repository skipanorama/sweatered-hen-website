"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reservations from "@/components/Reservations";
import StoryHero from "@/components/story/StoryHero";
import StoryIntro from "@/components/story/StoryIntro";
import StoryQuote from "@/components/story/StoryQuote";
import StoryRoom from "@/components/story/StoryRoom";
import StoryValues from "@/components/story/StoryValues";
import StoryCTA from "@/components/story/StoryCTA";

export default function StoryPage() {
  const [open, setOpen] = useState(false);
  const reserve = () => setOpen(true);
  return (
    <>
      <Header onReserve={reserve} />
      <StoryHero />
      <StoryIntro />
      <StoryQuote />
      <StoryRoom />
      <StoryValues />
      <StoryCTA onReserve={reserve} />
      <Footer />
      <Reservations open={open} onClose={() => setOpen(false)} />
    </>
  );
}

export const metadata = { title: "Our Story — The Sweatered Hen" };
