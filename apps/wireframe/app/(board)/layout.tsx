import { Nav, Footer } from "@seed-project/ui";

export default function BoardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid-paper">
      <div className="noise-overlay" />
      <Nav />
      <main className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 py-10 md:py-14">
        {children}
      </main>
      <Footer />
    </div>
  );
}
