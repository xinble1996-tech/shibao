import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

/**
 * 标题生成页面
 * 根据视频内容和分发渠道生成优化的标题、描述和标签
 */
export default function TagTitle() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("tagtitle");
  const [uploadedVideo, setUploadedVideo] = useState(null);
  const [selectedChannels, setSelectedChannels] = useState([]);
  const [productLink, setProductLink] = useState(""); // 商品购买链接
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState({});
  const [editingChannel, setEditingChannel] = useState(null);
  const [isDistributing, setIsDistributing] = useState(false); // 分发状态
  const [distributionProgress, setDistributionProgress] = useState({}); // 分发进度
  const [showDistributionModal, setShowDistributionModal] = useState(false); // 显示分发弹窗
  const fileInputRef = useRef(null);

  const menuItems = [
    { id: "generate", icon: "💡", label: "生成视频", path: "/generate" },
    { id: "edit", icon: "✂️", label: "智能剪辑", path: "/edit" },
    { id: "tagtitle", icon: "📝", label: "渠道分发", path: "/tagtitle" },
  ];

  // 支持的分发渠道
  const channels = [
    {
      id: "tiktok",
      name: "TikTok",
      icon: "🎵",
      color: "from-black to-gray-800",
      maxTitleLength: 100,
      maxDescLength: 2200,
      features: ["短视频", "热门趋势", "年轻用户"],
    },
    {
      id: "youtube",
      name: "YouTube",
      icon: "▶️",
      color: "from-red-600 to-red-700",
      maxTitleLength: 100,
      maxDescLength: 5000,
      features: ["长视频", "SEO优化", "全年龄段"],
    },
    {
      id: "instagram",
      name: "Instagram",
      icon: "📷",
      color: "from-purple-600 via-pink-600 to-orange-500",
      maxTitleLength: 125,
      maxDescLength: 2200,
      features: ["视觉优先", "故事性", "时尚潮流"],
    },
    {
      id: "facebook",
      name: "Facebook",
      icon: "👍",
      color: "from-blue-600 to-blue-700",
      maxTitleLength: 120,
      maxDescLength: 5000,
      features: ["社交分享", "广泛受众", "社区互动"],
    },
    {
      id: "twitter",
      name: "X (Twitter)",
      icon: "🐦",
      color: "from-gray-800 to-black",
      maxTitleLength: 280,
      maxDescLength: 280,
      features: ["简短精炼", "实时热点", "病毒传播"],
    },
    {
      id: "DHshorts",
      name: "DHshorts",
      icon: "💼",
      color: "from-blue-700 to-blue-800",
      maxTitleLength: 120,
      maxDescLength: 3000,
      features: ["跨境电商", "全域营销", "品类丰富"],
    },
  ];

  const handleMenuClick = (item) => {
    setActiveMenu(item.id);
    navigate(item.path);
  };

  // 处理文件上传
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('video/')) {
      setUploadedVideo({
        file: file,
        url: URL.createObjectURL(file),
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
      });
    } else {
      alert('请上传视频文件');
    }
  };

  // 切换渠道选择
  const toggleChannel = (channelId) => {
    if (selectedChannels.includes(channelId)) {
      setSelectedChannels(selectedChannels.filter(id => id !== channelId));
      // 移除该渠道的生成内容
      const newContent = { ...generatedContent };
      delete newContent[channelId];
      setGeneratedContent(newContent);
    } else {
      setSelectedChannels([...selectedChannels, channelId]);
    }
  };

  // 全选/取消全选
  const toggleSelectAll = () => {
    if (selectedChannels.length === channels.length) {
      setSelectedChannels([]);
      setGeneratedContent({});
    } else {
      setSelectedChannels(channels.map(ch => ch.id));
    }
  };

  // 开始生成内容
  const startGeneration = async () => {
    if (!uploadedVideo) {
      alert('请先上传视频');
      return;
    }
    if (selectedChannels.length === 0) {
      alert('请至少选择一个分发渠道');
      return;
    }

    setIsGenerating(true);

    // 模拟AI生成过程
    await new Promise(resolve => setTimeout(resolve, 2000));

    const newContent = {};
    selectedChannels.forEach(channelId => {
      const channel = channels.find(ch => ch.id === channelId);
      newContent[channelId] = generateContentForChannel(channel);
    });

    setGeneratedContent(newContent);
    setIsGenerating(false);
  };

  // 为特定渠道生成内容(英文版)
  const generateContentForChannel = (channel) => {
    const contentTemplates = {
      tiktok: {
        titles: [
          "😍 This Product is Amazing! #MustHave",
          "🔥 Product Review | Game Changer for Your Life",
          "💯 Best Purchase Ever! Highly Recommended",
        ],
        description: "🎉 Found an incredible product!\n✨ Amazing value for money\n💪 Premium quality guaranteed\n🚀 Limited time offer\n\n{PURCHASE_LINK}\n\n#ProductReview #MustHave #Shopping #BestBuy #QualityProduct",
        tags: ["#ProductReview", "#MustHave", "#Shopping", "#BestBuy", "#QualityProduct", "#Trending"],
      },
      youtube: {
        titles: [
          "[In-Depth Review] The Best Product of 2024 | Complete User Experience",
          "Honest Review: Is This Product Worth Buying? Full Analysis",
          "Unboxing + Review | Everything You Need to Know!",
        ],
        description: "📦 Detailed Product Review\n\n🎯 Video Timeline:\n0:00 Unboxing\n2:15 Design Overview\n5:30 Feature Demonstration\n10:45 User Experience\n15:20 Final Thoughts\n\n💡 Pros:\n- Beautiful design\n- Powerful features\n- Great value for money\n\n⚠️ Important Notes:\n- Read the manual before use\n- Regular maintenance recommended\n\n🔗 Purchase Link:\n{PURCHASE_LINK}\n\n👍 Don't forget to like, subscribe, and hit the bell icon!",
        tags: ["#ProductReview", "#Unboxing", "#HonestReview", "#ShoppingGuide", "#ProductTest", "#Review2024"],
      },
      instagram: {
        titles: [
          "✨ Life's Little Luxuries | Product Share",
          "🌟 Lifestyle Goals | Honest Product Review",
          "💫 Life-Changing Product Recommendation",
        ],
        description: "✨ Sharing an amazing product today!\n\n🎀 Why I recommend it:\n· Stunning design\n· Practical features\n· Premium quality\n\n💕 My experience:\nUsing this brings me joy every single day~\n\n🛍️ Shop now:\n{PURCHASE_LINK}\n\n——\n\n#lifestyle #productreview #goodvibes #musthave #dailyessentials #lifehacks",
        tags: ["#lifestyle", "#productreview", "#goodvibes", "#musthave", "#dailyessentials", "#lifehacks"],
      },
      facebook: {
        titles: [
          "Sharing a Product That Changed My Life! You Need to Try This",
          "Tested and Approved! This Product is Worth Recommending",
          "Great Things Should Be Shared | Product Review",
        ],
        description: "Hello everyone! I want to share an amazing product I recently discovered 🎉\n\nAfter using it for a while, I truly believe it has solved many of my daily problems.\n\nProduct Features:\n✅ User-friendly design\n✅ Reliable quality\n✅ Reasonable price\n✅ Easy to use\n\n🔗 Get yours here:\n{PURCHASE_LINK}\n\nIf you have similar needs, I highly recommend giving it a try! Feel free to discuss in the comments~\n\nIf you find this useful, remember to like and share with friends who need it! ❤️",
        tags: ["#ProductRecommendation", "#LifeShare", "#ProductReview", "#UserExperience", "#ShoppingTips", "#QualityLife"],
      },
      twitter: {
        titles: [
          "🔥 Discovered an amazing product! Life-changing gadget #ProductReview #Lifestyle",
          "💯 Honest review: This product is worth every penny! Great value #Review",
          "✨ Highly recommended! Can't live without it now #MustBuy",
        ],
        description: "🎯 Quick review: Absolutely worth it!\n\n✅ Outstanding features\n📦 Beautiful packaging\n💰 Great price\n\n🛒 Shop: {PURCHASE_LINK}\n\n#productreview #musthave #lifestyle",
        tags: ["#productreview", "#musthave", "#lifestyle", "#shopping", "#recommend", "#quality"],
      },
      DHgate: {
        titles: [
          "Premium Quality Product | Best Deal on DHgate",
          "Top Seller Alert! Limited Stock Available Now",
          "Exclusive Offer: High-Quality Product at Unbeatable Price",
        ],
        description: "🛍️ Premium Product Available Now!\n\n✨ Product Highlights:\n• High quality materials\n• Fast worldwide shipping\n• Buyer protection guaranteed\n• Competitive wholesale prices\n\n💼 Perfect for:\n- Retail\n- Dropshipping\n- Wholesale business\n\n📦 Shipping Info:\n- Express shipping available\n- Track your order easily\n- Safe packaging guaranteed\n\n🔗 Order Now:\n{PURCHASE_LINK}\n\n💯 Customer Satisfaction Guaranteed!\nBuy with confidence on DHgate\n\n#DHgate #Wholesale #OnlineShopping #QualityProduct #FastShipping #BestPrice",
        tags: ["#DHgate", "#Wholesale", "#OnlineShopping", "#QualityProduct", "#FastShipping", "#BestPrice"],
      },
    };

    const template = contentTemplates[channel.id] || contentTemplates.tiktok;
    
    // 将购买链接插入描述中
    let description = template.description;
    if (productLink.trim()) {
      description = description.replace('{PURCHASE_LINK}', `🔗 Shop Now: ${productLink}`);
    } else {
      description = description.replace('{PURCHASE_LINK}', '');
    }
    
    return {
      title: template.titles[Math.floor(Math.random() * template.titles.length)],
      description: description,
      tags: template.tags,
    };
  };

  // 更新渠道内容
  const updateChannelContent = (channelId, field, value) => {
    setGeneratedContent({
      ...generatedContent,
      [channelId]: {
        ...generatedContent[channelId],
        [field]: value,
      },
    });
  };

  // 添加标签
  const addTag = (channelId, tag) => {
    if (!tag.trim()) return;
    const formattedTag = tag.startsWith('#') ? tag : `#${tag}`;
    const currentTags = generatedContent[channelId]?.tags || [];
    if (!currentTags.includes(formattedTag)) {
      updateChannelContent(channelId, 'tags', [...currentTags, formattedTag]);
    }
  };

  // 移除标签
  const removeTag = (channelId, tagToRemove) => {
    const currentTags = generatedContent[channelId]?.tags || [];
    updateChannelContent(channelId, 'tags', currentTags.filter(tag => tag !== tagToRemove));
  };

  // 重新生成单个渠道内容
  const regenerateChannelContent = async (channelId) => {
    const channel = channels.find(ch => ch.id === channelId);
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newContent = generateContentForChannel(channel);
    setGeneratedContent({
      ...generatedContent,
      [channelId]: newContent,
    });
    setIsGenerating(false);
  };

  // 复制内容到剪贴板
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('已复制到剪贴板！');
  };

  // 导出所有内容
  const exportAllContent = () => {
    let exportText = '=== 视频文案导出 ===\n\n';
    selectedChannels.forEach(channelId => {
      const channel = channels.find(ch => ch.id === channelId);
      const content = generatedContent[channelId];
      if (content) {
        exportText += `【${channel.name}】\n`;
        exportText += `标题: ${content.title}\n\n`;
        exportText += `描述:\n${content.description}\n\n`;
        exportText += `标签: ${content.tags.join(' ')}\n`;
        exportText += '\n' + '='.repeat(50) + '\n\n';
      }
    });
    
    const blob = new Blob([exportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `视频文案_${new Date().getTime()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // 一键分发功能
  const handleDistribute = async () => {
    setShowDistributionModal(true);
    setIsDistributing(true);
    
    // 初始化所有平台状态为等待
    const initialProgress = {};
    selectedChannels.forEach(channelId => {
      initialProgress[channelId] = {
        status: 'waiting', // waiting, uploading, processing, success, error
        progress: 0,
        message: '等待中...'
      };
    });
    setDistributionProgress(initialProgress);

    // 模拟依次分发到各个平台
    for (let i = 0; i < selectedChannels.length; i++) {
      const channelId = selectedChannels[i];
      const channel = channels.find(ch => ch.id === channelId);
      
      // 开始上传
      setDistributionProgress(prev => ({
        ...prev,
        [channelId]: {
          status: 'uploading',
          progress: 0,
          message: '上传视频中...'
        }
      }));

      // 模拟上传进度
      for (let progress = 0; progress <= 100; progress += 20) {
        await new Promise(resolve => setTimeout(resolve, 200));
        setDistributionProgress(prev => ({
          ...prev,
          [channelId]: {
            ...prev[channelId],
            progress: progress
          }
        }));
      }

      // 处理中
      setDistributionProgress(prev => ({
        ...prev,
        [channelId]: {
          status: 'processing',
          progress: 100,
          message: '发布处理中...'
        }
      }));
      await new Promise(resolve => setTimeout(resolve, 1000));

      // 随机成功或失败（90%成功率）
      const isSuccess = Math.random() > 0.1;
      
      setDistributionProgress(prev => ({
        ...prev,
        [channelId]: {
          status: isSuccess ? 'success' : 'error',
          progress: 100,
          message: isSuccess ? `成功发布到${channel.name}` : '发布失败，请重试'
        }
      }));

      await new Promise(resolve => setTimeout(resolve, 300));
    }

    setIsDistributing(false);
  };

  // 关闭分发弹窗
  const closeDistributionModal = () => {
    setShowDistributionModal(false);
    setDistributionProgress({});
  };

  return (
    <div className="relative min-h-screen flex bg-[#0a0a0f] overflow-hidden">
      {/* 背景效果 */}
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
        <div className="w-full px-8 py-8 space-y-6">
          {/* 标题区 */}
          <motion.div
            className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2 flex items-center space-x-3">
                  <span>📝</span>
                  <span>渠道分发</span>
                </h2>
                <p className="text-gray-400">智能生成适配各大平台的标题、描述和标签，一键完成多渠道内容分发</p>
              </div>
              {Object.keys(generatedContent).length > 0 && (
                <motion.button
                  onClick={exportAllContent}
                  className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-medium flex items-center space-x-2 shadow-lg"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(34, 197, 94, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>导出全部</span>
                </motion.button>
              )}
            </div>
          </motion.div>

          {/* 视频上传区 */}
          <motion.div
            className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-lg font-bold text-white mb-4">上传视频</h3>
            
            {!uploadedVideo ? (
              <motion.div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-white/20 rounded-2xl p-12 text-center cursor-pointer hover:border-blue-500/50 hover:bg-white/5 transition-all"
                whileHover={{ scale: 1.01 }}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <div className="text-6xl mb-4">📹</div>
                <p className="text-white font-medium mb-2">点击或拖拽上传视频</p>
                <p className="text-sm text-gray-400">支持 MP4, MOV, AVI 等格式</p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2">
                  <video
                    src={uploadedVideo.url}
                    controls
                    className="w-full rounded-2xl bg-black shadow-lg"
                    style={{ maxHeight: "400px" }}
                  />
                </div>
                <div className="space-y-4">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="text-xs text-gray-400 mb-1">文件名</div>
                    <div className="text-sm text-white font-medium break-all">{uploadedVideo.name}</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="text-xs text-gray-400 mb-1">文件大小</div>
                    <div className="text-sm text-white font-medium">{uploadedVideo.size}</div>
                  </div>
                  <motion.button
                    onClick={() => setUploadedVideo(null)}
                    className="w-full px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm font-medium transition-all border border-white/20"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    重新上传
                  </motion.button>
                </div>
              </div>
            )}
          </motion.div>

          {/* 商品购买链接填写模块 */}
          <motion.div
            className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="flex items-start space-x-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🔗</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-1">商品购买链接</h3>
                <p className="text-sm text-gray-400">
                  输入商品购买链接，将自动添加到视频描述中
                </p>
              </div>
            </div>
            
            <div className="space-y-3">
              <input
                type="url"
                value={productLink}
                onChange={(e) => setProductLink(e.target.value)}
                placeholder="https://www.example.com/product/..."
                className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-all"
              />
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs">
                  {productLink.trim() ? (
                    <span className="text-green-400 flex items-center space-x-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>链接已添加 - 将包含在所有渠道描述中</span>
                    </span>
                  ) : (
                    <span className="text-gray-500 flex items-center space-x-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>可选 - 可不填写购买链接直接生成</span>
                    </span>
                  )}
                </div>
                {productLink.trim() && (
                  <motion.button
                    onClick={() => setProductLink('')}
                    className="text-xs text-red-400 hover:text-red-300 flex items-center space-x-1"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span>清除</span>
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>

          {/* 渠道选择区 */}
          <motion.div
            className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">选择分发渠道</h3>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-400">
                  已选择 <span className="text-blue-400 font-bold">{selectedChannels.length}</span> 个渠道
                </span>
                <motion.button
                  onClick={toggleSelectAll}
                  className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg text-sm font-medium border border-blue-500/30"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {selectedChannels.length === channels.length ? "取消全选" : "全选"}
                </motion.button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {channels.map((channel, index) => {
                const isSelected = selectedChannels.includes(channel.id);
                return (
                  <motion.button
                    key={channel.id}
                    onClick={() => toggleChannel(channel.id)}
                    className={`relative p-5 rounded-2xl border-2 transition-all text-left ${
                      isSelected
                        ? "bg-gradient-to-br " + channel.color + "/20 border-white/30 shadow-lg"
                        : "bg-[#0f1117]/80 border-white/10 hover:border-white/30 hover:bg-[#1a1d2e]/60"
                    }`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.02, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isSelected && (
                      <motion.div
                        className="absolute top-3 right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 500 }}
                      >
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </motion.div>
                    )}

                    <div className="flex items-start space-x-3">
                      <div className="text-3xl">{channel.icon}</div>
                      <div className="flex-1">
                        <h4 className="text-white font-bold text-lg mb-1">{channel.name}</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {channel.features.map((feature, i) => (
                            <span key={i} className="text-xs px-2 py-0.5 bg-white/10 text-gray-300 rounded">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* 生成按钮 */}
          {uploadedVideo && selectedChannels.length > 0 && Object.keys(generatedContent).length === 0 && (
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.button
                onClick={startGeneration}
                disabled={isGenerating}
                className="px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-3"
                whileHover={!isGenerating ? { scale: 1.05, boxShadow: "0 15px 50px rgba(59, 130, 246, 0.6)" } : {}}
                whileTap={!isGenerating ? { scale: 0.95 } : {}}
              >
                {isGenerating ? (
                  <>
                    <motion.div
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    />
                    <span>AI生成中...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>开始生成文案</span>
                  </>
                )}
              </motion.button>
            </motion.div>
          )}

          {/* 生成内容展示区 */}
          <AnimatePresence>
            {Object.keys(generatedContent).length > 0 && (
              <motion.div
                className="space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {selectedChannels.map((channelId, index) => {
                  const channel = channels.find(ch => ch.id === channelId);
                  const content = generatedContent[channelId];
                  if (!content) return null;

                  const isEditing = editingChannel === channelId;

                  return (
                    <ChannelContentCard
                      key={channelId}
                      channel={channel}
                      content={content}
                      isEditing={isEditing}
                      index={index}
                      onEdit={() => setEditingChannel(channelId)}
                      onSave={() => setEditingChannel(null)}
                      onUpdate={(field, value) => updateChannelContent(channelId, field, value)}
                      onAddTag={(tag) => addTag(channelId, tag)}
                      onRemoveTag={(tag) => removeTag(channelId, tag)}
                      onRegenerate={() => regenerateChannelContent(channelId)}
                      onCopy={copyToClipboard}
                    />
                  );
                })}

                {/* 一键分发按钮 */}
                <motion.div
                  className="flex justify-center pt-6 pb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <motion.button
                    onClick={handleDistribute}
                    disabled={isDistributing}
                    className="px-16 py-5 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white rounded-2xl font-bold text-xl shadow-2xl flex items-center space-x-4 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                    whileHover={!isDistributing ? { 
                      scale: 1.05, 
                      boxShadow: "0 20px 60px rgba(168, 85, 247, 0.6)"
                    } : {}}
                    whileTap={!isDistributing ? { scale: 0.95 } : {}}
                  >
                    {/* 背景光效 */}
                    {!isDistributing && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0"
                        animate={{
                          x: [-200, 400],
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 2,
                          ease: "linear",
                        }}
                      />
                    )}
                    
                    {isDistributing ? (
                      <>
                        <motion.div
                          className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        />
                        <span className="relative z-10">分发中...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-7 h-7 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <span className="relative z-10">一键分发</span>
                        <div className="relative z-10 flex items-center space-x-1 px-3 py-1 bg-white/20 rounded-lg text-sm">
                          <span>{selectedChannels.length}</span>
                          <span>个平台</span>
                        </div>
                      </>
                    )}
                  </motion.button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 分发进度弹窗 */}
      <AnimatePresence>
        {showDistributionModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* 背景遮罩 */}
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={!isDistributing ? closeDistributionModal : undefined}
            />

            {/* 弹窗内容 */}
            <motion.div
              className="relative bg-[#1a1d2e] rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-white/10 shadow-2xl"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
            >
              {/* 标题 */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                    {isDistributing ? (
                      <motion.div
                        className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      />
                    ) : (
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {isDistributing ? '正在分发...' : '分发完成'}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {isDistributing 
                        ? `发布到 ${selectedChannels.length} 个平台` 
                        : `已处理 ${selectedChannels.length} 个平台`
                      }
                    </p>
                  </div>
                </div>
                {!isDistributing && (
                  <motion.button
                    onClick={closeDistributionModal}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </motion.button>
                )}
              </div>

              {/* 进度列表 */}
              <div className="space-y-4">
                {selectedChannels.map((channelId, index) => {
                  const channel = channels.find(ch => ch.id === channelId);
                  const progress = distributionProgress[channelId] || { status: 'waiting', progress: 0, message: '等待中...' };
                  
                  return (
                    <motion.div
                      key={channelId}
                      className="bg-[#0f1117]/60 rounded-2xl p-5 border border-white/10"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="text-3xl">{channel.icon}</div>
                          <div>
                            <h4 className="text-white font-bold">{channel.name}</h4>
                            <p className="text-xs text-gray-400">{progress.message}</p>
                          </div>
                        </div>
                        
                        {/* 状态图标 */}
                        <div>
                          {progress.status === 'waiting' && (
                            <div className="w-8 h-8 rounded-full bg-gray-600/50 flex items-center justify-center">
                              <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                          )}
                          {(progress.status === 'uploading' || progress.status === 'processing') && (
                            <motion.div
                              className="w-8 h-8 border-3 border-blue-600/30 border-t-blue-500 rounded-full"
                              animate={{ rotate: 360 }}
                              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            />
                          )}
                          {progress.status === 'success' && (
                            <motion.div
                              className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 500 }}
                            >
                              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            </motion.div>
                          )}
                          {progress.status === 'error' && (
                            <motion.div
                              className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 500 }}
                            >
                              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </motion.div>
                          )}
                        </div>
                      </div>

                      {/* 进度条 */}
                      {(progress.status === 'uploading' || progress.status === 'processing') && (
                        <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-600 to-purple-600"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress.progress}%` }}
                            transition={{ duration: 0.3 }}
                          />
                          {progress.status === 'processing' && (
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                              animate={{ x: [-200, 400] }}
                              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                            />
                          )}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* 底部按钮 */}
              {!isDistributing && (
                <motion.div
                  className="mt-6 flex justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.button
                    onClick={closeDistributionModal}
                    className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    完成
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * 渠道内容卡片组件
 */
function ChannelContentCard({ 
  channel, 
  content, 
  isEditing, 
  index,
  onEdit, 
  onSave, 
  onUpdate, 
  onAddTag, 
  onRemoveTag,
  onRegenerate,
  onCopy
}) {
  const [newTag, setNewTag] = useState("");

  return (
    <motion.div
      className="bg-[#1a1d2e]/60 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      {/* 头部 */}
      <div className={`p-6 bg-gradient-to-r ${channel.color}/20 border-b border-white/10`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-4xl">{channel.icon}</div>
            <div>
              <h4 className="text-xl font-bold text-white">{channel.name}</h4>
              <p className="text-sm text-gray-300">
                标题{channel.maxTitleLength}字 · 描述{channel.maxDescLength}字
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <motion.button
              onClick={onRegenerate}
              className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg"
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              title="重新生成"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </motion.button>
            {!isEditing ? (
              <motion.button
                onClick={onEdit}
                className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg text-sm font-medium border border-blue-500/30"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                编辑
              </motion.button>
            ) : (
              <motion.button
                onClick={onSave}
                className="px-4 py-2 bg-green-600/20 hover:bg-green-600/30 text-green-400 rounded-lg text-sm font-medium border border-green-500/30"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                保存
              </motion.button>
            )}
          </div>
        </div>
      </div>

      {/* 内容区 */}
      <div className="p-6 space-y-6">
        {/* 标题 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-400">视频标题</label>
            <div className="flex items-center space-x-2">
              <span className={`text-xs ${
                content.title.length > channel.maxTitleLength ? "text-red-400" : "text-gray-500"
              }`}>
                {content.title.length} / {channel.maxTitleLength}
              </span>
              <motion.button
                onClick={() => onCopy(content.title)}
                className="p-1 hover:bg-white/10 rounded"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </motion.button>
            </div>
          </div>
          {isEditing ? (
            <textarea
              value={content.title}
              onChange={(e) => onUpdate('title', e.target.value)}
              className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all resize-none"
              rows={2}
              maxLength={channel.maxTitleLength}
            />
          ) : (
            <div className="bg-white/5 rounded-xl px-4 py-3 text-white border border-white/10">
              {content.title}
            </div>
          )}
        </div>

        {/* 描述 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-400">视频描述</label>
            <div className="flex items-center space-x-2">
              <span className={`text-xs ${
                content.description.length > channel.maxDescLength ? "text-red-400" : "text-gray-500"
              }`}>
                {content.description.length} / {channel.maxDescLength}
              </span>
              <motion.button
                onClick={() => onCopy(content.description)}
                className="p-1 hover:bg-white/10 rounded"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </motion.button>
            </div>
          </div>
          {isEditing ? (
            <textarea
              value={content.description}
              onChange={(e) => onUpdate('description', e.target.value)}
              className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all resize-none"
              rows={8}
              maxLength={channel.maxDescLength}
            />
          ) : (
            <div className="bg-white/5 rounded-xl px-4 py-3 text-white border border-white/10 whitespace-pre-wrap">
              {content.description}
            </div>
          )}
        </div>

        {/* 标签 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-400">热门标签</label>
            <motion.button
              onClick={() => onCopy(content.tags.join(' '))}
              className="p-1 hover:bg-white/10 rounded"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </motion.button>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {content.tags.map((tag, i) => (
              <motion.span
                key={i}
                className="px-3 py-1.5 bg-blue-600/20 text-blue-300 rounded-lg text-sm font-medium border border-blue-500/30 flex items-center space-x-2"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <span>{tag}</span>
                {isEditing && (
                  <motion.button
                    onClick={() => onRemoveTag(tag)}
                    className="hover:bg-white/10 rounded-full p-0.5"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.8 }}
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </motion.button>
                )}
              </motion.span>
            ))}
          </div>
          {isEditing && (
            <div className="flex space-x-2">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    onAddTag(newTag);
                    setNewTag('');
                  }
                }}
                placeholder="输入标签后按回车"
                className="flex-1 bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50"
              />
              <motion.button
                onClick={() => {
                  onAddTag(newTag);
                  setNewTag('');
                }}
                className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg text-sm font-medium border border-blue-500/30"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                添加
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
