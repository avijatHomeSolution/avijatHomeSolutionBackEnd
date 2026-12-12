import { StatusCodes } from "http-status-codes";
import { AppError } from "../../errorHelpers/AppError";
import { IUser } from "../user/user.interface";
import { User } from "../user/user.model";





export const AuthServices = {
    createUser: async (payload: IUser) => {
        const isUserExist = await User.findOne({ email: payload.email});


        if (isUserExist) {
            throw new AppError(StatusCodes.CONFLICT, "User already exists");
        }

        const user = await User.create(payload);

        return user;
    }
}