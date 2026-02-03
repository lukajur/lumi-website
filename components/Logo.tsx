interface LogoProps {
  size?: 'small' | 'large';
}

export default function Logo({ size = 'small' }: LogoProps) {
  const sizeClasses = size === 'large'
    ? 'text-7xl md:text-8xl tracking-[0.3em]'
    : 'text-2xl tracking-[0.2em]';

  return (
    <span className={`font-light text-text ${sizeClasses}`}>
      LUMI
    </span>
  );
}
