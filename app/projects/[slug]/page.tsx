"use client";
import React from "react";
import { useParams, useRouter } from "next/navigation";
import { projectsData } from "@/app/data/projectsData"; 
import { ArrowLeft, Cpu, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ProjectDetail() {
  const params = useParams();
  const slug = params.slug;
  const project = projectsData.find((p) => p.slug === slug);
  const router = useRouter();

  // Handle case where project doesn't exist
  if (!project) {
    return (
      <div className="min-h-screen bg-grad-page flex items-center justify-center text-text">
        <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
            <button onClick={() => router.back()} className="text-text underline-offset-4 hover:text-accent hover:underline">Go Back</button>
        </div>
      </div>
    );
  }

  const Icon = project.icon;

  return (
    <div className="min-h-screen bg-grad-page text-text">
      
      {/* --- HEADER HERO SECTION --- */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden border-b border-border">
        
        <div className="max-w-4xl mx-auto relative z-10">
            {/* Back Button */}
            <Link href="/#projects" className="inline-flex items-center gap-2 text-text-muted hover:text-accent transition-colors mb-8 group">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Projects
            </Link>

            {/* Project Tagline & Icon */}
            <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-grad-card border border-border shadow-card">
                    <Icon className="w-8 h-8 text-text" />
                </div>
                <span className="text-lg font-bold tracking-wider uppercase text-text-muted">
                    {project.tagline}
                </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl font-black text-text mb-8 leading-tight">
                {project.title}
            </h1>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-3">
                {project.stack.map((tech, i) => (
                    <span key={i} className="px-4 py-2 text-sm font-medium text-text-muted bg-bg border border-border rounded-lg">
                        {tech}
                    </span>
                ))}
            </div>
        </div>
      </section>

      {/* --- DETAILS CONTENT --- */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto space-y-20">
            
            {/* 1. THE PROBLEM (Interactive Animation) */}
            <div className="grid md:grid-cols-[150px_1fr] gap-8">
                <h3 className="text-text-muted font-bold text-xl uppercase tracking-widest pt-2">The Problem</h3>
                
                <motion.div 
                    initial={{ x: 0 }}
                    whileHover={{ scale: 1.02, x: 10 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="prose max-w-none pl-6 border-l-2 border-border-strong hover:border-text-muted hover:bg-surface-2 rounded-r-xl pr-4 py-2 cursor-default transition-colors"
                >
                    <p className="text-xl text-text leading-relaxed m-0">
                        {project.problem}
                    </p>
                </motion.div>
            </div>

            {/* 2. THE SOLUTION (Interactive Animation) */}
            <div className="grid md:grid-cols-[150px_1fr] gap-8">
                <h3 className="text-text font-bold text-xl uppercase tracking-widest pt-2">The Solution</h3>
                
                <div>
                    <motion.div 
                        initial={{ x: 0 }}
                        whileHover={{ scale: 1.02, x: 10 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="pl-6 border-l-2 border-text-muted hover:border-text hover:bg-surface-2 rounded-r-xl pr-4 py-2 cursor-default mb-8 transition-colors"
                    >
                        <p className="text-xl text-text leading-relaxed m-0">
                            {project.solution}
                        </p>
                    </motion.div>
                    
                    {/* Key Features List */}
                    <div className="grid sm:grid-cols-2 gap-4">
                        {project.features?.map((feature, i) => (
                            <motion.div 
                                key={i} 
                                whileHover={{ scale: 1.03 }}
                                className="flex gap-3 p-4 rounded-xl bg-grad-card border border-border shadow-card hover:border-brand/40 transition-colors"
                            >
                                <CheckCircle2 className="w-5 h-5 text-text-muted shrink-0" />
                                <span className="text-text-muted text-sm font-medium">{feature}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 3. ARCHITECTURE BLOCK */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-grad-card border border-border shadow-card text-center"
            >
                <Cpu className="w-12 h-12 text-brand mx-auto mb-4" />
                <h3 className="text-text font-bold text-lg mb-2">Agentic Architecture</h3>
                <p className="text-text-muted max-w-md mx-auto">
                    This system relies on event-driven orchestration handled via n8n and Python microservices.
                </p>
            </motion.div>

        </div>
      </section>

    </div>
  );
}