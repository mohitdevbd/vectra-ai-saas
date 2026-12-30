import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      workEmail?: string;
      company?: string;
      teamSize?: string;
    };

    if (!body.workEmail?.includes("@")) {
      return NextResponse.json({ error: "Please enter a valid work email address." }, { status: 400 });
    }

    return NextResponse.json({
      ok: true,
      workspaceId: `VF-${Math.floor(10000 + Math.random() * 90000)}`,
      message: "Interactive sandbox & technical demo link dispatched to your work email.",
    });
  } catch {
    return NextResponse.json({ error: "Failed to request demo." }, { status: 500 });
  }
}
