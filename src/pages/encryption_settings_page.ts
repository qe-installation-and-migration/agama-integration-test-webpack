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

  // investigate: aria cannot be used — inputs have no direct aria labels; accessible names come from
  // associated <label> elements via 'for=' attribute. Even 'input::-p-aria(...)' syntax doesn't
  // reliably resolve this relationship. ID selectors are more stable.
  private readonly passwordInput = () => this.page.locator("#password");

  // investigate: aria cannot be used — same reason as passwordInput
  private readonly passwordConfirmationInput = () => this.page.locator("#passwordConfirmation");

  private readonly acceptButton = () => this.page.locator("::-p-aria(Accept[role='button'])");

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
