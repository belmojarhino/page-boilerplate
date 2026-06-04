"use client";

import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { LoadingModal } from "./LoadingModal";

export function PageContainer({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
      <LoadingModal />
    </>
  );
}
