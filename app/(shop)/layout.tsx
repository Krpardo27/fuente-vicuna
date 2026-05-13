export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-dvh bg-black">
      <main
        style={{ backgroundImage: "url('/images/bg-fuente-vicuna.webp')" }}
        className="w-full bg-cover bg-center bg-no-repeat mx-auto max-w-lg rounded-2xl border border-white/20 p-4 shadow-2xl backdrop-blur-sm sm:p-6"
      >
        {children}
      </main>
    </div>
  );
}
