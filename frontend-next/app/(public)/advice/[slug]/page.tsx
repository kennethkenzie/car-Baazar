import { getArticle, getArticles } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const article = await getArticle(params.slug);
  if (!article) notFound();
  const related = (await getArticles()).filter((a) => a.slug !== article.slug).slice(0, 3);

  const sections = article.content.split("\n\n");

  return (
    <div className="space-y-6">
      <Image src={article.coverImage} alt={article.title} width={1400} height={680} className="h-[360px] w-full rounded-xl object-cover" />
      <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
        <article className="rounded-xl border border-slate-200 bg-white p-6">
          <h1 className="mb-3 text-3xl font-bold">{article.title}</h1>
          <p className="mb-6 text-sm text-slate-500">{new Date(article.publishedAt).toLocaleDateString("en-GB")}</p>
          <div className="space-y-4 text-slate-700">
            {sections.map((section, i) =>
              section.startsWith("## ") ? (
                <h2 key={i} className="text-xl font-semibold">
                  {section.replace("## ", "")}
                </h2>
              ) : (
                <p key={i}>{section}</p>
              )
            )}
          </div>
        </article>
        <aside className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="font-semibold">Table of contents</h2>
          {sections
            .filter((x) => x.startsWith("## "))
            .map((h) => (
              <p key={h} className="text-sm text-slate-600">
                {h.replace("## ", "")}
              </p>
            ))}
        </aside>
      </div>
      <section className="space-y-3">
        <h2 className="text-xl font-bold">Related articles</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {related.map((item) => (
            <Link key={item.id} href={`/advice/${item.slug}`} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-slate-600">{item.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
