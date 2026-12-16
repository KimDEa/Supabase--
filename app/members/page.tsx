import Link from "next/link";
import { getMembers } from "@/lib/members";

export default async function memberPage() {
  const members = await getMembers();
  return (
    <div>
      <h1>회원 목록</h1>
      {members.length === 0 && <p>가입된 회원이 없습니다.</p>}
      <ul>
        {members.map((member) => (
          <li key={member.id}>
            <Link href={`/members/${member.id}`}>{member.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
