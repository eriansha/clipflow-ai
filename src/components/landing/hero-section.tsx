import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-8 pt-16 sm:pt-20 lg:pt-28">
      {/* Background gradient shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-gradient-to-br from-[#E9D5FF] to-[#F5E9FF] opacity-50 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute -right-32 top-40 h-72 w-72 rounded-full bg-gradient-to-br from-[#F5E9FF] to-[#E9D5FF] opacity-40 blur-3xl sm:h-96 sm:w-96" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero text */}
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
            Power Your Store With Interactive Video Commerce
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#6B7280] sm:text-lg">
            Create, host, and monetize high-performance product videos, live
            shopping streams, and interactive experiences — all optimized for
            speed, scale, and conversions.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="h-12 rounded-full bg-[#111111] px-8 text-base font-semibold text-white hover:bg-[#111111]/90"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-12 rounded-full border-[#111111] px-8 text-base font-semibold text-[#111111] hover:bg-[#111111] hover:text-white"
            >
              Request a Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
