import { type Page } from "puppeteer-core";

export class EncryptedDevice {
  private readonly page: Page;
  // investigate: aria cannot be used — input has no direct aria label; accessible name comes from
  // associated <label> element via 'for=' attribute, which Puppeteer's computed accessible name
  // doesn't reliably resolve. ID selector is more stable here.
  private readonly encryptionPasswordInput = () => this.page.locator("#luks-password");

  private readonly decryptButton = () => this.page.locator("::-p-aria(Decrypt[role='button'])");

  constructor(page: Page) {
    this.page = page;
  }

  async decrypt(password: string, timeout: number) {
    await this.encryptionPasswordInput().setTimeout(timeout).fill(password);
    await this.decryptButton().click();
  }
}
