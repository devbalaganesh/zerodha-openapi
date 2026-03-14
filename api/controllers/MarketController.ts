import { Controller, Get, Query, Route } from "tsoa";
import { CommandRouter } from "../../core/router/CommandRouter";

@Route("market")
export class MarketController extends Controller {

  @Get("ltp")
  public async getLtp(@Query() symbol: string) {
    return CommandRouter.handle("GET_LTP", { symbol });
  }
}