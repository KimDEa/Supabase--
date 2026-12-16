"use server";

import { pool } from "@/lib/db";
import { isValidMemberId } from "@/lib/members";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { resolve } from "path";
import { DatabaseError } from "pg";

function isDuplicateEmail(error: unknown): boolean {
  return error instanceof DatabaseError && error.code === "23505";
}

export async function createMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const email = String(formData.get("email") || "").trim();
  const name = String(formData.get("name") || "").trim();
  const password = String(formData.get("password") || "");
  const passwordConfirm = String(formData.get("passwordConfirm") || "");

  if (!email) {
    return "이메일을 입력하세요.";
  } else if (!name) {
    return "이름을 입력하세요.";
  } else if (!password) {
    return "비밀번호를 입력하세요.";
  } else if (password != passwordConfirm) {
    return "동일한 비밀번호를 입력하세요.";
  }

  try {
    await pool.query(
      "INSERT INTO public.members (email, name, password) VALUES ($1, $2, $3)",
      [email, name, password],
    );
  } catch (error) {
    if (isDuplicateEmail(error)) return "이미 가입된 이메일 입니다.";
    console.error(error);
    return "회원가입에 실패했습니다.";
  }

  revalidatePath("/members");
  redirect("/members");
}

export async function updateMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  const email = String(formData.get("email")).trim();
  const name = String(formData.get("name")).trim();

  if (!isValidMemberId(id)) return "잘못된 회원 번호입니다.";

  try {
    await pool.query(
      "UPDATE public.members SET email = $1, name = $2 WHERE id = $3",
      [email, name, id],
    );
    // TODO: 없는 번호나 잘못된 번호(/members/abc/edit)는 not-found 화면
  } catch (error) {
    if (isDuplicateEmail(error)) return "이미 사용중인 이메일 입니다.";
    console.error(error);
    return "회원정보 수정에 실패했습니다.";
  }

  revalidatePath("/members");
  redirect("/members");
}

export async function deleteMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));

  if (!isValidMemberId(id)) return "잘못된 회원 번호입니다.";
  try {
    const result = await pool.query(
      "DELETE FROM public.members WHERE id = $1",
      [id],
    );
    if (result.rowCount === 0) return "삭제할 회원이 없습니다.";
  } catch (error) {
    console.error(error);
    return "회원 삭제에 실패했습니다.";
  }
  revalidatePath("/members");
  revalidatePath(`/members/${id}`);
  redirect("/members");
}
