import AnimatedBackground from "@/components/AnimatedBackground";
import Logo from "@/components/Logo";

export default function Home() {
  return (
    <AnimatedBackground>
      <main className="min-h-screen flex flex-col items-center justify-center px-8">
        <div className="text-center">
          <Logo size="large" />
          <p className="mt-8 text-text/40 text-sm tracking-widest">
            RESEARCH & ANALYSIS
          </p>
        </div>
      </main>
      <footer className="fixed bottom-0 left-0 right-0 pb-8 text-center">
        <a
          href="mailto:contact@lumi.com"
          className="text-text/40 hover:text-text/60 transition-colors text-sm"
        >
          contact@lumi.com
        </a>
      </footer>
    </AnimatedBackground>
  );
}
