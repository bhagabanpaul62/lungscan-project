import { Header } from "../component/home/Header";
import { UploadSection } from "../component/home/UploadSection";
import { InfoSection } from "../component/home/info";
import { Footer } from "../component/home/Footer";
import { useState } from "react";

export const Home = () => {
  return (
    <>
      <Header />
      <UploadSection />
      <InfoSection />
      <Footer />
    </>
  );
};
