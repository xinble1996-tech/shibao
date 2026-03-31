import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import SmartAdjustPanel from "../components/SmartAdjustPanel";
import HighlightPanel from "../components/HighlightPanel";
import MultiLanguagePanel from "../components/MultiLanguagePanel";

/**
 * 智能编辑页面 - AI视频编辑功能
 * 包含：AI切片、智能增减、关键内容识别、AI多语
 */
export default function Edit() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("edit");
  const [uploadedVideo, setUploadedVideo] = useState(null);
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [editResult, setEditResult] = useState(null);
  const [sliceClips, setSliceClips] = useState([]); // AI切片的详细数据
  const [isDragging, setIsDragging] = useState(false); // 拖拽状态
  const fileInputRef = useRef(null); // 文件输入引用

  // 组件卸载时清理 URL
  useEffect(() => {
    return () => {
      if (uploadedVideo?.url) {
        URL.revokeObjectURL(uploadedVideo.url);
      }
    };
  }, [uploadedVideo]);

  const menuItems = [
    { id: "generate", icon: "💡", label: "生成视频", path: "/generate" },
    { id: "edit", icon: "✂️", label: "智能剪辑", path: "/edit" },
    { id: "tagtitle", icon: "📝", label: "渠道分发", path: "/tagtitle" },
  ];

  const editFeatures = [
    {
      id: "slice",
      icon: "🎬",
      title: "AI切片",
      description: "智能识别视频精彩片段，自动分割成多个短视频",
      color: "from-blue-600 to-cyan-600",
    },
    {
      id: "adjust",
      icon: "⚡",
      title: "智能增减",
      description: "智能删除无效词、增加引导内容、替换关键词，按需精准编辑",
      color: "from-purple-600 to-pink-600",
    },
    {
      id: "highlight",
      icon: "🎯",
      title: "关键内容识别",
      description: "自动识别产品卖点、关键信息，生成高亮标记",
      color: "from-orange-600 to-red-600",
    },
    {
      id: "multilang",
      icon: "🌐",
      title: "AI多语",
      description: "一键生成多语言配音和字幕，支持20+种语言",
      color: "from-green-600 to-teal-600",
    },
  ];

  const handleMenuClick = (item) => {
    setActiveMenu(item.id);
    navigate(item.path);
  };

  // 触发文件选择
  const handleVideoUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // 处理拖拽事件
  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      // 模拟文件输入事件
      handleFileChange({ target: { files: [file], value: '' } });
    }
  };

  // 处理文件选择
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    
    if (!file) return;
    
    // 验证文件类型
    if (!file.type.startsWith('video/')) {
      alert('请选择有效的视频文件！\n\n支持的格式：MP4, MOV, AVI, MKV 等');
      return;
    }
    
    // 验证文件大小（最大 500MB）
    const maxSize = 500 * 1024 * 1024; // 500MB
    if (file.size > maxSize) {
      alert('文件过大！\n\n请选择小于 500MB 的视频文件');
      return;
    }
    
    // 释放之前的 URL（如果存在）
    if (uploadedVideo?.url) {
      URL.revokeObjectURL(uploadedVideo.url);
    }
    
    // 创建本地预览URL
    const videoUrl = URL.createObjectURL(file);
    console.log('创建视频 URL:', videoUrl);
    
    // 获取视频信息
    const video = document.createElement('video');
    video.preload = 'metadata';
    
    video.onloadedmetadata = () => {
      console.log('视频元数据加载成功');
      const duration = Math.floor(video.duration);
      const minutes = Math.floor(duration / 60);
      const seconds = duration % 60;
      const durationStr = `${minutes}:${String(seconds).padStart(2, '0')}`;
      
      setUploadedVideo({
        url: videoUrl,
        name: file.name,
        duration: durationStr,
        size: formatFileSize(file.size),
        file: file,
      });
      
      console.log('视频上传成功:', {
        name: file.name,
        duration: durationStr,
        size: formatFileSize(file.size),
      });
    };
    
    video.onerror = (error) => {
      console.error('视频加载错误:', error);
      alert('视频加载失败，请选择有效的视频文件！\n\n可能原因：\n- 文件损坏\n- 不支持的编码格式\n- 文件读取权限问题');
      URL.revokeObjectURL(videoUrl);
    };
    
    video.src = videoUrl;
    
    // 清空 input 以便可以上传同一个文件
    event.target.value = '';
  };

  // 格式化文件大小
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  // 处理功能选择
  const handleFeatureSelect = (feature) => {
    setSelectedFeature(feature);
    
    // 关键内容识别、智能增减和AI多语功能直接进入
    if (feature.id === "highlight" || feature.id === "adjust" || feature.id === "multilang") {
      setEditResult({
        featureId: feature.id,
        featureTitle: feature.title,
        videoUrl: uploadedVideo.url,
        summary: "",
        details: [],
      });
    }
  };

  // 开始处理
  const handleStartProcessing = () => {
    if (!selectedFeature) {
      alert("请先选择一个编辑功能！");
      return;
    }

    // 智能增减、关键内容识别和AI多语功能不需要等待，直接展示界面
    if (selectedFeature.id === "adjust" || selectedFeature.id === "highlight" || selectedFeature.id === "multilang") {
      setEditResult({
        featureId: selectedFeature.id,
        featureTitle: selectedFeature.title,
        videoUrl: uploadedVideo.url,
        summary: "",
        details: [],
      });
      return;
    }

    setIsProcessing(true);
    
    setTimeout(() => {
      // AI切片功能生成详细的切片数据
      if (selectedFeature.id === "slice") {
        const clips = [
          {
            id: 1,
            title: "片段1：产品开箱展示",
            timeRange: "00:00 - 00:45",
            startTime: 0,
            endTime: 45,
            duration: 45,
            summary: "展示产品外包装和开箱过程，突出精美包装设计和产品第一印象",
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            thumbnail: "https://via.placeholder.com/400x225/1e3a8a/ffffff?text=Clip+1"
          },
          {
            id: 2,
            title: "片段2：核心功能演示",
            timeRange: "00:45 - 01:30",
            startTime: 45,
            endTime: 90,
            duration: 45,
            summary: "详细演示产品的核心功能特性，包括操作流程和使用场景展示",
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            thumbnail: "https://via.placeholder.com/400x225/8b5cf6/ffffff?text=Clip+2"
          },
          {
            id: 3,
            title: "片段3：用户评价与总结",
            timeRange: "01:30 - 02:30",
            startTime: 90,
            endTime: 150,
            duration: 60,
            summary: "真实用户使用反馈和产品优势总结，强化购买决策",
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            thumbnail: "https://via.placeholder.com/400x225/06b6d4/ffffff?text=Clip+3"
          }
        ];
        setSliceClips(clips);
      }
      
      setEditResult({
        featureId: selectedFeature.id,
        featureTitle: selectedFeature.title,
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        summary: getResultSummary(selectedFeature.id),
        details: getResultDetails(selectedFeature.id),
      });
      setIsProcessing(false);
    }, 3000);
  };

  const getResultSummary = (featureId) => {
    const summaries = {
      slice: "已识别3个精彩片段，总时长2分30秒",
      adjust: "已优化视频节奏，缩短15秒冗余内容，延长10秒高光时刻",
      highlight: "已识别8个关键卖点，标记6处产品亮点",
      multilang: "已生成英语、日语、韩语配音和字幕",
    };
    return summaries[featureId];
  };

  const getResultDetails = (featureId) => {
    const details = {
      slice: [
        { label: "片段1", value: "产品展示 (0:00-0:45)" },
        { label: "片段2", value: "功能演示 (0:45-1:30)" },
        { label: "片段3", value: "用户评价 (1:30-2:30)" },
      ],
      adjust: [
        { label: "加速片段", value: "开场白、过渡场景" },
        { label: "延长片段", value: "产品特写、核心功能" },
        { label: "优化比例", value: "黄金分割点对齐" },
      ],
      highlight: [
        { label: "卖点1", value: "高性价比" },
        { label: "卖点2", value: "创新设计" },
        { label: "卖点3", value: "优质材料" },
      ],
      multilang: [
        { label: "英语", value: "配音 + 字幕" },
        { label: "日语", value: "配音 + 字幕" },
        { label: "韩语", value: "配音 + 字幕" },
      ],
    };
    return details[featureId];
  };

  const handleReEdit = () => {
    setEditResult(null);
    setSelectedFeature(null);
    setSliceClips([]);
  };

  // 批量下载切片视频
  const handleBatchDownload = () => {
    sliceClips.forEach((clip, index) => {
      setTimeout(() => {
        const link = document.createElement('a');
        link.href = clip.videoUrl;
        link.download = `${clip.title}.mp4`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, index * 500); // 每个下载间隔500ms
    });
  };

  // 编辑切片时长
  const handleEditClipDuration = (clipId, newStartTime, newEndTime) => {
    setSliceClips(prevClips => 
      prevClips.map(clip => {
        if (clip.id === clipId) {
          return {
            ...clip,
            startTime: newStartTime,
            endTime: newEndTime,
            duration: newEndTime - newStartTime,
            timeRange: `${formatTime(newStartTime)} - ${formatTime(newEndTime)}`
          };
        }
        return clip;
      })
    );
  };

  // 格式化时间（秒转为 mm:ss）
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleDownload = () => {
    window.open(editResult.videoUrl, "_blank");
  };

  return (
    <div className="relative min-h-screen flex bg-[#0a0a0f] overflow-hidden">
      {/* 高级背景光影渲染效果 */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1e3a8a]/40 via-[#0f172a]/60 to-[#0a0a0f] mix-blend-lighten" />
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#3b82f6]/30 via-[#2563eb]/10 to-transparent blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.8, 0.6] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#06b6d4]/20 via-[#0891b2]/10 to-transparent blur-2xl"
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_transparent_40%,_rgba(10,10,15,0.8)_100%)]" />
        
        {/* 流光条 */}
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
      </motion.div>

      {/* 左侧导航栏 */}
      <motion.div 
        className="relative z-10 w-64 bg-[#0f1117]/80 backdrop-blur-xl border-r border-white/5 flex flex-col"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => navigate("/")}>
            <motion.div 
              className="w-10 h-10 rounded-lg flex items-center justify-center shadow-lg relative overflow-hidden"
              whileHover={{ scale: 1.1, rotate: 5 }}
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"
              }}
            >
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L22 20H2L12 2Z" fill="url(#logo-gradient)" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M12 8L17 17H7L12 8Z" fill="white" fillOpacity="0.3"/>
                <defs>
                  <linearGradient id="logo-gradient" x1="2" y1="2" x2="22" y2="20">
                    <stop offset="0%" stopColor="#E0E7FF" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
            <h1 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">视爆AI</h1>
          </div>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-2">
          {menuItems.map((item, index) => (
            <motion.button
              key={item.id}
              onClick={() => handleMenuClick(item)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeMenu === item.id
                  ? "bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-500/30 shadow-lg shadow-blue-500/10"
                  : "hover:bg-white/5 border border-transparent"
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className={`text-sm font-medium ${activeMenu === item.id ? "text-white" : "text-gray-400"}`}>
                {item.label}
              </span>
            </motion.button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5">
          <motion.div 
            className="text-xs text-gray-500 text-center"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            让产品自己会说话
          </motion.div>
        </div>
      </motion.div>

      {/* 右侧主内容区 */}
      <div className="relative z-10 flex-1 overflow-y-auto">
        <motion.div 
          className="h-full flex flex-col"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {!uploadedVideo ? (
            <div className="flex-1 flex flex-col">
              <div className="flex-1 grid grid-cols-2 gap-8 p-8">
                <motion.div
                  className="flex flex-col justify-center space-y-8 px-12"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {/* 副标题 - 彩色渐变滚动效果 */}
                  <motion.h2 
                    className="text-4xl font-bold leading-relaxed relative"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    style={{
                      background: "linear-gradient(90deg, #06b6d4, #3b82f6, #8b5cf6, #06b6d4, #3b82f6)",
                      backgroundSize: "200% 100%",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      animation: "gradient-scroll 8s linear infinite"
                    }}
                  >
                    AI智能编辑，让创作更简单
                  </motion.h2>

                  {/* 功能特点列表 */}
                  <motion.div
                    className="space-y-5 pt-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <div className="flex items-center space-x-4 text-gray-300 text-lg">
                      <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/50"></div>
                      <span>智能识别视频精彩片段</span>
                    </div>
                    <div className="flex items-center space-x-4 text-gray-300 text-lg">
                      <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg shadow-purple-500/50"></div>
                      <span>AI优化视频节奏与时长</span>
                    </div>
                    <div className="flex items-center space-x-4 text-gray-300 text-lg">
                      <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-orange-500 to-red-500 shadow-lg shadow-orange-500/50"></div>
                      <span>自动标记关键内容卖点</span>
                    </div>
                    <div className="flex items-center space-x-4 text-gray-300 text-lg">
                      <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-green-500 to-teal-500 shadow-lg shadow-green-500/50"></div>
                      <span>一键生成多语言配音</span>
                    </div>
                  </motion.div>
                </motion.div>

                {/* 右侧：视频上传区 - 简洁版 */}
                <motion.div
                  className="flex items-center justify-center"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  onDragEnter={handleDragEnter}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <motion.div
                    className={`w-full max-w-lg bg-[#1a1d2e]/40 backdrop-blur-md rounded-3xl p-16 border transition-all ${
                      isDragging 
                        ? 'border-blue-500/50 bg-blue-500/10 shadow-lg shadow-blue-500/20' 
                        : 'border-white/5'
                    }`}
                    whileHover={{ borderColor: "rgba(255, 255, 255, 0.1)" }}
                    animate={isDragging ? { scale: 1.02 } : { scale: 1 }}
                  >
                    {/* 隐藏的文件输入 */}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="video/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    
                    <div className="flex flex-col items-center justify-center space-y-8">
                      {/* 上传图标 - 简化版 */}
                      <motion.div
                        className={`w-24 h-24 rounded-2xl flex items-center justify-center border cursor-pointer transition-all ${
                          isDragging 
                            ? 'bg-blue-600/20 border-blue-500/50' 
                            : 'bg-[#2a2d3e]/60 border-white/10'
                        }`}
                        onClick={handleVideoUpload}
                        whileHover={{ scale: 1.05, borderColor: "rgba(59, 130, 246, 0.5)" }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {isDragging ? (
                          <motion.svg 
                            className="w-12 h-12 text-blue-400" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: "spring" }}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                          </motion.svg>
                        ) : (
                          <svg className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                          </svg>
                        )}
                      </motion.div>

                      <div className="text-center">
                        <p className="text-gray-400 text-base mb-6">
                          {isDragging ? '释放以上传视频' : '点击上传，或拖拽文件到此处'}
                        </p>
                        
                        <motion.button
                          onClick={handleVideoUpload}
                          className="px-10 py-3 bg-[#2a2d3e]/80 hover:bg-[#2a2d3e] text-gray-300 hover:text-white rounded-full text-sm font-medium transition-all border border-white/10"
                          whileHover={{ scale: 1.02, borderColor: "rgba(255, 255, 255, 0.2)" }}
                          whileTap={{ scale: 0.98 }}
                        >
                          上传视频
                        </motion.button>
                        
                        <p className="text-xs text-gray-600 mt-4">
                          支持 MP4, MOV, AVI, MKV 等格式，最大 500MB
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              <motion.div
                className="p-8 pt-0"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <div className="max-w-6xl mx-auto">
                  <h3 className="text-2xl font-bold text-white mb-6 text-center">AI编辑功能</h3>
                  
                  <div className="grid grid-cols-4 gap-4">
                    {editFeatures.map((feature, index) => (
                      <motion.div
                        key={feature.id}
                        className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                      >
                        <div className="flex flex-col items-center text-center space-y-3">
                          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg`}>
                            <span className="text-2xl">{feature.icon}</span>
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-white mb-1">{feature.title}</h4>
                            <p className="text-xs text-gray-400 leading-relaxed">{feature.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          ) : (
            <div className="w-full px-8 space-y-8">
              <motion.div
                className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex gap-6 p-6">
                  {/* 左侧：视频播放器 - 自适应大小 */}
                  <div className="flex-1">
                    <div className="relative bg-black rounded-2xl overflow-hidden shadow-lg" style={{ paddingBottom: '56.25%' }}>
                      <video 
                        key={uploadedVideo.url} // 添加 key 确保重新渲染
                        src={uploadedVideo.url}
                        controls
                        preload="auto"
                        className="absolute inset-0 w-full h-full object-contain"
                        onError={(e) => {
                          console.error('视频加载错误:', e);
                          alert('视频加载失败，请重新上传！');
                        }}
                        onLoadedData={() => {
                          console.log('视频加载成功');
                        }}
                      />
                    </div>
                  </div>
                  
                  {/* 右侧：视频信息 */}
                  <div className="w-80 space-y-4">
                    <h3 className="text-xl font-bold text-white mb-4">视频信息</h3>
                    <div className="space-y-3">
                      <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                        <div className="text-xs text-gray-400 mb-1">文件名</div>
                        <div className="text-sm text-white font-medium break-all">{uploadedVideo.name}</div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                        <div className="text-xs text-gray-400 mb-1">时长</div>
                        <div className="text-sm text-white font-medium">{uploadedVideo.duration}</div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                        <div className="text-xs text-gray-400 mb-1">大小</div>
                        <div className="text-sm text-white font-medium">{uploadedVideo.size}</div>
                      </div>
                    </div>
                    <motion.button
                      onClick={() => {
                        // 释放旧的 URL
                        if (uploadedVideo?.url) {
                          URL.revokeObjectURL(uploadedVideo.url);
                        }
                        setUploadedVideo(null);
                        setEditResult(null);
                        setSelectedFeature(null);
                        setSliceClips([]);
                      }}
                      className="w-full mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm font-medium transition-all border border-white/20"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      重新上传
                    </motion.button>
                  </div>
                </div>
              </motion.div>

              {!editResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-6">选择编辑功能</h3>
                  
                  <div className="grid grid-cols-2 gap-6">
                    {editFeatures.map((feature, index) => (
                      <motion.div
                        key={feature.id}
                        onClick={() => handleFeatureSelect(feature)}
                        className={`cursor-pointer bg-[#1a1d2e]/60 backdrop-blur-xl rounded-2xl p-6 border transition-all ${
                          selectedFeature?.id === feature.id
                            ? "border-blue-500/50 shadow-lg shadow-blue-500/20"
                            : "border-white/10 hover:border-white/20"
                        }`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        whileHover={{ scale: 1.02, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-start space-x-4">
                          <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                            <span className="text-3xl">{feature.icon}</span>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xl font-bold text-white mb-2">{feature.title}</h4>
                            <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                          </div>
                          {selectedFeature?.id === feature.id && (
                            <motion.div
                              className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 300 }}
                            >
                              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            </motion.div>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    className="mt-8 flex justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    <motion.button
                      onClick={handleStartProcessing}
                      disabled={!selectedFeature || isProcessing}
                      className="px-12 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      whileHover={selectedFeature && !isProcessing ? { scale: 1.05, boxShadow: "0 15px 50px rgba(59, 130, 246, 0.6)" } : {}}
                      whileTap={selectedFeature && !isProcessing ? { scale: 0.95 } : {}}
                    >
                      {isProcessing ? (
                        <span className="flex items-center space-x-3">
                          <motion.div
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                          />
                          <span>AI处理中...</span>
                        </span>
                      ) : (
                        "开始智能编辑"
                      )}
                    </motion.button>
                  </motion.div>
                </motion.div>
              )}

              <AnimatePresence>
                {isProcessing && (
                  <motion.div
                    className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-12 border border-white/10"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <div className="flex flex-col items-center justify-center space-y-6">
                      <motion.div
                        className="w-20 h-20 rounded-full border-4 border-blue-500/30 border-t-blue-500"
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      />
                      <div className="text-center">
                        <h3 className="text-2xl font-bold text-white mb-2">🤖 AI正在处理视频...</h3>
                        <p className="text-gray-400">请稍候，智能分析进行中</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence mode="wait">
                {editResult && (
                  <motion.div
                    key="edit-result"
                    className="space-y-6"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -50 }}
                  >
                    {/* AI切片结果展示 */}
                    {editResult.featureId === "slice" && sliceClips.length > 0 ? (
                      <>
                        {/* 标题区 */}
                        <motion.div
                          className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="text-3xl font-bold text-white mb-2 flex items-center space-x-3">
                                <span>✨</span>
                                <span>{editResult.featureTitle} 完成</span>
                              </h3>
                              <p className="text-gray-400">共识别 {sliceClips.length} 个精彩片段，总时长 {sliceClips.reduce((acc, clip) => acc + clip.duration, 0)} 秒</p>
                            </div>
                            <motion.div
                              className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                            >
                              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            </motion.div>
                          </div>
                        </motion.div>

                        {/* 切片列表 */}
                        <div className="space-y-4">
                          {sliceClips.map((clip, index) => (
                            <ClipCard 
                              key={clip.id}
                              clip={clip}
                              index={index}
                              onEditDuration={handleEditClipDuration}
                            />
                          ))}
                        </div>

                        {/* 操作按钮 */}
                        <motion.div
                          className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                        >
                          <div className="flex justify-between items-center">
                            <div className="text-xs text-gray-500 flex items-center space-x-2">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span>{new Date().toLocaleString()}</span>
                            </div>

                            <div className="flex space-x-3">
                              <motion.button
                                onClick={handleReEdit}
                                className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm font-medium transition-all border border-white/20 flex items-center space-x-2"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                                <span>重新编辑</span>
                              </motion.button>
                              
                              <motion.button
                                onClick={handleBatchDownload}
                                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-sm font-medium shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
                                whileHover={{ scale: 1.05, y: -2, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.5)" }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                                <span>批量下载切片 ({sliceClips.length})</span>
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      </>
                    ) : editResult.featureId === "adjust" ? (
                      // 智能增减功能展示
                      <SmartAdjustPanel 
                        videoUrl={uploadedVideo.url}
                        onComplete={() => {
                          // 完成后的操作
                        }}
                        onCancel={handleReEdit}
                      />
                    ) : editResult.featureId === "highlight" ? (
                      // 关键内容识别功能展示
                      <HighlightPanel 
                        videoUrl={uploadedVideo.url}
                        onComplete={(data) => {
                          // 完成后的操作，可以下载带高亮的视频
                          console.log("高亮数据:", data);
                        }}
                        onCancel={handleReEdit}
                      />
                    ) : editResult.featureId === "multilang" ? (
                      // AI多语功能展示
                      <MultiLanguagePanel 
                        videoUrl={uploadedVideo.url}
                        onComplete={(data) => {
                          // 完成后的操作
                          console.log("多语言视频:", data);
                        }}
                        onCancel={handleReEdit}
                      />
                    ) : (
                      // 其他功能的结果展示
                      <motion.div
                        className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <div className="p-6 border-b border-white/5 bg-gradient-to-r from-blue-600/10 to-indigo-600/10">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="text-2xl font-bold text-white mb-2">✨ {editResult.featureTitle} 完成</h3>
                              <p className="text-gray-400">{editResult.summary}</p>
                            </div>
                            <motion.div
                              className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                            >
                              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            </motion.div>
                          </div>
                        </div>

                        <div className="p-6">
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <h4 className="text-lg font-bold text-white mb-4">处理后视频</h4>
                              <video 
                                src={editResult.videoUrl}
                                controls
                                className="w-full rounded-2xl bg-black shadow-lg"
                              />
                            </div>
                            <div>
                              <h4 className="text-lg font-bold text-white mb-4">处理详情</h4>
                              <div className="space-y-3">
                                {editResult.details.map((detail, index) => (
                                  <motion.div
                                    key={index}
                                    className="bg-white/5 rounded-xl p-4 border border-white/10"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                  >
                                    <div className="text-xs text-gray-400 mb-1">{detail.label}</div>
                                    <div className="text-sm text-white font-medium">{detail.value}</div>
                                  </motion.div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="p-6 bg-[#0f1117]/50 border-t border-white/5">
                          <div className="flex justify-between items-center">
                            <div className="text-xs text-gray-500 flex items-center space-x-2">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span>{new Date().toLocaleString()}</span>
                            </div>

                            <div className="flex space-x-3">
                              <motion.button
                                onClick={handleReEdit}
                                className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm font-medium transition-all border border-white/20 flex items-center space-x-2"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                                <span>重新编辑</span>
                              </motion.button>
                              
                              <motion.button
                                onClick={handleDownload}
                                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-sm font-medium shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
                                whileHover={{ scale: 1.05, y: -2, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.5)" }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                                <span>下载视频</span>
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

/**
 * 切片卡片组件 - 展示单个切片的详细信息
 */
function ClipCard({ clip, index, onEditDuration }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = clip.videoUrl;
    link.download = `${clip.title}.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + index * 0.1 }}
    >
      <div className="p-6">
        <div className="grid grid-cols-3 gap-6">
          {/* 左侧：视频预览 */}
          <div className="col-span-1">
            <div className="relative group cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
              <video 
                src={clip.videoUrl}
                poster={clip.thumbnail}
                className="w-full rounded-xl bg-black"
                style={{ aspectRatio: "16/9" }}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* 中间：切片信息 */}
          <div className="col-span-2 space-y-4">
            {/* 标题 */}
            <div>
              <h4 className="text-xl font-bold text-white mb-3">{clip.title}</h4>
              
              {/* 时间显示和编辑按钮 */}
              {!isEditing && (
                <div className="flex items-center space-x-3 mb-3">
                  <div className="flex items-center space-x-2 text-gray-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm font-medium">{clip.timeRange}</span>
                  </div>
                  <div className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded">
                    {clip.duration}秒
                  </div>
                  <motion.button
                    onClick={() => setIsEditing(true)}
                    className="px-3 py-1 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 hover:text-blue-300 border border-blue-500/30 rounded-lg text-xs font-medium transition-all flex items-center space-x-1"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    <span>编辑时长</span>
                  </motion.button>
                </div>
              )}
            </div>

            {/* 时间轴编辑器 */}
            {isEditing && (
              <TimelineEditor 
                clip={clip}
                onSave={(newStart, newEnd) => {
                  onEditDuration(clip.id, newStart, newEnd);
                  setIsEditing(false);
                }}
                onCancel={() => setIsEditing(false)}
              />
            )}

            {/* 切片总结 */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h5 className="text-sm font-medium text-gray-400 mb-2">内容总结</h5>
              <p className="text-sm text-gray-300 leading-relaxed">{clip.summary}</p>
            </div>

            {/* 操作按钮 */}
            <div className="flex space-x-3">
              <motion.button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex-1 px-4 py-2 bg-white/10 hover:bg-white/15 text-white rounded-lg text-sm font-medium transition-all border border-white/10 flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span>预览播放</span>
              </motion.button>
              
              <motion.button
                onClick={handleDownload}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg text-sm font-medium shadow-lg transition-all flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02, boxShadow: "0 8px 25px rgba(59, 130, 246, 0.4)" }}
                whileTap={{ scale: 0.98 }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span>下载此片段</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* 展开的视频播放器 */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="border-t border-white/10 p-6 bg-black/20"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <video 
              src={clip.videoUrl}
              controls
              autoPlay
              className="w-full rounded-xl bg-black shadow-2xl"
              style={{ maxHeight: "500px" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/**
 * 时间轴编辑器组件 - 类似剪映的拖动时间轴编辑
 */
function TimelineEditor({ clip, onSave, onCancel }) {
  const [startTime, setStartTime] = useState(clip.startTime);
  const [endTime, setEndTime] = useState(clip.endTime);
  const [isDraggingStart, setIsDraggingStart] = useState(false);
  const [isDraggingEnd, setIsDraggingEnd] = useState(false);
  const [previewTime, setPreviewTime] = useState(clip.startTime);
  const timelineRef = useRef(null);
  const videoRef = useRef(null);

  const totalDuration = 150; // 总视频时长150秒
  const minClipDuration = 5; // 最小切片时长5秒

  // 格式化时间
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // 更新视频预览
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = previewTime;
    }
  }, [previewTime]);

  // 处理拖拽
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!timelineRef.current) return;
      
      const rect = timelineRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const newTime = Math.round((x / rect.width) * totalDuration);

      if (isDraggingStart) {
        const maxStart = endTime - minClipDuration;
        const finalTime = Math.max(0, Math.min(newTime, maxStart));
        setStartTime(finalTime);
        setPreviewTime(finalTime);
      } else if (isDraggingEnd) {
        const minEnd = startTime + minClipDuration;
        const finalTime = Math.max(minEnd, Math.min(newTime, totalDuration));
        setEndTime(finalTime);
        setPreviewTime(finalTime);
      }
    };

    const handleMouseUp = () => {
      setIsDraggingStart(false);
      setIsDraggingEnd(false);
    };

    if (isDraggingStart || isDraggingEnd) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDraggingStart, isDraggingEnd, startTime, endTime]);

  const startPercent = (startTime / totalDuration) * 100;
  const endPercent = (endTime / totalDuration) * 100;
  const duration = endTime - startTime;

  return (
    <motion.div
      className="bg-[#0f1117]/80 rounded-xl p-4 border border-blue-500/30 shadow-lg space-y-4"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
    >
      {/* 视频预览窗口 */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 space-y-3">
          {/* 时间显示 */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-400">
                <span className="text-blue-400 font-medium">{formatTime(startTime)}</span>
                <span className="mx-2">-</span>
                <span className="text-blue-400 font-medium">{formatTime(endTime)}</span>
              </div>
              <div className="text-xs text-gray-500 bg-blue-600/20 px-2 py-1 rounded border border-blue-500/30">
                时长: {duration}秒
              </div>
            </div>
            {(isDraggingStart || isDraggingEnd) && (
              <motion.div
                className="text-xs text-blue-400 bg-blue-600/20 px-3 py-1 rounded-full border border-blue-500/30 flex items-center space-x-1"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>预览: {formatTime(previewTime)}</span>
              </motion.div>
            )}
          </div>

          {/* 时间轴 */}
          <div className="relative" ref={timelineRef}>
            {/* 背景轨道 */}
            <div className="h-12 bg-white/5 rounded-lg relative overflow-hidden">
              {/* 刻度线 */}
              <div className="absolute inset-0 flex">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="flex-1 border-r border-white/5 relative">
                    <div className="absolute bottom-0 left-0 text-[10px] text-gray-600 px-1">
                      {i * 10}s
                    </div>
                  </div>
                ))}
              </div>

              {/* 选中区域 */}
              <motion.div
                className="absolute top-0 bottom-0 bg-gradient-to-r from-blue-600/40 to-indigo-600/40 border-y-2 border-blue-500"
                style={{ 
                  left: `${startPercent}%`, 
                  right: `${100 - endPercent}%` 
                }}
                animate={{ scale: isDraggingStart || isDraggingEnd ? 1.02 : 1 }}
              >
                {/* 选中区域的条纹效果 */}
                <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.05)_10px,rgba(255,255,255,0.05)_20px)]"></div>
              </motion.div>

              {/* 左侧拖拽手柄 */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 w-4 h-10 bg-blue-500 rounded-full cursor-ew-resize shadow-lg flex items-center justify-center border-2 border-white z-10"
                style={{ left: `${startPercent}%`, marginLeft: '-8px' }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  setIsDraggingStart(true);
                  setPreviewTime(startTime);
                }}
                whileHover={{ scale: 1.2 }}
                animate={{ 
                  scale: isDraggingStart ? 1.3 : 1,
                  boxShadow: isDraggingStart ? "0 0 20px rgba(59, 130, 246, 0.8)" : "0 0 10px rgba(59, 130, 246, 0.5)"
                }}
              >
                <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                </svg>
              </motion.div>

              {/* 右侧拖拽手柄 */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 w-4 h-10 bg-blue-500 rounded-full cursor-ew-resize shadow-lg flex items-center justify-center border-2 border-white z-10"
                style={{ left: `${endPercent}%`, marginLeft: '-8px' }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  setIsDraggingEnd(true);
                  setPreviewTime(endTime);
                }}
                whileHover={{ scale: 1.2 }}
                animate={{ 
                  scale: isDraggingEnd ? 1.3 : 1,
                  boxShadow: isDraggingEnd ? "0 0 20px rgba(59, 130, 246, 0.8)" : "0 0 10px rgba(59, 130, 246, 0.5)"
                }}
              >
                <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
              </motion.div>
            </div>
          </div>
        </div>

        {/* 右侧：视频预览 */}
        <div className="col-span-1">
          <div className="relative rounded-xl overflow-hidden bg-black border-2 border-white/10 shadow-lg">
            <video 
              ref={videoRef}
              src={clip.videoUrl}
              className="w-full h-auto"
              style={{ aspectRatio: "16/9" }}
              muted
            />
            {/* 预览标签 */}
            <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-xs text-white font-medium flex items-center space-x-1">
              <svg className="w-3 h-3 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>实时预览</span>
            </div>
            {/* 拖拽时显示当前时间 */}
            <AnimatePresence>
              {(isDraggingStart || isDraggingEnd) && (
                <motion.div
                  className="absolute bottom-2 right-2 bg-blue-600 px-3 py-1 rounded-lg text-sm text-white font-bold shadow-lg"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  {formatTime(previewTime)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="mt-2 text-xs text-gray-500 text-center">
            拖动手柄实时查看视频帧
          </div>
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="flex justify-end space-x-2 pt-2 border-t border-white/10">
        <motion.button
          onClick={onCancel}
          className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white rounded-lg text-sm font-medium transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          取消
        </motion.button>
        <motion.button
          onClick={() => onSave(startTime, endTime)}
          className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg text-sm font-medium shadow-lg transition-all flex items-center space-x-2"
          whileHover={{ scale: 1.05, boxShadow: "0 8px 25px rgba(59, 130, 246, 0.5)" }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>保存修改</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
