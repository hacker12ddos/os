import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import localforage from 'localforage';

localforage.config({
  name: 'SoeurOS',
  storeName: 'soeur_os_data',
});

const storage = {
  getItem: async (name: string): Promise<string | null> => {
    return (await localforage.getItem(name)) || null;
  },
  setItem: async (name: string, value: string): Promise<void> => {
    await localforage.setItem(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    await localforage.removeItem(name);
  },
};

export type Task = {
  id: string;
  title: string;
  category: 'Uni' | 'Boutique' | 'Home';
  completed: boolean;
  createdAt: number;
  assignee?: 'Maria' | 'Serine';
};

export type Habit = {
  id: string;
  title: string;
  streak: number;
  lastCompleted: number | null;
  icon: string;
  frequency: string[]; // e.g., ['Monday', 'Tuesday']
  completedDates: string[]; // Array of YYYY-MM-DD
};

export type Prayer = {
  id: string;
  name: 'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';
  completed: boolean;
  date: string; // YYYY-MM-DD
};

export type Note = {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
  tags: string[];
};

export type MoodEntry = {
  id: string;
  mood: 'Great' | 'Good' | 'Okay' | 'Bad' | 'Awful';
  note: string;
  date: string; // YYYY-MM-DD
  emoji?: string;
};

export type VisionBoardItem = {
  id: string;
  url: string;
  text: string;
};

interface AppState {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;

  habits: Habit[];
  addHabit: (habit: Omit<Habit, 'id' | 'streak' | 'lastCompleted' | 'completedDates'>) => void;
  toggleHabit: (id: string, date: string) => void;

  prayers: Prayer[];
  togglePrayer: (name: Prayer['name'], date: string) => void;
  dhikrCount: number;
  incrementDhikr: () => void;
  resetDhikr: () => void;

  notes: Note[];
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, note: Partial<Note>) => void;
  deleteNote: (id: string) => void;

  moods: MoodEntry[];
  addMood: (mood: Omit<MoodEntry, 'id'>) => void;

  visionBoard: VisionBoardItem[];
  addVisionItem: (item: Omit<VisionBoardItem, 'id'>) => void;
  updateVisionItem: (id: string, updates: Partial<VisionBoardItem>) => void;
  reorderVisionItems: (items: VisionBoardItem[]) => void;
  removeVisionItem: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      tasks: [],
      addTask: (task) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            { ...task, id: crypto.randomUUID(), createdAt: Date.now() },
          ],
        })),
      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),
      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),

      habits: [],
      addHabit: (habit) =>
        set((state) => ({
          habits: [
            ...state.habits,
            { ...habit, id: crypto.randomUUID(), streak: 0, lastCompleted: null, completedDates: [] },
          ],
        })),
      toggleHabit: (id, date) =>
        set((state) => {
          return {
            habits: state.habits.map((h) => {
              if (h.id === id) {
                const isCompleted = h.completedDates.includes(date);
                const newCompletedDates = isCompleted
                  ? h.completedDates.filter(d => d !== date)
                  : [...h.completedDates, date];
                
                // Simple streak logic for demo
                const newStreak = isCompleted ? Math.max(0, h.streak - 1) : h.streak + 1;
                
                return { ...h, completedDates: newCompletedDates, streak: newStreak, lastCompleted: Date.now() };
              }
              return h;
            }),
          };
        }),

      prayers: [],
      togglePrayer: (name, date) =>
        set((state) => {
          const existing = state.prayers.find((p) => p.name === name && p.date === date);
          if (existing) {
            return {
              prayers: state.prayers.map((p) =>
                p.id === existing.id ? { ...p, completed: !p.completed } : p
              ),
            };
          }
          return {
            prayers: [
              ...state.prayers,
              { id: crypto.randomUUID(), name, date, completed: true },
            ],
          };
        }),
      dhikrCount: 0,
      incrementDhikr: () => set((state) => ({ dhikrCount: state.dhikrCount + 1 })),
      resetDhikr: () => set({ dhikrCount: 0 }),

      notes: [],
      addNote: (note) =>
        set((state) => ({
          notes: [
            ...state.notes,
            { ...note, id: crypto.randomUUID(), createdAt: Date.now(), updatedAt: Date.now() },
          ],
        })),
      updateNote: (id, updated) =>
        set((state) => ({
          notes: state.notes.map((n) =>
            n.id === id ? { ...n, ...updated, updatedAt: Date.now() } : n
          ),
        })),
      deleteNote: (id) =>
        set((state) => ({
          notes: state.notes.filter((n) => n.id !== id),
        })),

      moods: [],
      addMood: (mood) =>
        set((state) => ({
          moods: [...state.moods, { ...mood, id: crypto.randomUUID() }],
        })),

      visionBoard: [
        { id: '1', url: 'https://picsum.photos/seed/vision1/400/400', text: 'Dream Home' },
        { id: '2', url: 'https://picsum.photos/seed/vision2/400/400', text: 'Paris 2027' },
        { id: '3', url: 'https://picsum.photos/seed/vision3/400/400', text: 'Graduation' },
        { id: '4', url: 'https://picsum.photos/seed/vision4/400/400', text: 'Peace' },
      ],
      addVisionItem: (item) =>
        set((state) => ({
          visionBoard: [...state.visionBoard, { ...item, id: crypto.randomUUID() }],
        })),
      updateVisionItem: (id, updates) =>
        set((state) => ({
          visionBoard: state.visionBoard.map((item) =>
            item.id === id ? { ...item, ...updates } : item
          ),
        })),
      reorderVisionItems: (items) =>
        set(() => ({
          visionBoard: items,
        })),
      removeVisionItem: (id) =>
        set((state) => ({
          visionBoard: state.visionBoard.filter((item) => item.id !== id),
        })),
    }),
    {
      name: 'soeur-os-storage',
      storage: createJSONStorage(() => storage),
    }
  )
);
