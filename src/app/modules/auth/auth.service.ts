import { StatusCodes } from "http-status-codes";
import { AppError } from "../../errorHelpers/AppError";
import { IUser } from "../user/user.interface";
import { User } from "../user/user.model";
import bcrypt from "bcryptjs";
import { createUserToken } from "../../utils/userToken";

export const AuthServices = {
  createUser: async (payload: IUser) => {
    const isUserExist = await User.findOne({ email: payload.email });

    if (isUserExist) {
      throw new AppError(StatusCodes.CONFLICT, "User already exists");
    }

    const user = await User.create(payload);

    return user;
  },

  credentialLogin: async (payload: Partial<IUser>) => {
    const user = await User.findOne({ email: payload.email }).select(
      "+password",
    );

    if (!user) {
      throw new AppError(StatusCodes.NOT_FOUND, "User not found");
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
      },
    };
  },
};
