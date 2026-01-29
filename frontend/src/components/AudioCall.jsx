import { useEffect } from "react";
import { getMedia } from "../utils/webrtc";

export default function AudioCall() {
  useEffect(() => {
    getMedia(false, true);
  }, []);

  return <p>🎤 Audio Call Started</p>;
}
