import { Peer } from "peerjs";
import { useEffect, useState, useRef } from "react";
import { useLobbyStore } from "./store";

/*

const [peerID, setPeerID] = useState('');
  const [targetId, setTargetId] = useState('');
  const [sendmsg, setSendmsg] = useState('');
  
  const peerInstance = useRef(null);
  const connInstance = useRef(null);

  useEffect(() => {
    const peer = new Peer();
    peerInstance.current = peer;
    
    peer.on("open", (id) => { 
      console.log("ID hiện tại là:", id);
      setPeerID(id);
    });

    // VAI TRÒ NGƯỜI NGHE: Khi có ai đó kết nối tới mình
    peer.on('connection', (incomingConn) => { 
      // 1. Cất đường truyền vào hộp useRef để lát nữa có thể nhắn lại
      connInstance.current = incomingConn;

      incomingConn.on('open', () => { 
        alert("Có người đã kết nối tới bạn!");
      });

      // 2. Lắng nghe tin nhắn từ họ
      incomingConn.on('data', (data) => {
        alert("Đã nhận tin nhắn: " + data);
      });
    });

    return () => { 
      peer.destroy();
    };
  }, []);
  
  // VAI TRÒ NGƯỜI GỌI: Khi mình chủ động kết nối tới ai đó
  const connectPeer = () => { 
    if (!targetId) return;
    // 1. Tạo kết nối và cất ngay vào hộp useRef
    const outgoingConn = peerInstance.current.connect(targetId);
    connInstance.current = outgoingConn;
    
    outgoingConn.on('open', () => {
      alert("Kết nối thành công tới: " + targetId);
      outgoingConn.send("Xin chào, tôi kết nối từ: " + peerID);
    });

    // 2. Lắng nghe tin nhắn họ gửi ngược lại cho mình
    outgoingConn.on('data', (data) => {
      alert("Đã nhận tin nhắn: " + data);
    });
  }
  function send_message(event) {
    if(event.key === 'Enter'){
      // Kiểm tra xem đã có đường truyền chưa
      if (connInstance.current) {
        // Gửi thẳng luôn, không cần on('open') nữa
        connInstance.current.send(sendmsg);
        setSendmsg(''); // Xoá chữ trong ô input cho gọn
      } else {
        alert("Chưa có kết nối nào!");
      }
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <p>My Peer ID: <strong>{peerID}</strong></p>
      
      <div>
        <p>Peer ID cần kết nối: </p>
        <input
          type="text"
          value={targetId}
          onChange={(e) => setTargetId(e.target.value)}
          placeholder="Nhập ID vào đây"
        />
        <button onClick={connectPeer}>Connect</button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <p>Gửi tin nhắn:</p>
        <input
          type="text"
          value={sendmsg}
          onChange={(e) => setSendmsg(e.target.value)}
          onKeyDown={send_message}
          placeholder="Gõ nội dung và nhấn Enter"
        />
      </div>
    </div>
  );

*/

function App() {
  

  return (
    <>
      <div style={{ padding: '20px' }}>
        <p>My Peer ID: <strong>{peerID}</strong></p>

        <div>
          <p>Peer ID cần kết nối: </p>
          <input
            type="text"
            value={targetId}
            onChange={(e) => setTargetId(e.target.value)}
            placeholder="Nhập ID vào đây"
          />
          <button onClick={connectPeer}>Connect</button>
        </div>

        <div style={{ marginTop: '20px' }}>
          <p>Gửi tin nhắn:</p>
          <input
            type="text"
            value={sendmsg}
            onChange={(e) => setSendmsg(e.target.value)}
            onKeyDown={send_message}
            placeholder="Gõ nội dung và nhấn Enter"
          />
        </div>
      </div>
    </>
  );
}

export default App;