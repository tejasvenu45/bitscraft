import "./globals.css";

export const metadata = {
  title: "BITSCRAFT | IT Infrastructure & Security Solutions",
  description:
    "BITSCRAFT designs and delivers structured cabling, CCTV surveillance, access control, and enterprise communication infrastructure in Bengaluru.",
  openGraph: {
    title: "BITSCRAFT | Building Tomorrow's Infrastructure Today",
    description:
      "Dependable IT infrastructure and security solutions, from planning to commissioning.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
