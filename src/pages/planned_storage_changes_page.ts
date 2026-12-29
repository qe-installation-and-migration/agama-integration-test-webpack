import { type Page } from "puppeteer-core";

export class PlannedStorageChangesPage {
  private readonly page: Page;
  private readonly heading = () =>
    this.page.locator('::-p-aria([name="Planned storage changes"][role="heading"])');

  // two buttons are labelled Close: the one in the popup header and the one in its footer
  private readonly closeButton = () =>
    this.page.locator("div[role='dialog'] footer button::-p-text(Close)");

  public readonly destructiveActionText = (name: string) =>
    this.page.locator(`::-p-text(Delete ${name})`);

  constructor(page: Page) {
    this.page = page;
  }

  async ensureShown() {
    await this.heading().wait();
  }

  async close() {
    await this.closeButton().click();
  }
}
