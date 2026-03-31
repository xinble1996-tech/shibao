import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * AI多语面板组件
 * 自动生成多语言音频和字幕
 */
export default function MultiLanguagePanel({ videoUrl, onComplete, onCancel }) {
  const [step, setStep] = useState("select"); // select, generating, result
  const [mode, setMode] = useState("audio"); // audio: AI多语配音, script: 文案生成配音
  const [scriptText, setScriptText] = useState(""); // 文案内容
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatingProgress, setGeneratingProgress] = useState(0);
  const [currentGeneratingLang, setCurrentGeneratingLang] = useState("");
  const [generatedVideos, setGeneratedVideos] = useState([]);
  const [previewVideo, setPreviewVideo] = useState(null);

  // 可用语言列表
  // 可用语言列表
  const availableLanguages = [
    { code: "gb", name: "英语", flag: "🇬🇧", nativeName: "English" },
    { code: "es", name: "西班牙语", flag: "🇪🇸", nativeName: "Español" },
    { code: "fr", name: "法语", flag: "🇫🇷", nativeName: "Français" },
    { code: "sa", name: "阿拉伯语", flag: "🇸🇦", nativeName: "العربية" },
    { code: "it", name: "意大利语", flag: "🇮🇹", nativeName: "Italiano" },
    { code: "pl", name: "波兰语", flag: "🇵🇱", nativeName: "Polski" },
    { code: "de", name: "德语", flag: "🇩🇪", nativeName: "Deutsch" },
    { code: "nl", name: "荷兰语", flag: "🇳🇱", nativeName: "Nederlands" },
    { code: "pt", name: "葡萄牙语", flag: "🇵🇹", nativeName: "Português" },
    { code: "ru", name: "俄语", flag: "🇷🇺", nativeName: "Русский" },
    { code: "jp", name: "日语", flag: "🇯🇵", nativeName: "日本語" },
    { code: "kr", name: "韩语", flag: "🇰🇷", nativeName: "한국어" },
  ];

  // 切换语言选择
  const toggleLanguage = (langCode) => {
    if (selectedLanguages.includes(langCode)) {
      setSelectedLanguages(selectedLanguages.filter(code => code !== langCode));
    } else {
      setSelectedLanguages([...selectedLanguages, langCode]);
    }
  };

  // 全选/取消全选
  const toggleSelectAll = () => {
    if (selectedLanguages.length === availableLanguages.length) {
      setSelectedLanguages([]);
    } else {
      setSelectedLanguages(availableLanguages.map(lang => lang.code));
    }
  };

  // 开始生成
  const startGeneration = async () => {
    if (selectedLanguages.length === 0) {
      alert("请至少选择一种语言");
      return;
    }
    
    // 如果是文案生成配音模式，检查文案是否输入
    if (mode === "script" && !scriptText.trim()) {
      alert("请输入文案内容");
      return;
    }

    setStep("generating");
    setIsGenerating(true);
    setGeneratingProgress(0);
    setGeneratedVideos([]);

    // 模拟生成过程
    for (let i = 0; i < selectedLanguages.length; i++) {
      const langCode = selectedLanguages[i];
      const language = availableLanguages.find(l => l.code === langCode);
      
      setCurrentGeneratingLang(language.name);
      
      // 步骤1: 提取音频
      await simulateStep(`${mode === 'audio' ? '提取' : '生成'}${language.name}音频...`, 15);
      
      // 步骤2: 语音识别
      await simulateStep(`识别${language.name}语音内容...`, 15);
      
      // 步骤3: 翻译
      await simulateStep(`翻译为${language.name}...`, 20);
      
      // 步骤4: 生成配音
      await simulateStep(`生成${language.name}配音...`, 25);
      
      // 步骤5: 生成字幕
      await simulateStep(`生成${language.name}字幕...`, 15);
      
      // 步骤6: 合成视频
      await simulateStep(`合成${language.name}视频...`, 10);
      
      // 生成完成
              const generatedVideo = {
          id: Date.now() + i,
          language: language,
          videoUrl: videoUrl, // 实际应该是生成的新视频URL
          mode: mode, // 保存生成模式
          status: "completed",
          duration: "02:35",
          fileSize: "45.2 MB",
          audioQuality: "高清",
          subtitleFormat: "SRT",
          generatedAt: new Date().toLocaleString("zh-CN"),
        };
      
      setGeneratedVideos(prev => [...prev, generatedVideo]);
      setGeneratingProgress(((i + 1) / selectedLanguages.length) * 100);
    }

    setIsGenerating(false);
    setStep("result");
  };

  const simulateStep = (message, duration) => {
    return new Promise((resolve) => {
      setTimeout(resolve, duration * 30); // 加速模拟
    });
  };

  // 下载单个视频
  const downloadVideo = (video) => {
    const link = document.createElement('a');
    link.href = video.videoUrl;
    link.download = `video-${video.language.code}-${Date.now()}.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 一键下载所有
  const downloadAll = () => {
    generatedVideos.forEach((video, index) => {
      setTimeout(() => {
        downloadVideo(video);
      }, index * 500); // 间隔下载，避免浏览器阻止
    });
  };

  return (
    <div className="w-full space-y-6">
      {/* 标题 */}
      <motion.div
        className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-3xl font-bold text-white mb-2 flex items-center space-x-3">
              <span>🌍</span>
              <span>AI多语 - {mode === "audio" ? "智能多语言配音" : "文案配音生成"}</span>
            </h3>
            <p className="text-gray-400">
              {mode === "audio" 
                ? "自动提取视频音频，生成多语言配音和字幕，一键覆盖全球市场" 
                : "基于自定义文案，AI智能生成多语言配音和字幕"}
            </p>
          </div>
          {step === "result" && (
            <motion.button
              onClick={downloadAll}
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-medium flex items-center space-x-2 shadow-lg"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(34, 197, 94, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>一键下载全部</span>
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* 语言选择界面 */}
      {step === "select" && (
        <>
          {/* 功能选项 */}
          <motion.div
            className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h4 className="text-lg font-bold text-white mb-4">选择功能模式</h4>
            <div className="grid grid-cols-2 gap-4">
              {/* AI多语配音 */}
              <motion.button
                onClick={() => setMode("audio")}
                className={`relative p-6 rounded-2xl border-2 transition-all text-left ${
                  mode === "audio"
                    ? "bg-gradient-to-br from-blue-600/30 to-purple-600/30 border-blue-500 shadow-lg shadow-blue-500/30"
                    : "bg-[#0f1117]/80 border-white/10 hover:border-white/30 hover:bg-[#1a1d2e]/60"
                }`}
                whileHover={{ scale: 1.02, y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* 选中标记 */}
                {mode === "audio" && (
                  <motion.div
                    className="absolute top-4 right-4 w-7 h-7 bg-blue-500 rounded-full flex items-center justify-center shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  >
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                )}
                
                <div className="flex items-start space-x-4 mb-4">
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                    mode === "audio" 
                      ? "bg-gradient-to-br from-blue-600 to-purple-600" 
                      : "bg-white/10"
                  }`}>
                    <span className="text-3xl">🎙️</span>
                  </div>
                  <div className="flex-1">
                    <h5 className={`text-xl font-bold mb-2 ${
                      mode === "audio" ? "text-white" : "text-gray-300"
                    }`}>
                      AI多语配音
                    </h5>
                    <div className="flex items-center space-x-2 mb-3">
                      <span className={`text-xs px-2 py-1 rounded ${
                        mode === "audio" 
                          ? "bg-blue-600/30 text-blue-300 border border-blue-500/50" 
                          : "bg-white/10 text-gray-400"
                      }`}>
                        基于原视频音频
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        mode === "audio" 
                          ? "bg-purple-600/30 text-purple-300 border border-purple-500/50" 
                          : "bg-white/10 text-gray-400"
                      }`}>
                        推荐
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <p className={`text-sm leading-relaxed ${
                    mode === "audio" ? "text-gray-300" : "text-gray-500"
                  }`}>
                    适用于视频已有音频讲述内容的场景。AI将自动提取视频中的音频内容，识别并翻译为目标语言，生成对应的多语配音和字幕。
                  </p>
                  <div className={`flex items-start space-x-2 text-xs ${
                    mode === "audio" ? "text-blue-300" : "text-gray-500"
                  }`}>
                    <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>保持原视频节奏和情感，翻译更准确</span>
                  </div>
                </div>
              </motion.button>

              {/* 文案生成配音 */}
              <motion.button
                onClick={() => setMode("script")}
                className={`relative p-6 rounded-2xl border-2 transition-all text-left ${
                  mode === "script"
                    ? "bg-gradient-to-br from-green-600/30 to-teal-600/30 border-green-500 shadow-lg shadow-green-500/30"
                    : "bg-[#0f1117]/80 border-white/10 hover:border-white/30 hover:bg-[#1a1d2e]/60"
                }`}
                whileHover={{ scale: 1.02, y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* 选中标记 */}
                {mode === "script" && (
                  <motion.div
                    className="absolute top-4 right-4 w-7 h-7 bg-green-500 rounded-full flex items-center justify-center shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  >
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                )}
                
                <div className="flex items-start space-x-4 mb-4">
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                    mode === "script" 
                      ? "bg-gradient-to-br from-green-600 to-teal-600" 
                      : "bg-white/10"
                  }`}>
                    <span className="text-3xl">📝</span>
                  </div>
                  <div className="flex-1">
                    <h5 className={`text-xl font-bold mb-2 ${
                      mode === "script" ? "text-white" : "text-gray-300"
                    }`}>
                      文案生成配音
                    </h5>
                    <div className="flex items-center space-x-2 mb-3">
                      <span className={`text-xs px-2 py-1 rounded ${
                        mode === "script" 
                          ? "bg-green-600/30 text-green-300 border border-green-500/50" 
                          : "bg-white/10 text-gray-400"
                      }`}>
                        基于自定义文案
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        mode === "script" 
                          ? "bg-teal-600/30 text-teal-300 border border-teal-500/50" 
                          : "bg-white/10 text-gray-400"
                      }`}>
                        灵活定制
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <p className={`text-sm leading-relaxed ${
                    mode === "script" ? "text-gray-300" : "text-gray-500"
                  }`}>
                    适用于无音频或需要重新配音的视频。您可以输入自定义文案，AI将结合视频内容智能生成多语言配音和字幕，完美匹配视频节奏。
                  </p>
                  <div className={`flex items-start space-x-2 text-xs ${
                    mode === "script" ? "text-green-300" : "text-gray-500"
                  }`}>
                    <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>自由定制文案内容，AI智能匹配视频节奏</span>
                  </div>
                </div>
              </motion.button>
            </div>
          </motion.div>

          {/* 文案输入框（仅在文案生成配音模式下显示） */}
          <AnimatePresence>
            {mode === "script" && (
              <motion.div
                className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
                initial={{ opacity: 0, height: 0, y: -20 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-start space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-600 to-teal-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">✍️</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-white mb-1">输入配音文案</h4>
                    <p className="text-sm text-gray-400">
                      请输入您想要为视频配音的文案内容，AI将根据文案生成多语言配音
                    </p>
                  </div>
                </div>
                
                <textarea
                  value={scriptText}
                  onChange={(e) => setScriptText(e.target.value)}
                  placeholder="例如：欢迎来到我们的产品展示！今天为大家带来一款革命性的产品...\n\n请输入完整的配音文案，AI将智能匹配视频节奏和画面。"
                  className="w-full h-40 p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-all resize-none"
                  rows={6}
                />
                
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>已输入 {scriptText.length} 字符</span>
                    {scriptText.length > 0 && (
                      <span className="text-green-400">✓ 文案已输入</span>
                    )}
                  </div>
                  {scriptText.length === 0 && (
                    <div className="flex items-center space-x-2 text-xs text-yellow-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>请先输入文案再选择语言</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 快捷操作 */}
          <motion.div
            className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-white font-medium">
                  已选择 <span className="text-blue-400 text-xl font-bold">{selectedLanguages.length}</span> 种语言
                </span>
                {mode === "script" && !scriptText.trim() && (
                  <div className="flex items-center space-x-2 px-3 py-1.5 bg-yellow-600/20 border border-yellow-500/30 rounded-lg">
                    <svg className="w-4 h-4 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span className="text-sm text-yellow-400 font-medium">请先输入配音文案</span>
                  </div>
                )}
                {selectedLanguages.length > 0 && (
                  <div className="flex items-center space-x-3">
                    {selectedLanguages.slice(0, 8).map(code => {
                      const lang = availableLanguages.find(l => l.code === code);
                      return (
                        <div key={code} className="flex items-center space-x-1.5 bg-blue-600/20 border border-blue-500/30 rounded-lg px-3 py-1.5">
                          <span className="text-sm font-bold text-white uppercase">{lang.code}</span>
                          <span className="text-sm font-medium text-white">{lang.name}</span>
                        </div>
                      );
                    })}
                    {selectedLanguages.length > 8 && (
                      <span className="text-white text-sm bg-white/10 rounded-lg px-3 py-1.5 font-medium">+{selectedLanguages.length - 8}</span>
                    )}
                  </div>
                )}
              </div>
              <motion.button
                onClick={toggleSelectAll}
                className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg text-sm font-medium border border-blue-500/30"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {selectedLanguages.length === availableLanguages.length ? "取消全选" : "全选"}
              </motion.button>
            </div>
          </motion.div>

          {/* 语言网格 */}
          <motion.div
            className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h4 className="text-lg font-bold text-white mb-4">选择目标语言</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {availableLanguages.map((language, index) => {
                const isSelected = selectedLanguages.includes(language.code);
                return (
                  <motion.button
                    key={language.code}
                    onClick={() => toggleLanguage(language.code)}
                    className={`relative p-6 rounded-2xl border-2 transition-all group ${
                      isSelected
                        ? "bg-gradient-to-br from-blue-600/30 to-purple-600/30 border-blue-500 shadow-lg shadow-blue-500/30"
                        : "bg-[#0f1117]/80 border-white/10 hover:border-white/30 hover:bg-[#1a1d2e]/60"
                    }`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* 选中标记 */}
                    {isSelected && (
                      <motion.div
                        className="absolute top-3 right-3 w-7 h-7 bg-blue-500 rounded-full flex items-center justify-center shadow-lg"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 500, damping: 25 }}
                      >
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </motion.div>
                    )}

                    <div className="flex flex-col items-center space-y-4">
                      {/* 语言代码 */}
                      <div className="flex flex-col items-center space-y-2">
                        <div className={`text-4xl font-black tracking-wider ${
                          isSelected ? "text-white" : "text-gray-400 group-hover:text-gray-300"
                        }`}>
                          {language.code.toUpperCase()}
                        </div>
                      </div>
                      
                      {/* 语言名称 */}
                      <div className="text-center space-y-1">
                        <div className={`text-lg font-bold ${
                          isSelected ? "text-white" : "text-gray-300 group-hover:text-white"
                        }`}>
                          {language.name}
                        </div>
                        <div className={`text-sm ${
                          isSelected ? "text-blue-200" : "text-gray-500 group-hover:text-gray-400"
                        }`}>
                          {language.nativeName}
                        </div>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* 操作按钮 */}
          <motion.div
            className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex justify-between items-center">
              <div className="text-xs text-gray-500 flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>
                  {mode === "audio" 
                    ? `生成时间约 ${selectedLanguages.length * 2}-${selectedLanguages.length * 3} 分钟` 
                    : `基于文案生成，预计 ${selectedLanguages.length * 2}-${selectedLanguages.length * 3} 分钟`}
                </span>
              </div>

              <div className="flex space-x-3">
                <motion.button
                  onClick={onCancel}
                  className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm font-medium transition-all border border-white/20 flex items-center space-x-2"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>取消</span>
                </motion.button>
                
                <motion.button
                  onClick={startGeneration}
                  disabled={selectedLanguages.length === 0 || (mode === "script" && !scriptText.trim())}
                  className={`px-6 py-2.5 rounded-xl text-sm font-medium shadow-lg flex items-center space-x-2 ${
                    selectedLanguages.length === 0 || (mode === "script" && !scriptText.trim())
                      ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-xl"
                  }`}
                  whileHover={selectedLanguages.length > 0 && (mode === "audio" || scriptText.trim()) ? { scale: 1.05, y: -2 } : {}}
                  whileTap={selectedLanguages.length > 0 && (mode === "audio" || scriptText.trim()) ? { scale: 0.95 } : {}}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>开始生成</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}

      {/* 生成中界面 */}
      {step === "generating" && (
        <motion.div
          className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-12 border border-white/10"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="flex flex-col items-center justify-center space-y-6">
            {/* 动画图标 */}
            <motion.div className="relative w-32 h-32">
              <motion.div
                className="absolute inset-0 rounded-full border-4 border-blue-500/30 border-t-blue-500"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-4 rounded-full border-4 border-purple-500/30 border-b-purple-500"
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-5xl">🌍</span>
              </div>
            </motion.div>

            {/* 状态文本 */}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2">
                正在生成 {currentGeneratingLang}
              </h3>
              <p className="text-gray-400 mb-2">
                AI正在处理音频、字幕和配音...
              </p>
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-full">
                <span className="text-sm text-blue-300">
                  {mode === "audio" ? "🎙️ AI多语配音模式" : "📝 文案生成配音模式"}
                </span>
              </div>
            </div>

            {/* 总体进度条 */}
            <div className="w-full max-w-md">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>总体进度</span>
                <span>{Math.round(generatingProgress)}%</span>
              </div>
              <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${generatingProgress}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* 已完成列表 */}
            {generatedVideos.length > 0 && (
              <div className="w-full max-w-md bg-white/5 rounded-xl p-4 border border-white/10">
                <h4 className="text-sm font-medium text-white mb-3">已完成：</h4>
                <div className="space-y-2">
                  {generatedVideos.map((video, index) => (
                    <motion.div
                      key={video.id}
                      className="flex items-center space-x-3 text-sm"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600/30 to-purple-600/30 border border-blue-500/50 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-black text-white">{video.language.code.toUpperCase()}</span>
                      </div>
                      <span className="text-green-400">✓</span>
                      <span className="text-gray-300">{video.language.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            <p className="text-xs text-gray-500 text-center">
              请勿关闭此窗口，生成过程可能需要几分钟
            </p>
          </div>
        </motion.div>
      )}

      {/* 结果展示界面 */}
      {step === "result" && (
        <>
          {/* 统计信息 */}
          <motion.div
            className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/30 rounded-3xl p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="grid grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">{generatedVideos.length}</div>
                <div className="text-sm text-gray-400">生成语言</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">100%</div>
                <div className="text-sm text-gray-400">生成成功率</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">
                  {(generatedVideos.length * 45.2).toFixed(1)}MB
                </div>
                <div className="text-sm text-gray-400">总文件大小</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-1">HD</div>
                <div className="text-sm text-gray-400">音频质量</div>
              </div>
            </div>
          </motion.div>

          {/* 视频列表 */}
          <motion.div
            className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h4 className="text-lg font-bold text-white mb-4">生成的多语言视频</h4>
            <div className="space-y-3">
              {generatedVideos.map((video, index) => (
                <motion.div
                  key={video.id}
                  className="bg-white/5 rounded-xl border border-white/10 hover:border-white/20 transition-all overflow-hidden"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      {/* 左侧信息 */}
                      <div className="flex items-center space-x-4 flex-1">
                        {/* 语言代码 */}
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600/30 to-purple-600/30 border-2 border-blue-500/50 flex items-center justify-center">
                          <span className="text-2xl font-black text-white">{video.language.code.toUpperCase()}</span>
                        </div>
                        
                        {/* 详细信息 */}
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h5 className="text-lg font-bold text-white">{video.language.name}</h5>
                            <span className="text-sm text-gray-400">({video.language.nativeName})</span>
                            <span className="px-2 py-1 bg-green-600/20 text-green-400 rounded-lg text-xs font-medium border border-green-500/30">
                              已完成
                            </span>
                            <span className={`px-2 py-1 rounded-lg text-xs font-medium border ${
                              video.mode === "audio"
                                ? "bg-blue-600/20 text-blue-400 border-blue-500/30"
                                : "bg-teal-600/20 text-teal-400 border-teal-500/30"
                            }`}>
                              {video.mode === "audio" ? "🎙️ AI配音" : "📝 文案配音"}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 text-xs text-gray-400">
                            <span className="flex items-center space-x-1">
                              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span>{video.duration}</span>
                            </span>
                            <span>·</span>
                            <span>{video.fileSize}</span>
                            <span>·</span>
                            <span>{video.audioQuality}</span>
                            <span>·</span>
                            <span>{video.subtitleFormat}</span>
                            <span>·</span>
                            <span className="text-blue-400">{video.generatedAt}</span>
                          </div>
                        </div>
                      </div>

                      {/* 右侧操作按钮 */}
                      <div className="flex items-center space-x-2">
                        {/* 预览按钮 */}
                        <motion.button
                          onClick={() => setPreviewVideo(video)}
                          className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg text-sm font-medium border border-blue-500/30 flex items-center space-x-2"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          <span>预览</span>
                        </motion.button>

                        {/* 下载按钮 */}
                        <motion.button
                          onClick={() => downloadVideo(video)}
                          className="px-4 py-2 bg-green-600/20 hover:bg-green-600/30 text-green-400 rounded-lg text-sm font-medium border border-green-500/30 flex items-center space-x-2"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                          </svg>
                          <span>下载</span>
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* 操作按钮 */}
          <motion.div
            className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex justify-between items-center">
              <div className="text-xs text-gray-500 flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>所有语言视频已生成完成</span>
              </div>

              <div className="flex space-x-3">
                <motion.button
                  onClick={() => {
                    setStep("select");
                    setSelectedLanguages([]);
                    setScriptText("");
                    setMode("audio");
                  }}
                  className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm font-medium transition-all border border-white/20 flex items-center space-x-2"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span>继续生成</span>
                </motion.button>
                
                <motion.button
                  onClick={onCancel}
                  className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl text-sm font-medium shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
                  whileHover={{ scale: 1.05, y: -2, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>完成</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}

      {/* 视频预览模态框 */}
      <AnimatePresence>
        {previewVideo && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewVideo(null)}
          >
            <motion.div
              className="bg-[#1a1d2e] rounded-3xl p-6 max-w-4xl w-full mx-4 border border-white/10 shadow-2xl"
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* 标题 */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/30 to-purple-600/30 border-2 border-blue-500/50 flex items-center justify-center">
                    <span className="text-xl font-black text-white">{previewVideo.language.code.toUpperCase()}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{previewVideo.language.name}版本</h3>
                    <p className="text-sm text-gray-400">{previewVideo.language.nativeName}</p>
                  </div>
                </div>
                <motion.button
                  onClick={() => setPreviewVideo(null)}
                  className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>

              {/* 视频播放器 */}
              <div className="bg-black rounded-xl overflow-hidden mb-4">
                <video
                  src={previewVideo.videoUrl}
                  controls
                  autoPlay
                  className="w-full"
                  style={{ aspectRatio: "16/9" }}
                />
              </div>

              {/* 信息和操作 */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <span>{previewVideo.duration}</span>
                  <span>·</span>
                  <span>{previewVideo.fileSize}</span>
                  <span>·</span>
                  <span>{previewVideo.audioQuality}</span>
                </div>
                <motion.button
                  onClick={() => downloadVideo(previewVideo)}
                  className="px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-medium flex items-center space-x-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>下载此视频</span>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
