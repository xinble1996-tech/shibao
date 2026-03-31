import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * 智能增减面板组件
 * 包含三个子功能：删除内容、增加内容、替换关键词
 */
export default function SmartAdjustPanel({ mode = "delete", videoUrl, onComplete, onCancel }) {
  const [activeTab, setActiveTab] = useState(mode);
  const [deleteText, setDeleteText] = useState("");
  const [addType, setAddType] = useState("text");
  const [addText, setAddText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [originalWord, setOriginalWord] = useState("");
  const [replacementWord, setReplacementWord] = useState("");

  // BGM相关状态
  const [selectedMusic, setSelectedMusic] = useState(null);
  const [playingMusicId, setPlayingMusicId] = useState(null);
  const [musicDuration, setMusicDuration] = useState(30);
  const [musicVolume, setMusicVolume] = useState(70);
  const [musicStartTime, setMusicStartTime] = useState(0);
  const [musicEndTime, setMusicEndTime] = useState(30);
  const [isDragging, setIsDragging] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPlayTime, setCurrentPlayTime] = useState(0);
  const [audioRef, setAudioRef] = useState(null);
  const [videoRef, setVideoRef] = useState(null);
  const [previewAudioRef, setPreviewAudioRef] = useState(null);
  
  // AI BGM相关状态
  const [bgmMode, setBgmMode] = useState('ai'); // 'ai' 或 'manual'
  const [aiRecommendations, setAiRecommendations] = useState(null);

  // 音乐库
  const musicLibrary = [
    { id: 1, name: "轻快旋律", artist: "器乐", duration: 180, url: "/music/song-1.mp3", cover: "🎸" },
    { id: 2, name: "温馨时光", artist: "钢琴曲", duration: 210, url: "/music/song-2.mp3", cover: "🎹" },
    { id: 3, name: "活力节奏", artist: "电子", duration: 165, url: "/music/song-3.mp3", cover: "🎧" },
    { id: 4, name: "自然之声", artist: "自然音", duration: 240, url: "/music/song-4.mp3", cover: "🌿" },
    { id: 5, name: "梦幻空间", artist: "氛围音乐", duration: 195, url: "/music/song-5.mp3", cover: "✨" },
    { id: 6, name: "都市节拍", artist: "流行", duration: 175, url: "/music/song-6.mp3", cover: "🎺" },
  ];

  // AI智能分析推荐BGM
  const handleAIRecommendBGM = async () => {
    setIsProcessing(true);
    
    // 模拟AI分析过程
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // 模拟AI推荐结果
    const recommendations = [
      {
        music: musicLibrary[0],
        matchScore: 95,
        reason: "视频节奏明快，适合轻快旋律营造积极氛围",
        emotion: "欢快",
        tempo: "中快板",
        style: "流行",
        suggestedStartTime: 0,
        suggestedDuration: 45,
        suggestedVolume: 65,
      },
      {
        music: musicLibrary[1],
        matchScore: 88,
        reason: "温馨画面较多，钢琴曲能增强情感共鸣",
        emotion: "温暖",
        tempo: "慢板",
        style: "古典",
        suggestedStartTime: 10,
        suggestedDuration: 50,
        suggestedVolume: 70,
      },
      {
        music: musicLibrary[2],
        matchScore: 82,
        reason: "视频内容动感，电子音乐可提升视觉冲击力",
        emotion: "激情",
        tempo: "快板",
        style: "电子",
        suggestedStartTime: 5,
        suggestedDuration: 40,
        suggestedVolume: 75,
      },
    ];
    
    setAiRecommendations(recommendations);
    setIsProcessing(false);
  };

  // 应用AI推荐
  const handleApplyAIRecommendation = (recommendation) => {
    setSelectedMusic(recommendation.music);
    setMusicStartTime(recommendation.suggestedStartTime);
    setMusicEndTime(recommendation.suggestedStartTime + recommendation.suggestedDuration);
    setMusicDuration(recommendation.suggestedDuration);
    setMusicVolume(recommendation.suggestedVolume);
  };

  // 选择音乐
  const handleSelectMusic = (music) => {
    if (selectedMusic?.id === music.id) {
      setSelectedMusic(null);
      setMusicEndTime(30);
    } else {
      setSelectedMusic(music);
      setMusicEndTime(Math.min(30, music.duration));
      
      // 停止当前播放
      if (audioRef) {
        audioRef.pause();
        audioRef.currentTime = 0;
      }
      if (previewAudioRef) {
        previewAudioRef.pause();
        previewAudioRef.currentTime = 0;
      }
      setPlayingMusicId(null);
      setIsPlaying(false);
    }
  };

  // 播放/暂停音乐预览
  const handlePlayMusic = (e, music) => {
    e.stopPropagation();
    
    if (playingMusicId === music.id) {
      if (audioRef) {
        audioRef.pause();
      }
      setPlayingMusicId(null);
    } else {
      if (audioRef) {
        audioRef.pause();
      }
      
      const audio = new Audio(music.url);
      audio.volume = 0.7;
      audio.play();
      setAudioRef(audio);
      setPlayingMusicId(music.id);
      
      audio.onended = () => {
        setPlayingMusicId(null);
      };
    }
  };

  // 实时预览：视频+音乐
  const handlePreviewWithMusic = () => {
    if (!selectedMusic) return;
    
    setIsPlaying(!isPlaying);
    
    if (!isPlaying) {
      // 开始播放
      const audio = new Audio(selectedMusic.url);
      audio.currentTime = musicStartTime;
      audio.volume = musicVolume / 100;
      audio.play();
      setPreviewAudioRef(audio);
      
      // 模拟视频播放
      const interval = setInterval(() => {
        setCurrentPlayTime(prev => {
          const newTime = prev + 0.1;
          if (newTime >= musicEndTime - musicStartTime) {
            clearInterval(interval);
            setIsPlaying(false);
            audio.pause();
            return 0;
          }
          return newTime;
        });
      }, 100);
      
      audio.onended = () => {
        clearInterval(interval);
        setIsPlaying(false);
        setCurrentPlayTime(0);
      };
    } else {
      // 暂停播放
      if (previewAudioRef) {
        previewAudioRef.pause();
      }
      setCurrentPlayTime(0);
    }
  };

  // 处理时间轴拖拽
  const handleMouseDown = (type) => {
    setIsDragging(type);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !selectedMusic) return;
    
    const timeline = e.currentTarget;
    const rect = timeline.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    const time = percentage * selectedMusic.duration;
    
    if (isDragging === 'start') {
      const newStart = Math.max(0, Math.min(time, musicEndTime - 5));
      setMusicStartTime(newStart);
      setMusicDuration(musicEndTime - newStart);
    } else if (isDragging === 'end') {
      const newEnd = Math.max(musicStartTime + 5, Math.min(time, selectedMusic.duration));
      setMusicEndTime(newEnd);
      setMusicDuration(newEnd - musicStartTime);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(null);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, selectedMusic, musicStartTime, musicEndTime]);

  // 清理音频资源
  useEffect(() => {
    return () => {
      if (audioRef) {
        audioRef.pause();
        audioRef.src = '';
      }
      if (previewAudioRef) {
        previewAudioRef.pause();
        previewAudioRef.src = '';
      }
    };
  }, [audioRef, previewAudioRef]);

  // 格式化时间
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const tabs = [
    { id: "delete", name: "删除内容", icon: "🗑️" },
    { id: "add", name: "增加内容", icon: "➕" },
    { id: "replace", name: "替换关键词", icon: "🔄" },
  ];

  // 处理删除内容
  const handleDelete = () => {
    if (!deleteText.trim()) return;
    
    setIsProcessing(true);
    setTimeout(() => {
      // 模拟AI识别到的删除内容
      const mockDeletedSegments = [
        { time: 15, content: `包含"${deleteText}"的句子片段1`, duration: 3 },
        { time: 42, content: `包含"${deleteText}"的句子片段2`, duration: 5 },
        { time: 78, content: `包含"${deleteText}"的句子片段3`, duration: 4 },
      ];
      
      setResult({
        type: "delete",
        keyword: deleteText,
        deletedSegments: mockDeletedSegments,
        totalDeleted: mockDeletedSegments.length,
        savedTime: mockDeletedSegments.reduce((sum, seg) => sum + seg.duration, 0),
        message: `已成功删除${mockDeletedSegments.length}处包含"${deleteText}"的句子`,
        duration: "1:45",
      });
      setIsProcessing(false);
    }, 2000);
  };

  // 处理增加内容
  const handleAdd = () => {
    if (addType === "bgm" && !selectedMusic) {
      return;
    }
    if (addType === "text" && !addText.trim()) {
      return;
    }
    
    setIsProcessing(true);
    setTimeout(() => {
      if (addType === "text") {
        // 模拟AI智能选择插入位置
        const mockInsertPositions = [
          { time: 25, position: "产品展示后", reason: "此处适合添加引导语" },
          { time: 58, position: "核心功能演示中", reason: "强化产品卖点" },
        ];
        
        setResult({
          type: "add-text",
          content: addText,
          insertPositions: mockInsertPositions,
          message: `AI已智能在${mockInsertPositions.length}个位置添加文本内容`,
          duration: "2:15",
        });
      } else {
        setResult({
          type: "add-bgm",
          music: selectedMusic,
          startTime: musicStartTime,
          endTime: musicEndTime,
          volume: musicVolume,
          message: `已成功添加背景音乐：${selectedMusic.name}`,
          duration: "2:30",
          clipRange: `${formatTime(musicStartTime)} - ${formatTime(musicEndTime)}`
        });
      }
      setIsProcessing(false);
    }, 2000);
  };

  // 处理替换关键词
  const handleReplace = () => {
    if (!originalWord.trim() || !replacementWord.trim()) return;
    
    setIsProcessing(true);
    setTimeout(() => {
      // 模拟AI识别到的替换位置
      const mockReplacements = [
        { time: 12, context: `...这是一个${originalWord}的产品...`, newContext: `...这是一个${replacementWord}的产品...` },
        { time: 34, context: `...${originalWord}带来更好体验...`, newContext: `...${replacementWord}带来更好体验...` },
        { time: 67, context: `...选择${originalWord}就是选择...`, newContext: `...选择${replacementWord}就是选择...` },
      ];
      
      setResult({
        type: "replace",
        original: originalWord,
        replacement: replacementWord,
        replacements: mockReplacements,
        totalReplaced: mockReplacements.length,
        message: `已在${mockReplacements.length}处将"${originalWord}"替换为"${replacementWord}"`,
        duration: "2:00",
      });
      setIsProcessing(false);
    }, 2000);
  };

  // 切换tab时清除结果
  useEffect(() => {
    setResult(null);
  }, [activeTab]);

  const handleReset = () => {
    setResult(null);
    setDeleteText("");
    setAddText("");
    setAddType("text");
    setOriginalWord("");
    setReplacementWord("");
    setSelectedMusic(null);
    setPlayingMusicId(null);
    setMusicStartTime(0);
    setMusicEndTime(30);
    setMusicDuration(30);
    setMusicVolume(70);
    setBgmMode('ai');
    setAiRecommendations(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-6xl mx-auto p-6 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl border border-white/10"
    >
      {/* Tab切换 */}
      <div className="flex gap-4 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`flex-1 py-4 px-6 rounded-xl font-semibold text-lg transition-all ${
              activeTab === tab.id
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg transform scale-105"
                : "bg-white/5 text-gray-400 hover:bg-white/10"
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.name}
          </button>
        ))}
      </div>

      {/* 内容区域 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* 删除内容 */}
          {activeTab === "delete" && (
            <div className="space-y-6">
              {/* 功能描述 */}
              <div className="p-4 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-xl border border-blue-500/30">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <h4 className="text-white font-medium mb-2">功能说明</h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      AI将智能识别并删除视频中包含指定关键词的句子片段。例如，您可以设定删除所有提到"TikTok Shop"的句子，系统会自动识别并移除这些内容，让视频更符合您的需求。
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="text-xs px-2 py-1 bg-blue-600/20 text-blue-300 rounded">智能识别</span>
                      <span className="text-xs px-2 py-1 bg-purple-600/20 text-purple-300 rounded">精准删除</span>
                      <span className="text-xs px-2 py-1 bg-green-600/20 text-green-300 rounded">自动衔接</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  输入要删除的关键词
                </label>
                <input
                  type="text"
                  value={deleteText}
                  onChange={(e) => setDeleteText(e.target.value)}
                  placeholder='例如：TikTok Shop、促销、打折等'
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-all"
                />
                <p className="text-xs text-gray-500 mt-2">提示：AI将删除所有包含该关键词的完整句子</p>
              </div>
            </div>
          )}

          {/* 增加内容 */}
          {activeTab === "add" && (
            <div className="space-y-6">
              {/* 添加类型选择 - 只保留添加文本和添加BGM */}
              <div className="flex gap-4">
                <button
                  className={`flex-1 p-4 rounded-xl border transition-all ${
                    addType === "text"
                      ? "border-purple-500 bg-purple-600/20 text-white"
                      : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20"
                  }`}
                  onClick={() => setAddType("text")}
                >
                  <div className="text-3xl mb-2">📝</div>
                  <div className="font-medium">添加文本</div>
                </button>
                <button
                  className={`flex-1 p-4 rounded-xl border transition-all ${
                    addType === "bgm"
                      ? "border-purple-500 bg-purple-600/20 text-white"
                      : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20"
                  }`}
                  onClick={() => setAddType("bgm")}
                >
                  <div className="text-3xl mb-2">🎵</div>
                  <div className="font-medium">添加 BGM</div>
                </button>
              </div>

              {/* 文本输入 */}
              {addType === "text" && (
                <div className="space-y-4">
                  {addType === "text" && (
                    <div className="p-4 bg-gradient-to-r from-green-600/10 to-teal-600/10 rounded-xl border border-green-500/30">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">💡</span>
                        <div>
                          <h4 className="text-white font-medium mb-2">功能说明</h4>
                          <p className="text-sm text-gray-300 leading-relaxed">
                            AI将智能分析视频内容，在合适的位置插入您指定的文本内容。例如，可以在产品展示后添加引导下单的句子，系统会自动选择最佳插入时机，让内容更加自然流畅。
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <span className="text-xs px-2 py-1 bg-green-600/20 text-green-300 rounded">智能定位</span>
                            <span className="text-xs px-2 py-1 bg-teal-600/20 text-teal-300 rounded">自然衔接</span>
                            <span className="text-xs px-2 py-1 bg-blue-600/20 text-blue-300 rounded">语音合成</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                      输入要添加的文本内容
                    </label>
                    <textarea
                      value={addText}
                      onChange={(e) => setAddText(e.target.value)}
                      placeholder="例如：立即下单，享受限时优惠！"
                      className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-all resize-none"
                      rows={4}
                    />
                    <p className="text-xs text-gray-500 mt-2">提示：AI将自动选择最合适的位置插入文本</p>
                  </div>
                </div>
              )}

              {/* 添加BGM选项 */}
              {addType === "bgm" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* 功能描述 */}
                  <div className="p-4 bg-gradient-to-r from-pink-600/10 to-purple-600/10 rounded-xl border border-pink-500/30">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">💡</span>
                      <div>
                        <h4 className="text-white font-medium mb-2">功能说明</h4>
                        <p className="text-sm text-gray-300 leading-relaxed">
                          为您的视频智能添加背景音乐。AI可以根据视频内容、情感和节奏推荐最合适的BGM，您也可以手动选择喜欢的音乐。支持精确截取音乐片段和音量调节，让背景音乐与视频完美融合。
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="text-xs px-2 py-1 bg-pink-600/20 text-pink-300 rounded">AI推荐</span>
                          <span className="text-xs px-2 py-1 bg-purple-600/20 text-purple-300 rounded">精确截取</span>
                          <span className="text-xs px-2 py-1 bg-blue-600/20 text-blue-300 rounded">音量调节</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* BGM模式选择 */}
                  <div className="flex gap-4 p-4 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-xl border border-purple-500/30">
                    <button
                      className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                        bgmMode === 'ai'
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                          : 'bg-white/5 text-gray-400 hover:bg-white/10'
                      }`}
                      onClick={() => setBgmMode('ai')}
                    >
                      <span className="mr-2">🤖</span>
                      AI智能推荐
                    </button>
                    <button
                      className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                        bgmMode === 'manual'
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                          : 'bg-white/5 text-gray-400 hover:bg-white/10'
                      }`}
                      onClick={() => setBgmMode('manual')}
                    >
                      <span className="mr-2">✋</span>
                      手动选择
                    </button>
                  </div>

                  {/* AI智能模式 */}
                  {bgmMode === 'ai' && !selectedMusic && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-6"
                    >
                      <div className="text-center p-8 bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl border border-purple-500/30">
                        <div className="text-6xl mb-4">🎵</div>
                        <h3 className="text-xl font-bold text-white mb-3">AI智能分析</h3>
                        <p className="text-gray-400 mb-6">
                          根据视频内容、节奏和情感，智能推荐最适合的背景音乐
                        </p>
                        <button
                          onClick={handleAIRecommendBGM}
                          disabled={isProcessing}
                          className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50"
                        >
                          {isProcessing ? (
                            <span className="flex items-center gap-2">
                              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              分析中...
                            </span>
                          ) : (
                            <span>🔍 开始智能分析</span>
                          )}
                        </button>
                      </div>

                      {/* AI推荐结果 */}
                      {aiRecommendations && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-4"
                        >
                          <h4 className="text-lg font-bold text-white">🎯 AI为您推荐：</h4>
                          {aiRecommendations.map((recommendation, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="p-4 bg-white/5 rounded-xl border border-white/10 hover:border-purple-500/50 transition-all cursor-pointer"
                              onClick={() => handleApplyAIRecommendation(recommendation)}
                            >
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-3">
                                  <span className="text-3xl">{recommendation.music.cover}</span>
                                  <div>
                                    <p className="font-medium text-white">{recommendation.music.name}</p>
                                    <p className="text-sm text-gray-400">{recommendation.music.artist}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm font-medium">
                                    匹配度 {recommendation.matchScore}%
                                  </span>
                                  <button 
                                    onClick={(e) => handlePlayMusic(e, recommendation.music)}
                                    className="p-2 hover:bg-white/10 rounded-lg transition-all"
                                  >
                                    {playingMusicId === recommendation.music.id ? '⏸️' : '▶️'}
                                  </button>
                                </div>
                              </div>
                              <p className="text-sm text-gray-400 mb-2">
                                💡 {recommendation.reason}
                              </p>
                              <div className="flex gap-2 text-xs">
                                <span className="px-2 py-1 bg-blue-600/20 text-blue-300 rounded">情感：{recommendation.emotion}</span>
                                <span className="px-2 py-1 bg-green-600/20 text-green-300 rounded">节奏：{recommendation.tempo}</span>
                                <span className="px-2 py-1 bg-yellow-600/20 text-yellow-300 rounded">风格：{recommendation.style}</span>
                              </div>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </motion.div>
                  )}

                  {/* 手动选择模式 - 音乐列表 */}
                  {bgmMode === 'manual' && !selectedMusic && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <label className="block text-sm font-medium text-gray-300 mb-4">
                        选择BGM <span className="text-gray-500">(点击试听，再次点击暂停)</span>
                      </label>
                      <div className="grid grid-cols-2 gap-3 max-h-80 overflow-y-auto custom-scrollbar pr-2">
                        {musicLibrary.map((music) => (
                          <motion.div
                            key={music.id}
                            className={`relative p-4 rounded-xl border transition-all cursor-pointer ${
                              selectedMusic?.id === music.id
                                ? "border-purple-500/50 bg-purple-600/10 shadow-lg"
                                : "border-white/10 hover:border-white/20 bg-white/5"
                            }`}
                            whileHover={{ scale: 1.02 }}
                            onClick={() => handleSelectMusic(music)}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="text-3xl">{music.cover}</span>
                                <div>
                                  <p className="font-medium text-white text-sm">{music.name}</p>
                                  <p className="text-xs text-gray-400">{music.artist}</p>
                                </div>
                              </div>
                              <button
                                onClick={(e) => handlePlayMusic(e, music)}
                                className="p-2 hover:bg-white/10 rounded-lg transition-all"
                              >
                                {playingMusicId === music.id ? "⏸️" : "▶️"}
                              </button>
                            </div>
                            <div className="mt-2 text-xs text-gray-500">
                              时长: {formatTime(music.duration)}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* 音乐编辑区 - 全新设计 */}
                  {selectedMusic && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="w-full space-y-6"
                    >
                      {/* 音乐信息 */}
                      <div className="p-4 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-xl border border-purple-500/30">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <span className="text-4xl">{selectedMusic.cover}</span>
                            <div>
                              <p className="font-bold text-white text-lg">{selectedMusic.name}</p>
                              <p className="text-sm text-gray-400">{selectedMusic.artist}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => setSelectedMusic(null)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-all text-gray-400 hover:text-white"
                          >
                            ❌
                          </button>
                        </div>
                      </div>

                      {/* 时间轴编辑区 */}
                      <div className="grid grid-cols-[300px_1fr] gap-6">
                        {/* 左侧：视频预览 */}
                        <div className="space-y-4">
                          <div className="aspect-video bg-black rounded-xl overflow-hidden border border-white/10">
                            <div className="w-full h-full flex items-center justify-center text-gray-500">
                              <div className="text-center">
                                <div className="text-4xl mb-2">🎬</div>
                                <p className="text-sm">视频预览</p>
                              </div>
                            </div>
                          </div>
                          
                          {/* 播放控制 */}
                          <button
                            onClick={handlePreviewWithMusic}
                            className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
                          >
                            {isPlaying ? '⏸️ 暂停预览' : '▶️ 同步预览'}
                          </button>
                        </div>

                        {/* 右侧：音乐编辑区 */}
                        <div className="space-y-6">
                          {/* 音轨时间轴 */}
                          <div className="space-y-3">
                            <label className="block text-sm font-medium text-white">
                              🎵 音乐片段选择
                            </label>
                            
                            {/* 时间轴 */}
                            <div 
                              className="relative h-20 bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl border border-white/20 overflow-hidden cursor-crosshair"
                              onMouseMove={handleMouseMove}
                            >
                              {/* 音频波形背景 */}
                              <div className="absolute inset-0 opacity-30">
                                <svg width="100%" height="100%" preserveAspectRatio="none">
                                  <path
                                    d="M0,40 Q50,20 100,40 T200,40 T300,40 T400,40 T500,40 T600,40 T700,40 T800,40 T900,40 T1000,40"
                                    fill="none"
                                    stroke="url(#gradient)"
                                    strokeWidth="2"
                                  />
                                  <defs>
                                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                      <stop offset="0%" stopColor="#8b5cf6" />
                                      <stop offset="100%" stopColor="#ec4899" />
                                    </linearGradient>
                                  </defs>
                                </svg>
                              </div>

                              {/* 选中区域 */}
                              <div
                                className="absolute top-0 bottom-0 bg-gradient-to-r from-purple-600/40 to-pink-600/40 border-x-2 border-purple-500"
                                style={{
                                  left: `${(musicStartTime / selectedMusic.duration) * 100}%`,
                                  right: `${100 - (musicEndTime / selectedMusic.duration) * 100}%`,
                                }}
                              >
                                {/* 播放进度 */}
                                {isPlaying && (
                                  <div
                                    className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg"
                                    style={{
                                      left: `${(currentPlayTime / (musicEndTime - musicStartTime)) * 100}%`,
                                    }}
                                  />
                                )}
                              </div>

                              {/* 开始拖拽手柄 */}
                              <div
                                className="absolute top-0 bottom-0 w-4 bg-purple-600 cursor-ew-resize hover:bg-purple-500 transition-colors flex items-center justify-center shadow-lg"
                                style={{ left: `${(musicStartTime / selectedMusic.duration) * 100}%` }}
                                onMouseDown={() => handleMouseDown('start')}
                              >
                                <div className="w-1 h-8 bg-white rounded-full"></div>
                              </div>

                              {/* 结束拖拽手柄 */}
                              <div
                                className="absolute top-0 bottom-0 w-4 bg-pink-600 cursor-ew-resize hover:bg-pink-500 transition-colors flex items-center justify-center shadow-lg"
                                style={{ left: `${(musicEndTime / selectedMusic.duration) * 100}%` }}
                                onMouseDown={() => handleMouseDown('end')}
                              >
                                <div className="w-1 h-8 bg-white rounded-full"></div>
                              </div>
                            </div>

                            {/* 时间刻度 */}
                            <div className="flex justify-between text-xs text-gray-400 px-1">
                              <span>0:00</span>
                              <span className="text-purple-400 font-medium">
                                {formatTime(musicStartTime)} - {formatTime(musicEndTime)}
                              </span>
                              <span>{formatTime(selectedMusic.duration)}</span>
                            </div>
                          </div>

                          {/* 参数调整 */}
                          <div className="grid grid-cols-2 gap-4">
                            {/* 时长控制 */}
                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-2">
                                ⏱️ 片段时长
                              </label>
                              <div className="flex items-center gap-3">
                                <input
                                  type="number"
                                  value={Math.round(musicDuration)}
                                  readOnly
                                  className="flex-1 p-3 bg-white/5 border border-white/10 rounded-lg text-white text-center font-medium"
                                />
                                <span className="text-gray-400 text-sm">秒</span>
                              </div>
                            </div>

                            {/* 音量控制 */}
                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-2">
                                🔊 音量大小
                              </label>
                              <div className="flex items-center gap-3">
                                <input
                                  type="range"
                                  min="0"
                                  max="100"
                                  value={musicVolume}
                                  onChange={(e) => setMusicVolume(Number(e.target.value))}
                                  className="flex-1"
                                />
                                <span className="text-white font-medium w-12 text-center">{musicVolume}%</span>
                              </div>
                            </div>
                          </div>

                          {/* 提示信息 */}
                          <div className="p-4 bg-blue-600/10 border border-blue-500/30 rounded-xl">
                            <p className="text-sm text-blue-300">
                              💡 <span className="font-medium">提示：</span>
                              拖拽时间轴两端的手柄可以精确截取音乐片段，点击"同步预览"查看效果
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </div>
          )}

          {/* 替换关键词 */}
          {activeTab === "replace" && (
            <div className="space-y-6">
              {/* 功能描述 */}
              <div className="p-4 bg-gradient-to-r from-orange-600/10 to-red-600/10 rounded-xl border border-orange-500/30">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <h4 className="text-white font-medium mb-2">功能说明</h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      智能识别并统一替换视频中的指定关键词。AI会精确定位所有出现该词的位置，并替换为新词汇，同时保持语音的自然流畅。例如，可以将所有"产品A"替换为"产品B"。
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="text-xs px-2 py-1 bg-orange-600/20 text-orange-300 rounded">精准定位</span>
                      <span className="text-xs px-2 py-1 bg-red-600/20 text-red-300 rounded">统一替换</span>
                      <span className="text-xs px-2 py-1 bg-yellow-600/20 text-yellow-300 rounded">语音合成</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  原关键词
                </label>
                <input
                  type="text"
                  value={originalWord}
                  onChange={(e) => setOriginalWord(e.target.value)}
                  placeholder="例如：产品A、旧品牌名等"
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  新关键词
                </label>
                <input
                  type="text"
                  value={replacementWord}
                  onChange={(e) => setReplacementWord(e.target.value)}
                  placeholder="例如：产品B、新品牌名等"
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-all"
                />
                <p className="text-xs text-gray-500 mt-2">提示：AI将在所有出现位置进行统一替换</p>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 操作按钮 */}
      <div className="flex gap-4 mt-8">
        <button
          onClick={() => {
            if (activeTab === "delete") handleDelete();
            else if (activeTab === "add") handleAdd();
            else if (activeTab === "replace") handleReplace();
          }}
          disabled={isProcessing}
          className="flex-1 py-4 px-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? (
            <span className="flex items-center justify-center gap-3">
              <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              处理中...
            </span>
          ) : (
            "🚀 开始处理"
          )}
        </button>
        <button
          onClick={handleReset}
          className="px-6 py-4 bg-white/5 text-gray-300 rounded-xl font-semibold hover:bg-white/10 transition-all"
        >
          🔄 重置
        </button>
      </div>

      {/* 结果展示 */}
      <AnimatePresence>
        {result && (
          <ResultPanel
            result={result}
            onReset={handleReset}
            onComplete={() => console.log("处理完成")}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/**
 * 结果展示面板
 */
function ResultPanel({ result, onReset, onComplete }) {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  const handleDownload = () => {
    // 模拟下载视频
    console.log('下载视频');
    alert('视频下载功能开发中...');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mt-8 p-6 bg-gradient-to-br from-green-600/10 to-blue-600/10 rounded-xl border border-green-500/30"
    >
      <div className="flex items-start gap-4">
        <div className="text-4xl">✅</div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-2">处理完成</h3>
          <p className="text-gray-300 mb-4">{result.message}</p>
          
          <div className="space-y-3">
            {result.type === "delete" && (
              <>
                <div className="p-3 bg-white/5 rounded-lg">
                  <span className="text-gray-400">删除关键词：</span>
                  <span className="text-white font-medium ml-2">{result.keyword}</span>
                </div>
                <div className="p-3 bg-white/5 rounded-lg">
                  <span className="text-gray-400">删除片段数：</span>
                  <span className="text-white font-medium ml-2">{result.totalDeleted} 处</span>
                </div>
                <div className="p-3 bg-white/5 rounded-lg">
                  <span className="text-gray-400">节省时长：</span>
                  <span className="text-white font-medium ml-2">{result.savedTime} 秒</span>
                </div>
                
                {/* 详细删除信息 */}
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-400 mb-2">📋 删除详情：</p>
                  <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
                    {result.deletedSegments.map((segment, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-3 bg-red-600/10 rounded-lg border border-red-500/30"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-red-400 font-medium">⏱️ {formatTime(segment.time)}</span>
                          <span className="text-xs text-gray-400">删除 {segment.duration}秒</span>
                        </div>
                        <p className="text-sm text-gray-300">{segment.content}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <div className="p-3 bg-white/5 rounded-lg">
                  <span className="text-gray-400">新视频时长：</span>
                  <span className="text-white font-medium ml-2">{result.duration}</span>
                </div>
              </>
            )}

            {result.type === "add-text" && (
              <>
                <div className="p-3 bg-white/5 rounded-lg">
                  <span className="text-gray-400">添加内容：</span>
                  <span className="text-white font-medium ml-2">{result.content}</span>
                </div>
                
                {/* 详细插入位置信息 */}
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-400 mb-2">📍 插入位置详情：</p>
                  <div className="space-y-2">
                    {result.insertPositions.map((pos, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-3 bg-green-600/10 rounded-lg border border-green-500/30"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-green-400 font-medium">⏱️ {formatTime(pos.time)}</span>
                          <span className="text-xs text-gray-400">{pos.position}</span>
                        </div>
                        <p className="text-sm text-gray-300">💡 {pos.reason}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <div className="p-3 bg-white/5 rounded-lg">
                  <span className="text-gray-400">新视频时长：</span>
                  <span className="text-white font-medium ml-2">{result.duration}</span>
                </div>
              </>
            )}

            {result.type === "add-bgm" && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-400">音乐：</span>
                    <span className="text-white font-medium ml-2">
                      {result.music.cover} {result.music.name}
                    </span>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-400">截取片段：</span>
                    <span className="text-white font-medium ml-2">{result.clipRange}</span>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-400">音量：</span>
                    <span className="text-white font-medium ml-2">{result.volume}%</span>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-400">新视频时长：</span>
                    <span className="text-white font-medium ml-2">{result.duration}</span>
                  </div>
                </div>
              </>
            )}

            {result.type === "replace" && (
              <>
                <div className="p-3 bg-white/5 rounded-lg">
                  <span className="text-gray-400">原关键词：</span>
                  <span className="text-white font-medium ml-2">{result.original}</span>
                </div>
                <div className="p-3 bg-white/5 rounded-lg">
                  <span className="text-gray-400">新关键词：</span>
                  <span className="text-white font-medium ml-2">{result.replacement}</span>
                </div>
                <div className="p-3 bg-white/5 rounded-lg">
                  <span className="text-gray-400">替换次数：</span>
                  <span className="text-white font-medium ml-2">{result.totalReplaced} 处</span>
                </div>
                
                {/* 详细替换信息 */}
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-400 mb-2">📋 替换详情：</p>
                  <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
                    {result.replacements.map((replacement, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-3 bg-orange-600/10 rounded-lg border border-orange-500/30"
                      >
                        <div className="mb-2">
                          <span className="text-xs text-orange-400 font-medium">⏱️ {formatTime(replacement.time)}</span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-start gap-2">
                            <span className="text-xs text-red-400">❌</span>
                            <p className="text-sm text-gray-400 line-through flex-1">{replacement.context}</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-xs text-green-400">✅</span>
                            <p className="text-sm text-gray-200 flex-1">{replacement.newContext}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <div className="p-3 bg-white/5 rounded-lg">
                  <span className="text-gray-400">新视频时长：</span>
                  <span className="text-white font-medium ml-2">{result.duration}</span>
                </div>
              </>
            )}
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={handleDownload}
              className="flex-1 py-3 px-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              下载视频
            </button>
            <button
              onClick={onReset}
              className="px-6 py-3 bg-white/5 text-gray-300 rounded-lg font-medium hover:bg-white/10 transition-all"
            >
              继续编辑
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
