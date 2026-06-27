import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cafe Brewtopia | Best Café in Satara",
  description: "Cafe Brewtopia is Satara's premium café serving handcrafted coffee, pizzas, pasta, shakes, desserts, and birthday celebration experiences. Cozy ambience with snooker and free Wi-Fi.",
  keywords: "cafe in satara, best coffee satara, cafe brewtopia satara, pizza satara, pasta satara, birthday celebration cafe satara, hangout spot satara",
  openGraph: {
    title: "Cafe Brewtopia | Best Café in Satara",
    description: "Experience handcrafted coffee, delicious food, and unforgettable moments in the heart of Satara.",
    url: "https://brewtopia.in",
    siteName: "Cafe Brewtopia",
    images: [
      {
        url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&h=630&auto=format&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "Cafe Brewtopia Ambience",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cafe Brewtopia | Best Café in Satara",
    description: "Experience handcrafted coffee, delicious food, and unforgettable moments in the heart of Satara.",
    images: ["https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&h=630&auto=format&fit=crop&q=80"],
  },
  alternates: {
    canonical: "https://brewtopia.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Cafe Brewtopia",
    "image": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop&q=80",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Yashodhan Complex, Near YC College Road, Kamathipura, Guruwar Peth",
      "addressLocality": "Satara",
      "addressRegion": "Maharashtra",
      "postalCode": "415001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "17.6853",
      "longitude": "74.0017"
    },
    "telephone": "+919763672293",
    "url": "https://brewtopia.in",
    "menu": "https://brewtopia.in/#menu",
    "servesCuisine": "Cafe, Coffee, Pizza, Pasta, Shakes, Desserts",
    "priceRange": "$$",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "10:00",
      "closes": "22:00"
    }
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${playfair.variable} ${poppins.variable} font-body bg-bg-custom text-dark antialiased`}>
        {children}
      </body>
    </html>
  );
}
