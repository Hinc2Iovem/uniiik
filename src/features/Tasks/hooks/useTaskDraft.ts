import { create } from 'zustand';
import type { TaskDTO } from '../types/TaskTypes';


interface DraftState {
draft: TaskDTO;
setField: <K extends keyof TaskDTO>(key: K, value: TaskDTO[K]) => void;
reset: () => void;
}


const initial: TaskDTO = { title: '', description: '', status: undefined };


export const useTaskDraft = create<DraftState>((set) => ({
draft: initial,
setField: (key, value) => set((s) => ({ draft: { ...s.draft, [key]: value } })),
reset: () => set({ draft: initial }),
}));