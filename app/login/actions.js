"use server";

import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";

export async function login(prevState, formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  const supabase = await createClient();
  //   Supabaseに、メールアドレスとパスワードの確認
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return {
      message: "ログインできませんでした。入力内容を確認してください。",
    };
  }

  redirect("/");
}
