import { notFound } from "next/navigation";

const prods = [
  {
    category: "catg1",
    name: "prod1",
    cost: 100,
  },
  {
    category: "catg1",
    name: "prod2",
    cost: 200,
  },
  {
    category: "catg2",
    name: "prod1",
    cost: 300,
  },
  {
    category: "catg2",
    name: "prod3",
    cost: 400,
  },
];

export default function ProdByCategoryAndName({ params }) {
  // params.slug и params.name приходят из URL: /prod/:slug/:name
  // В этом роуте мы считаем, что slug = category
  const category = params.slug;
  const name = params.name;

  const prod = prods.find(
    (item) => item.category === category && item.name === name
  );

  if (!prod) {
    return notFound();
  }

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, Arial" }}>
      <h1>{prod.name}</h1>
      <p>
        category: {prod.category}
        <br />
        cost: {prod.cost}
      </p>
    </main>
  );
}
