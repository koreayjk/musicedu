import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/session";

/** Opens a diploma copy through a link that stops working after a minute. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const db = await requireAdmin();
  const { data } = await db.from("tutor_applications").select("proof_file_path").eq("id", (await params).id).maybeSingle();
  const { data: signed } = data?.proof_file_path
    ? await db.storage.from("proofs").createSignedUrl(data.proof_file_path, 60)
    : { data: null };
  if (!signed) return new NextResponse("파일을 찾을 수 없습니다.", { status: 404 });
  return NextResponse.redirect(signed.signedUrl, { headers: { "cache-control": "no-store", "referrer-policy": "no-referrer" } });
}
