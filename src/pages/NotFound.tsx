import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import Layout from "@/components/layout/Layout";
import Container from "@/components/ui/Container";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <section className="relative flex min-h-[68vh] items-center overflow-hidden bg-ink-deep py-16 text-ink-foreground">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(217,172,70,0.12),transparent_60%)]" />
        <Container className="relative text-center">
          <div className="mx-auto max-w-md">
            <h1 className="bg-gradient-to-r from-gold via-gold-soft to-gold bg-clip-text text-7xl font-black tracking-tight text-transparent sm:text-8xl">
              404
            </h1>
            <p className="mt-3 text-xl font-bold text-ink-foreground sm:text-2xl">
              Oops! Pagina nu a fost găsită
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
              Pagina pe care o căutați nu există sau a fost mutată.
            </p>
            <Link
              to="/"
              className="btn-gold mt-7 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 text-[14px] font-bold text-ink"
            >
              <ArrowLeft className="h-4 w-4" />
              Înapoi Acasă
            </Link>
          </div>
        </Container>
      </section>
    </Layout>
  );
};

export default NotFound;
