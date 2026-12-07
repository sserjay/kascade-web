import SiteHeader from "@/widgets/site-header/site-header";
import Footer from "@/widgets/footer/footer";

interface Props {
  children: React.ReactNode;
}

export default function PublicLayout({ children }: Props) {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
