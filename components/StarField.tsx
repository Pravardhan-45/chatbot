"use client";

export default function StarField() {
  return (
    <>
      {/* Animated star layers */}
      <div className="stars-layer" />

      {/* Nebula glow blobs */}
      <div
        className="nebula-glow"
        style={{
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)",
          top: "-150px",
          right: "-150px",
        }}
      />
      <div
        className="nebula-glow"
        style={{
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.06) 0%, transparent 70%)",
          bottom: "50px",
          left: "-100px",
        }}
      />
      <div
        className="nebula-glow"
        style={{
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(245, 158, 11, 0.05) 0%, transparent 70%)",
          top: "40%",
          left: "30%",
        }}
      />
    </>
  );
}
