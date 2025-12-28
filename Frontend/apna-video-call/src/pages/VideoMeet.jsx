import React from "react";
import "../styles/videoComponent.css";

const server_Url = "http://localhost:8000";

var connection = {};

const peerConfigConnections = {
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
};

export default function VideoMeet() {
  return (
    <div>
      <h1>Video meet component</h1>
    </div>
  );
}
