import {create} from 'zustand'
export const usePeerStore = create((set)=>({
    myPeerId: '',
    setMyPeerId:(id) => set({myPeerId: id})
}))