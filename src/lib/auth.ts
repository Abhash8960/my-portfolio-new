import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/mongodb";
import { SuperAdminModel } from "@/models/SuperAdmin";

const JWT_SECRET = process.env.JWT_SECRET || "portfolio-dev-secret-change-me";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "abhashpandey8960@gmail.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Abhash@9091";
export const AUTH_COOKIE_NAME = "portfolio_admin_token";

async function ensureSingleSuperAdmin() {
  await connectDB();
  const existing = await SuperAdminModel.findOne({ role: "superadmin" });
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
  if (!existing) {
    await SuperAdminModel.create({
      username: ADMIN_EMAIL,
      passwordHash,
      role: "superadmin",
    });
  } else if (
    existing.username !== ADMIN_EMAIL ||
    !(await bcrypt.compare(ADMIN_PASSWORD, existing.passwordHash))
  ) {
    existing.username = ADMIN_EMAIL;
    existing.passwordHash = passwordHash;
    await existing.save();
  }
}

export async function verifyAdminCredentials(
  email: string,
  password: string
): Promise<boolean> {
  if (email.trim().toLowerCase() !== ADMIN_EMAIL.trim().toLowerCase()) {
    return false;
  }
  if (process.env.MONGODB_URI) {
    await ensureSingleSuperAdmin();
    const admin = await SuperAdminModel.findOne({ role: "superadmin" }).lean();
    if (!admin) return false;
    return bcrypt.compare(password, admin.passwordHash);
  }
  return password === ADMIN_PASSWORD;
}

export function signAdminToken(): string {
  return jwt.sign({ role: "superadmin", username: "superadmin" }, JWT_SECRET, {
    expiresIn: "7d",
  });
}

export function verifyAdminToken(token: string): boolean {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { role?: string };
    return decoded.role === "superadmin";
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return false;
  return verifyAdminToken(token);
}
