import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-display text-3xl text-ivory md:text-4xl">Страницата не е намерена</h1>
        <p className="mt-3 max-w-md text-sm text-muted">
          Автомобилът или страницата, която търсите, вече не е налична.
        </p>
        <ButtonLink href="/inventory" className="mt-8">
          Разгледай наличността
        </ButtonLink>
      </main>
      <Footer />
    </>
  );
}
