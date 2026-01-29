export default function ScreenShare() {
  const share = async () => {
    await navigator.mediaDevices.getDisplayMedia({ video: true });
  };

  return <button onClick={share}>Start Screen Share</button>;
}
