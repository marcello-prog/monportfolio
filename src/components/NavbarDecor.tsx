import { Flame } from "lucide-react";

export const NavbarDecor = () => (
  <div aria-hidden="true" className="nav-christmas">
    <div className="nav-lights">
      {Array.from({ length: 24 }).map((_, i) => (
        <span
          key={i}
          style={{
            left: `${(i / 23) * 100}%`,
            animationDelay: `${(i * 0.18) % 2.4}s`,
            color: i % 4 === 0 ? "#f6d365" : i % 4 === 1 ? "#ffe9b0" : "#e8b4b8",
          }}
        />
      ))}
    </div>
    <div className="nav-tree">
      <div className="nav-tree__branches" />
      <span className="nav-tree__star">★</span>
      <div className="nav-tree__flame">
        <Flame />
      </div>
      <div className="nav-tree__trunk" />
    </div>
  </div>
);

export default NavbarDecor;
