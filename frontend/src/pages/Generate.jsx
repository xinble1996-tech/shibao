import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

/**
 * 视频生成页面 - 完整交互流程
 * 支持：初始状态 -> 加载中 -> 完成状态
 */
export default function Generate() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("generate");
  const [videoRecords, setVideoRecords] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [productImages, setProductImages] = useState([]);
  const [productDescription, setProductDescription] = useState("");
  const fileInputRef = useRef(null);

  const menuItems = [
    { id: "generate", icon: "💡", label: "生成视频", path: "/generate" },
    { id: "edit", icon: "✂️", label: "智能剪辑", path: "/edit" },
    { id: "tagtitle", icon: "📝", label: "渠道分发", path: "/tagtitle" },
  ];

  const handleMenuClick = (item) => {
    setActiveMenu(item.id);
    navigate(item.path);
  };

  // 模拟生成视频
  const handleGenerate = async () => {
    if (!productDescription.trim() && productImages.length === 0) {
      alert("请上传图片或输入文案！");
      return;
    }

    setIsGenerating(true);
    
    // 模拟 API 调用，3秒后返回结果
    setTimeout(() => {
      const newVideo = {
        id: Date.now(),
        prompt: productDescription,
        images: [...productImages],
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // 示例视频
        createdAt: new Date().toLocaleString(),
      };
      setVideoRecords([newVideo, ...videoRecords]);
      setIsGenerating(false);
      // 清空输入
      setProductDescription("");
      setProductImages([]);
    }, 3000);
  };

  // 删除图片
  const handleRemoveImage = (index) => {
    setProductImages(productImages.filter((_, i) => i !== index));
  };

  // 处理图片上传
  const handleImageUpload = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newImages = [];
      for (let i = 0; i < Math.min(files.length, 4 - productImages.length); i++) {
        const file = files[i];
        if (file.type.startsWith('image/')) {
          newImages.push(URL.createObjectURL(file));
        }
      }
      setProductImages([...productImages, ...newImages]);
    }
  };

  // 触发文件选择
  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  // 重新编辑
  const handleReEdit = (video) => {
    setProductDescription(video.prompt);
    setProductImages(video.images);
    // 滚动到底部
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  // 再次生成 - 使用当前视频记录的图片和文案重新生成
  const handleRegenerate = (video) => {
    if (isGenerating) return; // 如果正在生成，则不执行
    
    setIsGenerating(true);
    
    // 滚动到顶部查看加载状态
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    // 模拟 API 调用，3秒后返回结果
    setTimeout(() => {
      const newVideo = {
        id: Date.now(),
        prompt: video.prompt, // 使用原视频的文案
        images: [...video.images], // 使用原视频的图片
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // 示例视频
        createdAt: new Date().toLocaleString(),
      };
      setVideoRecords([newVideo, ...videoRecords]); // 添加新记录到顶部
      setIsGenerating(false);
      
      // 生成完成后，稍等一下再滚动，让用户看到新视频
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 100);
    }, 3000);
  };

  // 下载视频
  const handleDownload = (videoUrl) => {
    window.open(videoUrl, "_blank");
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
              {/* 3D三角形Logo */}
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
      <div className="relative z-10 flex-1 overflow-y-auto pb-32">
        <motion.div 
          className={`max-w-5xl mx-auto p-8 space-y-8 ${videoRecords.length === 0 && !isGenerating ? 'flex flex-col justify-center min-h-screen' : ''}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* 顶部欢迎语 - 仅在无视频记录时显示 */}
          {videoRecords.length === 0 && !isGenerating && (
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-6xl font-bold text-white mb-6 tracking-tight">
                Hi，朋友
              </h2>
              <p className="text-2xl text-gray-400 font-light leading-relaxed">
                开启视爆AI之旅，让好产品自己会说话
              </p>
            </motion.div>
          )}

          {/* 加载状态 */}
          <AnimatePresence>
            {isGenerating && (
              <motion.div
                className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-12 border border-white/10"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <div className="flex flex-col items-center justify-center space-y-6">
                  {/* 加载动画 */}
                  <motion.div
                    className="w-20 h-20 rounded-full border-4 border-blue-500/30 border-t-blue-500"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  />
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-2">🎬 AI正在生成视频...</h3>
                    <p className="text-gray-400">请稍候，魔法正在发生</p>
                  </div>
                </div>
              </motion.div>
          )}
          </AnimatePresence>

          {/* 视频记录列表 - 参考图2的卡片式布局 */}
          <AnimatePresence>
            {videoRecords.map((video, index) => (
              <motion.div
                key={video.id}
                className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ delay: index * 0.1 }}
              >
                {/* 头部：文案和图片 */}
                <div className="p-6 border-b border-white/5">
                  <div>
                    {/* 文案描述 */}
                    <p className="text-white text-base leading-relaxed mb-3">
                      {video.prompt}
                    </p>
                    {/* 图片列表 */}
                    {video.images.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {video.images.map((img, idx) => (
                          <img 
                            key={idx} 
                            src={img} 
                            alt="product" 
                            className="w-20 h-20 rounded-xl object-cover border border-white/20 shadow-md"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* 中间：视频展示 - 缩小预览窗口 */}
                <div className="relative">
                  <video 
                    src={video.videoUrl}
                    controls
                    className="w-full bg-black"
                    style={{ maxHeight: "350px" }}
                  />
                </div>

                {/* 底部：操作按钮 */}
                <div className="p-6 bg-[#0f1117]/50">
                  <div className="flex items-center justify-between">
                    {/* 时间戳 */}
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{video.createdAt}</span>
                    </div>

                    {/* 操作按钮 */}
                    <div className="flex space-x-3">
                      <motion.button
                        onClick={() => handleReEdit(video)}
                        disabled={isGenerating}
                        className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm font-medium transition-all border border-white/20 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        whileHover={!isGenerating ? { scale: 1.05, y: -2 } : {}}
                        whileTap={!isGenerating ? { scale: 0.95 } : {}}
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span>重新编辑</span>
                      </motion.button>
                      <motion.button
                        onClick={() => handleRegenerate(video)}
                        disabled={isGenerating}
                        className="px-5 py-2.5 bg-blue-600/20 hover:bg-blue-600/30 text-white rounded-xl text-sm font-medium transition-all border border-blue-500/30 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        whileHover={!isGenerating ? { scale: 1.05, y: -2 } : {}}
                        whileTap={!isGenerating ? { scale: 0.95 } : {}}
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span>再次生成</span>
                      </motion.button>
                      <motion.button
                        onClick={() => handleDownload(video.videoUrl)}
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
            ))}
          </AnimatePresence>

          {/* 图片上传区 - 仅在初始状态显示 */}
          {videoRecords.length === 0 && !isGenerating && (
            <motion.div
              className="space-y-8 max-w-3xl mx-auto w-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {/* 图片网格区域 */}
              {productImages.length > 0 && (
                <div className="grid grid-cols-4 gap-4">
                  {productImages.map((img, index) => (
                    <motion.div
                      key={index}
                      className="aspect-square rounded-2xl overflow-hidden relative group border border-white/20 bg-white/5 backdrop-blur-sm"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 * index }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <img src={img} alt="product" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                          onClick={() => handleRemoveImage(index)}
                          className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-xs font-medium hover:bg-red-600 transition-colors shadow-lg"
                        >
                          删除
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* 上传按钮和输入框 */}
              <motion.div
                className="bg-gradient-to-br from-[#1a1d2e]/60 to-[#1a1d2e]/40 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl"
                whileHover={{ boxShadow: "0 20px 60px rgba(59, 130, 246, 0.15)" }}
              >
                <div className="flex items-center space-x-4 p-4">
                  {/* 上传图片按钮 - 圆形加号 */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <motion.button
                    onClick={triggerFileUpload}
                    className="w-14 h-14 rounded-full bg-gradient-to-br from-white/10 to-white/5 hover:from-white/20 hover:to-white/10 flex items-center justify-center transition-all duration-300 border border-white/20 flex-shrink-0 group"
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg className="w-7 h-7 text-gray-300 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </motion.button>

                  {/* 输入框 */}
                  <input
                    type="text"
                    value={productDescription}
                    onChange={(e) => setProductDescription(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
                    placeholder="上传商品链接，结合商品图片，描述你想要生成的视频内容"
                    className="flex-1 h-14 px-6 bg-transparent text-white placeholder-gray-500 focus:outline-none text-lg font-light tracking-wide"
                  />

                  {/* 发送按钮 - 圆形箭头 */}
                  <motion.button
                    onClick={handleGenerate}
                    disabled={isGenerating || (!productDescription.trim() && productImages.length === 0)}
                    className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                    whileHover={!isGenerating ? { scale: 1.1, boxShadow: "0 10px 40px rgba(59, 130, 246, 0.6)" } : {}}
                    whileTap={!isGenerating ? { scale: 0.9 } : {}}
                  >
                    {isGenerating ? (
                      <motion.div
                        className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      />
                    ) : (
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                      </svg>
                    )}
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* 底部输入区 - 固定悬浮于底部 */}
        </motion.div>
      </div>

      {videoRecords.length > 0 && (
        <motion.div
          className="fixed bottom-6 left-64 right-6 z-50 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <motion.div
            className="bg-gradient-to-br from-[#1a1d2e]/90 to-[#1a1d2e]/80 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-2xl"
            whileHover={{ boxShadow: "0 20px 60px rgba(59, 130, 246, 0.2)" }}
          >
            <div className="flex items-center space-x-3 p-3">
              {/* 上传图片按钮 - 圆形加号 */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
              <motion.button
                onClick={triggerFileUpload}
                className="w-12 h-12 rounded-full bg-gradient-to-br from-white/10 to-white/5 hover:from-white/20 hover:to-white/10 flex items-center justify-center transition-all duration-300 border border-white/20 flex-shrink-0 group"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </motion.button>

              {/* 输入框 */}
              <input
                type="text"
                value={productDescription}
                onChange={(e) => setProductDescription(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
                placeholder="继续描述你的创意，或上传更多图片..."
                className="flex-1 h-12 px-6 bg-transparent text-white placeholder-gray-500 focus:outline-none text-base font-light tracking-wide"
              />

              {/* 发送按钮 - 圆形箭头 */}
              <motion.button
                onClick={handleGenerate}
                disabled={isGenerating || (!productDescription.trim() && productImages.length === 0)}
                className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                whileHover={!isGenerating ? { scale: 1.1, boxShadow: "0 10px 40px rgba(59, 130, 246, 0.6)" } : {}}
                whileTap={!isGenerating ? { scale: 0.9 } : {}}
              >
                {isGenerating ? (
                  <motion.div
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  />
                ) : (
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                )}
              </motion.button>
            </div>

            {/* 已上传图片预览 - 小缩略图 */}
            {productImages.length > 0 && (
              <motion.div 
                className="flex space-x-2 mt-3 px-3"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
              >
                {productImages.map((img, index) => (
                  <motion.div
                    key={index}
                    className="relative group"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <img 
                      src={img} 
                      alt="preview" 
                      className="w-12 h-12 rounded-lg object-cover border border-white/20"
                    />
                    <button
                      onClick={() => handleRemoveImage(index)}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                    >
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
