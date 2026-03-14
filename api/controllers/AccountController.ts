import { Controller, Get, Route } from "tsoa";
import { CommandRouter } from "../../core/router/CommandRouter";

@Route("account")
export class AccountController extends Controller {

  /**
   * Get user profile information
   */
  @Get("profile")
  public async getProfile() {
    return CommandRouter.handle("GET_PROFILE");
  }

  /**
   * Get margin details
   */
  @Get("margins")
  public async getMargins() {
    return CommandRouter.handle("GET_MARGINS");
  }

  /**
   * Get user holdings
   */
  @Get("holdings")
  public async getHoldings() {
    return CommandRouter.handle("GET_HOLDINGS");
  }

  /**
   * Get current positions
   */
  @Get("positions")
  public async getPositions() {
    return CommandRouter.handle("GET_POSITIONS");
  }
}