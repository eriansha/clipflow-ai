import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Clock,
  Eye,
  Share2,
  ShoppingCart,
  Play,
  Star,
} from "lucide-react";

export function PhoneMockup() {
  return (
    <section className="relative px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[500px] w-[500px] rounded-full bg-gradient-to-br from-[#E9D5FF]/40 to-[#F5E9FF]/30 blur-3xl sm:h-[600px] sm:w-[600px] lg:h-[700px] lg:w-[700px]" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Floating stat cards - hidden on mobile */}
        <div className="hidden lg:block">
          {/* Top left stat card */}
          <Card className="absolute -left-4 top-8 z-20 w-64 border-0 bg-white p-4 shadow-xl xl:left-0">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFD84D]">
                <Clock className="h-5 w-5 text-[#111111]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#111111]">42.7 Min</p>
                <p className="text-xs text-[#6B7280]">
                  Average Session Duration
                </p>
              </div>
            </div>
          </Card>

          {/* Top right stat card */}
          <Card className="absolute -right-4 top-8 z-20 w-64 border-0 bg-white p-4 shadow-xl xl:right-0">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF8A4C]">
                <Eye className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#111111]">3.1B+</p>
                <p className="text-xs text-[#6B7280]">
                  Video Views Delivered Worldwide
                </p>
              </div>
            </div>
          </Card>

          {/* Bottom left info card */}
          <Card className="absolute -left-4 bottom-16 z-20 w-72 border-0 bg-white p-4 shadow-xl xl:left-0">
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5]">
                  <Play className="h-4 w-4 text-[#111111]" />
                </div>
                <p className="text-sm font-semibold leading-snug text-[#111111]">
                  Turn videos into instant shopping experiences
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-fit rounded-full border-gray-200 text-xs"
              >
                <Share2 className="mr-1.5 h-3 w-3" />
                Copy Share Link
              </Button>
            </div>
          </Card>

          {/* Bottom right product card */}
          <Card className="absolute -right-4 bottom-16 z-20 w-56 border-0 bg-white p-0 shadow-xl xl:right-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-t-xl bg-gradient-to-br from-[#F5F5F5] to-[#E5E5E5]">
              <div className="flex h-full items-center justify-center">
                <div className="h-20 w-16 rounded-lg bg-gradient-to-b from-gray-300 to-gray-400 shadow-inner" />
              </div>
            </div>
            <div className="p-3">
              <div className="mb-1 flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-3 w-3 fill-[#FFD84D] text-[#FFD84D]"
                  />
                ))}
              </div>
              <p className="text-sm font-semibold text-[#111111]">
                Performance Runner Pro
              </p>
              <p className="text-sm font-bold text-[#111111]">$149.00</p>
            </div>
          </Card>
        </div>

        {/* Phone mockup */}
        <div className="mx-auto flex justify-center">
          <div className="relative w-[260px] sm:w-[280px] lg:w-[300px]">
            {/* Phone frame */}
            <div className="relative overflow-hidden rounded-[2.5rem] border-[6px] border-[#111111] bg-[#111111] shadow-2xl">
              {/* Status bar */}
              <div className="flex h-6 items-center justify-center bg-[#111111]">
                <div className="h-4 w-20 rounded-full bg-[#222222]" />
              </div>

              {/* Screen content */}
              <div className="relative aspect-[9/18] w-full overflow-hidden bg-gradient-to-b from-[#1a1a2e] via-[#16213e] to-[#0f3460]">
                {/* Video content mockup */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  {/* Product display area */}
                  <div className="mb-4 flex h-32 w-28 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm sm:h-36 sm:w-32">
                    <div className="h-20 w-14 rounded-lg bg-gradient-to-b from-white/30 to-white/10 shadow-lg sm:h-24 sm:w-16" />
                  </div>

                  {/* Play button overlay */}
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                    <Play className="h-5 w-5 text-white" />
                  </div>
                </div>

                {/* Overlay labels */}
                <div className="absolute bottom-0 left-0 right-0 space-y-2 bg-gradient-to-t from-black/60 via-black/30 to-transparent p-4 pt-16">
                  <Badge className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#111111] hover:bg-white">
                    <ShoppingCart className="mr-1 h-3 w-3" />
                    Tap to Shop
                  </Badge>
                  <div className="flex gap-2">
                    <Badge className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm hover:bg-white/30">
                      View Details
                    </Badge>
                    <Badge className="rounded-full bg-[#FFD84D] px-3 py-1 text-xs font-medium text-[#111111] hover:bg-[#FFD84D]/90">
                      <ShoppingCart className="mr-1 h-3 w-3" />
                      Add to Cart
                    </Badge>
                  </div>
                </div>

                {/* Top right live badge */}
                <div className="absolute right-3 top-3">
                  <Badge className="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-semibold text-white hover:bg-red-500">
                    LIVE
                  </Badge>
                </div>
              </div>

              {/* Bottom home indicator */}
              <div className="flex h-5 items-center justify-center bg-[#111111]">
                <div className="h-1 w-24 rounded-full bg-white/30" />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile floating cards - shown below phone on small screens */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
          <Card className="border-0 bg-white p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFD84D]">
                <Clock className="h-5 w-5 text-[#111111]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#111111]">42.7 Min</p>
                <p className="text-xs text-[#6B7280]">
                  Average Session Duration
                </p>
              </div>
            </div>
          </Card>

          <Card className="border-0 bg-white p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF8A4C]">
                <Eye className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#111111]">3.1B+</p>
                <p className="text-xs text-[#6B7280]">
                  Video Views Delivered Worldwide
                </p>
              </div>
            </div>
          </Card>

          <Card className="border-0 bg-white p-4 shadow-lg">
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5]">
                  <Play className="h-4 w-4 text-[#111111]" />
                </div>
                <p className="text-sm font-semibold leading-snug text-[#111111]">
                  Turn videos into instant shopping experiences
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-fit rounded-full border-gray-200 text-xs"
              >
                <Share2 className="mr-1.5 h-3 w-3" />
                Copy Share Link
              </Button>
            </div>
          </Card>

          <Card className="border-0 bg-white p-0 shadow-lg">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-t-xl bg-gradient-to-br from-[#F5F5F5] to-[#E5E5E5]">
              <div className="flex h-full items-center justify-center">
                <div className="h-20 w-16 rounded-lg bg-gradient-to-b from-gray-300 to-gray-400 shadow-inner" />
              </div>
            </div>
            <div className="p-3">
              <div className="mb-1 flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-3 w-3 fill-[#FFD84D] text-[#FFD84D]"
                  />
                ))}
              </div>
              <p className="text-sm font-semibold text-[#111111]">
                Performance Runner Pro
              </p>
              <p className="text-sm font-bold text-[#111111]">$149.00</p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
