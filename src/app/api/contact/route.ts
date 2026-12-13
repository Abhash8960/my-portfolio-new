import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { MessageModel } from "@/models/Message";

const MESSAGES_FILE = path.join(process.cwd(), "data", "messages.json");

interface LocalMessage {
  _id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

async function readLocalMessages(): Promise<LocalMessage[]> {
  try {
    const raw = await fs.readFile(MESSAGES_FILE, "utf-8");
    return JSON.parse(raw.replace(/^\uFEFF/, "")) as LocalMessage[];
  } catch {
    return [];
  }
}

async function writeLocalMessages(msgs: LocalMessage[]): Promise<void> {
  await fs.mkdir(path.dirname(MESSAGES_FILE), { recursive: true });
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(msgs, null, 2), "utf-8");
}

export async function POST(req: Request) {
  try {
    const { name, email, message } = (await req.json()) as {
      name?: string;
      email?: string;
      message?: string;
    };

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    if (process.env.MONGODB_URI) {
      try {
        await connectDB();
        const created = await MessageModel.create({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        });
        return NextResponse.json(created, { status: 201 });
      } catch (err) {
        console.error("MongoDB message save failed, using local:", err);
      }
    }

    const msgs = await readLocalMessages();
    const newMsg: LocalMessage = {
      _id: `msg-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };
    msgs.unshift(newMsg);
    await writeLocalMessages(msgs);
    return NextResponse.json(newMsg, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to send message" }, { status: 400 });
  }
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (process.env.MONGODB_URI) {
    try {
      await connectDB();
      const msgs = await MessageModel.find().sort({ createdAt: -1 }).lean();
      return NextResponse.json(msgs);
    } catch (err) {
      console.error("MongoDB messages read failed, using local:", err);
    }
  }

  const msgs = await readLocalMessages();
  return NextResponse.json(msgs);
}

export async function DELETE(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  if (process.env.MONGODB_URI) {
    try {
      await connectDB();
      await MessageModel.findByIdAndDelete(id);
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("MongoDB message delete failed, using local:", err);
    }
  }

  const msgs = await readLocalMessages();
  await writeLocalMessages(msgs.filter((m) => m._id !== id));
  return NextResponse.json({ ok: true });
}
