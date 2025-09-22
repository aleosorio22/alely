import { HeroSection } from "@/components/hero-section"
import { TimelineSection } from "@/components/timeline-section"
import { GallerySection } from "@/components/gallery-section"
import { MusicSection } from "@/components/music-section"
import { QuizSection } from "@/components/quiz-section"
import { LettersSection } from "@/components/letters-section"
import { MagicalExtras } from "@/components/magical-extras"
import { FallingPetals } from "@/components/falling-petals"

export default function RomanticPage() {
  return (
    <main className="relative min-h-screen">
      <FallingPetals />
      <div className="relative z-10">
        <HeroSection />
        <MusicSection />
        <TimelineSection />
        <GallerySection />
        <QuizSection />
        <LettersSection />
        <MagicalExtras />
      </div>
    </main>
  )
}
