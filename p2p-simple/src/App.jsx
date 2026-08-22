import {Peer} from "peerjs";
import { useEffect, useState, useRef } from "react";
//import { usePeerStore } from "./store";
//const peer = new Peer();
//  peer.on("open", (id) =>{
//    console.log("My peer ID: ", id);
//  });

function App() {
  const [peerID, setPeerID] = useState();
  const [targetId, setTargetId] = useState('');
  const peerInstance = useRef(null);

  useEffect(()=>{
    const peer = new Peer()
    peer.on("open", (id)=>{
      setPeerID(id)
    })

    peer.on('connection', (conn) => {
      conn.on('data', (data) => alert("Nhận được tin nhắn: " + data));
    });

    return ()=>{
      peer.destroy()
    }
  }, [setPeerID])

  const connectPeer = ()=>{
    if (!targetId || !peerInstance.current) {
      alert("Vui lòng nhập ID cần kết nối!");
      return;
    }

    const conn = peerInstance.current.connect(targetId);

    conn.on('open', ()=>{
      alert("Kết nối thành công tới: " + targetId);
      conn.send("Xin chào, tôi kết nối từ React!");
    })
  }
  return (
    <>
      <p>My Peer ID: {peerID}</p>
      <p>Peer id can ket noi: </p>
      
      <input 
        type="text" 
        value={targetId} 
        onChange={(e) => setTargetId(e.target.value)}
        placeholder="Nhập ID vào đây"
      />
      <button onClick={connectPeer}>Connect</button>      
    </>
  );
}

export default App
