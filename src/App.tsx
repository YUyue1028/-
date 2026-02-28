/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  ArrowRight, 
  ExternalLink, 
  Github, 
  Instagram, 
  MessageCircle,
  ChevronRight,
  Download,
  X,
  Clock,
  User,
  Briefcase,
  FileText,
  Image as ImageIcon,
  PenTool
} from 'lucide-react';
import { Project, Category } from './types';

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "《归途》The Way Home",
    category: "微电影",
    description: "一部关于寻找自我与故乡连接的短片。在飞速发展的时代中，探讨那些被遗忘的慢时光。",
    imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop",
    tags: ["胶片感", "叙事", "治愈"],
    year: "2023",
    duration: "12:45",
    role: "导演 / 剪辑",
    concept: "《归途》旨在通过极简的视听语言，捕捉那些在日常生活中被忽视的微小瞬间。我希望观众能在这段旅程中，找到属于自己的那份宁静与归属感。",
    stills: [
      "https://picsum.photos/seed/still1/1200/800",
      "https://picsum.photos/seed/still2/1200/800",
      "https://picsum.photos/seed/still3/1200/800"
    ]
  },
  {
    id: 2,
    title: "《最后的手艺人》The Last Craftsman",
    category: "纪录片",
    description: "记录一位隐居深山的传统木雕师，在现代工业冲击下依然坚守的匠心精神。",
    imageUrl: "https://picsum.photos/seed/craft/800/600",
    tags: ["人文", "纪实", "非遗"],
    year: "2024",
    duration: "25:00",
    role: "导演 / 摄影",
    concept: "这部纪录片不仅仅是对一项技艺的记录，更是对一种生活方式的致敬。在快节奏的现代社会，这种‘慢’下来的坚持显得尤为珍贵。",
    stills: [
      "https://picsum.photos/seed/doc1/1200/800",
      "https://picsum.photos/seed/doc2/1200/800"
    ]
  },
  {
    id: 3,
    title: "《雾中森林》Forest in Mist",
    category: "剧本",
    description: "一部悬疑奇幻长片的剧本大纲。探讨人与自然的边界。",
    imageUrl: "https://picsum.photos/seed/mist/800/600",
    tags: ["创意写作", "悬疑", "剧本"],
    year: "2023",
    role: "编剧",
    concept: "通过极具张力的构图和充满隐喻的对白，构建一个既真实又梦幻的世界。",
    layoutReasoning: "采用左右分栏的布局是为了让读者在阅读剧本文字的同时，能够快速联想到左侧展示的视觉意向，实现文字与画面的实时互文。",
    script: "（剧本片段）\n场景：深夜，浓雾笼罩的森林。\n人物：林（30岁），神色慌张。\n\n林在枯叶堆中狂奔，呼吸急促。他停下脚步，环顾四周，雾气中隐约闪烁着幽蓝的光点...\n林：（低声）不，这不可能...",
    scriptStatement: "剧本创作侧重于‘不可知’的恐惧感。通过极简的对白和大量的环境描写，营造出一种压抑而神秘的氛围。",
    stills: [
      "https://picsum.photos/seed/sb1/1200/800",
      "https://picsum.photos/seed/sb2/1200/800"
    ]
  },
  {
    id: 5,
    title: "《雾中森林》分镜设计",
    category: "分镜脚本",
    description: "《雾中森林》的完整分镜设计。侧重于光影的对比，以强化悬疑氛围。",
    imageUrl: "https://picsum.photos/seed/storyboard_thumb/800/600",
    tags: ["视觉设计", "分镜", "构图"],
    year: "2023",
    role: "分镜师",
    concept: "分镜设计侧重于光影的对比，以强化悬疑氛围。",
    layoutReasoning: "分镜脚本的左右布局旨在建立一种‘视觉索引’。左侧的静帧作为最终画面的参考，右侧的阐述则解释了镜头调度的逻辑，方便制作团队快速对齐视觉风格。",
    storyboard: "https://picsum.photos/seed/storyboard_full/1200/1600",
    storyboardStatement: "分镜设计采用了大量的低角度拍摄和广角镜头，以增强森林的压迫感。色彩上预设为冷调青绿，与暖色的幽光形成强烈对比。",
    stills: [
      "https://picsum.photos/seed/sb1/1200/800",
      "https://picsum.photos/seed/sb2/1200/800"
    ]
  },
  {
    id: 4,
    title: "2024 灵感艺术节",
    category: "活动统筹",
    description: "一场融合了独立电影放映、手作市集与沉浸式光影装置的线下艺术节策划方案。",
    imageUrl: "https://picsum.photos/seed/artfest/800/600",
    tags: ["品牌策划", "线下执行", "艺术"],
    year: "2024",
    client: "灵感工作室",
    role: "主策划 / 视觉总监",
    planningStatement: "本次艺术节的统筹核心在于‘多维感官的同步’。我们通过精确的时间表控制，确保电影放映的间隙，户外装置的光影效果能达到最佳状态，从而为参与者提供无缝的沉浸式体验。",
    quickCutUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // Placeholder video
    schedulePdfs: [
      "https://picsum.photos/seed/schedule1/800/1200",
      "https://picsum.photos/seed/schedule2/800/1200"
    ],
    stills: [
      "https://picsum.photos/seed/event1/1200/800",
      "https://picsum.photos/seed/event2/1200/800"
    ]
  }
];

const CATEGORIES: Category[] = ['All', '微电影', '纪录片', '剧本', '分镜脚本', '活动统筹'];

export default function App() {
  console.log("Aura Portfolio initialized");
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className={`relative min-h-screen bg-brand-olive overflow-x-hidden ${selectedProject ? 'overflow-hidden' : ''}`}>
      {/* Global Textures */}
      <div className="film-grain" />
      <div className="light-leak-global" />
      <div className="light-leak-global light-leak-global-alt" />

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          >
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-brand-olive/95 backdrop-blur-xl"
              onClick={() => setSelectedProject(null)}
            />
            
            {/* Modal Content */}
            <motion.div
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-6xl max-h-[90vh] bg-brand-beige rounded-[32px] overflow-hidden shadow-2xl flex flex-col lg:flex-row"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full bg-brand-olive text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Left Side: Main Image & Stills */}
              <div className="w-full lg:w-3/5 h-[40vh] lg:h-auto overflow-y-auto bg-stone-100 custom-scrollbar">
                <div className="sticky top-0 z-10 bg-stone-100">
                  {selectedProject.category === '活动统筹' && selectedProject.quickCutUrl ? (
                    <div className="aspect-video bg-black flex items-center justify-center">
                      <video 
                        src={selectedProject.quickCutUrl} 
                        controls 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <img 
                      src={selectedProject.imageUrl} 
                      alt={selectedProject.title}
                      className="w-full aspect-video object-cover"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </div>

                <div className="p-8 space-y-12">
                  {/* Stills Section */}
                  <section>
                    <h5 className="text-[10px] font-bold tracking-widest uppercase text-stone-400 mb-4">影片静帧 Stills</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {selectedProject.stills?.map((still, idx) => (
                        <div key={idx} className="rounded-xl overflow-hidden shadow-md">
                          <img 
                            src={still} 
                            alt={`Still ${idx + 1}`} 
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Schedule PDFs for Event Coordination */}
                  {selectedProject.category === '活动统筹' && selectedProject.schedulePdfs && (
                    <section>
                      <h5 className="text-[10px] font-bold tracking-widest uppercase text-stone-400 mb-4">安排表/PDF预览 Schedule</h5>
                      <div className="space-y-6">
                        {selectedProject.schedulePdfs.map((pdf, idx) => (
                          <div key={idx} className="rounded-xl overflow-hidden shadow-lg border border-stone-200">
                            <img 
                              src={pdf} 
                              alt={`Schedule ${idx + 1}`} 
                              className="w-full h-auto"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Storyboard Image for Storyboard category */}
                  {selectedProject.category === '分镜脚本' && selectedProject.storyboard && (
                    <section className="lg:hidden"> {/* Only show here on mobile if needed, but we want split layout */}
                      <h5 className="text-[10px] font-bold tracking-widest uppercase text-stone-400 mb-4">分镜预览 Storyboard</h5>
                      <img src={selectedProject.storyboard} alt="Storyboard" className="w-full rounded-xl" />
                    </section>
                  )}
                </div>
              </div>

              {/* Right Side: Info & Concept */}
              <div className="w-full lg:w-2/5 p-8 md:p-12 overflow-y-auto custom-scrollbar bg-brand-beige">
                <div className="mb-8">
                  <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-brand-sage mb-3 block whitespace-nowrap">
                    {selectedProject.category} / {selectedProject.year}
                  </span>
                  <h2 className="text-4xl md:text-5xl font-serif text-brand-olive mb-6">{selectedProject.title}</h2>
                  
                  <div className="grid grid-cols-2 gap-6 py-6 border-y border-brand-olive/10">
                    {selectedProject.duration && (
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-brand-sage" />
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-stone-400">时长 Duration</p>
                          <p className="text-sm font-medium text-brand-olive">{selectedProject.duration}</p>
                        </div>
                      </div>
                    )}
                    {selectedProject.role && (
                      <div className="flex items-center gap-3">
                        <User className="w-4 h-4 text-brand-sage" />
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-stone-400">职责 Role</p>
                          <p className="text-sm font-medium text-brand-olive">{selectedProject.role}</p>
                        </div>
                      </div>
                    )}
                    {selectedProject.client && (
                      <div className="flex items-center gap-3">
                        <Briefcase className="w-4 h-4 text-brand-sage" />
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-stone-400">委托 Client</p>
                          <p className="text-sm font-medium text-brand-olive">{selectedProject.client}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-8">
                  {/* Layout Reasoning for Script/Storyboard */}
                  {(selectedProject.category === '剧本' || selectedProject.category === '分镜脚本') && selectedProject.layoutReasoning && (
                    <section className="p-4 bg-brand-sage/10 rounded-xl border border-brand-sage/20">
                      <h4 className="text-[10px] font-bold tracking-widest uppercase text-brand-sage mb-2">布局说明 Layout Reasoning</h4>
                      <p className="text-xs text-brand-olive/70 italic leading-relaxed">
                        {selectedProject.layoutReasoning}
                      </p>
                    </section>
                  )}

                  {selectedProject.category === '剧本' ? (
                    <>
                      <section className="p-6 bg-brand-olive/5 rounded-2xl border border-brand-olive/10">
                        <h4 className="text-xs font-bold tracking-widest uppercase text-brand-olive mb-4 flex items-center gap-2">
                          <FileText className="w-4 h-4 text-brand-sage" />
                          剧本 Script
                        </h4>
                        <div className="text-stone-600 leading-relaxed font-mono text-sm whitespace-pre-wrap bg-white/50 p-4 rounded-lg border border-brand-olive/5">
                          {selectedProject.script}
                        </div>
                      </section>

                      <section>
                        <h4 className="text-xs font-bold tracking-widest uppercase text-brand-olive mb-4 flex items-center gap-2">
                          <PenTool className="w-4 h-4 text-brand-sage" />
                          剧本阐述 Script Statement
                        </h4>
                        <p className="text-stone-600 leading-relaxed font-light italic">
                          {selectedProject.scriptStatement}
                        </p>
                      </section>
                    </>
                  ) : selectedProject.category === '分镜脚本' ? (
                    <>
                      <section className="p-6 bg-brand-olive/5 rounded-2xl border border-brand-olive/10">
                        <h4 className="text-xs font-bold tracking-widest uppercase text-brand-olive mb-4 flex items-center gap-2">
                          <ImageIcon className="w-4 h-4 text-brand-sage" />
                          分镜脚本阐述 Storyboard Statement
                        </h4>
                        <p className="text-stone-600 leading-relaxed font-light italic">
                          {selectedProject.storyboardStatement}
                        </p>
                      </section>
                      {/* Storyboard full image on the text side to keep "one side images, one side text" logic but user might want it here */}
                      <section className="hidden lg:block">
                        <h4 className="text-xs font-bold tracking-widest uppercase text-brand-olive mb-4">分镜详情 Storyboard Detail</h4>
                        <img src={selectedProject.storyboard} alt="Storyboard" className="w-full rounded-lg shadow-sm" />
                      </section>
                    </>
                  ) : selectedProject.category === '活动统筹' ? (
                    <>
                      <section>
                        <h4 className="text-xs font-bold tracking-widest uppercase text-brand-olive mb-4 flex items-center gap-2">
                          <PenTool className="w-4 h-4 text-brand-sage" />
                          统筹策划阐述 Planning Statement
                        </h4>
                        <p className="text-stone-600 leading-relaxed font-light italic">
                          {selectedProject.planningStatement}
                        </p>
                      </section>
                    </>
                  ) : (
                    <>
                      <section>
                        <h4 className="text-xs font-bold tracking-widest uppercase text-brand-olive mb-4 flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-brand-sage" />
                          创作理念 Concept
                        </h4>
                        <p className="text-stone-600 leading-relaxed font-light italic">
                          {selectedProject.concept}
                        </p>
                      </section>

                      <section>
                        <h4 className="text-xs font-bold tracking-widest uppercase text-brand-olive mb-4 flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-brand-sage" />
                          项目简介 Intro
                        </h4>
                        <p className="text-stone-600 leading-relaxed font-light">
                          {selectedProject.description}
                        </p>
                      </section>
                    </>
                  )}

                  <div className="flex flex-wrap gap-2 pt-4">
                    {selectedProject.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-brand-olive/5 rounded-full text-[10px] text-brand-olive/60 font-medium">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 md:px-12 flex justify-between items-center bg-brand-beige/90 backdrop-blur-md border-b border-brand-sage/10 text-brand-olive shadow-sm">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-lg md:text-xl font-serif italic tracking-tight"
        >
          Aura Studio / 灵感工作室
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex gap-4 md:gap-8 text-[10px] md:text-sm uppercase tracking-widest font-semibold"
        >
          <a href="#home" className="hover:text-brand-sage transition-colors">首页</a>
          <a href="#projects" className="hover:text-brand-sage transition-colors">作品</a>
          <a href="#contact" className="hover:text-brand-sage transition-colors">联系</a>
        </motion.div>
      </nav>

      <main className="relative z-10 pt-16 md:pt-0">
        {/* Hero Section: The Train Carriage */}
        <section id="home" className="relative min-h-screen lg:h-screen flex items-center justify-center overflow-hidden bg-brand-olive py-20 lg:py-0">
          {/* The "Window" View (Moving Forest) */}
          <div className="absolute inset-0 z-0 flex items-center justify-center">
            <div className="relative w-[95vw] h-[90vh] lg:w-[85vw] lg:h-[75vh] overflow-hidden rounded-[30px] md:rounded-[40px] train-window-frame">
              {/* Moving Forest Layer */}
              <div className="moving-forest">
                <div 
                  className="w-full h-full bg-cover bg-center grayscale-[0.2] sepia-[0.1] brightness-[0.6]"
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop")' }}
                />
                <div 
                  className="w-full h-full bg-cover bg-center grayscale-[0.2] sepia-[0.1] brightness-[0.6]"
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop")' }}
                />
              </div>
              
              {/* Sunlight / God Rays */}
              <div className="absolute inset-0 sun-rays flickering-light pointer-events-none" />
              
              {/* Window Reflections */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-white/10 pointer-events-none" />
            </div>
          </div>

          {/* Interior Content: Personal Intro & Photo */}
          <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-10 lg:gap-24">
            {/* Profile Photo (Sitting in the carriage) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative w-full max-w-[280px] md:max-w-sm lg:max-w-md"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-white/10">
                <img 
                  src="https://picsum.photos/seed/designer-sitting/800/1000" 
                  alt="Designer Portrait" 
                  className="w-full h-full object-cover grayscale-[0.1] brightness-[0.8] contrast-[1.1]"
                  referrerPolicy="no-referrer"
                />
                {/* Sunlight hitting the person */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-cream/20 via-transparent to-transparent mix-blend-overlay flickering-light" />
              </div>
              {/* Decorative "Carriage Seat" shadow */}
              <div className="absolute -bottom-4 -left-4 w-full h-8 bg-black/40 blur-2xl rounded-full -z-10" />
            </motion.div>

            {/* Introduction Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="flex-1 text-white text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-3 mb-4 lg:mb-6">
                <div className="hidden lg:block h-[1px] w-8 bg-brand-cream/60" />
                <span className="text-brand-cream font-semibold tracking-[0.3em] uppercase text-[10px] md:text-xs drop-shadow-md">
                  Aura Studio / 首席设计师
                </span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-tight mb-6 lg:mb-8 drop-shadow-2xl">
                在行进的时光中 <br />
                <span className="italic text-brand-cream">捕捉设计的温度</span>
              </h1>
              
              <div className="space-y-4 lg:space-y-6 text-brand-beige/80 text-base md:text-lg font-light leading-relaxed max-w-xl mx-auto lg:mx-0 drop-shadow-md">
                <p>
                  我是 Aura，一名沉迷于光影与日常叙事的设计师。
                </p>
                <p className="hidden md:block">
                  对我而言，设计就像是一场永无止境的旅程。在这个移动的“车厢”里，我观察窗外飞速逝去的森林，捕捉那些被阳光亲吻的瞬间，并将它们转化为具有生命力的视觉语言。
                </p>
              </div>

              <div className="flex justify-center lg:justify-start mt-8 lg:mt-12">
                <a 
                  href="/resume.pdf" 
                  className="px-12 py-4 bg-brand-cream text-brand-olive rounded-full font-bold flex items-center gap-3 hover:bg-white transition-all shadow-xl shadow-black/30 group"
                >
                  查看简历 View Resume
                  <Download className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Decorative Carriage Elements (Top/Bottom bars) */}
          <div className="absolute top-0 left-0 w-full h-12 bg-gradient-to-b from-black/40 to-transparent z-30" />
          <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/60 to-transparent z-30" />
        </section>

        {/* Projects Section */}
        <section id="projects" className="relative py-32 px-6 md:px-12 lg:px-24 bg-brand-olive overflow-hidden">
          {/* Subtle forest background for the rest of the page too */}
          <div 
            className="absolute inset-0 opacity-10 grayscale pointer-events-none"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop")' }}
          />
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif mb-6 text-brand-cream">精选作品 Selected Works</h2>
                <p className="text-brand-cream/60 max-w-sm">定义我视觉语言的项目精选集。</p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                      activeCategory === cat 
                        ? 'bg-brand-cream text-brand-olive shadow-lg shadow-black/20' 
                        : 'bg-white/10 text-brand-cream/70 hover:bg-white/20'
                    }`}
                  >
                    {cat === 'All' ? '全部' : cat}
                  </button>
                ))}
              </div>
            </div>

            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    className="group cursor-pointer"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl mb-8 shadow-2xl shadow-black/40 border border-white/5">
                      <img 
                        src={project.imageUrl} 
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.1] sepia-[0.1] brightness-[0.9]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 right-4 bg-brand-cream/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase text-brand-olive">
                        {project.year}
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <h3 className="text-2xl font-serif text-brand-cream">{project.title}</h3>
                        <span className="text-[11px] font-bold tracking-widest uppercase text-brand-cream bg-white/10 px-3 py-1.5 rounded-md whitespace-nowrap flex-shrink-0 ml-4 border border-white/5">
                          {project.category}
                        </span>
                      </div>
                      <p className="text-brand-cream/70 text-sm leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {project.tags.map(tag => (
                          <span key={tag} className="text-[10px] text-brand-cream/40 italic">#{tag}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 md:px-12 lg:px-24 bg-brand-beige/95 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-serif mb-8 leading-tight text-brand-olive">
                让我们共同创造 <br />
                <span className="italic text-brand-sage">永恒之作 Timeless</span>
              </h2>
              <p className="text-stone-600 text-lg mb-12 max-w-md">
                无论您有项目想法还是只想打个招呼，我的收件箱随时欢迎您的宁静交谈。
              </p>
              
              <div className="space-y-6">
                <a 
                  href="mailto:hello@aurastudio.com" 
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-brand-olive/10 flex items-center justify-center group-hover:bg-brand-olive group-hover:text-white transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-stone-400">电子邮箱 Email</p>
                    <p className="text-lg font-medium text-brand-olive">hello@aurastudio.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-brand-olive/10 flex items-center justify-center group-hover:bg-brand-olive group-hover:text-white transition-all">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-stone-400">微信 WeChat</p>
                    <p className="text-lg font-medium text-brand-olive">Aura_Studio_Design</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-6 mt-12">
                <a href="#" className="text-stone-400 hover:text-brand-olive transition-colors"><Instagram className="w-6 h-6" /></a>
                <a href="#" className="text-stone-400 hover:text-brand-olive transition-colors"><Github className="w-6 h-6" /></a>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white p-8 rounded-3xl shadow-2xl shadow-black/10 border border-brand-cream relative z-10">
                <div className="aspect-square bg-brand-beige rounded-2xl flex items-center justify-center overflow-hidden border border-brand-cream">
                  <div className="text-center p-8">
                    <div className="w-48 h-48 mx-auto mb-6 bg-stone-100 rounded-xl flex items-center justify-center border-2 border-dashed border-stone-200">
                      <img 
                        src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=AuraStudioWeChat" 
                        alt="WeChat QR Code"
                        className="w-40 h-40 opacity-60 mix-blend-multiply"
                      />
                    </div>
                    <p className="text-sm font-serif italic text-stone-500">扫码添加微信 Connect on WeChat</p>
                  </div>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-sage/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-brand-olive/10 rounded-full blur-3xl" />
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 py-12 px-6 border-t border-brand-cream/20 text-center bg-brand-olive text-brand-cream">
        <p className="text-[10px] uppercase tracking-[0.3em] opacity-60 font-bold">
          © 2024 Aura Studio — 灵感工作室 · 宁静致远
        </p>
      </footer>
    </div>
  );
}
