import { type Page } from "puppeteer-core";

export class EncryptionSettingsPage {
  private readonly page: Page;

  private readonly encryptionModeButton = () =>
    this.page.locator('::-p-aria([name="Encryption"][role="button"])');

  private readonly encryptTheSystemOption = () =>
    this.page.locator(
      "::-p-aria(Enabled Encrypt the information, the password will be requested on each boot[role='option'])",
    );

  private readonly doNotEncryptTheSystemOption = () =>
    this.page.locator("::-p-aria(Disabled Keep the new file systems unencrypted[role='option'])");

  private readonly passwordInput = () => this.page.locator("#password");
  private readonly passwordConfirmationInput = () => this.page.locator("#passwordConfirmation");
  private readonly acceptButton = () => this.page.locator("button::-p-text(Accept)");

  constructor(page: Page) {
    this.page = page;
  }

  async markEncryptTheSystem() {
    await this.encryptionModeButton().click();
    await this.encryptTheSystemOption().click();
  }

  async unmarkEncryptTheSystem() {
    await this.encryptionModeButton().click();
    await this.doNotEncryptTheSystemOption().click();
  }

  async fillPassword(password: string) {
    await this.passwordInput().fill(password);
  }

  async fillPasswordConfirmation(password: string) {
    await this.passwordConfirmationInput().fill(password);
  }

  async accept() {
    await this.acceptButton().click();
  }
}
