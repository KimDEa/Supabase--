This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

- 파일 구조 및 기능

* @/members/actions.ts : createMember함수에서는 이메일, 이름, 비밀번호, 비밀번호 확인을 formData로 받아서 변수에 선언후 DB쿼리에서 NOT NULL로 만든 부분은 비어있으면 안내문구를 리턴값을 돌려주고 함수를 종료. try / catch문으로 쿼리를 써서 실제 db서버에 전달. 에러가 나면 안내문구 출력 리턴.
  함수의 마지막에는 /member url로 리다이렉트 시킨다.(회원가입 입력란 바로 전으로 이동)

* @/members/page.tsx : 회원목록 문구를 보이게 하고 회원데이터를 변수에 선언하고 length로 길이가 0이면
  가입된 회원이 없다는 안내문구 출력. 회원이 있으면 회원정보가 뜨고 그걸 누르면 관련 정보가 써있는 페이지로 이동시킨다.

* @/members/new/page.tsx : MemberForm에서 createMember를 실행시켜 이메일, 이름, 비밀번호, 비밀번호 확인을 입력후 저장을 누르면 DB에 데이터가 저장된다.
  - 이미 있는 이메일 주소 사용불가
  - 이메일 입력칸에 @를 하나이상 사용필수
  - 비밀번호, 비밀번호 확인에는 같은것을 입력해야함
  - 이메일, 이름, 비밀번호 모두 필수 입력

* @/members/[id]/edit : 예를 들어 회원 id가 7이라면 /7/edit로 접속을 하면 7번 회원의 회원정보를 볼수있다.(비밀번호는 나오지 않는다.)
  접속하기전에 DB쿼리에서 id는 고유의 숫자만 들어갈수 있지만 url에서 사용자가 id를 입력하는 부분은 컨트롤 할수 없기 때문에 따로 id부분을 검사하는
  부분은 isValidMemberId 함수를 쓴다. url에 id를 규칙에 맞게 입력하지 않거나 입력한 id가 DB에 존재하지 않으면 not found를 쓴다.
  회원 정보를 수정할때 기존회원과 같은 이메일로 변경할수 없다.(updateMember함수에서 구현)

* 회원삭제 : 삭제 폼은 components/DeleteMemberForm.tsx에 있다.(클라이언트 컴포넌트로 분리)
  처리중에 버튼이 비활성화되고 삭제에서 삭제중...으로 바뀐다. 삭제가 되면 /members url의 화면으로 리다이렉트 된다.
