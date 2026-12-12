import type { Property } from "@/lib/properties/property.types";

/**
 * Central Ditto Group Phase 1 MVP initial property inventory.
 *
 * IMPORTANT DATA INTEGRITY POLICY:
 * - Only verified company information is recorded here.
 * - Prices, dimensions, land titles, payment terms, and technical
 *   specifications are intentionally omitted (null / empty) where verified
 *   official figures have not yet been supplied, so the UI renders
 *   "Contact for Price" / "Information Coming Soon" rather than invented claims.
 * - Placeholder images in /public/images/properties/ are clearly identified
 *   as development placeholders pending verified property photography.
 */
export const initialProperties: Property[] = [
  {
    id: "dittoville-terrace-apartments",
    name: "Dittoville Terrace & Apartments",
    slug: "dittoville-terrace-apartments",
    projectName: "Dittoville Terrace & Apartments",
    shortDescription:
      "Land and residential development opportunity located in Dawaki, Abuja. Take advantage of the ongoing 20% discount for early investors.",
    description:
      "Dittoville Terrace & Apartments is a Ditto Group property opportunity situated in Dawaki, Abuja. Prospective buyers and diaspora investors are invited to contact the Ditto Group advisory desk for verified plot availability, approved pricing, and official documentation details.",
    category: "SEMI_FINISHED",
    propertyType: "Land & Residential Plots",
    location: "Dawaki, Abuja",
    price: 75000000,
    discount: 60000000,
    currency: "NGN",
    landSize: null,
    floorArea: null,
    availabilityStatus: "AVAILABLE",
    developmentStatus: "ONGOING",
    features: [],
    paymentInfo: null,
    paymentPlans: [],
    images: [
      {
        id: "img-dittoville-1",
        propertyId: "dittoville_dawaki",
        imageUrl: "/images/dittoville-Images/dittovilledawaki1.png",
        altText:
          "Dittovile Terrace & Apartments in Dawaki, Abuja",
        displayOrder: 0,
        isPlaceholder: true,
      },
      {
        id: "img-dittovilledawaki-2",
        propertyId: "dittoville_dawaki",
        imageUrl: "/images/dittoville-Images/dittovilledawaki2.png",
        altText:
          "Dittovile Terrace & Apartments in Dawaki, Abuja",
        displayOrder: 1,
        isPlaceholder: true,
      },
    ],
    featured: true,
    published: true,
    seoTitle: "Dittoville — Abuja | Ditto Group",
    seoDescription:
      "Explore Diaspora Residence in Dawaki, Abuja by Ditto Group. Enquire for verified land availability, approved pricing, and official property details.",
    createdAt: "2026-11-20T09:00:00.000Z",
    updatedAt: "2026-11-20T09:00:00.000Z",
  },
  // ////////////////////////////////////////
  {
    id: "dittoville-luxury-apartments1",
    name: "dittoville Luxury Apartments",
    slug: "dittoville-luxury-apartments-lokogoma",
    projectName: "Dittoville Luxury Apartments",
    shortDescription:
      "Land and property ownership opportunity positioned in Lokogoma, Abuja.",
    description:
      "Dittoville Terraces & Apartments is a Ditto Group development situated in Lokogoma, Abuja. Contact our team directly via WhatsApp or telephone to confirm current availability, approved plot options, and official company documentation.",
    category: "SEMI_FINISHED",
    propertyType: "Land & Residential Plots",
    location: "Lokogoma, Abuja",
    price: 80000000,
    discount: null,
    currency: "NGN",
    landSize: null,
    floorArea: null,
    availabilityStatus: "AVAILABLE",
    developmentStatus: "SERVICED_PLOTS",
    features: [],
    paymentInfo: null,
    paymentPlans: [],
    images: [
      {
        id: "img-lokogoma-1",
        propertyId: "dittoville_lokogoma",
        imageUrl: "/images/dittoville-Images/dittovillelokogoma1.png",
        altText:
          " Dittoville LuxuryApartments in Lokogoma, Abuja",
        displayOrder: 0,
        isPlaceholder: true,
      },
    ],
    featured: true,
    published: true,
    seoTitle: "Dittoville Luxury Apartments — Lokogoma, Abuja | Ditto Group",
    seoDescription:
      "Discover Dittoville Luxury Apartments in Lokogoma, Abuja with Ditto Group. Request verified plot information and approved pricing directly from our team.",
    createdAt: "2026-11-18T09:00:00.000Z",
    updatedAt: "2026-11-18T09:00:00.000Z",
  },
// //////////////////////////////////////////
  {
    id: "dittoville-kaura1",
    name: "Dittoville Terraces & Apartments",
    slug: "dittoville-terraces-apartments-kaura",
    projectName: "Dittoville Terraces & Apartments",
    shortDescription:
      "Contemporary terrace and apartment residential development in Kaura, Abuja.",
    description:
      "Dittoville Terraces & Apartments is a residential development located in Kaura, Abuja. Reach out to Ditto Group for verified unit availability, floor configurations, approved pricing, and official development updates.",
    category: "TERRACES",
    propertyType: "Terraces & Apartments",
    location: "Kaura, Abuja",
    price: 80000000,
    discount: null,
    currency: "NGN",
    landSize: null,
    floorArea: null,
    availabilityStatus: "AVAILABLE",
    developmentStatus: "ONGOING",
    features: [],
    paymentInfo: null,
    paymentPlans: [],
    images: [
      {
        id: "img-dittoville-kaura-1",
        propertyId: "dittoville-kaura1",
        imageUrl: "/images/dittoville-Images/dittovillekaura1.png",
        altText:
          "Dittoville Terraces & Apartments in Kaura, Abuja",
        displayOrder: 0,
        isPlaceholder: true,
      },
      {
        id: "img-dittoville-kaura-2",
        propertyId: "dittoville-kaura1",
        imageUrl: "/images/dittoville-Images/dittovillekaura2.png",
        altText:
          "Dittoville Terraces & Apartments in Kaura, Abuja",
        displayOrder: 1,
        isPlaceholder: true,
      },
    ],
    featured: true,
    published: true,
    seoTitle: "Dittoville Terraces & Apartments — Dawaki, Abuja | Ditto Group",
    seoDescription:
      "Explore Dittoville Terraces & Apartments in Dawaki, Abuja by Ditto Group. Enquire for verified unit availability and approved pricing.",
    createdAt: "2026-11-16T09:00:00.000Z",
    updatedAt: "2026-11-16T09:00:00.000Z",
  },
  // ////////////////////////////////////////
  
  {
    id: "dittoville-guzape",
    name: "Dittoville Terrace & Apartments",
    slug: "dittoville-guzape",
    projectName: "Dittoville Terrace & Apartments",
    shortDescription:
      "Residential Terrace and Apartment development opportunity at Guzape, Abuja.",
    description:
      "Dittoville Terrace & Apartments is located at Guzape, Abuja. Speak with Ditto Group directly to obtain verified unit availability, approved pricing, and official documentation.",
    category: "APARTMENTS",
    propertyType: "Apartments",
    location: "Guzape, Abuja",
    price: 300000000,
    discount: null,
    currency: "NGN",
    landSize: null,
    floorArea: null,
    availabilityStatus: "AVAILABLE",
    developmentStatus: "ONGOING",
    features: [],
    paymentInfo: null,
    paymentPlans: [],
    images: [
      {
        id: "img-dittovilleguzape1",
        propertyId: "dittoville-guzape",
        imageUrl: "/images/dittoville-Images/dittovilleguzape1.png",
        altText:
          "Architectural development placeholder for Dittoville Terrace & Apartments in Guzape, Abuja",
        displayOrder: 0,
        isPlaceholder: true,
      },
      {
        id: "img-dittovilleguzape2",
        propertyId: "dittoville-guzape",
        imageUrl: "/images/dittoville-Images/dittovilleguzape2.png",
        altText:
          "Apartment perspective placeholder for Dittoville Terrace & Apartments in Guzape, Abuja",
        displayOrder: 1,
        isPlaceholder: true,
      },
    ],
    featured: true,
    published: true,
    seoTitle: "Dittoville Terrace & Apartments — Guzape, Abuja | Ditto Group",
    seoDescription:
      "Explore Dittoville Terrace & Apartments in Guzape, Abuja by Ditto Group. Contact our team for verified apartment availability and pricing.",

     createdAt: "2026-11-14T09:00:00.000Z",
    updatedAt: "2026-11-14T09:00:00.000Z",
  },
  

  // ////////////////////////////////////////

  
  {
    id: "dittoville-garden-Filin-dabo",
    name: "Dittoville Garden Filin Dabo",
    slug: "dittoville-garden-filin-dabo",
    projectName: "Dittoville Garden Filin Dabo",
    shortDescription:
      "Residential home development opportunities situated in Filin Dabo, Abuja.",
    description:
      "Dittoville Garden Filin Dabo comprises residential property opportunities by Ditto Group in Filin Dabo, Abuja. Connect with our representatives for current phase status, verified pricing, and official property specifications.",
    category: "SEMI_FINISHED",
    propertyType: "Residential Homes",
    location: "Filin Dabo, Abuja",
    price: null,
    discount: null,
    currency: "NGN",
    landSize: null,
    floorArea: null,
    availabilityStatus: "AVAILABLE",
    developmentStatus: "ONGOING",
    features: [],
    paymentInfo: null,
    paymentPlans: [],
    images: [
      {
        id: "img-dittoville-garden-filin-dabo-1",
        propertyId: "dittoville-garden-filin-dabo",
        imageUrl: "/images/dittoville-Images/dittovillegarden1.png",
        altText:
          " Dittoville Garden in Filin Dabo, Abuja",
        displayOrder: 0,
        isPlaceholder: true,
      },
      {
        id: "img-dittoville-garden-filin-dabo-2",
        propertyId: "dittoville-garden-filin-dabo",
        imageUrl: "/images/dittoville-Images/dittovillegarden2.svg",
        altText:
          "Residential context placeholder for Dittoville Garden Filin Dabo in Filin Dabo, Abuja",
        displayOrder: 1,
        isPlaceholder: true,
      },
    ],
    featured: true,
    published: true,
    seoTitle: "Dittoville Garden Filin Dabo — Filin Dabo, Abuja | Ditto Group",
    seoDescription:
      "Discover Dittoville Garden Filin Dabo in Filin Dabo, Abuja by Ditto Group. Contact our advisory team for verified availability and pricing.",
    createdAt: "2026-11-14T09:00:00.000Z",
    updatedAt: "2026-11-14T09:00:00.000Z",
  },

  // ///////////////////////////////////////


   {
    id: "gidanhutu",
    name: "Gidan Hutu",
    slug: "gidan-hutu-kuje",
    projectName: "Gidan Hutu",
    shortDescription:
      "Property development opportunity located in Kuje, Abuja.",
    description:
      "Gidan Hutu is part of Ditto Group's development portfolio in Kuje, Abuja. Verified availability, unit specifications, and approved commercial terms are provided directly upon enquiry with our team.",
    category: "DEVELOPMENTS",
    propertyType: "Residential Development",
    location: "Kuje, Abuja",
    price: null,
    discount: null,
    currency: "NGN",
    landSize: null,
    floorArea: null,
    availabilityStatus: "COMING_SOON",
    developmentStatus: "LONG_TERM_INVESTMENT",
    features: [],
    paymentInfo: null,
    paymentPlans: [],
    images: [
      {
        id: "img-gidanhutu-1",
        propertyId: "gidanhutu",
        imageUrl: "/images/dittoville-Images/gidanhutu1.png",
        altText:
          "Gidan Hutu Kuje, Abuja",
        displayOrder: 0,
        isPlaceholder: true,
      },
      {
        id: "img-gidanhutu2",
        propertyId: "gidanhutu",
        imageUrl: "/images/dittoville-Images/gidanhutu2.png",
        altText:
          "Site concept placeholder for Gidan Hutu Kuje, Abuja",
        displayOrder: 1,
        isPlaceholder: true,
      },
    ],
    featured: true,
    published: true,
    seoTitle: "Gidan Hutu — Kuje, Abuja | Ditto Group",
    seoDescription:
      "Learn more about Gidan Hutu Kuje, Abuja by Ditto Group. Enquire for verified availability and official development updates.",
    createdAt: "2026-11-10T09:00:00.000Z",
    updatedAt: "2026-11-10T09:00:00.000Z",
  },
]