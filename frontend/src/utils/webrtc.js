export const getMedia = async (video, audio) => {
  return await navigator.mediaDevices.getUserMedia({
    video,
    audio,
  });
};
