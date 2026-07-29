import Image from "next/image";

export default function LandingPage() {
  return (
    <section
      style={{
        display: "flex",
        width: "100%",
        height: "88vh",
      }}
    >
      {/* Left */}
      <div
        style={{
          width: "50%",
          background: "#17140f",
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "75%",
            textAlign: "center",
          }}
        >
          <p
            style={{
              letterSpacing: "14px",
              fontSize: "28px",
              fontWeight: 300,
              marginBottom: "35px",
            }}
          >
           STUDENT HUSTLE,
          </p>
        
          <h1
            style={{
              fontSize: "110px",
              fontWeight: 300,
              margin: 0,
              lineHeight: 1,
            }}
          >
            HANDLED.
          </h1>

          <p
            style={{
              marginTop: "55px",
              fontSize: "20px",
              lineHeight: "40px",
              color: "#f2f2f2",
            }}
          >
            Fresh term. Stacked credits. Let's go. Carry your day with
            campus backpacks designed to keep up. Balance organization,
            durability and comfort with smart features that keep essentials
            secure and within reach.
          </p>

          <a href="/shop">
  <button
    style={{
      marginTop: "40px",
      background: "white",
      color: "black",
      border: "none",
      padding: "20px 60px",
      fontWeight: "bold",
      cursor: "pointer",
    }}
  >
    SHOP CAMPUS</button>
  </a>

        </div>
      </div>

      {/* Right */}
      <div
        style={{
          width: "50%",
        }}
      >
        <Image
          src="/image.png"
          alt="Hero"
          width={900}
          height={900}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
    </section>
  );
}