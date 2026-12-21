import { authorizeAdmin } from "@/lib/admin-auth";
import { leadCsv } from "@/lib/enquiry-export";
import { database } from "@/lib/enquiry-service";

export async function GET(request: Request) {
  const denied = authorizeAdmin(request);
  if (denied) return denied;

  const pages = leadCsv(database);
  const encoder = new TextEncoder();
  try {
    const first = await pages.next();
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        if (!first.done) controller.enqueue(encoder.encode(first.value));
      },
      async pull(controller) {
        const page = await pages.next();
        if (page.done) controller.close();
        else controller.enqueue(encoder.encode(page.value));
      },
      async cancel() { await pages.return(); },
    });
    const date = new Date().toISOString().slice(0, 10);
    return new Response(body, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="safari-crafters-leads-${date}.csv"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Leads could not be exported. Please retry from the inbox.", { status: 503 });
  }
}
