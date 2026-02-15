"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { courses, users } from "@/lib/mock-data";
import { ArrowRight, CheckCircle2, Globe, Star, Users, Zap } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const featuredCourses = courses.slice(0, 3);
  const featuredInstructors = users.filter(u => u.role === 'teacher').slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="fixed top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 font-bold text-xl">
            <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              V
            </div>
            <span>Vinacon Institute</span>
          </Link>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <Link href="#courses" className="hover:text-primary transition-colors">Khóa học</Link>
            <Link href="#instructors" className="hover:text-primary transition-colors">Giảng viên</Link>
            <Link href="#about" className="hover:text-primary transition-colors">Về chúng tôi</Link>
            <Link href="#contact" className="hover:text-primary transition-colors">Liên hệ</Link>
          </nav>
          <div className="flex gap-2">
            <Link href="/login">
              <Button variant="ghost">Đăng nhập</Button>
            </Link>
            <Link href="/register">
              <Button>Đăng ký ngay</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 md:py-32 bg-gradient-to-b from-background to-muted/50">
          <div className="container relative z-10 flex flex-col items-center text-center">
            <Badge variant="outline" className="mb-6 px-4 py-1.5 text-sm bg-background/50 backdrop-blur">
              <span className="mr-2">🎉</span> Khai giảng khóa BIM Manager K15 - Đăng ký ngay!
            </Badge>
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
            {/* Abstract Background Elements */}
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
                    <Button className="w-full" variant="secondary">Xem chi tiết</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button variant="outline" size="lg">Xem tất cả khóa học</Button>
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
              <div className="relative aspect-square md:aspect-auto h-[400px] bg-gradient-to-tr from-gray-100 to-gray-50 rounded-2xl border flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=60')] bg-cover bg-center opacity-80 mix-blend-multiply" />
                <div className="absolute inset-0 bg-primary/10" />
                <Button size="lg" variant="secondary" className="relative z-10 shadow-xl">Xem Video Giới Thiệu</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="container text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Sẵn sàng bứt phá sự nghiệp?</h2>
            <p className="max-w-[600px] mx-auto text-primary-foreground/80 mb-10 text-lg">
              Gia nhập cộng đồng hơn 5000+ kỹ sư, kiến trúc sư tài năng tại Vinacon ngay hôm nay.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="h-12 px-8 text-primary font-bold">Đăng ký tư vấn miễn phí</Button>
              <Button size="lg" variant="outline" className="h-12 px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">Liên hệ phòng đào tạo</Button>
            </div>
          </div>
          {/* Background decoration */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-white/10 blur-3xl opacity-50" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-white/10 blur-3xl opacity-50" />
        </section>
      </main>

      <footer className="border-t py-12 bg-background">
        <div className="container grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <h4 className="text-lg font-bold flex items-center gap-2">
              <div className="size-6 rounded bg-primary flex items-center justify-center text-primary-foreground text-xs">V</div>
              Vinacon Institute
            </h4>
            <p className="text-sm text-muted-foreground">
              Đơn vị đào tạo BIM & Công nghệ xây dựng hàng đầu Việt Nam.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Khóa học</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">Revit Architecture</Link></li>
              <li><Link href="#" className="hover:text-foreground">Dynamo Programming</Link></li>
              <li><Link href="#" className="hover:text-foreground">BIM Manager</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Về chúng tôi</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">Giới thiệu</Link></li>
              <li><Link href="#" className="hover:text-foreground">Đội ngũ giảng viên</Link></li>
              <li><Link href="#" className="hover:text-foreground">Tuyển dụng</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">Chính sách bảo mật</Link></li>
              <li><Link href="#" className="hover:text-foreground">Điều khoản sử dụng</Link></li>
              <li><Link href="#" className="hover:text-foreground">Liên hệ</Link></li>
            </ul>
          </div>
        </div>
        <div className="container border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
          © 2024 Vinacon Institute. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
