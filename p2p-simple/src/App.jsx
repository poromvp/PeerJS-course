import Peer from "peerjs";


function App() {
  const peer = new Peer();
  peer.on("open", (id) =>{
    console.log("My peer ID: ", id);
  });
}

export default App
