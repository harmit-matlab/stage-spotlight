import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { Routes } from '@/constants/routes';

const HERO_IMAGE_URL =
  'https://picsum.photos/seed/hero-section/1920/1080';

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Image
        src={HERO_IMAGE_URL}
        alt="Stage performer under the spotlight"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-background/80" />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Where Every Performance Takes Center Stage
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
          From intimate venues to grand arenas, discover a performer who
          commands the stage and captivates every audience in the room.
        </p>
        <div className="mt-10">
          <Button asChild size="lg">
            <Link href={Routes.HOME}>Book a Show</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}