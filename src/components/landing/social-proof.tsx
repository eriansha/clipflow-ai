const brands = [
  "VELORA",
  "NORTHWAVE",
  "BLUMER",
  "SKINNIFY",
  "PUREDROP",
  "LUXORA",
  "THREADLINE",
  "URBAN PEAK",
];

export function SocialProof() {
  return (
    <section className="border-t border-gray-100 bg-[#F5F5F5] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-[#6B7280]">
          Trusted by modern commerce brands worldwide
        </p>
        <div className="mt-10 grid grid-cols-2 items-center gap-8 sm:grid-cols-4 lg:grid-cols-8">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center justify-center">
              <span className="whitespace-nowrap text-base font-bold tracking-wider text-[#111111]/30 transition-colors hover:text-[#111111]/60 sm:text-lg">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
