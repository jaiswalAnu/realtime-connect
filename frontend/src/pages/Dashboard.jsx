import { useState } from "react";
import Header from "../components/Header";
import ChatBox from "../components/ChatBox";
import VideoCall from "../components/VideoCall";
import AudioCall from "../components/AudioCall";

export default function Dashboard() {
  const [mode, setMode] = useState(null);

  return (
    <div>
      <Header
        startVideo={() => setMode("video")}
        startAudio={() => setMode("audio")}
        end={() => setMode(null)}
      />

      {mode === "video" && <VideoCall />}
      {mode === "audio" && <AudioCall />}

      <ChatBox />
    </div>
  );
}
