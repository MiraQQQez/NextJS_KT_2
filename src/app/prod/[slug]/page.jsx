import { notFound } from "next/navigation";

const prods = [
  {
    id: 1,
    name: "prod1",
    cost: 100,
  },
  {
    id: 2,
    name: "prod2",
    cost: 200,
  },
  {
    id: 3,
    name: "prod3",
    cost: 300,
  },
];

export default function ProdById({ params }) {
  // params.slug приходит строкой из URL: /prod/:slug
  // В этом роуте мы считаем, что slug должен быть числом (id)
  const id = Number(params.slug);

  if (!Number.isInteger(id) || id < 1) {
    return notFound();
  }

  const prod = prods.find((item) => item.id === id);

  if (!prod) {
    return notFound();
  }

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, Arial" }}>
      <h1>{prod.name}</h1>
      <p>
        id: {prod.id}
        <br />
        cost: {prod.cost}
      </p>
    </main>
  );
}
