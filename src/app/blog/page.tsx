"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { blogPosts } from "@/lib/mock-data";
import { ArrowRight, Calendar, Clock, Search } from "lucide-react";
import Link from "next/link";

import { LandingFooter } from "@/app/components/LandingFooter";
import { LandingHeader } from "@/app/components/LandingHeader";

export default function BlogListingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader />

      <main className="flex-1 pt-32 pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Blog Công Nghệ BIM</h1>
            <p className="text-xl text-muted-foreground">
              Cập nhật tin tức, kiến thức chuyên môn và xu hướng mới nhất trong ngành xây dựng.
            </p>
            <div className="relative max-w-md mx-auto mt-8">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input className="pl-10 h-12 rounded-full" placeholder="Tìm kiếm bài viết..." />
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Card key={post.id} className="flex flex-col group overflow-hidden border-none shadow-xl shadow-slate-200/50 dark:shadow-none hover:-translate-y-1 transition-all duration-300">
                <Link href={`/blog/${post.id}`} className="aspect-[16/10] relative overflow-hidden bg-muted block">
                  <img
                    src={post.thumbnail}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary/90 backdrop-blur">{post.category}</Badge>
                  </div>
                </Link>
                <CardHeader className="space-y-3">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</div>
                    <div className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</div>
                  </div>
                  <Link href={`/blog/${post.id}`}>
                    <CardTitle className="line-clamp-2 hover:text-primary transition-colors cursor-pointer">{post.title}</CardTitle>
                  </Link>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">{post.excerpt}</p>
                </CardContent>
                <CardFooter className="pt-0">
                  <div className="flex items-center gap-2 text-sm font-bold text-primary group-hover:gap-3 transition-all">
                    <Link href={`/blog/${post.id}`} className="flex items-center">
                      Đọc bài viết <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
