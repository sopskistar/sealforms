import { updateSubmissionStatus } from "@/lib/submissions";

type SubmissionRouteProps = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, { params }: SubmissionRouteProps) {
  const { id } = await params;
  const body = (await request.json()) as { status?: string };

  if (!body.status) {
    return Response.json({ error: "Missing status." }, { status: 400 });
  }

  const submission = await updateSubmissionStatus(id, body.status);

  if (!submission) {
    return Response.json({ error: "Submission not found." }, { status: 404 });
  }

  return Response.json({ submission });
}
