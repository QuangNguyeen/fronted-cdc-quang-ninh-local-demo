import { create } from "zustand";

export type Source = {
    id: string;
    name: string;
    type: "pdf" | "doc" | "image";
    selected: boolean;
};

type State = {
    sources: Source[];
    toggleSource: (id: string) => void;
    selectAll: () => void;
    deselectAll: () => void;
    addSource: (source: Omit<Source, "selected">) => void;
};

export const useSourceStore = create<State>((set) => ({
    sources: [
        { id: "1", name: "Source-1.pdf", type: "pdf", selected: true },
        { id: "2", name: "Source-2.pdf", type: "pdf", selected: true },
        { id: "3", name: "Source-3.doc", type: "doc", selected: false },
        { id: "4", name: "Source-4.jpg", type: "image", selected: false },
    ],
    toggleSource: (id) =>
        set((state) => ({
            sources: state.sources.map((s) =>
                s.id === id ? { ...s, selected: !s.selected } : s
            ),
        })),
    selectAll: () =>
        set((state) => ({
            sources: state.sources.map((s) => ({ ...s, selected: true })),
        })),
    deselectAll: () =>
        set((state) => ({
            sources: state.sources.map((s) => ({ ...s, selected: false })),
        })),
    addSource: (source) =>
        set((state) => ({
            sources: [...state.sources, { ...source, selected: false }],
        })),
}));
