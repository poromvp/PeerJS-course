import {create} from 'zustand'
export const usePeerStore = create((set)=>({
    myPeerId: '',
    setMyPeerId:(id) => set({myPeerId: id})
}))

export const useLobbyStore = create((set) => ({
  role: null, // 'host' hoặc 'player'
  roomId: '', // Mã phòng do Host tạo ra
  players: [], // Danh sách người chơi trong phòng
  setRole: (role) => set({ role }),
  setRoomId: (id) => set({ roomId: id }),
  setPlayers: (players) => set({ players }),
}))