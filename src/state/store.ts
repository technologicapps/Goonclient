import { create } from "zustand";
import {
  MODS,
  type ModDefinition,
  type ModSetting,
  type PerformanceProfile,
} from "../data/mods";

export type Screen = "loading" | "menu";

interface ClientState {
  screen: Screen;
  clickGuiOpen: boolean;
  hudVisible: boolean;
  profile: PerformanceProfile;
  mods: ModDefinition[];

  setScreen: (screen: Screen) => void;
  toggleClickGui: () => void;
  setClickGui: (open: boolean) => void;
  toggleHud: () => void;
  setProfile: (profile: PerformanceProfile) => void;
  toggleMod: (id: string) => void;
  setModSetting: (
    modId: string,
    settingId: string,
    value: ModSetting["value"],
  ) => void;
}

export const useClient = create<ClientState>((set) => ({
  screen: "loading",
  clickGuiOpen: false,
  hudVisible: true,
  profile: "Balanced",
  mods: MODS,

  setScreen: (screen) => set({ screen }),
  toggleClickGui: () => set((s) => ({ clickGuiOpen: !s.clickGuiOpen })),
  setClickGui: (open) => set({ clickGuiOpen: open }),
  toggleHud: () => set((s) => ({ hudVisible: !s.hudVisible })),
  setProfile: (profile) => set({ profile }),

  toggleMod: (id) =>
    set((s) => ({
      mods: s.mods.map((m) =>
        m.id === id ? { ...m, enabled: !m.enabled } : m,
      ),
    })),

  setModSetting: (modId, settingId, value) =>
    set((s) => ({
      mods: s.mods.map((m) =>
        m.id === modId
          ? {
              ...m,
              settings: m.settings?.map((setting) =>
                setting.id === settingId ? { ...setting, value } : setting,
              ),
            }
          : m,
      ),
    })),
}));

/** Returns true if a module with the given id is currently enabled. */
export const isModEnabled = (mods: ModDefinition[], id: string): boolean =>
  mods.find((m) => m.id === id)?.enabled ?? false;
