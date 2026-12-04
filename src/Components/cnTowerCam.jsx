import React from "react";

// The CN Tower and the Gardiner Expressway, live and silent, from the TorontoCNTowerLive YouTube channel.
// videoId is the channel's current live stream, looked up with the page (see getLiveVideoId).
export default function CnTowerCam({ videoId }) {
  return (
    <figure className="toronto-view">
      <iframe
        className="toronto-view-frame"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`}
        title="CN Tower live cam"
        loading="lazy"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
      <figcaption className="right-now-label">📹 CN Tower live, from TorontoCNTowerLive on YouTube</figcaption>
    </figure>
  );
}
