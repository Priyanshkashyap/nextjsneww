
export default async function Page() {

  await new Promise((res) => setTimeout(res, 5000));

  const res = await fetch(
    "http://localhost:3000/api",
    { cache: "no-store" }
  );

  const data = await res.json();

  return <div>{data.message}</div>;
}
