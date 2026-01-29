import { useRef, useEffect } from "react";
import { getMedia } from "../utils/webrtc";

export default function VideoCall() {
  const videoRef = useRef();

  useEffect(() => {
    getMedia(true, true).then((stream) => {
      videoRef.current.srcObject = stream;
    });
  }, []);

  return <video ref={videoRef} autoPlay muted className="w-full" />;
}
