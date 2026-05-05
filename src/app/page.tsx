"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import InnovativeBackground from "@/components/InnovativeBackground";
import { servicesData } from "@/data/services";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-[#f0f4f8] text-slate-700 font-sans selection:bg-slate-300 relative overflow-hidden">
      
      <InnovativeBackground />

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="flex justify-between items-center p-6 md:px-12 max-w-7xl mx-auto">
          <div className="font-bold text-2xl tracking-tighter text-slate-800">
            Intelligent<span className="font-light text-slate-500">Ideas</span>
          </div>
          <div>
            <button className="hidden md:inline-flex items-center px-6 py-2 rounded-full font-medium text-slate-700 transition-all duration-300 shadow-neumorphic hover:shadow-neumorphic-inset">
              Client Portal
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-24 pb-32 px-6 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-800 leading-tight mb-6 tracking-tight">
              Turning Insight into <br className="hidden md:block" />
              <span className="text-slate-600">Intelligent Growth</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 mb-6 max-w-3xl mx-auto font-light">
              At Intelligent Ideas, we empower organizations to evolve, expand, and excel.
            </p>
            <p className="text-lg md:text-xl text-slate-500 mb-12 max-w-4xl mx-auto font-light">
              Our expertise lies in transforming strategic intent into measurable results — helping businesses unlock profitability, operational excellence, and lasting impact.
            </p>
            
            <div className="flex justify-center">
              <motion.a
                href="mailto:pranav@intelligentideas.biz"
                whileHover={{ scale: 0.98 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg text-slate-700 bg-[#f0f4f8] shadow-neumorphic hover:shadow-neumorphic-inset transition-all duration-300"
              >
                Let&apos;s Talk <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>
          </motion.div>
        </section>

        {/* Services Architecture */}
        <section className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Explore our core areas of specialization</h2>
              <div className="w-24 h-1 bg-slate-300 mx-auto rounded-full shadow-neumorphic-inset-sm"></div>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {servicesData.map((service, idx) => (
                <Link href={`/services/${service.slug}`} key={idx}>
                  <motion.div
                    variants={itemVariants as any}
                    className="group h-full p-8 rounded-3xl bg-[#f0f4f8]/80 backdrop-blur-sm shadow-neumorphic hover:shadow-neumorphic-inset transition-all duration-500 cursor-pointer"
                  >
                    <div className="flex flex-col h-full">
                      <div className="mb-6">
                        <div className="p-4 inline-block rounded-2xl shadow-neumorphic-sm bg-[#f0f4f8] group-hover:shadow-neumorphic-inset-sm transition-all duration-500 mb-6">
                          {service.icon}
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-slate-600 transition-colors">{service.title}</h3>
                        <p className="text-sm font-medium text-slate-500 italic mb-6">"{service.tagline}"</p>
                      </div>
                      
                      <div className="mt-auto flex items-center text-sm font-bold text-slate-500 group-hover:text-slate-700 transition-colors">
                        Explore <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </motion.div>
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
