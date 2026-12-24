import { create } from "zustand";
import api from "@/lib/api";
import type { Task, TaskValues } from "@/types";

type TaskStore = {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  fetchTasks: () => Promise<void>;
  createTask: (values: TaskValues) => Promise<Task>;
  updateTask: (id: string, values: TaskValues) => Promise<Task>;
  deleteTask: (id: string) => Promise<void>;
};

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  loading: false,
  error: null,
  fetchTasks: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.get<{ tasks: Task[] }>("/api/tasks");
      set({ tasks: data.tasks, loading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Could not load tasks",
        loading: false,
      });
      throw error;
    }
  },
  createTask: async (values) => {
    const { data } = await api.post<{ task: Task }>("/api/tasks", values);
    set((state) => ({ tasks: [data.task, ...state.tasks] }));
    return data.task;
  },
  updateTask: async (id, values) => {
    const { data } = await api.put<{ task: Task }>(`/api/tasks/${id}`, values);
    set((state) => ({
      tasks: state.tasks.map((task) => (task._id === id ? data.task : task)),
    }));
    return data.task;
  },
  deleteTask: async (id) => {
    await api.delete(`/api/tasks/${id}`);
    set((state) => ({ tasks: state.tasks.filter((task) => task._id !== id) }));
  },
}));
