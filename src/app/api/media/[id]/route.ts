import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { MediaModel } from "@/models/Media";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    await connectDB();
    const media = await MediaModel.findById(id).lean();
    if (!media) {
      return new NextResponse("Not found", { status: 404 });
    }

    const raw = media.data as unknown as { buffer?: Uint8Array } | Buffer;
    const body = Buffer.isBuffer(raw)
      ? new Uint8Array(raw)
      : raw && typeof raw === "object" && "buffer" in raw && raw.buffer
        ? new Uint8Array(raw.buffer)
        : new Uint8Array(Buffer.from(raw as ArrayLike<number>));

    return new NextResponse(body, {
      headers: {
        "Content-Type": media.contentType || "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Error loading media", { status: 500 });
  }
}
