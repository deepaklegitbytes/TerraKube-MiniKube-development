import { CreatedToken, CreateTokenForm, UserToken } from "@/modules/user/types";
import { apiDelete, apiGet, apiPost } from "@/modules/api/apiWrapper";
import { ApiResponse } from "@/modules/api/types";

const apiJsonHeaders = { contentType: "application/vnd.api+json" };

async function listPersonalAccessTokens(): Promise<ApiResponse<UserToken[]>> {
  return await apiGet("/pat/v1", apiJsonHeaders);
}

async function deletePersonalAccessToken(tokenId: string) {
  return await apiDelete(`/pat/v1/${tokenId}`, apiJsonHeaders);
}
async function createPersonalAccessToken(values: CreateTokenForm): Promise<ApiResponse<CreatedToken>> {
  return await apiPost("/pat/v1", values, apiJsonHeaders);
}

const methods = {
  listPersonalAccessTokens,
  deletePersonalAccessToken,
  createPersonalAccessToken,
};

export default methods;
