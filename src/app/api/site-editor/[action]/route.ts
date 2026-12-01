import { handleGet, handlePost } from "@/site-editor/handlers";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ action: string }> };

export async function GET(request: Request, { params }: Context) {
  return handleGet(request, (await params).action);
}

export async function POST(request: Request, { params }: Context) {
  return handlePost(request, (await params).action);
}
