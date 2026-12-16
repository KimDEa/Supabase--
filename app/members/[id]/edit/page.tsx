import MemberForm from "@/components/MemberForm";
import DeleteMemberForm from "@/components/DeleteMemberForm";
import { getMember } from "@/lib/members";
import { notFound } from "next/navigation";
import { updateMember } from "../../actions";
import { isValidMemberId } from "@/lib/members";

export default async function EditMemberPage({
  params,
}: PageProps<"/members/[id]/edit">) {
  const { id } = await params;
  const memberId = Number(id);

  if (!isValidMemberId(memberId)) notFound();
  const member = await getMember(Number(id));
  if (!member) notFound();

  return (
    <>
      <h1>회원정보 수정</h1>
      <MemberForm action={updateMember} member={member} />
      <h1>회원정보 삭제</h1>
      <DeleteMemberForm id={member.id} />
    </>
  );
}
