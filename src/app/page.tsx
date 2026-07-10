import { EmailGenerator } from "@/components/site/email-generator";
import { Features } from "@/components/site/features";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <EmailGenerator />
        <Features />
      </main>
      <Footer />
    </div>
  );
}
