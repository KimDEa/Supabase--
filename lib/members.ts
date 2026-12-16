import { connection } from "next/server";
import { pool } from "@/lib/db";
import { Member } from "@/lib/types";

export async function getMembers(): Promise<Member[]> {
  await connection();
  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM public.members ORDER BY id DESC",
  );
  return result.rows;
}

export async function getMember(id: number): Promise<Member> {
  await connection();
  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM public.members WHERE id = $1",
    [id],
  );
  return result.rows[0];
}

// TODO: isVaildMemberId 함수 구현
export function isValidMemberId(id: number): boolean {
  return id >= 1 && id <= 2147483647 && Number.isInteger(id);
}
