const Equalizer = ({ barCount = 5, className = "" }: { barCount?: number; className?: string }) => {
  const animations = ["animate-eq-1", "animate-eq-2", "animate-eq-3", "animate-eq-4", "animate-eq-5"];

  return (
    <div className={`flex items-end gap-[3px] h-8 ${className}`}>
      {Array.from({ length: barCount }).map((_, i) => (
        <div
          key={i}
          className={`w-[3px] rounded-t-sm bg-gradient-to-t from-primary to-accent ${animations[i % animations.length]}`}
          style={{ animationDelay: `${i * 0.12}s` }}
        />
      ))}
    </div>
  );
};

export default Equalizer;
