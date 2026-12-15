import { StatusCodes } from "http-status-codes";
import { AppError } from "../../errorHelpers/AppError";
import { TRequest, TResponse } from "../../types/global";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { AuthServices } from "./auth.service";
import { envVars } from "../../config/env";
import { setAuthCookie } from "../../utils/setCookie";

export const AuthController = {
  createUser: catchAsync(async (req: TRequest, res: TResponse) => {
    const payload = req.body;

    const user = await AuthServices.createUser(payload);

    sendResponse(res, {
      statusCode: StatusCodes.CREATED,
      success: true,
      message: "Email verification code sent successfully",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
    });
  }),

  verifyUser: catchAsync(async (req: TRequest, res: TResponse) => {

     await AuthServices.verifyUser(req.body.email, req.body.otp);

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Email verified successfully!",
      data: null,
    });
  }),

  resendVerificationOtp: catchAsync(async (req: TRequest, res: TResponse) => {
    const { email } = req.body; 

    await AuthServices.resendVerificationOtp(email);

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "New verification code sent successfully",
      data: null,
    });
  }),

  credentialLogin: catchAsync(async (req: TRequest, res: TResponse) => {
    const payload = req.body;

    const { accessToken, refreshToken, user } =
      await AuthServices.credentialLogin(payload);

    setAuthCookie(res, { accessToken, refreshToken });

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
    const rawToken = (req.body.token ||
      req.headers.authorization ||
      req.cookies.token) as string | undefined;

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

  logout: catchAsync(async (req: TRequest, res: TResponse) => {
    res.clearCookie("accessToken", {
      httpOnly: true, // Safer from XSS
      secure: envVars.NODE_ENV === "production", // Only sends over HTTPS on production
      sameSite: "none",
    });

    res.clearCookie("refreshToken", {
      httpOnly: true, // Safer from XSS
      secure: envVars.NODE_ENV === "production", // Only sends over HTTPS on production
      sameSite: "none",
    });

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "User Logged Out Successfully",
      data: null,
    });
  }),
};
