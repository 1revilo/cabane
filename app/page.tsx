import Image from "next/image";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": "https://www.cabane.cz/#lodging",
    "name": "Cabane Badger Ridge",
    "alternateName": "Cabane – glamping chata Vysoké Mýto",
    "description": "Luxusní glamping chata v přírodě u Vysokého Mýta v Pardubickém kraji. Moderní dřevěná chata k pronájmu.",
    "url": "https://www.cabane.cz/",
    "image": "https://www.cabane.cz/og.jpg",
    "brand": { "@type": "Brand", "name": "Atelier Lavit" },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Vysoké Mýto",
      "addressRegion": "Pardubický kraj",
      "addressCountry": "CZ"
    },
    "areaServed": "Pardubický kraj",
    "priceRange": "$$",
    "amenityFeature": [
      { "@type": "LocationFeatureSpecification", "name": "Glamping", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Ubytování v přírodě", "value": true }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="h-screen w-screen overflow-hidden bg-white relative">
        {/* SEO hidden text */}
        <div className="sr-only">
          <h1>Cabane Badger Ridge - Glamping chata Vysoké Mýto</h1>
          <p>
            Pronájem glamping chaty v přírodě u Vysokého Mýta. Luxusní ubytování v dřevěné chatě pro dovolenou. 
            Moderní chata k pronájmu v Pardubickém kraji. Glamping Vysoké Mýto, ubytování Pardubice, pronájem chaty Pardubice.
          </p>
          <p>
            Cabane Badger Ridge nabízí jedinečné ubytování v přírodě. Naše glamping chata u Vysokého Mýta 
            poskytuje komfortní dovolenou v moderním dřevěném stylu. Ideální pro rodiny, páry i skupiny přátel 
            hledající klid a pohodu v přírodě Pardubického kraje.
          </p>
        </div>

        {/* Mobile hero background image */}
        <div className="hero-mobile-container h-full w-full block md:hidden">
          <Image
            src="/heromobile.jpg"
            alt="Cabane Badger Ridge - Glamping chata Vysoké Mýto, pronájem chaty Pardubice"
            fill
            className="object-cover"
            priority
            quality={85}
            sizes="100vw"
          />
        </div>

        {/* Desktop hero background image */}
        <div className="hero-desktop-container h-full w-full hidden md:block">
          <Image
            src="/herodesktop.jpg"
            alt="Cabane Badger Ridge - Glamping chata Vysoké Mýto, pronájem chaty Pardubice"
            fill
            className="object-cover"
            priority
            quality={85}
            sizes="100vw"
          />
        </div>
      </div>
    </>
  );
}
