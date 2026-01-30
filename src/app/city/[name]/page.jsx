export default function CityPage({ params }) {
  // params.name приходит из URL: /city/:name
  return (
    <main style={{ padding: 24, fontFamily: "system-ui, Arial" }}>
      <h1>Город</h1>
      <p>{params.name}</p>
    </main>
  );
}
