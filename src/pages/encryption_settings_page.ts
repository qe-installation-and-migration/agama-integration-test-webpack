import { type Page } from "puppeteer-core";

export class EncryptionSettingsPage {
  private readonly page: Page;

  private readonly encryptTheSystemCheckedCheckbox = () =>
    this.page.locator("::-p-aria(Encrypt the system[role='checkbox']):checked");

  private readonly encryptTheSystemNotCheckedCheckbox = () =>
    this.page.locator("::-p-aria(Encrypt the system[role='checkbox']):not(:checked)");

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
    await this.encryptTheSystemNotCheckedCheckbox().click();
    await this.encryptTheSystemCheckedCheckbox().wait();
  }

  async unmarkEncryptTheSystem() {
    await this.encryptTheSystemCheckedCheckbox().click();
    await this.encryptTheSystemNotCheckedCheckbox().wait();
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
