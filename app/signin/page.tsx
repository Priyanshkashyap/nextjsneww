
export default async function Page() {
console.log("waiting 5 seconds");
await new Promise((res) => setTimeout(res, 5000));
console.log("finished waiting 5 seconds");
  const res = await fetch(
    "http://localhost:3000/api",
    { cache: "no-store" }
  );

  const data = await res.json();

  return (<div className="flex flex-col p-20 justify-center items-center">{data.message}</div>);}

