import Link from "next/link";
import "@/styles/home.css";

export default function NotFoundPage() {
  return (
    <main className="construction-home">
      <section>
        <div className="container sec-head center">
          <h2>Page not found</h2>
          <Link className="btn btn-primary" href="/">Back to Jay-Khar Construction</Link>
        </div>
      </section>
    </main>
  );
}
