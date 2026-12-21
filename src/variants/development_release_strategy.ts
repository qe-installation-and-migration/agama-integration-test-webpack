import {
  createAdministratorAccountReturningToOverview,
  editRootUserLoginMethodReturningToOverview,
} from "../checks/authentication";
import { ProductionReleaseStrategy } from "./production_release_strategy";

export class DevelopmentReleaseStrategy extends ProductionReleaseStrategy {
  createFirstUser(password: string) {
    createAdministratorAccountReturningToOverview(password);
  }

  editRootUser(password: string) {
    editRootUserLoginMethodReturningToOverview(password);
  }
}
