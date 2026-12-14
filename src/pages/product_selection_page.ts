import { type Page } from "puppeteer-core";
import { type GConstructor } from "../lib/helpers";

export class ProductSelectionPage {
  protected readonly page: Page;
  protected readonly productText = (name: string) => this.page.locator(`::-p-text(${name})`);
  protected readonly productId = (id: string) =>
    this.page.locator("input#" + id.replaceAll(".", "\\."));

  protected readonly selectButton = () => this.page.locator("button[form='productSelectionForm']");
  protected readonly selectButtonWithProductAndVersion = (
    mode: string,
    version: string,
    suffix: string = "",
    productId?: string,
  ) => {
    const sap = productId === "SLES_SAP" ? " for SAP applications" : "";
    return this.page.locator(
      `::-p-aria(Select ${mode} SUSE Linux Enterprise Server${sap} ${version}${suffix}[role='button'])`,
    );
  };

  constructor(page: Page) {
    this.page = page;
  }

  async choose(id: string) {
    (await this.productId(id).waitHandle()).scrollIntoView();
    await this.productId(id).click();
  }

  async select(mode: string = "", version: string = "", productId?: string) {
    const candidates = [
      this.selectButton().waitHandle(),
      this.selectButtonWithProductAndVersion(mode, version).waitHandle(),
      this.selectButtonWithProductAndVersion(mode, version, " Alpha").waitHandle(),
    ];
    if (productId) {
      candidates.push(
        this.selectButtonWithProductAndVersion(mode, version, "", productId).waitHandle(),
        this.selectButtonWithProductAndVersion(mode, version, " Alpha", productId).waitHandle(),
      );
    }
    const button = await Promise.any(candidates);
    await button.click();
  }

  async selectByName(name: string) {
    await this.choose(name);
    await this.selectButton().click();
  }
}

function LicenseAcceptable<TBase extends GConstructor<ProductSelectionPage>>(Base: TBase) {
  return class extends Base {
    private readonly licenseAcceptanceCheckbox = () =>
      this.page.locator("::-p-text(I have read and)");

    private readonly licenseOpenButton = () => this.page.locator("::-p-text(license)");
    private readonly licenseCloseButton = () => this.page.locator("::-p-text(Close)");
    private readonly licenseText = () => this.page.locator("::-p-text(End User License Agreement)");

    async acceptLicense() {
      await this.licenseAcceptanceCheckbox().click();
    }

    async openLicense() {
      await this.licenseOpenButton().click();
    }

    async verifyLicense() {
      await this.licenseText().wait();
    }

    async closeLicense() {
      await this.licenseCloseButton().click();
    }

    async acceptProductLicense() {
      await this.acceptLicense();
    }
  };
}

function ModeSelectable<TBase extends GConstructor<ProductSelectionPage>>(Base: TBase) {
  return class extends Base {
    protected readonly productModeButton = (productMode: string) =>
      this.page.locator(`::-p-aria([name="${productMode}"])`);

    async selectMode(productMode: string) {
      await this.productModeButton(productMode).click();
    }
  };
}

export class ProductSelectionWithLicensePage extends LicenseAcceptable(ProductSelectionPage) {}
export class ProductSelectionWithLicenseAndModePage extends ModeSelectable(
  LicenseAcceptable(ProductSelectionPage),
) {}
