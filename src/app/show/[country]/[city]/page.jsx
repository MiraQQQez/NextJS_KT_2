export default function ShowPage({ params }) {
  // params.country и params.city приходят из URL: /show/:country/:city
  return (
    <main style={{ padding: 24, fontFamily: "system-ui, Arial" }}>
      <h1>Show</h1>
      <p>
        Страна: {params.country}
        <br />
        Город: {params.city}
      </p>
    </main>
  );
}
