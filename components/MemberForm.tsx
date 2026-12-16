"use client";

import { useActionState } from "react";
import type { Member } from "@/lib/types";

type MemberFormProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
  member?: Member;
};

export default function MemberForm({ action, member }: MemberFormProps) {
  const [state, formAction, pending] = useActionState(action, "");

  return (
    <form action={formAction} className="member-form">
      {member && <input type="hidden" name="id" value={member.id} />}
      <label>
        이메일 <input name="email" required defaultValue={member?.email} />
      </label>
      <label>
        이름 <input name="name" required defaultValue={member?.name} />
      </label>
      {!member && (
        <>
          <label>
            비밀번호
            <input type="password" name="password" required />
          </label>
          <label>
            비밀번호 확인
            <input type="password" name="passwordConfirm" required />
          </label>
        </>
      )}
      <button type="submit" disabled={pending}>
        {pending ? "저장중..." : "저장"}
      </button>
      <p>{state}</p>
    </form>
  );
}
