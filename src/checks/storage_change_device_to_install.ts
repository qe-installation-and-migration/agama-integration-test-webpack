import { it, page, getTextContent } from "../lib/helpers";
import { getElementInCell, getTextInCells } from "../lib/table";
import { HeaderPage } from "../pages/header_page";
import { OverviewPage } from "../pages/overview_page";
import { StorageSettingsChangeDiskPage } from "../pages/storage_settings_change_disk_page";
import { StorageSettingsPage } from "../pages/storage_settings_page";
import assert from "node:assert/strict";

export function changeDeviceToInstallTheSystem() {
  it("should change the device to install the system to one which fails to calculate a storage layout", async function () {
    const storage = new StorageSettingsPage(page);
    const storageSettingsChangeDisk = new StorageSettingsChangeDiskPage(page);
    const overview = new OverviewPage(page);
    const header = new HeaderPage(page);

    await overview.goToStorage();
    await storage.changeTheDeviceToInstallTheSystem();
    const disk = await getTextInCells(
      page,
      storageSettingsChangeDisk.diskTableSelector,
      "Size",
      "5 GiB",
      "Device",
    );
    (
      await getElementInCell(
        page,
        storageSettingsChangeDisk.diskTableSelector,
        "Size",
        "5 GiB",
        "input[type='radio']",
      )
    ).click();
    await storageSettingsChangeDisk.changeTo(`${disk} (5 GiB)`);
    await storage.ensureStorageSettingsPresent();
    assert.match(
      await getTextContent(storage.storageCalculationWarningText()),
      /The configuration cannot be applied/,
    );

    await storage.showStorageCalculationDetails();
    assert.deepEqual(
      await getTextContent(storage.failedStorageCalculationText()),
      'Applying the configuration implies allocating the boot partition and also "/" (at least 12.5 GiB) and "swap" (1 GiB - 2 GiB).',
    );
    await storage.closeStorageCalculationDetails();

    await storage.openConfigurationActions();
    page.setDefaultTimeout(40000);
    await storage.resetToDefault();
    await storage.ensureStorageSettingsPresent();
    await header.goToInstallation();
    // prefer explicit wait over hard delay.
    await overview.ensureSystemInformationPresent(120000);
  }, 150000);
}
