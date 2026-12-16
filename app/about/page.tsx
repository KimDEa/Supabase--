import Image from "next/image";

/**public/images/photo.png => /images/photo.png*/
// eager : 바로 로딩
// lazy : 스크롤 다운했을때 이미지 근처를 렌더링 할때 이미지 로딩

export default function AboutPage() {
  return (
    <>
      <p>소개</p>
      <Image
        src="/images/next.png"
        alt="Next.Js 사진"
        width={200}
        height={160}
        loading="eager"
      ></Image>
    </>
  );
}
