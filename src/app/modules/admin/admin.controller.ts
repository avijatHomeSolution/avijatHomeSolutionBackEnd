import { StatusCodes } from "http-status-codes";
import { TRequest, TResponse } from "../../types/global";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { AdminServices } from "./admin.service";

export const AdminController = {
  adminLogin: catchAsync(async (req: TRequest, res: TResponse) => {
    const payload = req.body;

    const { accessToken, refreshToken, user } =
      await AdminServices.adminLogin(payload);

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Admin Logged in successfully",
      data: {
        user,
        accessToken,
        refreshToken,
      },
    });
  }),
};
