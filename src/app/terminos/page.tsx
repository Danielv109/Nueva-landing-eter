import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LegalArticle } from "@/components/sections/LegalArticle";
import { legalDocs } from "@/lib/legal";

const doc = legalDocs["terminos"];

export const metadata: Metadata = {
  title: `${doc.title} — ETER`,
  description: doc.kicker,
};

export default function TerminosPage() {
  return (
    <>
      <Navbar />
      <main>
        <LegalArticle doc={doc} />
      </main>
      <Footer />
    </>
  );
}
