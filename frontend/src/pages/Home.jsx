import React from "react";
import { motion } from "framer-motion";

/**
 * 首页，包括居中文案，流光背景、呼吸光晕箭头
 */
export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-[#0a0a0f] overflow-hidden">
      {/* 高级背景光影渲染效果 */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        {/* 中心径向渐变光晕 - 聚光灯效果 */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1e3a8a]/40 via-[#0f172a]/60 to-[#0a0a0f] mix-blend-lighten" />
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#3b82f6]/30 via-[#2563eb]/10 to-transparent blur-3xl"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.6, 0.8, 0.6]
          }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        />
        {/* 次级光源 */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#06b6d4]/20 via-[#0891b2]/10 to-transparent blur-2xl"
          animate={{ 
            scale: [1.1, 1, 1.1],
            opacity: [0.5, 0.7, 0.5]
          }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
        />
        
        {/* 边缘暗角增强 */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_transparent_40%,_rgba(10,10,15,0.8)_100%)]" />
        
        {/* 流金岁月 - 微妙的金色点缀 */}
        <motion.div
          className="absolute w-64 h-64 top-1/4 left-1/4 rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#fbbf24]/15 via-[#f59e0b]/5 to-transparent blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1], 
            opacity: [0.2, 0.4, 0.2],
            x: [0, 30, 0],
            y: [0, -20, 0]
          }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-56 h-56 bottom-1/4 right-1/4 rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#a855f7]/15 via-[#9333ea]/5 to-transparent blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2], 
            opacity: [0.3, 0.5, 0.3],
            x: [0, -30, 0],
            y: [0, 30, 0]
          }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 1 }}
        />
        
        {/* 动态流光条 - 适配深色背景 */}
        <motion.div
          className="absolute w-1/3 h-1 left-1/4 top-1/3 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent blur-xl rounded" 
          animate={{ x: [0, 300, 0], opacity: [0, 0.5, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
        />
        <motion.div
          className="absolute w-2/5 h-1.5 left-10 top-1/2 bg-gradient-to-r from-transparent via-blue-400/40 to-transparent blur-2xl rounded"
          animate={{ x: [0, 350, 0], opacity: [0, 0.6, 0] }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear", delay: 3 }}
        />
        <motion.div
          className="absolute h-1.5 w-1/2 right-12 bottom-1/3 bg-gradient-to-l from-transparent via-indigo-400/35 to-transparent blur-2xl rounded"
          animate={{ x: [0, -400, 0], opacity: [0, 0.5, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear", delay: 2 }}
        />
        <motion.div
          className="absolute w-1/4 h-1 right-1/3 top-2/3 bg-gradient-to-r from-transparent via-sky-400/30 to-transparent blur-xl rounded"
          animate={{ x: [0, 250, 0], opacity: [0, 0.4, 0] }}
          transition={{ repeat: Infinity, duration: 7, ease: "linear", delay: 4 }}
        />
        
        {/* 边角光影点缀 */}
        <motion.div
          className="absolute top-10 left-10 w-40 h-40 rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/15 to-transparent blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/12 to-transparent blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1.5 }}
        />
        <motion.div
          className="absolute top-1/2 right-10 w-36 h-36 rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500/10 to-transparent blur-3xl"
          animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 2.5 }}
        />
      </motion.div>
      {/* 中心内容居中 */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center w-full h-full">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight drop-shadow-xl">
          视爆AI：智能视频创作工坊
        </h1>
        <h2 className="text-lg md:text-2xl text-[#d3daff] font-medium mb-7">图文一键生成视频 · AI智能剪辑 · 多语配音</h2>
        {/* 箭头引导，增强呼吸感特效 */}
        <div className="relative flex flex-col items-center group cursor-pointer select-none" onClick={()=>window.location.href='/generate'}>
          {/* 多层呼吸光晕 - 最外层 */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-radial from-indigo-500/20 to-transparent blur-3xl z-0 pointer-events-none"
            animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          />
          {/* 中层光晕 */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-gradient-radial from-blue-400/30 to-transparent blur-2xl z-0 pointer-events-none"
            animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut", delay: 0.2 }}
          />
          {/* 内层光晕 */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-radial from-fuchsia-400/40 to-transparent blur-xl z-0 pointer-events-none"
            animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut", delay: 0.4 }}
          />
          {/* 金色光环 */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border-2 border-[#ffd700]/20 z-0 pointer-events-none"
            animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeOut" }}
          />
          {/* 箭头主体 */}
          <motion.div
            className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-fuchsia-400 flex items-center justify-center shadow-2xl duration-200"
            whileHover={{ scale: 1.12, filter: "brightness(1.2)", boxShadow: "0 0 30px rgba(99, 102, 241, 0.5)" }}
            whileTap={{ scale: 0.98 }}
            animate={{ 
              boxShadow: [
                "0 10px 30px rgba(99, 102, 241, 0.3)",
                "0 10px 40px rgba(232, 121, 249, 0.4)",
                "0 10px 30px rgba(99, 102, 241, 0.3)"
              ]
            }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <motion.svg 
              viewBox="0 0 32 32" 
              width="38" 
              height="38" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              animate={{ x: [0, 3, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <path d="M10 16h12m0 0l-6-6m6 6l-6 6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </motion.svg>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
