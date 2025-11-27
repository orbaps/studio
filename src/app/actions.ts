"use server";

import { enrollNewFace } from "@/ai/flows/enroll-new-face";
import { summarizeAccessLogs } from "@/ai/flows/summarize-access-logs";
import type { AccessLog, EnrolledUser } from "@/lib/types";
import { z } from "zod";

const enrollSchema = z.object({
  name: z.string().min(1, "Name is required."),
  photo: z.string().min(1, "Photo is required."),
});

export async function enrollUserAction(
  prevState: any,
  formData: FormData
): Promise<{ success: boolean; user?: EnrolledUser; error?: string }> {
  const validatedFields = enrollSchema.safeParse({
    name: formData.get("name"),
    photo: formData.get("photo"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      error: validatedFields.error.flatten().fieldErrors.name?.[0] || "Invalid input.",
    };
  }

  const { name, photo: photoDataUri } = validatedFields.data;

  try {
    // In a real application, you would store the returned encoding.
    // For this demo, we don't need it for recognition simulation.
    await enrollNewFace({ userName: name, photoDataUri });

    const newUser: EnrolledUser = {
      id: crypto.randomUUID(),
      name,
      enrolledAt: new Date().toISOString(),
    };
    return { success: true, user: newUser };
  } catch (e) {
    console.error(e);
    return { success: false, error: "AI service failed to enroll user." };
  }
}

export async function recognizeFaceAction(
  photoDataUri: string,
  enrolledUsers: EnrolledUser[]
): Promise<{ success: boolean; userName: string | null; error?: string }> {
  if (enrolledUsers.length === 0) {
    return { success: false, userName: null };
  }

  try {
    // We call the AI flow to simulate a processing step, even though we discard the result.
    // This makes the demo feel more realistic as it includes the AI latency.
    await enrollNewFace({ userName: "recognition_attempt", photoDataUri });
    
    // --- Recognition Simulation ---
    // In a real-world scenario, you would perform a vector search
    // to find the closest match for the new face encoding against
    // a database of stored encodings.
    // For this demo, we'll simulate a successful match with a random enrolled user.
    const matchedUser = enrolledUsers[Math.floor(Math.random() * enrolledUsers.length)];

    return { success: true, userName: matchedUser.name };

  } catch (e) {
    console.error(e);
    // If AI processing fails, deny access.
    return { success: false, userName: null, error: "Face processing failed." };
  }
}


export async function summarizeLogsAction(logs: AccessLog[]): Promise<{ summary?: string; error?: string }> {
  if (logs.length === 0) {
    return { summary: "No access logs to analyze." };
  }

  const logString = logs
    .map(
      (log) =>
        `${log.timestamp}: ${log.status} for ${
          log.userName || "Unknown"
        }`
    )
    .join("\n");

  try {
    const result = await summarizeAccessLogs({ accessLogs: logString });
    return { summary: result.summary };
  } catch (e) {
    console.error(e);
    return { error: "Failed to analyze logs with AI service." };
  }
}
