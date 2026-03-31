import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import VideoGenerationModal from "./VideoGenerationModal";

/**
 * 关键内容识别面板组件
 * 识别产品核心卖点并在视频中添加高亮文本展示
 */
export default function HighlightPanel({ videoUrl, onComplete, onCancel }) {
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [highlights, setHighlights] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [previewHighlight, setPreviewHighlight] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragPosition, setDragPosition] = useState({ x: 50, y: 50 });
  const [showGenerationModal, setShowGenerationModal] = useState(false);
  const videoContainerRef = useRef(null);

  // 模拟AI识别核心卖点
  const handleAnalyze = useCallback(() => {
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const detectedHighlights = [
        {
          id: 1,
          title: "高性价比",
          content: "仅需99元，性能超越千元机",
          time: "00:15",
          timeSeconds: 15,
          duration: 3,
          position: "产品介绍段",
          positionX: 50,
          positionY: 20,
          fontSize: 24,
          color: "blue",
          style: "bold",
          animation: "fadeIn",
          enabled: true,
          confidence: 95
        },
        {
          id: 2,
          title: "创新设计",
          content: "独家专利技术，行业首创",
          time: "00:35",
          timeSeconds: 35,
          duration: 4,
          position: "功能展示段",
          positionX: 50,
          positionY: 80,
          fontSize: 28,
          color: "purple",
          style: "glow",
          animation: "slideIn",
          enabled: true,
          confidence: 92
        },
        {
          id: 3,
          title: "优质材料",
          content: "航空级铝合金，持久耐用",
          time: "00:58",
          timeSeconds: 58,
          duration: 3,
          position: "细节特写段",
          positionX: 30,
          positionY: 70,
          fontSize: 22,
          color: "orange",
          style: "outline",
          animation: "bounce",
          enabled: true,
          confidence: 88
        },
        {
          id: 4,
          title: "用户好评",
          content: "10万+用户5星好评",
          time: "01:25",
          timeSeconds: 85,
          duration: 3,
          position: "用户评价段",
          positionX: 70,
          positionY: 30,
          fontSize: 26,
          color: "green",
          style: "bold",
          animation: "fadeIn",
          enabled: true,
          confidence: 90
        },
        {
          id: 5,
          title: "限时优惠",
          content: "立减200元，仅限今日",
          time: "01:45",
          timeSeconds: 105,
          duration: 4,
          position: "促销信息段",
          positionX: 50,
          positionY: 50,
          fontSize: 32,
          color: "red",
          style: "flash",
          animation: "pulse",
          enabled: true,
          confidence: 96
        }
      ];
      
      setHighlights(detectedHighlights);
      setIsAnalyzing(false);
    }, 2500);
  }, []);

  // 组件加载时自动开始AI识别
  useEffect(() => {
    handleAnalyze();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 处理拖拽高亮文本位置
  const handleDragStart = (e, highlight) => {
    e.stopPropagation();
    setIsDragging(true);
    setPreviewHighlight(highlight);
    setDragPosition({ x: highlight.positionX, y: highlight.positionY });
  };

  const handleDragMove = useCallback((e) => {
    if (!isDragging || !videoContainerRef.current) return;
    
    const rect = videoContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    const newPosition = {
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y))
    };
    
    setDragPosition(newPosition);
    
    // 实时更新预览高亮的位置
    if (previewHighlight) {
      setPreviewHighlight({
        ...previewHighlight,
        positionX: newPosition.x,
        positionY: newPosition.y
      });
    }
  }, [isDragging, previewHighlight]);

  const handleDragEnd = useCallback(() => {
    if (isDragging && previewHighlight) {
      updateHighlight(previewHighlight.id, {
        positionX: dragPosition.x,
        positionY: dragPosition.y
      });
    }
    setIsDragging(false);
  }, [isDragging, previewHighlight, dragPosition]);

  // 添加全局拖拽事件监听
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleDragMove);
      window.addEventListener('mouseup', handleDragEnd);
      return () => {
        window.removeEventListener('mousemove', handleDragMove);
        window.removeEventListener('mouseup', handleDragEnd);
      };
    }
  }, [isDragging, handleDragMove, handleDragEnd]);

  // 切换高亮启用状态
  const toggleHighlight = (id) => {
    setHighlights(highlights.map(h => 
      h.id === id ? { ...h, enabled: !h.enabled } : h
    ));
  };

  // 更新高亮内容
  const updateHighlight = (id, updates) => {
    setHighlights(highlights.map(h => 
      h.id === id ? { ...h, ...updates } : h
    ));
    if (editingId === id) {
      setEditingId(null);
      setPreviewHighlight(null);
    }
  };

  // 删除高亮
  const deleteHighlight = (id) => {
    setHighlights(highlights.filter(h => h.id !== id));
    if (previewHighlight?.id === id) {
      setPreviewHighlight(null);
    }
  };

  // 添加自定义高亮
  const addCustomHighlight = () => {
    const newHighlight = {
      id: Date.now(),
      title: "自定义卖点",
      content: "输入卖点内容...",
      time: "00:00",
      timeSeconds: 0,
      duration: 3,
      position: "自定义位置",
      positionX: 50,
      positionY: 50,
      fontSize: 24,
      color: "blue",
      style: "bold",
      animation: "fadeIn",
      enabled: true,
      confidence: 100
    };
    setHighlights([...highlights, newHighlight]);
    setEditingId(newHighlight.id);
    setPreviewHighlight(newHighlight);
  };

  const colorOptions = [
    { value: "blue", label: "蓝色", color: "from-blue-500 to-cyan-500" },
    { value: "purple", label: "紫色", color: "from-purple-500 to-pink-500" },
    { value: "orange", label: "橙色", color: "from-orange-500 to-red-500" },
    { value: "green", label: "绿色", color: "from-green-500 to-emerald-500" },
    { value: "red", label: "红色", color: "from-red-500 to-rose-500" },
  ];

  const styleOptions = [
    { value: "bold", label: "粗体" },
    { value: "glow", label: "发光" },
    { value: "outline", label: "描边" },
    { value: "flash", label: "闪烁" },
  ];

  const animationOptions = [
    { value: "fadeIn", label: "淡入" },
    { value: "slideIn", label: "滑入" },
    { value: "bounce", label: "弹跳" },
    { value: "pulse", label: "脉冲" },
  ];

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
              <span>🎯</span>
              <span>关键内容识别 - AI卖点高亮</span>
            </h3>
            <p className="text-gray-400">智能识别产品核心卖点，自动添加高亮文本展示</p>
          </div>
        </div>
      </motion.div>

      {/* 分析中状态 */}
      <AnimatePresence>
        {isAnalyzing && (
          <motion.div
            className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-12 border border-white/10"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="flex flex-col items-center justify-center space-y-6">
              <motion.div className="relative w-24 h-24">
                <motion.div
                  className="absolute inset-0 rounded-full border-4 border-orange-500/30 border-t-orange-500"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                />
                <motion.div
                  className="absolute inset-3 rounded-full border-4 border-red-500/30 border-b-red-500"
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl">🎯</span>
                </div>
              </motion.div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2">🤖 AI正在分析视频内容...</h3>
                <p className="text-gray-400">识别产品核心卖点、关键信息和高光时刻</p>
              </div>
              <div className="flex space-x-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-3 h-3 rounded-full bg-orange-500"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 识别结果 */}
      {highlights.length > 0 && (
        <>
          {/* 统计信息 */}
          <motion.div
            className="bg-gradient-to-r from-orange-600/10 to-red-600/10 border border-orange-500/30 rounded-3xl p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="grid grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">{highlights.length}</div>
                <div className="text-sm text-gray-400">识别卖点</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">
                  {highlights.filter(h => h.enabled).length}
                </div>
                <div className="text-sm text-gray-400">已启用</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400 mb-1">
                  {Math.round(highlights.reduce((acc, h) => acc + h.confidence, 0) / highlights.length)}%
                </div>
                <div className="text-sm text-gray-400">平均置信度</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">
                  {highlights.reduce((acc, h) => acc + h.duration, 0)}s
                </div>
                <div className="text-sm text-gray-400">总展示时长</div>
              </div>
            </div>
          </motion.div>

          {/* 视频预览和卖点列表 */}
          <motion.div
            className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="grid grid-cols-3 gap-6">
              {/* 左侧：视频预览 */}
              <div className="col-span-1">
                <h4 className="text-lg font-bold text-white mb-4 flex items-center justify-between">
                  <span>视频预览</span>
                  {previewHighlight && (
                    <span className="text-xs text-blue-400 bg-blue-600/20 px-2 py-1 rounded-lg border border-blue-500/30">
                      拖拽调整位置
                    </span>
                  )}
                </h4>
                <div 
                  ref={videoContainerRef}
                  className="relative rounded-xl overflow-hidden bg-black border-2 border-white/10 shadow-lg"
                  style={{ aspectRatio: "16/9" }}
                >
                  <video 
                    src={videoUrl}
                    controls
                    className="w-full h-full"
                  />
                  {/* 高亮预览层 */}
                  <AnimatePresence>
                    {previewHighlight && (
                      <motion.div
                        className="absolute inset-0 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <motion.div
                          className={`absolute px-6 py-3 rounded-xl text-white font-bold shadow-2xl bg-gradient-to-r ${
                            colorOptions.find(c => c.value === previewHighlight.color)?.color
                          } pointer-events-auto cursor-move select-none`}
                          style={{
                            left: `${isDragging ? dragPosition.x : previewHighlight.positionX}%`,
                            top: `${isDragging ? dragPosition.y : previewHighlight.positionY}%`,
                            transform: 'translate(-50%, -50%)',
                            fontSize: `${previewHighlight.fontSize}px`,
                            textShadow: previewHighlight.style === "glow" ? "0 0 20px rgba(255,255,255,0.8)" : "none",
                            WebkitTextStroke: previewHighlight.style === "outline" ? "1px white" : "none",
                            animation: previewHighlight.style === "flash" ? "flash 1s infinite" : "none",
                            zIndex: 10
                          }}
                          initial={{ scale: 0, y: 20 }}
                          animate={{ 
                            scale: previewHighlight.animation === "bounce" && !isDragging ? [1, 1.1, 1] : 1,
                            y: previewHighlight.animation === "slideIn" && !isDragging ? [20, 0] : 0,
                            opacity: previewHighlight.animation === "pulse" && !isDragging ? [1, 0.8, 1] : 1
                          }}
                          transition={{ 
                            duration: 0.5,
                            repeat: previewHighlight.animation === "pulse" && !isDragging ? Infinity : 0
                          }}
                          onMouseDown={(e) => handleDragStart(e, previewHighlight)}
                        >
                          {previewHighlight.content}
                          {/* 拖拽提示 */}
                          {!isDragging && (
                            <motion.div
                              className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-lg text-xs whitespace-nowrap pointer-events-none"
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                            >
                              拖动调整位置
                            </motion.div>
                          )}
                        </motion.div>
                        
                        {/* 网格辅助线 */}
                        {isDragging && (
                          <>
                            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none">
                              {[...Array(9)].map((_, i) => (
                                <div key={i} className="border border-blue-500/20"></div>
                              ))}
                            </div>
                            {/* 十字辅助线 */}
                            <div 
                              className="absolute w-full h-px bg-blue-400/50 pointer-events-none"
                              style={{ top: `${dragPosition.y}%` }}
                            />
                            <div 
                              className="absolute h-full w-px bg-blue-400/50 pointer-events-none"
                              style={{ left: `${dragPosition.x}%` }}
                            />
                            {/* 位置坐标显示 */}
                            <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm px-3 py-2 rounded-lg text-xs text-white font-mono pointer-events-none">
                              X: {Math.round(dragPosition.x)}% | Y: {Math.round(dragPosition.y)}%
                            </div>
                          </>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <p className="text-xs text-gray-500 text-center mt-2">
                  {previewHighlight ? '点击并拖拽文本调整位置' : '悬停卖点可预览高亮效果'}
                </p>
              </div>

              {/* 右侧：卖点列表 */}
              <div className="col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-bold text-white">核心卖点列表</h4>
                  <motion.button
                    onClick={addCustomHighlight}
                    className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg text-sm font-medium border border-blue-500/30 flex items-center space-x-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span>添加卖点</span>
                  </motion.button>
                </div>

                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                  {highlights.map((highlight, index) => (
                    <HighlightCard
                      key={highlight.id}
                      highlight={highlight}
                      index={index}
                      isEditing={editingId === highlight.id}
                      colorOptions={colorOptions}
                      styleOptions={styleOptions}
                      animationOptions={animationOptions}
                      onToggle={() => toggleHighlight(highlight.id)}
                      onEdit={() => {
                        setEditingId(highlight.id);
                        setPreviewHighlight(highlight);
                      }}
                      onCancelEdit={() => {
                        setEditingId(null);
                        setPreviewHighlight(null);
                      }}
                      onUpdate={(updates) => updateHighlight(highlight.id, updates)}
                      onDelete={() => deleteHighlight(highlight.id)}
                      onPreview={setPreviewHighlight}
                    />
                  ))}
                </div>
              </div>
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
                <span>已启用 {highlights.filter(h => h.enabled).length} 个高亮展示</span>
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
                  onClick={() => {
                    const enabledHighlights = highlights.filter(h => h.enabled);
                    if (enabledHighlights.length === 0) {
                      alert('请至少启用1个高亮文本');
                      return;
                    }
                    setShowGenerationModal(true);
                  }}
                  className="px-6 py-2.5 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl text-sm font-medium shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
                  whileHover={{ scale: 1.05, y: -2, boxShadow: "0 10px 30px rgba(249, 115, 22, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>生成高亮视频</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}

      {/* 视频生成模态框 */}
      <VideoGenerationModal
        isOpen={showGenerationModal}
        highlights={highlights.filter(h => h.enabled)}
        videoUrl={videoUrl}
        onClose={() => setShowGenerationModal(false)}
        onComplete={(generatedUrl) => {
          onComplete({
            highlights: highlights.filter(h => h.enabled),
            videoUrl: generatedUrl
          });
        }}
      />
    </div>
  );
}

/**
 * 高亮卡片组件
 */
function HighlightCard({ 
  highlight, 
  index, 
  isEditing,
  colorOptions,
  styleOptions,
  animationOptions,
  onToggle, 
  onEdit, 
  onCancelEdit,
  onUpdate, 
  onDelete,
  onPreview 
}) {
  const [editData, setEditData] = useState(highlight);

  // 编辑数据变化时，实时更新预览
  useEffect(() => {
    if (isEditing && editData) {
      onPreview(editData);
    }
  }, [editData, isEditing, onPreview]);

  useEffect(() => {
    if (isEditing) {
      setEditData(highlight);
    }
  }, [isEditing, highlight]);

  const handleSave = () => {
    onUpdate(editData);
  };

  const handleCancel = () => {
    setEditData(highlight);
    onCancelEdit();
  };

  return (
    <motion.div
      className={`bg-white/5 rounded-xl border transition-all ${
        highlight.enabled 
          ? "border-white/10 hover:border-white/20" 
          : "border-white/5 opacity-60"
      }`}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      onMouseEnter={() => highlight.enabled && !isEditing && onPreview(highlight)}
      onMouseLeave={() => !isEditing && onPreview(null)}
    >
      <div className="p-4">
        {!isEditing ? (
          <>
            {/* 查看模式 */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h5 className="text-base font-bold text-white">{highlight.title}</h5>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium bg-gradient-to-r ${
                    colorOptions.find(c => c.value === highlight.color)?.color
                  } text-white`}>
                    {colorOptions.find(c => c.value === highlight.color)?.label}
                  </span>
                  <span className="px-2 py-0.5 rounded text-xs bg-white/10 text-gray-400">
                    {styleOptions.find(s => s.value === highlight.style)?.label}
                  </span>
                  <span className="px-2 py-0.5 rounded text-xs bg-purple-600/20 text-purple-400 border border-purple-500/30">
                    {highlight.fontSize}px
                  </span>
                </div>
                <p className="text-sm text-gray-300 mb-2">{highlight.content}</p>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span className="flex items-center space-x-1">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{highlight.time}</span>
                  </span>
                  <span>·</span>
                  <span>{highlight.position}</span>
                  <span>·</span>
                  <span>{highlight.duration}秒</span>
                  <span>·</span>
                  <span className="text-cyan-400">X:{Math.round(highlight.positionX)}% Y:{Math.round(highlight.positionY)}%</span>
                  <span>·</span>
                  <span className="text-green-400">置信度 {highlight.confidence}%</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {/* 启用/禁用开关 */}
                <motion.button
                  onClick={onToggle}
                  className={`w-12 h-6 rounded-full relative transition-colors ${
                    highlight.enabled ? "bg-green-500" : "bg-gray-600"
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute top-1 w-4 h-4 bg-white rounded-full shadow"
                    animate={{ x: highlight.enabled ? 26 : 2 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </motion.button>

                {/* 编辑按钮 */}
                <motion.button
                  onClick={onEdit}
                  className="p-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg border border-blue-500/30"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </motion.button>

                {/* 删除按钮 */}
                <motion.button
                  onClick={onDelete}
                  className="p-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg border border-red-500/30"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </motion.button>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* 编辑模式 */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">卖点标题</label>
                  <input
                    type="text"
                    value={editData.title}
                    onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-blue-500/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">展示位置描述</label>
                  <input
                    type="text"
                    value={editData.position}
                    onChange={(e) => setEditData({ ...editData, position: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-blue-500/50 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">展示内容</label>
                <textarea
                  value={editData.content}
                  onChange={(e) => setEditData({ ...editData, content: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-blue-500/50 focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">时间点</label>
                  <input
                    type="text"
                    value={editData.time}
                    onChange={(e) => setEditData({ ...editData, time: e.target.value })}
                    placeholder="00:00"
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-blue-500/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">时长(秒)</label>
                  <input
                    type="number"
                    value={editData.duration}
                    onChange={(e) => setEditData({ ...editData, duration: parseInt(e.target.value) || 3 })}
                    min="1"
                    max="10"
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-blue-500/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">字号(px)</label>
                  <input
                    type="number"
                    value={editData.fontSize}
                    onChange={(e) => {
                      const newValue = parseInt(e.target.value) || 16;
                      setEditData({ ...editData, fontSize: Math.min(Math.max(newValue, 12), 72) });
                    }}
                    min="12"
                    max="72"
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-blue-500/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">颜色</label>
                  <select
                    value={editData.color}
                    onChange={(e) => setEditData({ ...editData, color: e.target.value })}
                    className="w-full px-3 py-2 bg-[#1a1d2e] border border-white/10 rounded-lg text-white text-sm focus:border-blue-500/50 focus:outline-none cursor-pointer"
                  >
                    {colorOptions.map(option => (
                      <option key={option.value} value={option.value} className="bg-[#1a1d2e] text-white py-2">{option.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">X位置(%)</label>
                  <input
                    type="number"
                    value={Math.round(editData.positionX)}
                    onChange={(e) => {
                      const newValue = parseInt(e.target.value) || 50;
                      setEditData({ ...editData, positionX: Math.min(Math.max(newValue, 0), 100) });
                    }}
                    min="0"
                    max="100"
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-blue-500/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Y位置(%)</label>
                  <input
                    type="number"
                    value={Math.round(editData.positionY)}
                    onChange={(e) => {
                      const newValue = parseInt(e.target.value) || 50;
                      setEditData({ ...editData, positionY: Math.min(Math.max(newValue, 0), 100) });
                    }}
                    min="0"
                    max="100"
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-blue-500/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">样式</label>
                  <select
                    value={editData.style}
                    onChange={(e) => setEditData({ ...editData, style: e.target.value })}
                    className="w-full px-3 py-2 bg-[#1a1d2e] border border-white/10 rounded-lg text-white text-sm focus:border-blue-500/50 focus:outline-none cursor-pointer"
                  >
                    {styleOptions.map(option => (
                      <option key={option.value} value={option.value} className="bg-[#1a1d2e] text-white py-2">{option.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">动画</label>
                  <select
                    value={editData.animation}
                    onChange={(e) => setEditData({ ...editData, animation: e.target.value })}
                    className="w-full px-3 py-2 bg-[#1a1d2e] border border-white/10 rounded-lg text-white text-sm focus:border-blue-500/50 focus:outline-none cursor-pointer"
                  >
                    {animationOptions.map(option => (
                      <option key={option.value} value={option.value} className="bg-[#1a1d2e] text-white py-2">{option.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-white/10">
                <motion.button
                  onClick={handleCancel}
                  className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white rounded-lg text-sm font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  取消
                </motion.button>
                <motion.button
                  onClick={handleSave}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  保存
                </motion.button>
              </div>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}
