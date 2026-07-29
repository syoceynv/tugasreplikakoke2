import Image from "next/image";

export default function ShopHero() {
  return (
    <div
      style={{
        display: "flex",
        height: "500px",
      }}
    >
      {/* Kiri */}
      <div
        style={{
          flex: 1,
          background: "#111",
          color: "white",
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          padding: "60px",
        }}
      >
        <h1
          style={{
            fontSize: "70px",
            marginBottom: "20px",
          }}
        >
          Campus & Commute
          <br />
          Backpacks
        </h1>

        <p
          style={{
            fontSize: "28px",
            lineHeight: 1.6,
            color: "#ddd",
          }}
        >
          Own your look and stay effortlessly organized with our
          wide range of durable, comfortable styles made for
          full schedules and daily commutes.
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
          src="/images.jpg"
          fill
          alt=""
          style={{
            objectFit: "cover",
          }}
        />
      </div>
    </div>
  );
}