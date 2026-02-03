interface AnimatedBackgroundProps {
  children: React.ReactNode;
}

export default function AnimatedBackground({ children }: AnimatedBackgroundProps) {
  return (
    <div className="min-h-screen animated-gradient">
      {children}
    </div>
  );
}
