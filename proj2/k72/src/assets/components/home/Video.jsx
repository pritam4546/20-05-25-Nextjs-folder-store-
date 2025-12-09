import React from "react";

const Video = () => {
  return (
    <div className="h-full w-full">
      <video
        className="h-full w-screen object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster="/Videos/83c745cf.mp4"
      >
        <source src="/Videos/83c745cf.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default Video;
