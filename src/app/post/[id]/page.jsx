import { notFound } from "next/navigation";

const posts = [
  "post1",
  "post2",
  "post3",
  "post4",
  "post5",
];

export default function Post({ params }) {
  // params.id приходит строкой из URL: /post/:id
  const id = Number(params.id);

  if (!Number.isInteger(id) || id < 1) {
    return notFound();
  }

  const post = posts[id - 1];

  if (!post) {
    return notFound();
  }

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, Arial" }}>
      <h1>Пост #{id}</h1>
      <p>{post}</p>
    </main>
  );
}
