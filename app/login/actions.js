"use server";

import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";

export async function login(formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  const supabase = await createClient();
  //   Supabaseに、メールアドレスとパスワードの確認
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    // 失敗ならログイン画面、成功ならホームに移動します。
    redirect("/login?error=1");
  }

  redirect("/");
}
