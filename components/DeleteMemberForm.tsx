"use client";

import { useActionState } from "react";
import { deleteMember } from "@/app/members/actions";

export default function DeleteMemberForm({ id }: { id: number }) {
  const [state, formAction, pending] = useActionState(deleteMember, "");
  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" disabled={pending}>
        {pending ? "삭제중..." : "삭제"}
      </button>
      <p>{state}</p>
    </form>
  );
}
