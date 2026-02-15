"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/lib/mock-data";
import { ArrowLeft, Calendar, Clock, Facebook, Linkedin, Share2, Twitter } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

import { LandingFooter } from "@/app/components/LandingFooter";
import { LandingHeader } from "@/app/components/LandingHeader";

export default function BlogDetailPage() {
  const params = useParams();
  const router = useRouter();
  const post = blogPosts.find(p => p.id === params.id);

  if (!post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-2xl font-bold">Không tìm thấy bài viết</h1>
        <Button onClick={() => router.push("/blog")} className="mt-4">Quay lại Blog</Button>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader />

      <main className="flex-1 pt-32 pb-24">
        <article className="container max-w-4xl mx-auto">
          <Link href="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Quay lại danh sách bài viết
          </Link>

          <div className="space-y-6 mb-12">
            <Badge className="px-4 py-1 text-sm">{post.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground pt-4 border-t">
              <div className="flex items-center gap-2">
                <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {post.authorName.charAt(0)}
                </div>
                <span className="font-bold text-foreground">{post.authorName}</span>
              </div>
              <div className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {post.date}</div>
              <div className="flex items-center gap-2"><Clock className="h-4 w-4" /> {post.readTime} đọc</div>
            </div>
          </div>

          <div className="aspect-video relative rounded-3xl overflow-hidden mb-12 shadow-2xl">
            <img src={post.thumbnail} alt={post.title} className="w-full h-full object-cover" />
          </div>

          <div
            className="prose dark:prose-invert max-w-none prose-lg prose-slate prose-headings:font-bold prose-a:text-primary"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-16 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Chia sẻ bài viết:</span>
              <div className="flex gap-2">
                <Button size="icon" variant="outline" className="rounded-full hover:bg-blue-50 hover:text-blue-600"><Facebook className="w-4 h-4" /></Button>
                <Button size="icon" variant="outline" className="rounded-full hover:bg-sky-50 hover:text-sky-500"><Twitter className="w-4 h-4" /></Button>
                <Button size="icon" variant="outline" className="rounded-full hover:bg-blue-50 hover:text-blue-700"><Linkedin className="w-4 h-4" /></Button>
              </div>
            </div>
            <Link href="/register">
              <Button size="lg" className="gap-2">Đăng ký nhận tin mới nhất <Share2 className="w-4 h-4" /></Button>
            </Link>
          </div>
        </article>
      </main>

      <LandingFooter />
    </div>
  );
}
