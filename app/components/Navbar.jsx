import Image from "next/image";

export default function Navbar() {
  return (
    <nav
       style={{
    height: "80px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "50px",
    background: "black",
    color: "white",
    fontWeight: "bold",
  }}
    >
      {/* Menu */}
      <div
  style={{
    display: "flex",
    gap: "45px",
    flex: 1,
    justifyContent: "center",
    fontWeight: "bold",
  }}
>
  <a href="/" style={{ color: "white", textDecoration: "none" }}>
    BACKPACKS & BAGS
  </a>

  <a href="/travel" style={{ color: "white", textDecoration: "none" }}>
    TRAVEL
  </a>

  <a href="/camp" style={{ color: "white", textDecoration: "none" }}>
    CAMP
  </a>

  <a href="/accessories" style={{ color: "white", textDecoration: "none" }}>
    ACCESSORIES
  </a>

  <a href="/featured" style={{ color: "white", textDecoration: "none" }}>
    FEATURED
  </a>

  <a href="/sale" style={{ color: "#d8c18a", textDecoration: "none" }}>
    SALE
  </a>

  <a href="/packfinder" style={{ color: "white", textDecoration: "none" }}>
    PACKFINDER
  </a>

  <a href="/explore" style={{ color: "white", textDecoration: "none" }}>
    EXPLORE
  </a>
</div>

      {/* Icon */}
      <div
        style={{
          width: "180px",
          display: "flex",
          justifyContent: "flex-end",
          gap: "20px",
          color: "white",
        }}
      >
      </div>
    </nav>
  );
}