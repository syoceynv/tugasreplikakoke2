import Image from "next/image";

export default function SaleHero() {
  return (
    <section
      style={{
        display: "flex",
        height: "520px",
      }}
    >
      {/* Kiri */}
      <div
        style={{
          flex: 1,
          background: "#1f1f1f",
          color: "white",
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          padding: "70px",
        }}
      >
        <h1
          style={{
            fontSize: "72px",
            marginBottom: "30px",
            fontWeight: "bold",
          }}
        >
          Sale Packs & Bags
        </h1>

        <p
          style={{
            fontSize: "28px",
            lineHeight: "1.6",
            maxWidth: "700px",
            color: "#ddd",
          }}
        >
          Find great deals on backpacks, luggage and outdoor essentials from
          past seasons. Shop sale colorways and gear before it's gone.
        </p>
      </div>

      {/* Kanan */}

      <div
        style={{
          flex: 1,
          position: "relative",
        }}
      >
        <Image
          src="/Osprey-PhotobyPhilippeLiezi-2_2.webp"
          fill
          alt="Sale"
          style={{
            objectFit: "cover",
          }}
        />
      </div>
    </section>
  );
}