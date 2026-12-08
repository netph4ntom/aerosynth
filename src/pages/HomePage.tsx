import { ActivityCard } from '@/components/home/ActivityCard';
import { FocusCard } from '@/components/home/FocusCard';
import { Hero } from '@/components/home/Hero';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import {
  ACTIVITY_SECTION_TITLE,
  CLASS_ACTIVITIES,
  FOCUS_AREAS,
  FOCUS_SECTION_TITLE,
  HERO_CONTENT,
  HISTORY_CONTENT,
} from '@/data/content';

export default function HomePage() {
  return (
    <>
      <Hero content={HERO_CONTENT} />

      <Container className="space-y-10 py-10 sm:space-y-12 sm:py-14">
        <Reveal>
          <section aria-label={HISTORY_CONTENT.title}>
            <SectionTitle title={HISTORY_CONTENT.title} className="mb-3 sm:mb-4" />
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {HISTORY_CONTENT.description}
            </p>
          </section>
        </Reveal>

        <section aria-label={FOCUS_SECTION_TITLE}>
          <Reveal>
            <SectionTitle title={FOCUS_SECTION_TITLE} className="mb-5" />
          </Reveal>
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
            {FOCUS_AREAS.map((item, index) => (
              <Reveal key={item.id} delayMs={index * 70}>
                <FocusCard item={item} className="h-full" />
              </Reveal>
            ))}
          </div>
        </section>

        <section aria-label={ACTIVITY_SECTION_TITLE}>
          <Reveal>
            <SectionTitle title={ACTIVITY_SECTION_TITLE} className="mb-5" />
          </Reveal>
          <div className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-3">
            {CLASS_ACTIVITIES.map((item, index) => (
              <Reveal key={item.id} delayMs={index * 90}>
                <ActivityCard item={item} className="h-full" />
              </Reveal>
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}
