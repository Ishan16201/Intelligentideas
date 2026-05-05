import { servicesData } from "@/data/services";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import InnovativeBackground from "@/components/InnovativeBackground";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#f0f4f8] text-slate-700 font-sans selection:bg-slate-300 relative overflow-hidden">
      
      <InnovativeBackground />

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="flex items-center p-6 md:px-12 max-w-5xl mx-auto mb-12">
          <Link 
            href="/" 
            className="flex items-center gap-2 px-6 py-3 rounded-full font-medium text-slate-600 bg-[#f0f4f8] shadow-neumorphic hover:shadow-neumorphic-inset transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </nav>

        {/* Hero Area */}
        <section className="px-6 max-w-4xl mx-auto mb-20 text-center">
          <div className="inline-flex justify-center p-6 rounded-3xl shadow-neumorphic bg-[#f0f4f8] mb-8">
            {service.icon}
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 mb-6 tracking-tight">
            {service.title}
          </h1>
          <p className="text-xl md:text-3xl text-slate-500 font-light italic">
            "{service.tagline}"
          </p>
        </section>

        {/* Intro Section */}
        <section className="px-6 max-w-4xl mx-auto mb-16">
          <div className="p-8 md:p-12 rounded-3xl shadow-neumorphic-inset bg-[#f0f4f8]">
            <div className="space-y-6 text-lg md:text-xl text-slate-600 leading-relaxed font-light">
              {service.intro.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Detail Sections */}
        <section className="px-6 max-w-4xl mx-auto mb-20">
          <div className="space-y-16">
            {service.sections.map((sec, i) => (
              <div key={i}>
                {sec.heading && (
                  <h3 className="text-2xl font-bold text-slate-800 mb-8 pb-4 border-b border-slate-300/50">
                    {sec.heading}
                  </h3>
                )}
                <div className="grid gap-6">
                  {sec.points.map((pt, ptIdx) => (
                    <div 
                      key={ptIdx} 
                      className="flex gap-4 p-6 rounded-2xl shadow-neumorphic bg-[#f0f4f8] hover:shadow-neumorphic-inset transition-all duration-300"
                    >
                      <CheckCircle2 className="w-6 h-6 text-slate-400 shrink-0 mt-1" />
                      <div>
                        <h4 className="text-lg font-bold text-slate-800 mb-2">{pt.title}</h4>
                        <p className="text-slate-600 leading-relaxed font-light">{pt.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Outro */}
        <section className="px-6 max-w-4xl mx-auto mb-32 text-center">
          <div className="p-12 rounded-3xl bg-[#f0f4f8] shadow-neumorphic-lg border border-white/50">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-8 italic">
              "{service.outro}"
            </h2>
            <div className="w-24 h-1 bg-slate-300 mx-auto rounded-full shadow-neumorphic-inset-sm mb-12"></div>
            
            <h3 className="text-3xl font-extrabold text-slate-800 mb-4 tracking-tight">Let&apos;s Build Intelligent Success — Together</h3>
            <p className="text-lg text-slate-500 font-light mb-10">
              Every business challenge holds a hidden opportunity. At Intelligent Ideas, we help you uncover it — with clarity, creativity, and precision. Ready to transform your business?
            </p>
            <Link
              href="mailto:pranav@intelligentideas.biz"
              className="inline-flex items-center justify-center px-10 py-5 rounded-2xl font-bold text-lg text-slate-700 bg-[#f0f4f8] shadow-neumorphic hover:shadow-neumorphic-inset transition-all duration-300"
            >
              Let&apos;s talk. We&apos;re certain to add value.
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-slate-200/50">
          <div className="max-w-7xl mx-auto px-6 text-center text-slate-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Intelligent Ideas. Building intelligent success.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
