import { getApprovedReviews } from "@/lib/reviews-store";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCard } from "@/components/reviews/TestimonialCard";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { Reveal } from "@/components/ui/Reveal";

export async function TestimonialsSection() {
  const reviews = await getApprovedReviews();

  return (
    <section id="otzivi" className="scroll-mt-24 bg-charcoal-900/30 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Отзиви"
          title="Думите на нашите клиенти"
          description="Никой отзив не се публикува автоматично — всеки преминава през одобрение, за да остане витрината ни честна."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="grid gap-5 sm:grid-cols-2">
            {reviews.length === 0 ? (
              <p className="text-sm text-muted sm:col-span-2">
                Все още няма публикувани отзиви — бъдете първите, които ще споделят опита си.
              </p>
            ) : (
              reviews.map((review, i) => (
                <Reveal key={review.id} delay={i * 80}>
                  <TestimonialCard review={review} />
                </Reveal>
              ))
            )}
          </div>

          <Reveal>
            <ReviewForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
