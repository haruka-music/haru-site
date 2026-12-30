"use server";

import { createClient } from "../../lib/supabase/server";

// 登録の処理
export async function signup(prevState, formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (!password || password.length < 8) {
    return { message: "パスワードは8文字以上にしてください。" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${process.env.SITE_URL}/auth/confirm` },
  });

  if (error) {
    console.log("登録エラー:", error.code, error.message);
    return { message: "登録できませんでした。時間をおいて試してください。" };
  }

  return {
    message: "確認メールを送りました。メールのリンクを押してください。",
  };
}
