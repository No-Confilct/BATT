import { create } from "zustand";
import { persist } from "zustand/middleware";

interface PageState {
    pageNumber: number;
    sortType: string;
    moving: string;
    setPageNumber: (pageNumber: number) => void;
    setSortType: (sortType: string) => void;
    setMoving: (moving: string) => void;
    resetPageInfo: () => void;
};

export const usePageStore = create(
    persist<PageState>(
        (set) => ({
            pageNumber: 1,
            sortType: "rating_desc",
            moving: "o",
            setPageNumber: (pageNumber) => set({ pageNumber }),
            setSortType: (sortType) => set({ sortType }),
            setMoving: (moving) => set({ moving }),
            resetPageInfo: () => set({ pageNumber: 1, sortType: "rating_desc", moving: "o" }),
        }),
        {
            name: "page-info"
        },
    ),

);
