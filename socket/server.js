import { Server } from "socket.io";

const io = new Server(3001, {
  cors: { origin: "*" },
});

console.log("Socket server is running...");

io.on("connection", (socket) => {
  console.log("接続された:", socket.id);

  // クライアントから 'hello' という名前でデータが届いた時
  socket.on("hello", (data) => {
    console.log("サーバーが受信したデータ:", data);

    // 【ここがポイント！】
    // io.emit は、現在接続している「全員」にデータを送ります。
    // イベント名を 'server_echo' にして、メッセージを拡散します。
    io.emit("server_echo", `誰かが「${data}」と言ったよ！`);
  });

  socket.on("disconnect", () => {
    console.log("切断されました:", socket.id);
  });
});