import type { TRequest, TResponse } from "../../../shared/types/express.types";
import { asyncHandler } from "../../../shared/utils/asyncHandler";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { authService } from "./auth.service";

//Sign Up user
const signUpUser = asyncHandler(async (req: TRequest, res: TResponse) => {
  const result = await authService.createUserIntoDB(req.body);

  return sendResponse({
    res,
    status: 201,
    success: true,
    message: "User created successfully",
    data: result,
  });
});

export const authController = {
  signUpUser,
};
