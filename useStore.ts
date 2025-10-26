import create from 'zustand';

interface State {
  token: string | null;
  setToken: (t: string | null) => void;
}

export const useStore = create<State>((set) => ({
  token: localStorage.getItem('token'),
  setToken: (t) => {
    if (t) localStorage.setItem('token', t);
    else localStorage.removeItem('token');
    set({ token: t });
  }
}));

export default useStore;
