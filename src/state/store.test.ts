import { beforeEach, describe, expect, it } from "vitest";
import { useClient, isModEnabled } from "./store";
import { MODS } from "../data/mods";

const reset = () =>
  useClient.setState({
    screen: "loading",
    clickGuiOpen: false,
    hudVisible: true,
    profile: "Balanced",
    mods: MODS.map((m) => ({ ...m })),
  });

describe("client store", () => {
  beforeEach(reset);

  it("starts on the loading screen", () => {
    expect(useClient.getState().screen).toBe("loading");
  });

  it("transitions to the menu", () => {
    useClient.getState().setScreen("menu");
    expect(useClient.getState().screen).toBe("menu");
  });

  it("toggles the ClickGUI", () => {
    expect(useClient.getState().clickGuiOpen).toBe(false);
    useClient.getState().toggleClickGui();
    expect(useClient.getState().clickGuiOpen).toBe(true);
  });

  it("toggles a module on and off", () => {
    const id = "fullbright";
    expect(isModEnabled(useClient.getState().mods, id)).toBe(false);
    useClient.getState().toggleMod(id);
    expect(isModEnabled(useClient.getState().mods, id)).toBe(true);
    useClient.getState().toggleMod(id);
    expect(isModEnabled(useClient.getState().mods, id)).toBe(false);
  });

  it("updates a module setting value", () => {
    useClient.getState().setModSetting("zoom", "level", 8);
    const zoom = useClient.getState().mods.find((m) => m.id === "zoom");
    const level = zoom?.settings?.find((s) => s.id === "level");
    expect(level?.value).toBe(8);
  });

  it("changes the performance profile", () => {
    useClient.getState().setProfile("Maximum FPS");
    expect(useClient.getState().profile).toBe("Maximum FPS");
  });
});
