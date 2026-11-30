import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Req,
  UseGuards
} from "@nestjs/common";
import { AuthGuard } from "../identity/auth.guard";
import { CustomLibraryDraftService } from "./custom-library-draft.service";

type AccountRequest = { accountId: string };

@Controller("families/:familyId/custom-libraries/drafts")
@UseGuards(AuthGuard)
export class CustomLibraryDraftController {
  constructor(private readonly drafts: CustomLibraryDraftService) {}

  @Post()
  create(@Req() req: AccountRequest, @Param("familyId") familyId: string, @Body() body: unknown) {
    return this.drafts.create(req.accountId, familyId, body);
  }

  @Get()
  list(@Req() req: AccountRequest, @Param("familyId") familyId: string) {
    return this.drafts.list(req.accountId, familyId);
  }

  @Get(":id")
  read(@Req() req: AccountRequest, @Param("familyId") familyId: string, @Param("id") id: string) {
    return this.drafts.read(req.accountId, familyId, id);
  }

  @Patch(":id")
  edit(
    @Req() req: AccountRequest,
    @Param("familyId") familyId: string,
    @Param("id") id: string,
    @Body() body: unknown
  ) {
    return this.drafts.edit(req.accountId, familyId, id, body);
  }

  @Delete(":id")
  @HttpCode(204)
  remove(
    @Req() req: AccountRequest,
    @Param("familyId") familyId: string,
    @Param("id") id: string,
    @Body() body: unknown
  ) {
    return this.drafts.remove(req.accountId, familyId, id, body);
  }
}
