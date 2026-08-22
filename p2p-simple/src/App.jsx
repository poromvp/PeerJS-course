import {Peer} from "peerjs";
import { useEffect } from "react";
import { usePeerStore } from "./store";
//const peer = new Peer();
//  peer.on("open", (id) =>{
//    console.log("My peer ID: ", id);
//  });

function App() {
  const [peerID, setPeerID] = usePeerStore()
  const peer = new Peer()
  useEffect(()=>{
    peer.on("open", (id)=>{
      setPeerID(id)
    })
    return ()=>{
      peer.destroy()
    }
  }, [setPeerID])

  const connectPeer = (targetPeerID)=>{
    const conn = peer.connect(targetPeerID);

  }
  return (
    <>
      <p>My Peer ID: {peerID}</p>
      <p>Peer id can ket noi: </p>
      
      <input type="text"/>
      <button onClick={connectPeer()}>Connect</button>      
    </>
  );
}

export default App
