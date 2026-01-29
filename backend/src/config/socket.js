import { chatSocket } from "../sockets/chat.socket.js";
import { webrtcSocket } from "../sockets/webrtc.socket.js";

export const initSocket = (io) => {
  io.on("connection", (socket) => {
    console.log("🟢 Socket connected:", socket.id);

    chatSocket(io, socket);
    webrtcSocket(io, socket);

    socket.on("disconnect", () => {
      console.log("🔴 Socket disconnected:", socket.id);
    });
  });
};
