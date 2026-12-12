/* eslint-disable no-console */
import { envVars } from "../config/env";
import { IUser, UserRole, UserStatus } from "../modules/user/user.interface";
import { User } from "../modules/user/user.model";

export const seedSuperAdmin = async () => {
  try {
    const isSuperAdminExist = await User.findOne({ role: UserRole.ADMIN });

    if (isSuperAdminExist) {
      console.log("Admin already exists.");
      return null;
    }


    const superAdminInfo: IUser = {
      name: "Avijat Home Solution - Admin",
      email: envVars.ADMIN_EMAIL,
      password: envVars.ADMIN_PASSWORD,
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
      isDeleted: false,
    };

    await User.create(superAdminInfo);

    console.log("Admin seeded successfully.");
  } catch (error) {
    console.log(error);
  }
};
