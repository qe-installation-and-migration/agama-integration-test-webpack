import { it, page } from "../lib/helpers";
import { HeaderPage } from "../pages/header_page";
import { OverviewPage } from "../pages/overview_page";
import { PlannedStorageChangesPage } from "../pages/planned_storage_changes_page";
import { StorageSettingsPage } from "../pages/storage_settings_page";

export function verifyDecryptDestructiveActions() {
  it("should display a list of destructive actions", async function () {
    await new OverviewPage(page).goToStorage();
    await new StorageSettingsPage(page).previewResult();
    const plannedChanges = new PlannedStorageChangesPage(page);
    await plannedChanges.ensureShown();
    for (const action of [
      "btrfs on /dev/system/lv",
      "logical volume lv",
      "swap on /dev/system/lv0",
      "logical volume lv0",
      "volume group system",
      "partition /dev/vda1",
      "partition /dev/vda2",
      "GPT",
    ]) {
      await plannedChanges.destructiveActionText(action).wait();
    }
    await plannedChanges.close();
    await new HeaderPage(page).goToInstallation();
  });
}
