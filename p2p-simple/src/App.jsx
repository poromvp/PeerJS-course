import { Peer } from "peerjs";
import { useEffect, useState, useRef } from "react";
//import { usePeerStore } from "./store";
//const peer = new Peer();
//  peer.on("open", (id) =>{
//    console.log("My peer ID: ", id);
//  });

function App() {
  const [peerID, setPeerID] = useState('');
  const [targetId, setTargetId] = useState('');
  const [sendmsg, setSendmsg] = useState('');
  const [conn, setConn] = useState(null);
  const peerInstance = useRef(null);
  useEffect(() => {// dùng use effect để code trong nay chỉ chạy duy nhất 1 lần thôi
    const peer = new Peer()
    peerInstance.current = peer
    peer.on("open", (id) => { //xem id hiện tại
      console.log("id hien tai la", id)
      setPeerID(id)
    })

    peer.on('connection', (conn)=>{ // chờ kết nối
      conn.on('open', ()=>{ //kết nối
        alert("Đã kết nối")
      })
    })

    
    return () => { // huỷ kết nối
      peer.destroy();
    };
  }, []);
  
  conn.on("data", (data)=>{
    alert("đã nhận tin nhắn: " + data )
  })
  const connectPeer = () => { // kết nối đến đúng id chỉ định
    setConn(peerInstance.current.connect(targetId))

    conn.on('open', () => {
      alert("Kết nối thành công tới: " + targetId);
      conn.send("Xin chào, tôi kết nối từ !"+ peerID);
    })
  }

  function send_message(event){
    
      if(event.key === 'Enter'){
        conn.on('open', ()=>{
          conn.send(sendmsg);
        })
      }
    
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
      <input
        type="text"
        value={sendmsg}
        onChange={(e) => setSendmsg(e.target.value)}
        onKeyDown={send_message}
        placeholder="Nhập ID vào đây"
      />
      <button onClick={connectPeer}>Connect</button>
    </>
  );
}

export default App
