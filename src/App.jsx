import React, { useState } from 'react';
import { Solar } from 'lunar-javascript';

// === 数据配置区 ===

const MANSIONS_28 = [
  "角", "亢", "氐", "房", "心", "尾", "箕",
  "斗", "牛", "女", "虚", "危", "室", "壁",
  "奎", "娄", "胃", "昴", "毕", "觜", "参",
  "井", "鬼", "柳", "星", "张", "翼", "轸"
];

const relMap = {
  1: { type: '荣亲', dist: '近距离', roleA: '亲', roleB: '荣' },
  2: { type: '友衰', dist: '近距离', roleA: '友', roleB: '衰' },
  3: { type: '安坏', dist: '近距离', roleA: '坏', roleB: '安' },
  4: { type: '危成', dist: '近距离', roleA: '成', roleB: '危' },
  5: { type: '危成', dist: '中距离', roleA: '危', roleB: '成' },
  6: { type: '安坏', dist: '中距离', roleA: '安', roleB: '坏' },
  7: { type: '友衰', dist: '中距离', roleA: '衰', roleB: '友' },
  8: { type: '荣亲', dist: '中距离', roleA: '荣', roleB: '亲' },
  10: { type: '荣亲', dist: '远距离', roleA: '亲', roleB: '荣' },
  11: { type: '友衰', dist: '远距离', roleA: '友', roleB: '衰' },
  12: { type: '安坏', dist: '远距离', roleA: '坏', roleB: '安' },
  13: { type: '危成', dist: '远距离', roleA: '成', roleB: '危' },
  14: { type: '危成', dist: '远距离', roleA: '危', roleB: '成' }
};

const typeDetails = {
  "荣亲": {
    summary: "安稳舒服像家人——家人型关系",
    rolesDesc: "荣是照顾者 / 付出方，亲是被宠方",
    features: "一见如故的安全感（相处最亲近），稳定温暖，少点激情。",
    suit: "婚姻、长期陪伴、家人（过日子）",
    dims: { 默契: 0.7, 亲近: 0.8, 激情: 0.55, 沟通: 0.65, 玩乐: 0.6 }
  },
  "友衰": {
    summary: "开心轻松玩伴——玩伴型关系",
    rolesDesc: "友是主动方，衰是被动享受方",
    features: "忽冷忽热、忽远忽近的快乐搭子（相处最轻松），不黏不腻。",
    suit: "朋友、暧昧、轻松恋爱、旅行酒友（交朋友）",
    dims: { 默契: 0.8, 亲近: 0.65, 激情: 0.55, 沟通: 0.8, 玩乐: 0.8 }
  },
  "安坏": {
    summary: "虐恋上头放不下——吸引力型关系",
    rolesDesc: "安是包容忍让方，坏是强势作妖方",
    features: "越虐越离不开，越痛越上瘾（相处最拉扯），控制欲占有欲极强。",
    suit: "深刻虐恋，不适合长期安稳（谈恋爱）",
    dims: { 默契: 0.6, 亲近: 0.65, 激情: 0.9, 沟通: 0.55, 玩乐: 0.55 }
  },
  "危成": {
    summary: "现实、惊艳、又功利——成长型关系",
    rolesDesc: "危是吸引方/冲动方，成是掌控方/现实方",
    features: "一见面就来电（相处最耀眼），牵扯金钱与现实条件。",
    suit: "强强联合、惊艳爱情，不适合平淡（搞事业）",
    dims: { 默契: 0.65, 亲近: 0.6, 激情: 0.85, 沟通: 0.65, 玩乐: 0.62 }
  },
  "业胎": {
    summary: "宿命纠缠灵魂绑定——宿命型战友",
    rolesDesc: "业是还债/主动方，胎是受影响方",
    features: "像上辈子认识，这辈子来还债的（相处最深刻），宿命感极重。",
    suit: "灵魂伴侣、深度羁绊，很难彻底断联（共患难）",
    dims: { 默契: 0.8, 亲近: 0.7, 激情: 0.65, 沟通: 0.55, 玩乐: 0.5 }
  },
  "命之星": {
    summary: "另一个自己——镜像型知己",
    rolesDesc: "同一个星宿，互为镜像",
    features: "一个眼神就懂，完全无沟通成本（相处最默契），好坏同频。",
    suit: "知己、灵魂搭档、同频战友（做知己）",
    dims: { 默契: 0.75, 亲近: 0.75, 激情: 0.6, 沟通: 0.7, 玩乐: 0.65 }
  }
};

const rankingDetails = {
  "近距离荣亲": { score: "85 - 96", avg: 90, core: "边界感与新鲜感维护", up: "天选家人式缘分，极致安全感 + 无条件包容，亲密无内耗，长期陪伴顶配", down: "即使疏于经营，仍有稳定亲人感与包容度，底线极高", activities: ["看场电影", "湖边漫步", "打卡美术馆", "手工制作"], relationSummary: "饭搭子" },
  "业胎": { score: "70 - 94", avg: 86, core: "共生感与独立感的平衡", up: "灵魂同体的宿命羁绊，极致同频深度绑定，灵魂伴侣级别", down: "易共生内耗、情绪捆绑，但仍有不可替代的灵魂共鸣", activities: ["户外骑行", "聊聊八卦", "一起打球", "体验陶艺"], relationSummary: "连体婴" },
  "命之星": { score: "72 - 93", avg: 85, core: "自我接纳度与包容度", up: "世界上的另一个自己，三观高度契合，精神共鸣拉满", down: "易因太相似而挑剔彼此，仍保留极强同频底色", activities: ["仰望星空", "逛文创市集", "泡茶闲聊", "互相拍照"], relationSummary: "世另我" },
  "近距离友衰": { score: "78 - 91", avg: 84, core: "分享欲与个人空间的平衡", up: "最佳灵魂玩伴，平等轻松、快乐无压", down: "新鲜感下降但仍友好平等，无控制无执念", activities: ["买一捧花", "短途自驾游", "听音乐会", "登山徒步"], relationSummary: "疯玩互损" },
  "近距离安坏": { score: "68 - 92", avg: 82, core: "控制欲与信任感的平衡", up: "极致宿命吸引，双向奔赴、深度成长", down: "易拉扯虐恋，但仍有极强心动与成长价值", activities: ["厨艺切磋", "参观植物园", "一起养宠物", "桌游娱乐"], relationSummary: "心率过速" },
  "近距离危成": { score: "72 - 91", avg: 82, core: "金钱观与滤镜感的平衡", up: "浪漫与现实双强，互为贵人互相成就", down: "滤镜易碎，但仍有价值提升与吸引力", activities: ["博物馆逛", "尝试新茶饮", "郊外露营", "运动暴汗"], relationSummary: "富贵险中求" },
  "中距离危成": { score: "75 - 88", avg: 81, core: "理性与感性的平衡", up: "势均力敌人生搭档，婚姻事业双适配", down: "偏理性少亲密，但仍稳定互相成就", activities: ["图书馆看书", "体验插花课", "一起撸猫", "公园散步"], relationSummary: "商业互吹" },
  "中距离安坏": { score: "67 - 87", avg: 79, core: "执念感与分寸感的平衡", up: "拉扯中共同蜕变，虐后更亲密", down: "反复纠缠，但仍能带来深刻成长", activities: ["一起吃火锅", "录制小视频", "翻阅旧相册", "一起看风景"], relationSummary: "互殴互助" },
  "中距离荣亲": { score: "73 - 85", avg: 79, core: "亲密感与平淡期的适配度", up: "温和稳定家人感，情绪包容度高", down: "平淡少激情，但仍舒服安心", activities: ["海边玩水", "逛玩具店", "学习新技能", "整理收藏品"], relationSummary: "互为底气" },
  "中距离友衰": { score: "70 - 84", avg: 77, core: "陪伴感与独立性的平衡", up: "轻松愉悦挚友，快乐又有空间", down: "交集变少但体面友好，无纠缠内耗", activities: ["一起玩游戏", "打卡文创园", "轻食分享", "观展拍照"], relationSummary: "轮流清醒" },
  "远距离荣亲": { score: "68 - 80", avg: 74, core: "距离感与亲密度的平衡", up: "淡淡温暖治愈，久别仍熟悉", down: "交集不多，但仍有温和善意", activities: ["出去兜风", "逛花鸟市场", "健身挑战", "尝试新菜品"], relationSummary: "靠缘分续费" },
  "远距离安坏": { score: "63 - 79", avg: 71, core: "精神执念与现实边界的平衡", up: "远距离灵魂共鸣，纯粹精神吸引", down: "易单相思内耗，但仍有精神成长", activities: ["漫步森林", "试听新乐曲", "体验香氛", "做小手工"], relationSummary: "近臭远香互怼上瘾" },
  "远距离友衰": { score: "64 - 78", avg: 71, core: "联结感与自由度的平衡", up: "自由舒服的灵魂好友，互不捆绑", down: "关系清淡，但平淡体面、好聚好散", activities: ["一起看综艺", "躺平晒太阳", "分享新鲜事", "街边撸串"], relationSummary: "异地网友" },
  "远距离危成": { score: "60 - 77", avg: 69, core: "理想滤镜与现实落地的平衡", up: "浪漫滤镜强，情绪价值充足", down: "现实难落地，但仍有美好心动体验", activities: ["共享零食", "煮杯咖啡", "一起看日落", "做旅行规划"], relationSummary: "共享脑电波" }
};

export default function App() {
  const [formData, setFormData] = useState({
    nameA: '我', dateA: '1995-01-01',
    nameB: 'Ta', dateB: '1995-05-05'
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    try {
      const dA = new Date(formData.dateA);
      const solarA = Solar.fromYmd(dA.getFullYear(), dA.getMonth() + 1, dA.getDate());
      const lunarA = solarA.getLunar();
      const xiuA = lunarA.getXiu();
      const idxA = MANSIONS_28.indexOf(xiuA);

      const dB = new Date(formData.dateB);
      const solarB = Solar.fromYmd(dB.getFullYear(), dB.getMonth() + 1, dB.getDate());
      const lunarB = solarB.getLunar();
      const xiuB = lunarB.getXiu();
      const idxB = MANSIONS_28.indexOf(xiuB);

      const diff = (idxB - idxA + 28) % 28;

      let type, dist, roleA, roleB;

      if (diff === 0) {
        type = '命之星'; dist = '无距离'; roleA = '命'; roleB = '命';
      } else if (diff === 9) {
        type = '业胎'; dist = '无距离'; roleA = '胎'; roleB = '业';
      } else if (diff === 19) {
        type = '业胎'; dist = '无距离'; roleA = '业'; roleB = '胎';
      } else if (diff <= 14) {
        const map = relMap[diff];
        type = map.type; dist = map.dist; roleA = map.roleA; roleB = map.roleB;
      } else {
        const reverseDiff = 28 - diff;
        const map = relMap[reverseDiff];
        type = map.type; dist = map.dist;
        roleA = map.roleB; roleB = map.roleA;
      }

      const relationKey = dist === '无距离' ? type : dist + type;

      setResult({
        signA: xiuA + "宿",
        signB: xiuB + "宿",
        type, dist, roleA, roleB, relationKey,
        details: typeDetails[type],
        ranking: rankingDetails[relationKey] || rankingDetails['远距离' + type]
      });
      setError('');
    } catch (e) {
      setError('日期解析错误，请确保输入了合法的日期格式。');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-4 sm:p-8 flex justify-center selection:bg-indigo-500/30 overflow-x-hidden">
      <div className="max-w-2xl w-full space-y-8">

        {/* Header */}
        <div className="text-center space-y-3 pt-6">
          <div className="inline-block p-3 rounded-full bg-indigo-900/30 border border-indigo-500/30 mb-2">
            <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300">
            星宿关系测算仪
          </h1>
          <p className="text-slate-400 text-sm">完整 28 宿推演 · 探寻你们的天生相处模式</p>
        </div>

        {/* Input Card */}
        <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-indigo-300 mb-1">
                <div className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]"></div>
                <span className="font-medium">您的信息</span>
              </div>
              <input
                type="text"
                value={formData.nameA}
                onChange={e => setFormData({ ...formData, nameA: e.target.value })}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 focus:outline-none focus:border-indigo-500 transition-colors"
                placeholder="昵称"
              />
              <input
                type="date"
                value={formData.dateA}
                onChange={e => setFormData({ ...formData, dateA: e.target.value })}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 focus:outline-none focus:border-indigo-500 transition-colors [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-pink-300 mb-1">
                <div className="w-2 h-2 rounded-full bg-pink-400 shadow-[0_0_8px_rgba(244,114,182,0.8)]"></div>
                <span className="font-medium">对方信息</span>
              </div>
              <input
                type="text"
                value={formData.nameB}
                onChange={e => setFormData({ ...formData, nameB: e.target.value })}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 focus:outline-none focus:border-pink-500 transition-colors"
                placeholder="昵称"
              />
              <input
                type="date"
                value={formData.dateB}
                onChange={e => setFormData({ ...formData, dateB: e.target.value })}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 focus:outline-none focus:border-pink-500 transition-colors [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
              />
            </div>
          </div>

          {error && <div className="mt-4 text-red-400 text-sm text-center bg-red-900/20 py-2 rounded-md border border-red-500/20">{error}</div>}

          <button
            onClick={handleCalculate}
            className="w-full mt-8 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl px-8 py-3.5 font-bold tracking-wider shadow-[0_4px_15px_rgba(79,70,229,0.3)] transition-all active:scale-[0.98]"
          >
            开启宿命测算
          </button>
        </div>

        {/* Results */}
        {result && (
          <div className="space-y-6 pb-12">

            {/* Core Banner */}
            <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-8 border border-indigo-500/30 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="flex flex-col items-center text-center space-y-5 relative z-10">
                <div className="flex items-center justify-center space-x-8 w-full text-lg font-medium text-slate-300">
                  <div className="flex flex-col items-center">
                    <span className="text-sm text-slate-500 mb-1">{formData.nameA}</span>
                    <span className="bg-slate-800/80 px-5 py-2 rounded-xl border border-indigo-500/30 shadow-inner text-indigo-300 font-bold">{result.signA}</span>
                  </div>
                  <div className="text-slate-600 font-light text-2xl">✧</div>
                  <div className="flex flex-col items-center">
                    <span className="text-sm text-slate-500 mb-1">{formData.nameB}</span>
                    <span className="bg-slate-800/80 px-5 py-2 rounded-xl border border-pink-500/30 shadow-inner text-pink-300 font-bold">{result.signB}</span>
                  </div>
                </div>

                <div className="pt-2 pb-1">
                  <h2 className="text-4xl md:text-5xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 drop-shadow-[0_2px_10px_rgba(251,191,36,0.2)]">
                    {result.relationKey}
                  </h2>
                </div>

                <p className="text-lg text-indigo-200/90 font-medium tracking-wide">"{result.details.summary}"</p>

                <div className="flex space-x-6 pt-4 w-full max-w-sm mx-auto">
                  <div className="flex-1 bg-slate-900/50 rounded-xl p-3 border border-indigo-500/10">
                    <span className="block text-[11px] text-slate-400 mb-1.5 uppercase tracking-wider">{formData.nameA} 的身份</span>
                    <span className="inline-block w-full text-center py-1.5 rounded-lg bg-indigo-500/20 text-indigo-300 font-bold text-lg">{result.roleA}</span>
                  </div>
                  <div className="flex-1 bg-slate-900/50 rounded-xl p-3 border border-pink-500/10">
                    <span className="block text-[11px] text-slate-400 mb-1.5 uppercase tracking-wider">{formData.nameB} 的身份</span>
                    <span className="inline-block w-full text-center py-1.5 rounded-lg bg-pink-500/20 text-pink-300 font-bold text-lg">{result.roleB}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Analysis Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Radar / Progress Bars */}
              <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 border border-slate-800 shadow-lg">
                <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center">
                  <span className="w-1.5 h-5 bg-gradient-to-b from-purple-400 to-indigo-500 rounded-full mr-3 shadow-sm"></span>
                  关系维度指数
                </h3>
                <div className="space-y-4">
                  {Object.entries(result.details.dims).map(([label, value]) => (
                    <div key={label}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-slate-400">{label}</span>
                        <span className="text-slate-300 font-mono">{(value * 100).toFixed(0)}</span>
                      </div>
                      <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-400 transition-all duration-1000 ease-out"
                          style={{ width: `${value * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                {result.ranking && (
                  <div className="mt-8 pt-6 border-t border-slate-800/60 text-center">
                    <div className="text-sm text-slate-500 mb-1">综合大众评分</div>
                    <div className="text-4xl font-bold text-slate-200 font-mono tracking-tighter">
                      {result.ranking.avg}<span className="text-base font-normal text-slate-500 tracking-normal"> / 100</span>
                    </div>
                    <div className="text-xs text-slate-500 mt-2">分值区间: {result.ranking.score} 分</div>
                  </div>
                )}
              </div>

              {/* Detailed Breakdown */}
              <div className="space-y-6">
                <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 border border-slate-800 shadow-lg h-full flex flex-col">
                  <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center">
                    <span className="w-1.5 h-5 bg-gradient-to-b from-pink-400 to-rose-500 rounded-full mr-3 shadow-sm"></span>
                    深度解析
                  </h3>

                  <div className="space-y-5 flex-1 text-sm text-slate-300 leading-relaxed">
                    {result.ranking && result.ranking.relationSummary && (
                      <div className="mb-4 p-4 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 shadow-inner relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-16 h-16 bg-pink-500/5 rounded-bl-full"></div>
                        <div className="text-slate-300 text-[15px] flex items-center justify-center">
                          <span className="text-slate-400">你们是</span>
                          <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 mx-2.5 tracking-wide drop-shadow-sm">"{result.ranking.relationSummary}"</span>
                          <span className="text-slate-400">的关系</span>
                        </div>
                      </div>
                    )}

                    <div className="space-y-1">
                      <div className="text-slate-500 text-xs uppercase tracking-wider font-medium">相处模式</div>
                      <div className="text-slate-300">{result.details.features}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-slate-500 text-xs uppercase tracking-wider font-medium">身份互动</div>
                      <div className="text-slate-300">{result.details.rolesDesc}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-slate-500 text-xs uppercase tracking-wider font-medium">建议场景</div>
                      <div className="text-emerald-400/90 font-medium bg-emerald-900/10 inline-block px-2 py-0.5 rounded text-[13px]">{result.details.suit}</div>
                    </div>

                    {result.ranking && (
                      <div className="pt-5 mt-2 border-t border-slate-800/80 space-y-4">
                        <div>
                          <div className="text-slate-500 text-xs uppercase tracking-wider font-medium mb-1.5">关系维护核心</div>
                          <div className="text-amber-300/90 font-medium flex items-center text-[13px]">
                            <svg className="w-4 h-4 mr-1.5 text-amber-400/70" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                            {result.ranking.core}
                          </div>
                        </div>
                        <div className="grid gap-2.5">
                          <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-900/20 to-transparent border-l-2 border-emerald-500/50">
                            <span className="block text-emerald-400/80 text-[11px] font-bold mb-1 uppercase tracking-wider">正向发展上限</span>
                            <span className="text-[13px] text-slate-300/90 leading-relaxed">{result.ranking.up}</span>
                          </div>
                          <div className="p-3.5 rounded-xl bg-gradient-to-r from-rose-900/20 to-transparent border-l-2 border-rose-500/50">
                            <span className="block text-rose-400/80 text-[11px] font-bold mb-1 uppercase tracking-wider">逆向发展下限</span>
                            <span className="text-[13px] text-slate-300/90 leading-relaxed">{result.ranking.down}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Activities Recommended */}
            {result.ranking && result.ranking.activities && (
              <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-slate-800 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-bl-[100px] pointer-events-none"></div>
                <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-800/80 pb-4 gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-200 flex items-center">
                      <span className="text-2xl mr-2">🎯</span>
                      适合一起做什么？
                    </h3>
                    <p className="text-slate-500 text-sm mt-1">专属 {result.relationKey} 的感情升温行动指南</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
                  {result.ranking.activities.map((activity, index) => (
                    <div key={index} className="group relative bg-slate-800/40 hover:bg-slate-800/80 rounded-xl p-4 md:p-5 border border-slate-700/50 hover:border-indigo-500/30 transition-all duration-300 flex flex-col items-center justify-center text-center cursor-default h-full">
                      <div className="absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-[10px] text-slate-500 font-mono shadow-sm z-10 group-hover:text-indigo-400 group-hover:border-indigo-500/30 transition-colors">
                        {index + 1}
                      </div>
                      <span className="text-slate-300 font-medium text-sm md:text-base group-hover:text-indigo-200 transition-colors mt-1">
                        {activity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
