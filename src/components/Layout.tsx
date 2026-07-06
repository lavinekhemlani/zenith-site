import { Header } from "./Header";
import { Footer } from "./Footer";

interface LayoutProps {
  children: React.ReactNode;
  footerDescription?: string;
}

export function Layout({ children, footerDescription }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-[73px]">
        {children}
      </main>
      <Footer description={footerDescription} />
    </div>
  );
}
