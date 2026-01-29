export default function Header({ startVideo, startAudio, share, end }) {
  return (
    <div className="flex justify-between bg-black text-white p-3">
      <h1>Realtime App</h1>
      <div className="space-x-3">
        <button onClick={startVideo}>📹</button>
        <button onClick={startAudio}>🎤</button>
        <button onClick={share}>🖥</button>
        <button onClick={end} className="text-red-500">❌</button>
      </div>
    </div>
  );
}
