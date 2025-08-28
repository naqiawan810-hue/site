
export function BrandLogos() {
  const brands = ['RADO', 'ROLEX', 'Cartier', 'OMEGA', 'Patek Philippe', 'Audemars Piguet'];

  return (
    <section id="featured-brands" className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-8 gap-x-4 items-center justify-items-center">
          {brands.map((brand) => (
            <div key={brand} className="text-center grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300 transform hover:scale-105">
              <span className="text-2xl font-bold tracking-wider text-muted-foreground hover:text-foreground">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
