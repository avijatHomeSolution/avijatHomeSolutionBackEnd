import { StatusCodes } from "http-status-codes";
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
};
