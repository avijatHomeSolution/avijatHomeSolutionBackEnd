import bcrypt from "bcryptjs";
import { StatusCodes } from "http-status-codes";
import jwt, { JwtPayload } from "jsonwebtoken";
import { envVars } from "../../config/env";
import { AppError } from "../../errorHelpers/AppError";
import { sendEmail } from "../../utils/sendEmail";
import { createUserToken } from "../../utils/userToken";
import { IUser, UserRole, UserStatus } from "../user/user.interface";
import { User } from "../user/user.model";
import { forgotPasswordTemplate } from "../../utils/template/forgotPassword";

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

    if (user.role !== UserRole.USER) {
      throw new AppError(
        StatusCodes.FORBIDDEN,
        "Please use the admin login portal.",
      );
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
      user,
    };
  },

  forgotPassword: async (email: string) => {
    const isUserExist = await User.findOne({ email });

    if (!isUserExist) {
      throw new AppError(StatusCodes.NOT_FOUND, "User not found");
    }

    if (isUserExist.status === UserStatus.PENDING) {
      throw new AppError(
        StatusCodes.BAD_REQUEST,
        "You are not verified user. Please verified your email first",
      );
    }

    // check if user is InActive or Blocked
    if (isUserExist.status === UserStatus.BLOCKED) {
      throw new AppError(
        StatusCodes.FORBIDDEN,
        `Your account is currently ${isUserExist.status}, please contact our support team.`,
      );
    }

    // check if user  Deleted
    if (isUserExist.isDeleted) {
      throw new AppError(StatusCodes.FORBIDDEN, "User is deleted.");
    }

    const jwtPayload = {
      userId: isUserExist._id,
      email: isUserExist.email,
      role: isUserExist.role,
    };

    const resetToken = jwt.sign(jwtPayload, envVars.JWT.JWT_ACCESS_SECRET, {
      expiresIn: "15m",
    });

    const frontendUrl =
      envVars.NODE_ENV === "production"
        ? envVars.FRONTEND_URL
        : envVars.LOCAL_FRONTEND_URL;

    const resetUILink = `${frontendUrl}/auth/reset-password?id=${isUserExist._id}&token=${resetToken}`;

    isUserExist.isPasswordResetTokenUsed = false;

    const html = forgotPasswordTemplate({
      name: isUserExist.name,
      resetToken: resetToken,
      resetUILink: resetUILink,
    });

    sendEmail({
      to: isUserExist.email,
      subject: "Forgot Password - Reset Your Password",
      templateData: html,
    });

    await isUserExist.save();
  },

  resetPassword: async (
    payload: { id: string; password: string },
    token: string,
  ) => {
    const decoded = jwt.verify(
      token,
      envVars.JWT.JWT_ACCESS_SECRET as string,
    ) as JwtPayload;


    if (
      payload.id !==
      (decoded.userId as string)
    ) {
      throw new AppError(StatusCodes.FORBIDDEN, "You are forbidden!");
    }

    const user = await User.findById(decoded.userId || payload.id)


    if (!user) {
      throw new AppError(StatusCodes.NOT_FOUND, "This user is not found !");
    }


    if (user?.isDeleted) {
      throw new AppError(StatusCodes.FORBIDDEN, "This user is deleted !");
    }


    if (user?.status === "blocked") {
      throw new AppError(StatusCodes.FORBIDDEN, "This user is blocked ! !");
    }

    const newHashedPassword = await bcrypt.hash(
      payload.password,
      Number(envVars.BCRYPT_SALT_ROUND),
    );

    await User.findByIdAndUpdate(user._id, {
      password: newHashedPassword,
      needsPasswordChange: false,
      passwordChangedAt: new Date(),
    });
  },
};
