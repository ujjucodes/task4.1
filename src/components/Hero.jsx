import React from "react";
import heroImage from "../assets/heroimage.jpg";

export default function Hero() {
  return (
    <div
      style={{
        height: "400px",
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        fontSize: "3rem",
        fontWeight: "bold"
      }}
    >
      Welcome to My React Learning Site
    </div>
  );
}
