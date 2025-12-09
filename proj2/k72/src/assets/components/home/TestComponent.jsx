import React from "react";

function TestComponent() {
  return (
    <div className="h-full w-full">
      <video
        className="h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster="/Videos/83c745cf.mp4"
      >
        <source src="/Videos/83c745cf.mp4" type="video/mp4" />
      </video>
    </div>
  );
}

export default TestComponent;
