import { type Page } from "puppeteer-core";

export class StorageSettingsPage {
  private readonly page: Page;

  private readonly addMoreDevicesButton = () =>
    this.page.locator("::-p-aria(Add more devices[role='button'])");

  private readonly installationDevicesCaption = () =>
    this.page.locator("::-p-text(Devices of the installation)");

  private readonly editEncryptionButton = () =>
    this.page.locator("a[href='#/storage/encryption/edit']");

  public readonly encryptionIsEnabledText = () =>
    this.page.locator("::-p-text(Encryption: enabled)");

  public readonly encryptionIsDisabledText = () =>
    this.page.locator("::-p-text(Encryption: disabled)");

  private readonly manageDasdLink = () =>
    this.page.locator("::-p-aria(Manage DASD devices[role='link'])");

  private readonly ActivateZfcpLink = () =>
    this.page.locator("::-p-aria(Activate zFCP disks[role='link'])");

  private readonly addLvmVolumeMenuitem = () =>
    this.page.locator(
      "::-p-aria(Add LVM volume group Define a new LVM on top of one or several disks[role='menuitem'])",
    );

  // the accessible name holds the device name, which the test does not know: match its prefix
  private readonly deviceActionsButton = () =>
    this.page.locator('tbody tr:first-child button[aria-label^="Actions for "]');

  private readonly deviceDetailsMenuitem = () =>
    this.page.locator("::-p-aria(Details Customize how the disk will be used[role='menuitem'])");

  private readonly changeTargetDiskMenuitem = () =>
    this.page.locator(
      "::-p-aria(Change target disk Choose a different device to install the system[role='menuitem'])",
    );

  private readonly partitionActionsButton = (path: string) =>
    this.page.locator(`::-p-aria([name="Actions for ${path}"][role="button"])`);

  private readonly editPartitionMenuitem = () =>
    this.page.locator("::-p-aria(Edit[role='menuitem'])");

  private readonly configurationActionsButton = () =>
    this.page.locator("::-p-aria(Actions for this configuration[role='button'])");

  public readonly storageCalculationWarningText = () =>
    this.page.locator("::-p-text(The configuration cannot be applied)");

  private readonly showStorageCalculationDetailsButton = () =>
    this.page.locator(
      "::-p-aria(Show details about the failed storage calculation.[role='button'])",
    );

  public readonly failedStorageCalculationText = () => this.page.locator("div[role='dialog'] p");

  private readonly closeDialogButton = () => this.page.locator("::-p-aria(Close[role='button'])");

  private readonly resetToDefaultsMenuitem = () =>
    this.page.locator(
      "::-p-aria(Reset to defaults Start from scratch with the default configuration[role='menuitem'])",
    );

  private readonly notConfiguredYetButton = () =>
    this.page.locator("::-p-aria(Not configured yet[role='button'])");

  private readonly useTheDiskWithoutPartitionsMenuitem = () =>
    this.page.locator(
      "::-p-aria(Use the disk without partitions Format the whole device or mount an existing file system[role='menuitem'])",
    );

  private readonly bootOptionsTab = () => this.page.locator("::-p-aria(Boot options[role='tab'])");
  private readonly changeBootOptionsButton = () =>
    this.page.locator("a[href='#/storage/boot-device/edit']");

  private readonly addDeviceMenuitem = () =>
    this.page.locator("::-p-aria(Add device menu[role='menuitem'])");

  private readonly previewResultButton = () =>
    this.page.locator('::-p-aria([name="Preview result…"][role="button"])');

  constructor(page: Page) {
    this.page = page;
  }

  async ensureStorageSettingsPresent() {
    await this.installationDevicesCaption().wait();
  }

  async changeTheDeviceToInstallTheSystem() {
    await this.deviceActionsButton().click();
    await this.changeTargetDiskMenuitem().click();
  }

  async showStorageCalculationDetails() {
    await this.showStorageCalculationDetailsButton().click();
  }

  async closeStorageCalculationDetails() {
    await this.closeDialogButton().click();
  }

  async addMoreDevices() {
    await this.addMoreDevicesButton().click();
  }

  async previewResult() {
    await this.previewResultButton().click();
  }

  async editEncryption() {
    await this.editEncryptionButton().click();
  }

  async manageDasd() {
    await this.manageDasdLink().click();
  }

  async activateZfcpDisks() {
    await this.ActivateZfcpLink().click();
  }

  async addLvmVolumeGroup() {
    await this.addLvmVolumeMenuitem().click();
  }

  async waitForElement(element, timeout) {
    await this.page.locator(element).setTimeout(timeout).wait();
  }

  async showDeviceDetails() {
    await this.deviceActionsButton().click();
    await this.deviceDetailsMenuitem().click();
  }

  async editPartition(path: string) {
    await this.partitionActionsButton(path).click();
    await this.editPartitionMenuitem().click();
  }

  async openConfigurationActions() {
    await this.configurationActionsButton().click();
  }

  async resetToDefault(timeout: number = 30 * 1000) {
    await this.resetToDefaultsMenuitem().setTimeout(timeout).click();
  }

  async selectAnotherDisk() {
    await this.addDeviceMenuitem().click();
  }

  async selectDiskNotConfiguredYet() {
    await this.notConfiguredYetButton().click();
  }

  async useTheDiskWithoutPartitions() {
    await this.useTheDiskWithoutPartitionsMenuitem().click();
  }

  async selectBootOptions() {
    await this.bootOptionsTab().click();
  }

  async changeBootOptions() {
    await this.changeBootOptionsButton().click();
  }
}
