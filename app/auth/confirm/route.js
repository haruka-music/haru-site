import { NextResponse } from "next/server";
import { createClient } from "../../../lib/supabase/server";

// 確認メールのリンクを受け取る
export async function GET(request) {
  const code = request.nextUrl.searchParams.get("code");

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(new URL("/signup/thanks", request.url));
    }
  }

  return NextResponse.redirect(new URL("/login", request.url));
}
