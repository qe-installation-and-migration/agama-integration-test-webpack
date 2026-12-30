import { it, page, waitUntilOverlaySettled } from "../lib/helpers";
import { OverviewPage } from "../pages/overview_page";
import { SystemPage } from "../pages/system_page";

export function setStaticHostname(hostname: string) {
  it("should allow setting static hostname", async function () {
    const overview = new OverviewPage(page);
    const systemPage = new SystemPage(page);

    await overview.goToSystem();
    await systemPage.selectStaticMode();
    await systemPage.fill(hostname);
    // accepting already takes us back to the installation overview
    await waitUntilOverlaySettled(() => systemPage.accept());
    await overview.ensureSystemInformationPresent();
  });
}

export function configureTimeSynchronizationServers(serverAddresses: string[]) {
  it("should allow to configure the NTP servers", async function () {
    const overview = new OverviewPage(page);
    const system = new SystemPage(page);

    await overview.goToSystem();
    await system.selectCustomMode();
    for (const server of serverAddresses) await system.addServerAddress(server);
    // accepting already takes us back to the installation overview
    await waitUntilOverlaySettled(() => system.accept());
    await overview.ensureSystemInformationPresent();
  });
}
