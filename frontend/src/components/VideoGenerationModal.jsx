import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * 视频生成进度模态框
 */
export default function VideoGenerationModal({ isOpen, highlights, videoUrl, onClose, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState("");
  const [isGenerating, setIsGenerating] = useState(true);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen && isGenerating) {
      generateVideo();
    }
  }, [isOpen]);

  const generateVideo = async () => {
    try {
      setError(null);
      setProgress(0);
      
      // 步骤1: 准备视频数据
      setCurrentStep("准备视频数据...");
      await simulateDelay(800);
      setProgress(15);

      // 步骤2: 分析高亮文本位置
      setCurrentStep("分析高亮文本位置...");
      await simulateDelay(1000);
      setProgress(30);

      // 步骤3: 渲染文本图层
      setCurrentStep(`渲染${highlights.length}个文本图层...`);
      for (let i = 0; i < highlights.length; i++) {
        await simulateDelay(500);
        setProgress(30 + (i + 1) * (40 / highlights.length));
        setCurrentStep(`渲染文本图层 (${i + 1}/${highlights.length})...`);
      }

      // 步骤4: 合成视频
      setCurrentStep("合成视频画面...");
      await simulateDelay(1500);
      setProgress(80);

      // 步骤5: 编码输出
      setCurrentStep("编码输出视频...");
      await simulateDelay(1200);
      setProgress(95);

      // 步骤6: 完成
      setCurrentStep("生成完成！");
      setProgress(100);
      await simulateDelay(500);

      // 模拟生成的视频（实际应该调用后端API）
      // TODO: 实际项目中应该调用后端API进行视频合成
      const mockGeneratedUrl = videoUrl; // 暂时使用原视频
      setGeneratedVideoUrl(mockGeneratedUrl);
      setIsGenerating(false);

    } catch (err) {
      setError("视频生成失败，请重试");
      setIsGenerating(false);
    }
  };

  const simulateDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const handleDownload = () => {
    // 创建下载链接
    const link = document.createElement('a');
    link.href = generatedVideoUrl;
    link.download = `highlight-video-${Date.now()}.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleRetry = () => {
    setIsGenerating(true);
    setError(null);
    setProgress(0);
    generateVideo();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => {
          if (e.target === e.currentTarget && !isGenerating) {
            onClose();
          }
        }}
      >
        <motion.div
          className="bg-[#1a1d2e] rounded-3xl p-8 max-w-2xl w-full mx-4 border border-white/10 shadow-2xl"
          initial={{ scale: 0.9, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 50 }}
        >
          {isGenerating ? (
            <>
              {/* 生成中 */}
              <div className="text-center mb-8">
                <motion.div
                  className="w-20 h-20 mx-auto mb-6 relative"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                >
                  <div className="absolute inset-0 rounded-full border-4 border-orange-500/30 border-t-orange-500"></div>
                  <div className="absolute inset-2 rounded-full border-4 border-red-500/30 border-b-red-500"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl">🎬</span>
                  </div>
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">正在生成高亮视频</h3>
                <p className="text-gray-400">{currentStep}</p>
              </div>

              {/* 进度条 */}
              <div className="mb-8">
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                  <span>生成进度</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </div>
              </div>

              {/* 高亮列表 */}
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <h4 className="text-sm font-medium text-white mb-3">将添加以下高亮内容：</h4>
                <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
                  {highlights.map((highlight, index) => (
                    <motion.div
                      key={highlight.id}
                      className="flex items-center justify-between text-sm"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl">{index === 0 ? "🎯" : index === 1 ? "✨" : index === 2 ? "💎" : index === 3 ? "⭐" : "🔥"}</span>
                        <span className="text-gray-300">{highlight.content}</span>
                      </div>
                      <span className="text-xs text-gray-500">{highlight.time}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-gray-500 text-center mt-4">
                请勿关闭此窗口，视频生成通常需要1-3分钟
              </p>
            </>
          ) : error ? (
            <>
              {/* 错误状态 */}
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-red-600/20 rounded-full flex items-center justify-center border-2 border-red-500">
                  <span className="text-4xl">❌</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">生成失败</h3>
                <p className="text-gray-400 mb-8">{error}</p>
                
                <div className="flex justify-center space-x-3">
                  <motion.button
                    onClick={onClose}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    关闭
                  </motion.button>
                  <motion.button
                    onClick={handleRetry}
                    className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl font-medium"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    重试
                  </motion.button>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* 生成成功 */}
              <div className="text-center mb-6">
                <motion.div
                  className="w-20 h-20 mx-auto mb-6 bg-green-600/20 rounded-full flex items-center justify-center border-2 border-green-500"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                >
                  <motion.span
                    className="text-4xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    ✅
                  </motion.span>
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">视频生成成功！</h3>
                <p className="text-gray-400">已成功添加 {highlights.length} 个高亮文本</p>
              </div>

              {/* 视频预览 */}
              <div className="bg-black rounded-xl overflow-hidden mb-6 border border-white/10">
                <video
                  src={generatedVideoUrl}
                  controls
                  className="w-full"
                  style={{ aspectRatio: "16/9" }}
                />
              </div>

              {/* 统计信息 */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white/5 rounded-lg p-3 text-center border border-white/10">
                  <div className="text-2xl font-bold text-orange-400">{highlights.length}</div>
                  <div className="text-xs text-gray-400">高亮文本</div>
                </div>
                <div className="bg-white/5 rounded-lg p-3 text-center border border-white/10">
                  <div className="text-2xl font-bold text-green-400">{highlights.reduce((acc, h) => acc + h.duration, 0)}s</div>
                  <div className="text-xs text-gray-400">总时长</div>
                </div>
                <div className="bg-white/5 rounded-lg p-3 text-center border border-white/10">
                  <div className="text-2xl font-bold text-blue-400">1080p</div>
                  <div className="text-xs text-gray-400">分辨率</div>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex justify-center space-x-3">
                <motion.button
                  onClick={onClose}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium flex items-center space-x-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>关闭</span>
                </motion.button>
                
                <motion.button
                  onClick={handleDownload}
                  className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl font-medium flex items-center space-x-2 shadow-lg"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(249, 115, 22, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>下载视频</span>
                </motion.button>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
