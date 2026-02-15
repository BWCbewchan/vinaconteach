"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { blogPosts, courses, faqs, partners, testimonials, users } from "@/lib/mock-data";
import { ArrowRight, Calendar, CheckCircle2, Clock, Globe, HelpCircle, PlayCircle, Quote, Star, Users, Zap } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { LandingFooter } from "@/app/components/LandingFooter";
import { LandingHeader } from "@/app/components/LandingHeader";

export default function Home() {
  const router = useRouter();
  const featuredCourses = courses.slice(0, 3);
  const featuredInstructors = users.filter(u => u.role === 'teacher').slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader />

      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 md:py-32 bg-gradient-to-b from-background to-muted/50">
          <div className="container relative z-10 flex flex-col items-center text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-violet-600">
              Làm chủ công nghệ BIM <br /> Kiến tạo tương lai
            </h1>
            <p className="max-w-[700px] text-lg text-muted-foreground mb-10">
              Hệ thống đào tạo hằng đầu về Revit, Dynamo, Tekla và quản lý dự án xây dựng. Hơn 5000+ kỹ sư đã tốt nghiệp và thành công.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/register">
                <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/25">Bắt đầu học ngay <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
              <Link href="#courses">
                <Button variant="outline" size="lg" className="h-12 px-8 text-base bg-background/50 backdrop-blur">Xem khóa học</Button>
              </Link>
            </div>
            <div className="absolute top-1/2 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[100px]" />
          </div>
        </section>

        {/* Featured Courses */}
        <section id="courses" className="py-24 bg-background">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Khóa học Nổi bật</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Chương trình đào tạo thực chiến, bám sát nhu cầu doanh nghiệp. Từ cơ bản đến chuyên sâu cho mọi trình độ.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {featuredCourses.map(course => (
                <Card key={course.id} className="flex flex-col group overflow-hidden border-border/50 hover:border-border transition-colors">
                  <div className="aspect-video relative overflow-hidden bg-muted">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-background/80 backdrop-blur text-foreground hover:bg-background/90">{course.level}</Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm font-medium text-foreground">{course.rating}</span>
                      </div>
                      <span className="font-bold text-primary text-lg">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(course.price)}</span>
                    </div>
                    <CardTitle className="line-clamp-2">{course.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> <span>{course.modules} Modules</span></div>
                      <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> <span>{course.totalStudents}+ Học viên</span></div>
                      <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> <span>Thời lượng {course.duration}</span></div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Link href={`/courses/${course.id}`} className="w-full">
                      <Button className="w-full" variant="secondary">Xem chi tiết</Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link href="/courses">
                <Button variant="outline" size="lg">Xem tất cả khóa học</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* About Us (Rich Text Content) - MOVED HERE */}
        <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/30">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <Badge variant="secondary" className="px-4 py-1.5">Về chúng tôi</Badge>
              <h2 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Kiến tạo đội ngũ kỹ sư BIM chuyên nghiệp</h2>
              <div className="prose dark:prose-invert max-w-none text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>Vinacon Tech là đơn vị đi đầu trong lĩnh vực đào tạo BIM (Building Information Modeling) tại Việt Nam. Với đội ngũ giảng viên là những chuyên gia thực chiến từ các tập đoàn xây dựng lớn, chúng tôi cam kết mang đến những giá trị thực tế nhất cho học viên.</p>
                <p>Chúng tôi không chỉ dạy phần mềm, chúng tôi truyền dạy quy trình và tư duy làm việc chuyên nghiệp trong môi trường BIM quốc tế.</p>
              </div>
              <div className="grid grid-cols-3 gap-8 pt-8 border-t">
                <div>
                  <p className="text-3xl font-bold text-primary">10+</p>
                  <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Năm kinh nghiệm</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">5000+</p>
                  <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Học viên</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">20+</p>
                  <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Đối tác doanh nghiệp</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Instructors */}
        <section id="instructors" className="py-24 bg-muted/30">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Đội ngũ Giảng viên</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Những chuyên gia hàng đầu với kinh nghiệm thực tế tại các công ty BIM/Xây dựng lớn.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {featuredInstructors.map(instructor => (
                <div key={instructor.id} className="flex flex-col items-center text-center p-6 bg-background rounded-xl border shadow-sm">
                  <Avatar className="w-24 h-24 mb-4 ring-2 ring-primary/10">
                    <AvatarImage src={instructor.avatar} />
                    <AvatarFallback>{instructor.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="font-bold text-lg mb-1">{instructor.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">Senior BIM Coordinator</p>
                  <div className="flex gap-2">
                    <Button size="icon" variant="ghost" className="rounded-full h-8 w-8 text-muted-foreground hover:text-primary"><Globe className="w-4 h-4" /></Button>
                    <Button size="icon" variant="ghost" className="rounded-full h-8 w-8 text-muted-foreground hover:text-blue-600"><Users className="w-4 h-4" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features / Benefits */}
        <section className="py-24 bg-background">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-6">Tại sao chọn Vinacon?</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Zap className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Thực chiến & Cập nhật</h3>
                      <p className="text-muted-foreground">Giáo trình được cập nhật liên tục theo xu hướng công nghệ mới nhất. Học đi đôi với hành.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Globe className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Linh hoạt mọi lúc mọi nơi</h3>
                      <p className="text-muted-foreground">Hỗ trợ học Online, Offline hoặc Hybrid. Truy cập tài liệu trọn đời trên hệ thống LMS.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Users className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Hỗ trợ nghề nghiệp</h3>
                      <p className="text-muted-foreground">Kết nối việc làm, tư vấn xây dựng hồ sơ năng lực và phỏng vấn tại các tập đoàn lớn.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative aspect-square md:aspect-auto h-[400px] bg-gradient-to-tr from-gray-100 to-gray-50 rounded-2xl border flex items-center justify-center overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=60')] bg-cover bg-center opacity-80 mix-blend-multiply" />
                <div className="absolute inset-0 bg-primary/10" />
                <Button size="lg" variant="secondary" className="relative z-10 shadow-xl gap-2"><PlayCircle className="w-5 h-5" /> Xem Video Giới Thiệu</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-slate-50 dark:bg-slate-900/30">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Cảm nhận từ Học viên</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Sự thành công của bạn là minh chứng rõ nhất cho chất lượng đào tạo tại Vinacon.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {testimonials.map((t) => (
                <Card key={t.id} className="p-8 relative overflow-hidden border-none shadow-xl shadow-slate-200/50 dark:shadow-none">
                  <Quote className="absolute top-4 right-4 size-12 text-primary/10" />
                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center gap-1 text-yellow-500">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-lg font-medium italic text-slate-700 dark:text-slate-300">"{t.content}"</p>
                    <div className="flex items-center gap-4">
                      <Avatar className="size-12 border-2 border-primary/20">
                        <AvatarImage src={t.avatar} />
                        <AvatarFallback>{t.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-slate-100">{t.name}</p>
                        <p className="text-sm text-slate-500">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section className="py-24 bg-background">
          <div className="container">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
              <div className="max-w-2xl">
                <Badge variant="outline" className="mb-4">Tin tức & Sự kiện</Badge>
                <h2 className="text-3xl font-bold tracking-tight">Bài viết mới nhất</h2>
                <p className="text-muted-foreground mt-4">Cập nhật những kiến thức và xu hướng BIM mới nhất từ các chuyên gia tại Vinacon.</p>
              </div>
              <Link href="/blog">
                <Button variant="ghost" className="font-bold group">Xem tất cả bài viết <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" /></Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {blogPosts.slice(0, 3).map((post) => (
                <Card key={post.id} className="flex flex-col group overflow-hidden border-none shadow-xl shadow-slate-200/50 dark:shadow-none hover:-translate-y-1 transition-all">
                  <Link href={`/blog/${post.id}`} className="aspect-video relative overflow-hidden bg-muted">
                    <img
                      src={post.thumbnail}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary/90 backdrop-blur">{post.category}</Badge>
                    </div>
                  </Link>
                  <CardHeader className="space-y-2">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</div>
                      <div className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</div>
                    </div>
                    <Link href={`/blog/${post.id}`}>
                      <CardTitle className="line-clamp-2 hover:text-primary transition-colors cursor-pointer text-xl">{post.title}</CardTitle>
                    </Link>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">{post.excerpt}</p>
                  </CardContent>
                  <CardFooter>
                    <Link href={`/blog/${post.id}`} className="text-sm font-bold text-primary flex items-center group-hover:gap-2 transition-all">
                      Đọc tiếp <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Partners */}
        <section className="py-16 bg-background">
          <div className="container">
            <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-slate-400 mb-12">Đối tác chiến lược</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
              {partners.map((p) => (
                <img key={p.id} src={p.logo} alt={p.name} className="h-8 md:h-12 w-auto object-contain" />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-slate-50 dark:bg-slate-900/30">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <Badge variant="outline" className="mb-4 gap-2"><HelpCircle className="w-4 h-4" /> FAQs</Badge>
                <h2 className="text-3xl font-bold tracking-tight mb-4">Câu hỏi thường gặp</h2>
                <p className="text-muted-foreground">Giải đáp những thắc mắc phổ biến nhất về khóa học và dịch vụ của chúng tôi.</p>
              </div>
              <Accordion type="single" collapsible className="w-full space-y-4">
                {faqs.map((f) => (
                  <AccordionItem key={f.id} value={f.id} className="bg-white dark:bg-slate-950 border rounded-2xl px-6">
                    <AccordionTrigger className="hover:no-underline py-5 text-lg font-bold">{f.question}</AccordionTrigger>
                    <AccordionContent className="pb-6 text-slate-500 dark:text-slate-400 text-base leading-relaxed">
                      {f.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="container text-center relative z-10">
            <h2 className="text-3xl font-bold tracking-tight mb-6">Sẵn sàng để trở thành chuyên gia BIM?</h2>
            <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
              Tham gia cùng hàng nghìn học viên khác và bắt đầu hành trình sự nghiệp mới của bạn ngay hôm nay.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" variant="secondary" className="h-12 px-10 font-bold">Đăng ký ngay</Button>
              </Link>
              <Button size="lg" variant="outline" className="h-12 px-10 border-white text-white bg-transparent hover:bg-white hover:text-primary transition-colors">Liên hệ tư vấn</Button>
            </div>
          </div>
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
