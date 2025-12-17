import { create } from 'zustand';


const countStore = create((set) => ({
    count: 0,
    inc: () => set((state) => ({ count: state.count + 1 })),
    dec: () => set((state) => ({ count: state.count > 0 ? state.count - 1 : state.count }))
}));

export default countStore