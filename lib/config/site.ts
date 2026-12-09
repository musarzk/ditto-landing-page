export const siteConfig = {
  name: "Ditto Group",
  legalName: "Ditto Group",
  tagline: "Property & Development",
  description:
    "Discover premium land plots, residential homes, terraces, apartments, and property developments with Ditto Group across Abuja.",
  baseUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000"),
  contact: {
    // Configured via environment variables; never invented in source code.
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "",
    phoneNumber: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
    officeAddress:
      process.env.NEXT_PUBLIC_OFFICE_ADDRESS?.trim() ||
      "Abuja, Federal Capital Territory, Nigeria",
  },
  cloudinary: {
    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() || "",
  },
} as const;
