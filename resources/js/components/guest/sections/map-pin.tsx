export default function MapPin() {
    const pins = [
        { x: 32, y: 35, big: true, label: 'Pittsburgh' }, // Allegheny
        { x: 28, y: 25 },
        { x: 38, y: 42 },
        { x: 65, y: 28, big: true, label: 'Greensburg' }, // Westmoreland
        { x: 72, y: 38 },
        { x: 78, y: 25 },
        { x: 68, y: 80, big: true, label: 'Uniontown' }, // Fayette
        { x: 60, y: 70 },
        { x: 76, y: 72 },
        { x: 20, y: 72, big: true, label: 'Washington' }, // Washington
        { x: 28, y: 78 },
        { x: 14, y: 60 },
    ];
    return (
        <div
            className="relative mx-auto aspect-4/3 w-full max-w-160 overflow-hidden rounded-[2px] border border-[#050b14] bg-[#050b14] md:aspect-[1/1.02] md:max-w-none lg:h-full"
            aria-hidden="true"
        >
            {/* Grid */}
            <div
                className="absolute inset-0"
                style={{
                    background: `
        linear-gradient(
          0deg,
          transparent 24%,
          rgba(250,250,247,0.04) 25%,
          rgba(250,250,247,0.04) 26%,
          transparent 27%,
          transparent 74%,
          rgba(250,250,247,0.04) 75%,
          rgba(250,250,247,0.04) 76%,
          transparent 77%
        ),
        linear-gradient(
          90deg,
          transparent 24%,
          rgba(250,250,247,0.04) 25%,
          rgba(250,250,247,0.04) 26%,
          transparent 27%,
          transparent 74%,
          rgba(250,250,247,0.04) 75%,
          rgba(250,250,247,0.04) 76%,
          transparent 77%
        ),
        radial-gradient(
          circle at 30% 60%,
          rgba(24,184,216,0.15),
          transparent 50%
        )
      `,
                    backgroundSize: '50px 50px, 50px 50px, 100% 100%',
                }}
            />

            {/* Glow overlay */}
            <div
                className="absolute top-[20%] left-[20%] h-[60%] w-[60%]"
                style={{
                    background: `
        radial-gradient(
          ellipse at 70% 80%,
          rgba(24,184,216,0.12),
          transparent 50%
        ),
        radial-gradient(
          ellipse at 30% 40%,
          rgba(24,184,216,0.10),
          transparent 50%
        )
      `,
                }}
            />

            {/* Pins */}
            {pins.map((d, i) => (
                <div
                    key={i}
                    className={`bg-c1 absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${
                        d.big
                            ? 'h-3.5 w-3.5 shadow-[0_0_0_6px_rgba(24,184,216,0.2),0_0_0_12px_rgba(24,184,216,0.08)]'
                            : 'h-2 w-2 shadow-[0_0_0_4px_rgba(24,184,216,0.18)]'
                    } `}
                    style={{
                        left: `${d.x}%`,
                        top: `${d.y}%`,
                    }}
                >
                    {d.big && (
                        <span className="absolute top-1.5 left-4.5 rounded-[2px] bg-[#fafaf7] px-2 py-0.75 text-[11px] font-bold tracking-[0.08em] whitespace-nowrap text-[#050b14] uppercase">
                            {d.label}
                        </span>
                    )}
                </div>
            ))}
        </div>
    );
}
