"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
  Cpu, 
  Layers, 
  Zap, 
  Code2, 
  Terminal, 
  Database, 
  Share2, 
  GitGraph, 
  MessageSquare, 
  Workflow, 
  AppWindow, 
  Search,
  Link,      // Added for LangChain
  Network    // Added for LangGraph
} from "lucide-react";

// --- SKILLS LIST ---
const skills = [
  { name: "LangChain", icon: <Link className="w-5 h-5" /> },   // New addition
  { name: "LangGraph", icon: <Network className="w-5 h-5" /> }, // New addition
  { name: "n8n Orchestration", icon: <Layers className="w-5 h-5" /> },
  { name: "Multi-Agent Systems", icon: <Cpu className="w-5 h-5" /> },
  { name: "Agentic Workflows", icon: <Workflow className="w-5 h-5" /> },
  { name: "Webhooks & API Integ.", icon: <Share2 className="w-5 h-5" /> },
  { name: "Prompt Engineering", icon: <Terminal className="w-5 h-5" /> },
  { name: "RAG Pipelines", icon: <Search className="w-5 h-5" /> },
  { name: "CRM & G-Workspace", icon: <AppWindow className="w-5 h-5" /> },
  { name: "Python", icon: <Code2 className="w-5 h-5" /> },
  { name: "Vector Databases", icon: <Database className="w-5 h-5" /> },
  { name: "Git / GitHub", icon: <GitGraph className="w-5 h-5" /> },
  { name: "Jira Integration", icon: <Zap className="w-5 h-5" /> },
  { name: "Slack Bots", icon: <MessageSquare className="w-5 h-5" /> },
];

export const About = () => {
  return (
    <section id="about" className="relative w-full py-24 overflow-hidden bg-transparent">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* --- LEFT: TEXT CONTENT --- */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="pt-4"
          >
            {/* HEADLINE */}
            <h2 className="text-4xl md:text-5xl font-black text-text leading-tight mb-8">
              Turning Data Chaos <br />
              Into Order.
            </h2>

            {/* --- THE PROBLEM BLOCK (Animated) --- */}
            <motion.div 
                className="mb-8 pl-6 border-l-2 border-border-strong hover:border-text-muted hover:bg-surface-2 rounded-r-xl pr-4 py-2 cursor-default transition-colors"
                initial={{ x: 0 }}
                whileHover={{ scale: 1.02, x: 10 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
                <h4 className="text-text-muted font-bold text-sm tracking-widest uppercase mb-2">The Problem</h4>
                <p className="text-text-muted text-lg leading-relaxed">
                   Business data is fragmented, unstructured, and spread across documents, conversations, internal systems, and legacy databases. Traditional automation and analytics approaches struggle to interpret context, handle ambiguity, and extract reliable insights from this noise, leaving valuable information <span className="text-text">underutilized.</span>
                </p>
            </motion.div>

            {/* --- THE SOLUTION BLOCK (Animated) --- */}
            <motion.div 
                className="pl-6 border-l-2 border-text-muted hover:border-text hover:bg-surface-2 rounded-r-xl pr-4 py-2 cursor-default transition-colors"
                initial={{ x: 0 }}
                whileHover={{ scale: 1.02, x: 10 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
                <h4 className="text-text font-bold text-sm tracking-widest uppercase mb-2">My Solution</h4>
                <p className="text-text-muted text-lg leading-relaxed">
                   I build <strong className="text-text">Context-Aware RAG Pipelines</strong>. I create agents that ingest raw, unstructured chaos and convert it into structured, actionable ROI, bridging the gap between your legacy systems and modern AI.
                </p>
            </motion.div>

          </motion.div>

          {/* --- RIGHT: THE ARSENAL (TECH GRID) --- */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-text font-bold text-xl mb-8 flex items-center gap-2">
              <Zap className="w-5 h-5 text-text-muted" /> My Arsenal
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="p-4 rounded-xl bg-grad-card border border-border shadow-card hover:border-brand/40 transition-colors flex items-center gap-4 group cursor-default"
                >
                  <div className="p-2 rounded-lg bg-surface-2 text-text-muted group-hover:text-accent transition-colors">
                    {skill.icon}
                  </div>
                  <span className="text-text font-medium text-sm">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};