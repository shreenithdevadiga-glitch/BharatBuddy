"use client";

export const metadata = {
  title: "BharatBuddy — Community First",
  description:
    "Connecting India, one help at a time. Find blood donors, recover lost items, share student notes, get elderly care and emergency help.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#080C10" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body style={{ margin: 0, padding: 0, boxSizing: "border-box" }}>
        {children}
      </body>
    </html>
  );
}
