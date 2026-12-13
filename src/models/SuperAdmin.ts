import mongoose, { Schema, type Model } from "mongoose";

export interface ISuperAdmin {
  username: string;
  passwordHash: string;
  role: "superadmin";
  createdAt: Date;
}

const SuperAdminSchema = new Schema<ISuperAdmin>(
  {
    username: { type: String, required: true, unique: true, default: "superadmin" },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["superadmin"], default: "superadmin" },
  },
  { timestamps: true }
);

export const SuperAdminModel: Model<ISuperAdmin> =
  mongoose.models.SuperAdmin ||
  mongoose.model<ISuperAdmin>("SuperAdmin", SuperAdminSchema);
