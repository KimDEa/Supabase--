// 게시글 형태로 객체 타입선언
export type Post = {
  id: number;
  title: string;
  content: string;
};

// TODO: DB로 전환
// 샘플 데이터
const posts: Post[] = [
  { id: 1, title: "첫번째 글", content: "첫번째 내용" },
  { id: 2, title: "두번째 글", content: "두번째 내용" },
];

// 전체 데이터 반환
export async function getPosts() {
  return posts;
}

// 특정 id의 데이터 반환
export async function getPost(id: number) {
  return posts.find((post) => post.id === id);
}
