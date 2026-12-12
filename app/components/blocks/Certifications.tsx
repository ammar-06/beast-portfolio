// @ts-nocheck
"use client";
import React from "react";
import { motion } from "framer-motion";
import { educationData, certificationsData } from "@/app/data/certificationsData";
import { ExternalLink, GraduationCap, Award } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// PERFORMANCE FIX: Lightweight easing
const lightAnim = {
  duration: 0.5,
  ease: "easeOut"
};

const Certifications = () => {
  return (
    <section id="certifications" className="pt-40 pb-24 bg-transparent relative overflow-hidden">
      
      {/* SEPARATOR LINE */}
      <div className="absolute top-0 left-0 w-full h-px bg-border"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER */}
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }} 
            transition={lightAnim}
            className="text-4xl md:text-5xl font-black text-text mb-4"
          >
            Education & Certifications
          </motion.h2>
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 80, opacity: 1 }}
            viewport={{ once: false }}
            transition={{ ...lightAnim, delay: 0.2 }}
            className="h-1 bg-border-strong rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT SIDE: EDUCATION */}
          <div className="lg:col-span-5 space-y-8">
            <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={lightAnim}
                className="text-2xl font-bold text-text flex items-center gap-2 mb-6"
            >
                <GraduationCap className="text-text-muted" /> Academic Background
            </motion.h3>
            
            <div className="relative border-l border-border ml-3 space-y-12">
                {educationData.map((edu, idx) => (
                    <motion.div 
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, margin: "-50px" }} 
                        transition={{ ...lightAnim, delay: idx * 0.1 }}
                        className="relative pl-8"
                    >
                        <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-text-muted"></div>
                        <h4 className="text-lg font-bold text-text">{edu.institution}</h4>
                        <p className="text-text text-sm font-medium mb-2">{edu.degree}</p>
                        <span className="text-xs text-text-muted bg-surface px-2 py-1 rounded border border-border">
                            {edu.date}
                        </span>
                        <p className="text-text-muted text-sm mt-3 leading-relaxed">
                            {edu.description}
                        </p>
                    </motion.div>
                ))}
            </div>
          </div>

          {/* RIGHT SIDE: CERTIFICATES */}
          <div className="lg:col-span-7">
             <motion.h3 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={lightAnim}
                className="text-2xl font-bold text-text flex items-center gap-2 mb-8"
            >
                <Award className="text-text-muted" /> Professional Certifications
            </motion.h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              
                {certificationsData.map((cert, idx) => (
                    <Link key={idx} href={cert.link} target="_blank" className="group">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: false, margin: "-50px" }} 
                            transition={{ ...lightAnim, delay: idx * 0.1 }}
                            whileHover={{ y: -5 }}
                            // OPTIMIZATION: Solid BG
                            className="bg-surface border border-border rounded-xl p-4 h-full hover:border-border-strong hover:bg-surface-2 transition-colors cursor-pointer flex flex-col"
                        >
                            <div className="relative w-full h-32 mb-3 rounded-lg overflow-hidden bg-bg border border-border">
                                <Image 
                                   src={cert.image} 
                                   alt={cert.title} 
                                   fill 
                                   className="object-cover transition-all duration-500 filter grayscale group-hover:grayscale-0 group-hover:scale-105"
                                />
                            </div>
                            <h4 className="text-xs font-bold text-text line-clamp-2 mb-1">
                                {cert.title}
                            </h4>
                            <p className="text-[10px] text-text-muted mb-2">{cert.issuer}</p>
                            <div className="mt-auto flex items-center gap-1 text-[10px] text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                                <span>Verify Credential</span>
                                <ExternalLink className="w-3 h-3" />
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;