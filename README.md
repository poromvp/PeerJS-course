# PeerJS Course

A compact, practice-first plan to learn PeerJS faster.

## Goal

Build confidence with browser peer-to-peer communication by creating small, focused exercises.

## What to learn first

1. **PeerJS basics**
   - What a `Peer` is
   - How IDs are created and shared
   - The difference between **DataConnection** and **MediaConnection**
2. **Connection lifecycle**
   - `open`, `connection`, `data`, `close`, `error`
3. **Real-time patterns**
   - Chat messages
   - Presence (join/leave)
   - Call start/end

## Practice roadmap

### Practice 1 — Minimal peer connection
- Create two browser tabs.
- Initialize PeerJS in each tab.
- Manually connect one peer to the other using peer ID.
- Confirm open/close events in the console.

### Practice 2 — Data channel chat
- Build a tiny text chat UI.
- Send/receive messages through `DataConnection`.
- Add timestamps and basic reconnect behavior.

### Practice 3 — Video call
- Request webcam/microphone with `getUserMedia`.
- Start a `MediaConnection` call between peers.
- Show local and remote streams on screen.

### Practice 4 — Room-style prototype
- Add a simple join flow (enter name + peer ID).
- Broadcast join/leave system messages.
- Handle disconnected peers gracefully.

## Fast-learning checklist

- [ ] I can explain PeerJS connection flow without notes.
- [ ] I can connect two peers and exchange messages.
- [ ] I can start and end a media call.
- [ ] I can debug common errors (invalid ID, closed peer, permission denied).
- [ ] I can rebuild a small chat+call demo from scratch.