import { type Page } from "puppeteer-core";

export class StorageSettingsChangeDiskPage {
  private readonly page: Page;
  private readonly changeToButton = (diskNameAndSize: string) =>
    this.page.locator(`::-p-aria(Change to ${diskNameAndSize}[role='button'])`);

  public readonly diskTableSelector: string;

  constructor(page: Page) {
    this.page = page;

    this.diskTableSelector = 'div[aria-modal="true"] table[data-type="agama/expandable-selector"]';
  }

  async changeTo(diskNameAndSize: string) {
    await this.changeToButton(diskNameAndSize).click();
  }
}
