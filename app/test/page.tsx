"use client";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";

let socket: any;

export default function SocketTestPage() {
  const [status, setStatus] = useState("接続待機中...");
  // サーバーから届いたメッセージを保存するステート
  const [receivedMsg, setReceivedMsg] = useState("");

  useEffect(() => {
    socket = io("http://172.20.10.3:3001", {
        transports: ["websocket", "polling"],
        forceNew: true
    });

    socket.on("connect", () => {
      setStatus("接続成功！ ✅");
    });

    // 【追加】サーバーからの「おうむ返し」を受け取る
    socket.on("server_echo", (data: string) => {
      console.log("サーバーから届いたよ:", data);
      setReceivedMsg(data); // 画面に表示するためにセット
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const sendMessage = () => {
    if (socket) {
      socket.emit("hello", "こんにちは！サーバーさん！");
      console.log("サーバーにメッセージを送ったよ");
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>Socket.io 通信テスト</h1>
      <p>ステータス: {status}</p>
      
      <button 
        onClick={sendMessage}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          backgroundColor: "#0070f3",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginBottom: "20px"
        }}
      >
        サーバーに挨拶を送る
      </button>

      {/* 【追加】サーバーからのメッセージを表示する場所 */}
      <div style={{ padding: "10px", backgroundColor: "#000000", borderRadius: "5px" }}>
        <strong>サーバーからの返事:</strong>
        <p>{receivedMsg || "まだ返事はありません"}</p>
      </div>
    </div>
  );
}