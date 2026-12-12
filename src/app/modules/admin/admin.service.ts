import { createUserToken } from "../../utils/userToken";
import { StatusCodes } from "http-status-codes";
import { AppError } from "../../errorHelpers/AppError";
import { IUser, UserRole } from "../user/user.interface";
import { User } from "../user/user.model";
import bcrypt from "bcryptjs";

export const AdminServices = {
  adminLogin: async (payload: Partial<IUser>) => {
    const user = await User.findOne({ email: payload.email }).select(
      "+password",
    );

    if (!user) {
      throw new AppError(StatusCodes.NOT_FOUND, "User not found");
    }

    if (user.role !== UserRole.ADMIN) {
      throw new AppError(StatusCodes.FORBIDDEN, "Access denied. Admins only.");
    }

    const isPasswordMatched = await bcrypt.compare(
      payload.password as string,
      user.password as string,
    );

    if (!isPasswordMatched) {
      throw new AppError(
        StatusCodes.UNAUTHORIZED,
        "Email or password is incorrect",
      );
    }

    const { accessToken, refreshToken } = createUserToken(user);

    return {
      accessToken,
      refreshToken,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  },
};
