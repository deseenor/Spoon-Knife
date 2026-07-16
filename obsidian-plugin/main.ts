import { Notice, Plugin } from "obsidian";

export default class SpoonKnifeSamplePlugin extends Plugin {
  async onload() {
    this.addCommand({
      id: "spoon-knife-hello",
      name: "Say hello",
      callback: () => {
        new Notice("Hello from the Spoon-Knife sample plugin!");
      },
    });
  }

  onunload() {}
}
