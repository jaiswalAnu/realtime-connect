export const chatSocket = (io, socket) => {
  socket.on("send-message", (data) => {
    io.emit("receive-message", data);
  });
};
