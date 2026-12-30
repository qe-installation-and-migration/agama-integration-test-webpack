import { it, page, waitUntilOverlaySettled } from "../lib/helpers";
import { StorageSettingsPage } from "../pages/storage_settings_page";
import { DasdPage } from "../pages/dasd_page";
import { OverviewPage } from "../pages/overview_page";
import { HeaderPage } from "../pages/header_page";

// dasdfmt writes the whole ECKD disk: it takes around five minutes for the
// 41 GiB DASD of the openQA s390x zVM jobs, so it gets twice that time
const DASD_FORMAT_TIMEOUT = 10 * 60 * 1000;

export function prepareDasdStorage() {
  it(
    "should prepare DASD storage",
    async function () {
      const storage = new StorageSettingsPage(page);
      const dasd = new DasdPage(page);
      const overview = new OverviewPage(page);
      const header = new HeaderPage(page);

      await overview.goToStorage();
      await storage.manageDasd();
      await dasd.selectDevice();
      await waitUntilOverlaySettled(() => dasd.activateDevice());

      await dasd.selectDeviceToFormat();
      await waitUntilOverlaySettled(() => dasd.formatNowDevice(), false, DASD_FORMAT_TIMEOUT);
      await header.goToInstallation();
    },
    DASD_FORMAT_TIMEOUT + 60_000,
  );
}
