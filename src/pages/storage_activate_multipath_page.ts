import { type Page } from "puppeteer-core";

export class StorageActivateMultipathPage {
  protected readonly page: Page;

  public readonly multipathText = () =>
    this.page.locator("::-p-text(The system seems to have multipath hardware)");

  // the aria query does not resolve the accessible name of this dialog's primary
  // action (openqa.suse.de/tests/26512588), so match the button by its label
  private readonly yesButton = () => this.page.locator('div[role="dialog"] button::-p-text(Yes)');

  constructor(page: Page) {
    this.page = page;
  }

  async yes() {
    // Activating the zFCP controllers probes the storage again and only then
    // asks about multipath, which on s390x takes longer than the 30s a click
    // waits for. Wait for the question before answering it.
    await this.multipathText()
      .setTimeout(2 * 60 * 1000)
      .wait();
    await this.yesButton().click();
  }
}
