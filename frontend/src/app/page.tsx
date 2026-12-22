import Link from "next/link";

export default function HomePage() {
  return (
    <section>
      <h1>Exchange.</h1>

      <p>Explore cryptocurrency pairs, price charts, and order books.</p>

      <Link href="/stocks">Explore markets</Link>
    </section>
  );
}
