import { BackLink, pageTitle } from "@/components/page-header";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { articleBySlug, articles, coverUrl } from "@/lib/learn";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: articleBySlug(slug)?.title ?? "Learn" };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articleBySlug(slug);
  if (!a) notFound();

  return (
    <article className="max-w-2xl space-y-6">
      <div>
        <BackLink href="/learn" label="All articles" className="mb-3" />
        <h1 className={pageTitle}>{a.title}</h1>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">{a.minutes} min read</p>
      </div>
      <figure>
        <div className="relative aspect-[16/9] overflow-hidden rounded-card bg-muted">
          <Image src={coverUrl(a.cover.id)} alt="" fill unoptimized priority sizes="(min-width: 768px) 672px, 100vw" className="object-cover" />
        </div>
        <figcaption className="mt-2 text-xs text-muted-foreground">
          Photo by{" "}
          <a href={`https://unsplash.com/@${a.cover.handle}`} className="underline underline-offset-2" target="_blank" rel="noreferrer">{a.cover.by}</a>{" "}
          on Unsplash
        </figcaption>
      </figure>
      <div className="space-y-4 text-lg leading-relaxed">
        {a.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <p className="rounded-2xl bg-muted p-4 text-sm text-muted-foreground">
        This is general education to support your therapy. It is not medical advice, and it is not monitored for emergencies.
      </p>
      <Link href={a.next.href} className={buttonVariants({ variant: "primary" })}>{a.next.label}</Link>
    </article>
  );
}
