import './globals.css';

export const metadata = {
  title: 'Senior Home Tech Help | Patient In-Home Support',
  description: 'Book patient, in-home tech help for seniors. Phones, TVs, WiFi, security — done right the first time.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-stone-50">{children}</body>
    </html>
  );
}
