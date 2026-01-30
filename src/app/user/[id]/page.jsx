import { notFound } from "next/navigation";

const users = {
  1: "user1",
  2: "user2",
  3: "user3",
  4: "user4",
  5: "user5",
};

export default function User({ params }) {
  // params.id приходит строкой из URL: /user/:id
  const user = users[params.id];

  if (user) {
    return <p>{user}</p>;
  }

  return notFound();
}
