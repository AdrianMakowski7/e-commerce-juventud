import { create } from 'zustand';
import { PageContent } from '@/interfaces/content';
import { contentActions } from '@/lib/actions/contentActions';

interface ContentState {
  contents: PageContent[];
  isLoading: boolean;
  error: string | null;
  fetchContents: () => Promise<void>;
  getContentByPageId: (pageId: string) => PageContent | undefined;
}

export const useContentStore = create<ContentState>((set, get) => ({
  contents: [],
  isLoading: false,
  error: null,

  fetchContents: async () => {
    set({ isLoading: true, error: null });
    try {
      const contents = await contentActions.getAll();
      set({ contents, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Error al cargar contenidos', isLoading: false });
    }
  },

  getContentByPageId: (pageId: string) => {
    const { contents } = get();
    return contents.find((c) => c.pageId === pageId && c.isActive);
  },
}));
