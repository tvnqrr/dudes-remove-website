import BeforeAfter from "@/components/BeforeAfter";
import Closing from "@/components/Closing";
import Estimator from "@/components/Estimator";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Providers from "@/components/Providers";
import Services from "@/components/Services";

export default function Home() {
  return (
    <Providers>
      <Header />
      <main>
        <Hero />
        <Services />
        <BeforeAfter />
        <Estimator />
        <Closing />
      </main>
    </Providers>
  );
}
