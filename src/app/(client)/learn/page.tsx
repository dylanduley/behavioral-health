import { pageTitle } from "@/components/page-header";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { articles, coverUrl } from "@/lib/learn";

export const metadata = { title: "Learn" };

export default function LearnPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className={pageTitle}>Learn</h1>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">Short, plain-language reads that go with the exercises.</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link href={`/learn/${a.slug}`} className="group block h-full rounded-card outline-offset-4">
              <Card interactive className="flex h-full flex-col overflow-hidden p-0">
                <span aria-hidden className="relative block aspect-[16/10] bg-muted">
                  <Image src={coverUrl(a.cover.id, 700)} alt="" fill unoptimized sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-medium text-muted-foreground">{a.minutes} min read</span>
                  <span className="mt-1.5 font-semibold leading-snug">{a.title}</span>
                  <span className="mt-1.5 flex-1 text-sm text-muted-foreground">{a.summary}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    Read <ArrowRight aria-hidden size={16} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
