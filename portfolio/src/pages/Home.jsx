import { Navbar } from "../components/Navbar"
import { HeroSection } from "../components/HeroSection"
import { StarBackground } from "../components/StarBackground"
import { ThemeToggle } from "../components/ThemeToggle"
import { AboutSection } from "../components/AboutSection"
import { SkillsSection } from "../components/SkillsSection"


export const Home = () => {
    return (
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
            <ThemeToggle />
            <StarBackground />
            <Navbar />

            <main>
                <HeroSection />
                <AboutSection />
                <SkillsSection />
            </main>
        </div>
    )
}