import { StatusCodes } from "http-status-codes";
import { AppError } from "../../errorHelpers/AppError";
import { TRequest, TResponse } from "../../types/global";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { AuthServices } from "./auth.service";

export const AuthController = {
  createUser: catchAsync(async (req: TRequest, res: TResponse) => {
    const payload = req.body;

    const user = await AuthServices.createUser(payload);

    sendResponse(res, {
      statusCode: StatusCodes.CREATED,
      success: true,
      message: "Account created successfully",
      data: {
        _id: user._id,
        name: user.name,
      },
    });
  }),

  credentialLogin: catchAsync(async (req: TRequest, res: TResponse) => {
    const payload = req.body;

    const { accessToken, refreshToken, user } =
      await AuthServices.credentialLogin(payload);

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Logged in successfully",
      data: {
        user,
        accessToken,
        refreshToken,
      },
    });
  }),

  forgotPassword: catchAsync(async (req: TRequest, res: TResponse) => {
    const { email } = req.body;

    const resetLink = await AuthServices.forgotPassword(email);

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Password reset link sent successfully",
      data: resetLink,
    });
  }),

  resetPassword: catchAsync(async (req: TRequest, res: TResponse) => {
    const rawToken = (req.body.token || req.headers.authorization) as
      | string
      | undefined;

    if (!rawToken) {
      throw new AppError(StatusCodes.BAD_REQUEST, "Reset token is required!");
    }

    const token = rawToken.startsWith("Bearer ")
      ? rawToken.slice(7).trim()
      : rawToken.trim();
   

    await AuthServices.resetPassword(req.body, token);

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Password reset successfully",
      data: null,
    });
  }),
};
