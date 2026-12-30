import "./christmas.css";

const flakes = Array.from({ length: 50 });

const Christmas = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Snow */}
      <div className="snow">
        {flakes.map((_, i) => (
          <span
            key={i}
            className="snow__flake"
            style={{
              left: `${(i * 137.5) % 100}%`,
              animationDelay: `${-(i * 0.7) % 10}s`,
              animationDuration: `${9 + (i % 6)}s`,
              opacity: 0.5 + (i % 5) * 0.1,
              height: 6 + (i % 4) * 3,
              width: 6 + (i % 4) * 3,
            }}
          />
        ))}
      </div>

      {/* Lights */}
      <div className="lights">
        {[0, 0.8, 1.6, 2.4, 3.2, 4].map((delay) => (
          <span key={delay} style={{ animationDelay: `${delay}s` }} />
        ))}
      </div>

      {/* Wreath */}
      <div className="wreath">
        <span className="wreath__dot wreath__dot--one" />
        <span className="wreath__dot wreath__dot--two" />
        <span className="wreath__dot wreath__dot--three" />
        <span className="wreath__bow" />
      </div>

      {/* Christmas tree */}
      <div className="pine">
        <span className="pine__star">★</span>
        <span className="pine__trunk" />
      </div>
    </div>
  );
};

export default Christmas;