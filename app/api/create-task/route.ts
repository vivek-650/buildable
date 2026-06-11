import { NextResponse } from "next/server";

import { inngest } from "@/inngest/client";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const taskId = typeof body.id === "string" && body.id.trim() ? body.id : "task_001";

    await inngest.send({
      name: "app/task.created",
      data: { id: taskId },
    });

    return NextResponse.json({ message: "Event sent", id: taskId });
  } catch (error) {
    console.error("Failed to send Inngest event:", error);
    return NextResponse.json({ error: "Failed to send event" }, { status: 500 });
  }
}