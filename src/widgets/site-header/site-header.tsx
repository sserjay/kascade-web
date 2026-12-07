import SiteHeaderNavbar from "./site-header-navbar";
import SiteHeaderActions from "./site-header-actions";
import SiteMobileHeader from "./site-header-mobile";
import Container from "@/components/shared/container";
import Logo from "@/components/shared/logo";

export default function SiteHeader() {
  return (
    <header className="border-b shadow-sm">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Logo />
          <nav className="hidden sm:block">
            <SiteHeaderNavbar />
          </nav>

          <SiteHeaderActions />
          <SiteMobileHeader />
        </div>
      </Container>
    </header>
  );
}
