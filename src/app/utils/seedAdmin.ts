/* eslint-disable no-console */
import bcrypt from "bcryptjs";
import { envVars } from "../config/env";
import { IUser, UserRole, UserStatus } from "../modules/user/user.interface";
import { User } from "../modules/user/user.model";

export const seedSuperAdmin = async () => {
  try {
    const isSuperAdminExist = await User.findOne({ role: UserRole.ADMIN });

    if (isSuperAdminExist) {
      console.log("Super Admin already exists.");
      return null;
    }

    const hashPassword = await bcrypt.hash(
      process.env.SUPER_ADMIN_PASSWORD as string,
      parseInt(envVars.BCRYPT_SALT_ROUND as string),
    );

    const superAdminInfo: IUser = {
      name: "Avijat Home Solution - Super Admin",
      email: envVars.ADMIN_EMAIL,
      password: hashPassword,
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
      isDeleted: false,
    };

    await User.create(superAdminInfo);

    console.log("Super Admin seeded successfully.");
  } catch (error) {
    console.log(error);
  }
};
