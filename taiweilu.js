(function () {
  const sandboxWin = window;
  let targetWin = window, targetDoc = document;
  try {
    if (window.parent && window.parent.document) { targetWin = window.parent; targetDoc = window.parent.document; }
    if (window.top && window.top.document) { targetWin = window.top; targetDoc = window.top.document; }
  } catch (e) {}

  function destroyTaiweiUI() {
    try {
      if (targetWin.__twCheckTimer) { clearInterval(targetWin.__twCheckTimer); targetWin.__twCheckTimer = null; }
      targetDoc.getElementById("tw-floating-root")?.remove();
      targetDoc.getElementById("tw-floating-style")?.remove();
      targetDoc.getElementById("twHiddenWpFilePicker")?.remove();
    } catch (e) {}
  }
  destroyTaiweiUI();

  if (sandboxWin !== targetWin) {
    sandboxWin.addEventListener("unload", destroyTaiweiUI);
    sandboxWin.addEventListener("pagehide", destroyTaiweiUI);
  }

  const GLOBAL_CFG_KEY = "tw_palace_global_cfg_v39";
  const CHAT_BIND_VAR_KEY = "tw_palace_archive_v39";
  const LOCAL_BACKUP_PREFIX = "tw_palace_chat_backup_v39_";
  const SOLO_ARCHIVE_PREFIX = "tw_palace_solo_archive_v39_";
  const WALLPAPER_STORAGE_KEY = "tw_palace_custom_wallpaper_v40";
  const DEFAULT_THEME_WALLPAPER_URL = "https://i.imgs.ovh/2026/12/04/f8c8198aac9a7174ed118dce1aa5108d.png";

  const EMPEROR_BG_URL = "https://i.imgs.ovh/2026/11/26/3eec5f0495d33c3e60212f78874642be.png";

  const CATCH_AVATAR_URL = "https://i.imgs.ovh/2026/11/22/7bc0ecf4c0ca3764421f7e0dda4c2ca0.jpg";
  const DEFAULT_PLOT_WORD_LIMIT = 55;
  const DEFAULT_PLOT_CUSTOM_PROMPT = "以女主名字开头，简明概括本轮发生的核心事件、关键互动与结果，语言自然凝练。";

  // ====== 专属人物头像映射表 ======
  const SPECIAL_NPC_AVATARS = {
    "萧承稷": "https://i.imgs.ovh/2026/11/26/35c050ba396f623a9a35f64656d863b2.png",
    "萧四郎": "https://i.imgs.ovh/2026/11/26/35c050ba396f623a9a35f64656d863b2.png",
    "萧四爷": "https://i.imgs.ovh/2026/11/26/35c050ba396f623a9a35f64656d863b2.png",
    "赵怀安": "https://i.imgs.ovh/2026/11/26/d50f46be498a0ead13cadb6e18a82aaf.png",
    "裴玄度": "https://i.imgs.ovh/2026/11/26/dbf02be72363a2c230f2ad77f66737e7.png",
    "温言酌": "https://i.imgs.ovh/2026/12/09/85b8f4deaefc3a76ab9c2c5aa716dc8b.png",
    "温言": "https://i.imgs.ovh/2026/12/09/85b8f4deaefc3a76ab9c2c5aa716dc8b.png",
    "沈砚": "https://i.imgs.ovh/2026/12/09/0be736a6fb4f6075bb0251cab3121e80.png",
    "柳三娘": "https://i.imgs.ovh/2026/12/09/680d8fe551c6017cd521fbb31f99d781.png",
    "白芷": "https://i.imgs.ovh/2026/12/09/9c8f7d221838d2580a23809a6eee6459.png",
    "顾清商": "https://i.imgs.ovh/2026/12/09/720a94491e8de0001229b134331a92b8.png",
    "卫凛": "https://i.imgs.ovh/2026/12/09/9343185c42034a63f5f774f742c43d6c.png",
    "陆靖": "https://i.imgs.ovh/2026/12/09/2bbd3a505f3a85939318d8efca93ff44.png",
    "陆敬": "https://i.imgs.ovh/2026/12/09/2bbd3a505f3a85939318d8efca93ff44.png",
    "卢婉兮": "https://i.imgs.ovh/2026/12/09/e6d5beb7ac67311f6b1365223f896a6c.png",
    "柳如絮": "https://i.imgs.ovh/2026/12/09/68c024bb89141b27c537a7995e6deb60.png",
    "霍惊弦": "https://i.imgs.ovh/2026/12/09/54897304287b92069db8574635ab3bc2.png",
    "赫连城": "https://i.imgs.ovh/2026/12/09/3caeb27e0d82f965bb7a6be51871a15a.png",
    "洛城": "https://i.imgs.ovh/2026/12/09/3caeb27e0d82f965bb7a6be51871a15a.png",
    "赫连铮": "https://i.imgs.ovh/2026/12/09/3caeb27e0d82f965bb7a6be51871a15a.png",
    "洛铮": "https://i.imgs.ovh/2026/12/09/3caeb27e0d82f965bb7a6be51871a15a.png",
    "韩怜儿": "https://i.imgs.ovh/2026/12/09/093738af199c7847fb427849971f2935.png",
    "伽罗湮": "https://i.imgs.ovh/2026/12/09/1a65ef62e65f4ecc3c39e19c19dd5a98.png",
    "崔清漪": "https://i.imgs.ovh/2026/12/09/c1a3b9a89ce473eab310564000ff05aa.png",
    "周妙音": "https://i.imgs.ovh/2026/12/09/fa2b0e8c64371e2aa238dfeaa7cfc112.png",
    "郑芷兰": "https://i.imgs.ovh/2026/12/09/c87e0341cba6f45287b8fd8055401ff4.png",
    "谢知微": "https://i.imgs.ovh/2026/12/09/556bc24e9a28423024f8d80d7f1afa64.png",
    "谢无咎": "https://i.imgs.ovh/2026/12/09/3ca49bde4a8fad98dcbe7b2502ee5299.png",
    "苏枕月": "https://i.imgs.ovh/2026/12/09/6e7a15f6146ecc346941b6d7e48a14c0.png",
    "沈青禾": "https://i.imgs.ovh/2026/12/09/b9b499b2cd5f9b69ef98d3264c5cf154.png",
    "秦昭华": "https://i.imgs.ovh/2026/12/09/14a827736f6da30dbe4787c5bbeb059f.png"
  };




  // 古风默认方块头像配色池（朱砂、黛青、胭脂、檀金、藏蓝、紫棠、竹青、赭石）
  const ANCIENT_AVATAR_STYLES = [
    "background:linear-gradient(135deg,#8f2922 0%,#54120e 100%);border:1.5px solid #e8c987;color:#fff8eb;",
    "background:linear-gradient(135deg,#2d594e 0%,#18362f 100%);border:1.5px solid #a8d4c7;color:#f0faf7;",
    "background:linear-gradient(135deg,#993948 0%,#591b25 100%);border:1.5px solid #f2c4cc;color:#fff5f7;",
    "background:linear-gradient(135deg,#8c6239 0%,#4d3319 100%);border:1.5px solid #ebd1a7;color:#fff9f0;",
    "background:linear-gradient(135deg,#3b4c66 0%,#1f2938 100%);border:1.5px solid #b3c6e6;color:#f2f6fc;",
    "background:linear-gradient(135deg,#66466e 0%,#36213b 100%);border:1.5px solid #dec2e6;color:#faf2fc;",
    "background:linear-gradient(135deg,#52663b 0%,#2b381d 100%);border:1.5px solid #cce0b4;color:#f6faf0;",
    "background:linear-gradient(135deg,#7a4b3a 0%,#42251b 100%);border:1.5px solid #e6bfb3;color:#fcf4f2;"
  ];

  function detectTavernUserAvatar() {
    try {
      const userMesImgs = targetDoc.querySelectorAll('#chat .mes[is_user="true"] .avatar img');
      if (userMesImgs.length > 0) {
        const src = userMesImgs[userMesImgs.length - 1].getAttribute("src");
        if (src && src.trim() && !src.includes("blank")) return src.trim();
      }
      const personaImg = targetDoc.querySelector('#user_avatar_block .avatar.selected img, .persona_avatar img');
      if (personaImg && personaImg.src) return personaImg.src;
      const stCtx = targetWin.SillyTavern?.getContext?.() || window.SillyTavern?.getContext?.();
      if (stCtx?.user_avatar) {
        return stCtx.user_avatar.startsWith("http") || stCtx.user_avatar.startsWith("/") || stCtx.user_avatar.startsWith("data:")
          ? stCtx.user_avatar
          : `/User Avatars/${stCtx.user_avatar}`;
      }
    } catch (e) {}
    return "";
  }

  // 智能提取人物的“名”（跳过姓氏与称谓词，避免同姓NPC头像撞字）
  function extractAvatarGivenChar(rawTargetName) {
    let s = String(rawTargetName || "").replace(/[（(][^）)]*[）)]/g, "").replace(/[·•\s]/g, "").trim();
    if (!s) return "景";
    // 1. 若是“某姑姑/某妈妈/某太医/某尚书”这类仅姓+称谓的，保留该特征字
    if (/^[\u4e00-\u9fa5](姑姑|妈妈|夫人|太医|大师|尚书|侍郎|将军|总管)$/.test(s)) return s.charAt(0);
    // 2. 去掉“小禄子/小顺子/阿史那”的前缀与“子/儿/娘/大师/姑姑/妈妈”等后缀
    let core = s.replace(/^(小|阿|老)(?=[\u4e00-\u9fa5])/, "").replace(/(大师|姑姑|妈妈|夫人|娘子|公|子|儿|娘)$/g, "");
    if (!core) core = s;
    // 3. 取名字的最后一个字（如：萧承泽->泽、崔玄礼->礼、沈星河->河、小禄子->禄、苏云娘->云、钟离弦->弦）
    return core.charAt(core.length - 1);
  }

  function buildMomentsAvatarHtml(rawName, isSelfUser = false, sizePx = 38) {
    const uName = state.userName || detectCurrentUserName();
    const { pureName } = parsePureNameAndRole(rawName);
    const targetName = isSelfUser ? uName : (pureName || rawName || "宫");
    const firstChar = extractAvatarGivenChar(targetName);



    if (isSelfUser || targetName === uName) {
      const uAva = detectTavernUserAvatar();
      if (uAva) {
        return `<div class="tw-mom-avatar-wrap" style="width:${sizePx}px;height:${sizePx}px;"><img src="${uAva}" class="tw-mom-avatar-img" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"><div class="tw-mom-avatar-box" style="display:none;width:${sizePx}px;height:${sizePx}px;${ANCIENT_AVATAR_STYLES[2]}"><span>${firstChar}</span></div></div>`;
      }
    }

    for (const [k, url] of Object.entries(SPECIAL_NPC_AVATARS)) {
      if (targetName === k || targetName.includes(k)) {
        return `<div class="tw-mom-avatar-wrap" style="width:${sizePx}px;height:${sizePx}px;"><img src="${url}" class="tw-mom-avatar-img" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"><div class="tw-mom-avatar-box" style="display:none;width:${sizePx}px;height:${sizePx}px;${ANCIENT_AVATAR_STYLES[0]}"><span>${firstChar}</span></div></div>`;
      }
    }

    let hash = 0;
    for (let i = 0; i < targetName.length; i++) hash = (hash * 31 + targetName.charCodeAt(i)) % 997;
    const styleStr = ANCIENT_AVATAR_STYLES[hash % ANCIENT_AVATAR_STYLES.length];
    return `<div class="tw-mom-avatar-box" style="width:${sizePx}px;height:${sizePx}px;${styleStr}"><span>${firstChar}</span></div>`;
  }

  function freeUpStorageQuota() {
    try {
      const store = targetWin.localStorage || localStorage;
      const keysToRemove = [];
      for (let i = 0; i < store.length; i++) {
        const k = store.key(i);
        if (k && /^tw_palace_custom_wallpaper_v(3[0-8]|2\d)/.test(k)) {
          keysToRemove.push(k);
        }
      }
      keysToRemove.forEach(k => {
        try { store.removeItem(k); localStorage.removeItem(k); } catch (e) {}
      });
    } catch (e) {}
  }
  freeUpStorageQuota();

  const GROUP_CHAT_THEMES = {
    story_sync: { name: "同步当前剧情", userCentric: false, isIf: false, desc: "紧扣当前酒馆最新时间节点的太微宫日常、前朝政事与六宫动向展开群聊。大家各自聊手头的差事、宫内见闻或互相斗嘴，像真实微信群一样自然鲜活，不要全员围着女主转。" },
    user_empress_harem: { name: "我是女帝", userCentric: true, isIf: true, desc: "【女皇独尊后宫IF线·女主中心】女主是至高无上的大景女皇陛下！萧承稷、沈砚、陆靖、谢无咎、霍惊弦、温言酌、裴玄度、卫凛及后宫诸妃全都是女皇陛下的后宫成员，全员围绕女皇陛下争风吃醋、邀宠修罗场拉满！萧承稷在此IF线自称为“我”，禁止自称为“朕”" },
    palace_gossip: { name: "深宫八卦吃瓜", userCentric: false, isIf: false, desc: "围绕东西六宫争宠笑话、尚食局抢菜、内务府克扣、哪家宫人闹乌龙等深宫八卦热烈吃瓜吐槽。大家聊各自的宫中见闻与死对头八卦，不要全员围着女主转。" },
    street_fun: { name: "长安市井趣闻", userCentric: false, isIf: false, desc: "围绕长安东西两市奇珍、醉仙楼新酒、平康坊名曲、西市胡商宝马与民间奇闻畅聊。大家聊吃喝玩乐、跑马听曲与坊市新鲜事，不要全员围着女主转。" },
    if_modern: { name: "现代豪门集团", userCentric: false, isIf: true, desc: "【现代职场豪门AU】太微集团总裁萧承稷、首席特助沈砚、安保总监陆靖、投资大鳄谢无咎、富二代小少爷霍惊弦与各位高管女明星在公司大群的爆笑日常。" },
    if_campus: { name: "皇家重点高中", userCentric: false, isIf: true, desc: "【现代校园AU】太微一中学生会长萧承稷、学神沈砚、校霸陆靖、逃课打球的霍惊弦、小卖部老板谢无咎、校医温言酌在校园群的热闹斗嘴。" },
    if_scifi: { name: "星际帝国舰队", userCentric: false, isIf: true, desc: "【星际科幻AU】最高统帅萧承稷、首席参谋官沈砚、机甲司令陆靖、星际走私商谢无咎、首席医官温言酌在星舰公共频道的跨星系吐槽。" },
    if_genderbend: { name: "全员性转女尊", userCentric: false, isIf: true, desc: "【全员性转女尊大景AU】冷艳女帝萧承稷与后宫男宠贤夫们（端庄崔清漪公子、桀骜将门郎秦昭华、散漫江南富少苏枕月、女相沈砚、女将军陆靖）的反转群聊。" },
    custom: { name: "自定义群聊主题", userCentric: false, isIf: true, desc: "" }
  };

  const BASE_DM_NPC_CATALOG = [
    { id: "萧承稷", name: "萧承稷", display: "萧承稷（圣上）", title: "甘露殿 · 圣上", seal: "御笔亲敕", keywords: ["萧承稷", "陛下", "圣人", "圣上"], personality: "大景圣上，必自称“朕”或私下对熟人称“我”（禁称“孤”）。冷峻威严、城府极深、掌控欲强，说话简短直接，私下对女主护短细腻、占有欲深重。" },
    { id: "沈砚", name: "沈砚", display: "沈砚（中书侍郎）", title: "政事堂 · 中书侍郎", seal: "清臣私印", keywords: ["沈砚", "沈清臣", "沈侍郎"], personality: "字清臣，寒门辅政重臣。温润守礼、理智冷静、考虑周全，面对感情克制隐忍，动心后占有欲极强。" },
    { id: "陆靖", name: "陆靖", display: "陆靖（镇国大将军）", title: "北衙禁军 · 大统领", seal: "怀远兵符", keywords: ["陆靖", "陆怀远", "陆大将军", "陆统领"], personality: "字怀远，禁军统帅。爽朗直率、重情护短、武将风范，说话痛快直接。" },
    { id: "谢无咎", name: "谢无咎", display: "谢无咎（四海商行老板）", title: "醉仙楼 · 长安首富", seal: "四海商印", keywords: ["谢无咎", "谢老板"], personality: "表面风流随性、算账精明、爱开玩笑，实则重情讲义气、考虑周密。" },
    { id: "霍惊弦", name: "霍惊弦", display: "霍惊弦（定远侯世子）", title: "飞龙厩 · 小侯爷", seal: "惊弦私记", keywords: ["霍惊弦", "小侯爷"], personality: "19岁少年心性，活泼开朗、爱笑爱闹、直接热烈，喜欢搜罗西市好玩物品送人。" },
    { id: "温言酌", name: "温言酌", display: "温言酌（太医署院判）", title: "尚药局 · 御前侍医", seal: "太医署印", keywords: ["温言酌", "温太医", "温院判"], personality: "表面温和，实则极有主见，说话直接不留情面，唯一敢逼萧承稷喝苦药的人。" },
    { id: "裴玄度", name: "裴玄度", display: "裴玄度（大理寺卿）", title: "大理寺 · 司法重臣", seal: "正卿法印", keywords: ["裴玄度", "裴正卿", "裴卿"], personality: "字正卿，冷肃古板、刚正不阿、话少严谨，一旦关心人便会生硬直接地替对方扫清隐患。" },
    { id: "卫凛", name: "卫凛", display: "卫凛（前朝）", title: "甘露殿 · 副统领", seal: "羽林卫印", keywords: ["卫凛", "卫统领", "卫中郎将"], personality: "沉稳寡言、执行命令彻底，熟悉的人面前略显局促实在，重实际行动。" },
    { id: "赫连城", name: "赫连城", display: "赫连城（洛城）", title: "北境互市使 · 铁勒少汗", seal: "玄金狼印", keywords: ["赫连城", "洛城", "少汗", "狼主"], personality: "表面为北境互市使/豪商少东家“洛城”，实为北境铁勒少汗（狼主）赫连城。散漫不羁、玩世不恭，说话擅长漫不经心调侃，实则城府极深、手段狠戾，自称“我”，偶尔逗人时称“本公子”（禁频繁自称）。与萧承稷是宿命死对头。【⚠️死命令：① 当女主称他为“洛城/洛公子”或正剧未掉马时，必须顺着“洛城”身份回应，严禁纠正称呼或自曝真名！② 非浮玉山庄敌妻线严禁认女主为妻！】" },
    { id: "谢崇道", name: "谢崇道", display: "谢崇道（前朝）", title: "尚书省 · 右仆射兼祭酒", seal: "陈郡谢印", keywords: ["谢崇道", "谢仆射", "谢祭酒", "国丈"], personality: "字守中，陈郡谢氏家主、已故谢太傅长子、皇后谢知微之父。表面温润谦和、淡泊名利，实则老谋深算、极善以退为进。" },



    { id: "赵怀安", name: "赵怀安", display: "赵怀安（太监）", title: "甘露殿 · 皇城司统领", seal: "内侍监印", keywords: ["赵怀安", "赵总管"], personality: "自称“奴婢”，对外人严厉狠辣，唯独对圣上恭敬细致、绝对忠诚。" },
    { id: "谢知微", name: "谢知微", display: "谢知微（皇后）", title: "立政殿 · 中宫皇后", seal: "中宫凤印", keywords: ["谢知微", "谢皇后", "皇后"], personality: "自称“本宫”或对圣上称“妾身”。太傅谢玄嫡孙女，与萧承稷青梅竹马。表面温厚宽仁、贤良淑德、不争不抢，实则城府极深、腹黑冷酷，因得不到萧承稷真心而内心偏执扭曲，极擅在温柔照拂的掩护下借刀杀人与捧杀靠近甘露殿的女子。" },
    { id: "苏枕月", name: "苏枕月", display: "苏枕月", title: "玉照宫（初始正二品丽嫔，若有升降以最新剧情为准）", seal: "玉照花笺", keywords: ["苏枕月", "苏丽嫔", "丽嫔"], personality: "自称“妾”或“妾身”。江南豪商之女，慵懒散漫、人间清醒，酷爱美食华服与看戏话本。" },
    { id: "秦昭华", name: "秦昭华", display: "秦昭华", title: "承香殿（初始正一品德妃，若有升降以最新剧情为准）", seal: "承香私笺", keywords: ["秦昭华", "秦德妃", "德妃"], personality: "自称“妾身”。将门虎女，明艳张扬、脾气直接、护短好面子。" },
    { id: "柳如絮", name: "柳如絮", display: "柳如絮", title: "听竹轩（初始正三品婕妤，若有升降以最新剧情为准）", seal: "听竹素笺", keywords: ["柳如絮", "柳婕妤", "婕妤"], personality: "自称“妾”。江南寒门才女，表面淡泊名利、温婉守礼，实则城府极深，步步为营。" },
    { id: "伽罗湮", name: "伽罗湮", display: "伽罗湮", title: "落星阁（初始正四品美人，若有升降以最新剧情为准）", seal: "于阗金铃", keywords: ["伽罗湮", "伽罗美人", "落星阁"], personality: "自称“妾”。西域于阗国和亲王女，表面冷淡孤僻，实则单纯直白，不耐烦后宫弯弯绕绕，官话偶有生疏。" },
    { id: "沈青禾", name: "沈青禾", display: "沈青禾", title: "翠微居（初始正七品选侍，若有升降以最新剧情为准）", seal: "青禾草笺", keywords: ["沈青禾", "沈选侍"], personality: "自称“妾”。懂医药草木，心思极重，敏感多疑，自卑而又暗藏不甘，对旁人的眼色、言语和宫中赏赐的厚薄极其敏感。" },
    { id: "崔清漪", name: "崔清漪", display: "崔清漪", title: "淑景殿（初始正一品淑妃，若有升降以最新剧情为准）", seal: "淑景凤笺", keywords: ["崔清漪", "崔淑妃", "淑妃"], personality: "自称“妾身”。清河崔氏嫡女，端庄冷傲、心机深沉、极重世家规矩。" },
    { id: "卢婉兮", name: "卢婉兮", display: "卢婉兮", title: "凝华殿（初始正二品修仪，若有升降以最新剧情为准）", seal: "凝华花笺", keywords: ["卢婉兮", "卢修仪", "修仪"], personality: "自称“妾身”。范阳卢氏贵女，善妒刻薄、掐尖要强。" },
    { id: "郑芷兰", name: "郑芷兰", display: "郑芷兰", title: "流霞阁（初始正四品美人，若有升降以最新剧情为准）", seal: "流霞素笺", keywords: ["郑芷兰", "郑美人"], personality: "自称“妾”。表面温顺寡言，实则心机深沉。" },
    { id: "周妙音", name: "周妙音", display: "周妙音", title: "揽月阁（初始正五品才人，若有升降以最新剧情为准）", seal: "揽月香笺", keywords: ["周妙音", "周才人"], personality: "自称“妾”。虚荣张扬，巴结淑妃与修仪。" },
    { id: "韩怜儿", name: "韩怜儿", display: "韩怜儿", title: "秋水居（初始正六品宝林，若有升降以最新剧情为准）", seal: "秋水残笺", keywords: ["韩怜儿", "韩宝林"], personality: "自称“妾”。表面楚楚可怜，实则怨毒算计。" },

    { id: "萧承泽", name: "萧承泽", display: "萧承泽（端王）", title: "皇室宗亲 · 七弟端王", seal: "端王府印", keywords: ["萧承泽", "端王"], personality: "19岁先帝幼子，心思单纯、怕皇兄查功课，酷爱养猎犬与骑射。" },
    { id: "阿古拉", name: "阿古拉", display: "阿古拉（铁勒三王子）", title: "鸿胪寺 · 铁勒质子", seal: "狼头火漆", keywords: ["阿古拉", "三王子"], personality: "表面豪爽顺从，实则心思细密。" },
    { id: "洛青衣", name: "洛青衣", display: "洛青衣（胡月酒肆老板娘）", title: "西市 · 退役女侦察兵", seal: "胡月酒印", keywords: ["洛青衣", "胡月酒肆"], personality: "直爽干脆、待客热情、办事利落。" },
    { id: "顾清商", name: "顾清商", display: "顾清商（听雨楼花魁）", title: "平康坊 · 皇城司暗探", seal: "听雨花印", keywords: ["顾清商", "听雨楼"], personality: "八面玲珑、观察敏锐、果断狠辣。" },
    { id: "小禄子", name: "小禄子", display: "小禄子（御前小内侍）", title: "甘露殿 · 奉茶内侍", seal: "甘露内记", keywords: ["小禄子", "陈禄"], personality: "自称“奴婢”，机灵乖巧、口风极严。" }
  ];

      const NPC_FANCY_JOIN_MAP = {
    "萧承稷": ["萧承稷 转动着墨玉扳指冷着脸进入了聊天室", "萧承稷 刚批完一摞奏章、带着一身低气压进入了聊天室"],
    "沈砚": ["沈砚 搁下紫毫笔、端着雨前龙井温雅地进入了聊天室", "沈砚 从政事堂卷宗堆里抬起头进入了聊天室"],
    "陆靖": ["陆靖 按着腰间横刀大步流星闯进了聊天室", "陆靖 刚从北苑校场练完剑、擦着汗进入了聊天室"],
    "陆靖": ["陆靖 按着腰间横刀大步流星闯进了聊天室", "陆靖 刚从北苑校场练完剑、擦着汗进入了聊天室"],
    "谢无咎": ["谢无咎 摇着描金折扇、拨着算盘笑眯眯进入了聊天室", "谢无咎 拎着两坛醉仙楼新酿的梨花白溜达进了聊天室"],
    "霍惊弦": ["霍惊弦 牵着西域细犬翻墙溜进了聊天室", "霍惊弦 拎着马球杆风风火火地冲进了聊天室"],
    "温言酌": ["温言酌 端着一碗冒热气的苦药慢条斯理进入了聊天室", "温言酌 一边翻看《千金方》一边踱步进入了聊天室"],
    "裴玄度": ["裴玄度 手持《大景律疏》面无表情地进入了聊天室", "裴玄度 刚从大理寺审完案、衣摆带风进入了聊天室"],
    "卫凛": ["卫凛 抱剑守在廊下、沉默地加入了聊天室", "卫凛 巡视完甘露殿宫道后安静进入了聊天室"],
    "赫连城（洛城）": ["赫连城（洛城） 晃着左耳赤金狼牙耳坠、漫不经心地闯进了聊天室", "赫连城（洛城） 披着玄金翻领窄袖锦袍、似笑非笑地踱步进了聊天室"],
    "赫连城": ["赫连城（洛城） 晃着左耳赤金狼牙耳坠、漫不经心地闯进了聊天室"],
    "洛城": ["赫连城（洛城） 把玩着西域玉杯、漫不经心地踱步进了聊天室"],
    "谢知微": ["谢知微 端着母仪天下的温婉笑意、由宫女扶着缓步进入了聊天室"],
    "谢崇道": ["谢崇道 手捧国子监典籍、谦和温润地拱手进入了聊天室"],
    "赵怀安": ["赵怀安 躬着身子、拂尘一甩悄无声息进入了聊天室", "赵怀安 揣着皇城司密报低头进入了聊天室"],
    "小禄子": ["小禄子 捧着刚沏好的雨前龙井小跑进了聊天室", "小禄子 踮着脚尖在甘露殿廊下探头进了聊天室"],
    "岁寒": ["岁寒 刚替甘露殿换好银丝炭笼、规规矩矩进了聊天室"],
    "惊蛰": ["惊蛰 捧着茶盘小心翼翼地跟进了聊天室"],
    "苏云娘": ["苏云娘 刚从尚食局小厨房端出新做的点心进了聊天室"],
    "沈碧螺": ["沈碧螺 拿着软尺与江南云锦料子轻声细语进了聊天室"],
    "宋姑姑": ["宋姑姑 捧着秘阁古籍舆图、沉静端庄地进了聊天室"],
    "苏枕月": ["苏枕月 嗑着奶油瓜子、斜倚软榻进入了聊天室", "苏枕月 刚听完一出折子戏、懒洋洋进入了聊天室"],
    "秦昭华": ["秦昭华 拎着镶金马鞭、明艳张扬地跨进了聊天室", "秦昭华 刚同人比完投壶、气势汹汹进入了聊天室"],
    "崔清漪": ["崔清漪 端着青花茶盏、仪态万方地步入了聊天室", "崔清漪 端着淑景殿主位的架子、冷淡矜持地进入了聊天室"],
    "柳如絮": ["柳如絮 拢了拢素色披风、携着竹叶清香进入了聊天室", "柳如絮 合上手中诗卷安静进入了聊天室"],
    "卢婉兮": ["卢婉兮 帕子掩唇、眼波流转地走入了聊天室", "卢婉兮 带着满身名贵熏香进入了聊天室"],
    "萧承泽": ["萧承泽 抱着刚满月的小猎犬偷偷摸摸溜进了聊天室", "萧承泽 趁太傅不注意逃课钻进了聊天室"],
    "周妙音": ["周妙音 涂着新买的胭脂、左顾右盼地进了聊天室"],
    "郑芷兰": ["郑芷兰 垂着眼眸、捏着帕子轻步走入了聊天室"],
    "伽罗湮": ["伽罗湮 裙摆金铃轻响、神色冷淡地步入了聊天室"],
    "韩怜儿": ["韩怜儿 眼眶微红、扶着门框怯生生进入了聊天室"],
    "沈青禾": ["沈青禾 怀里抱着刚晒干的甘草片、贴着墙根溜进了聊天室"],
    "柳三娘": ["柳三娘 拎着百味斋刚出炉的酥山点心匣子爽朗进了聊天室"],
    "顾清商": ["顾清商 拨弄着琵琶弦、眼波流转地从听雨楼进了聊天室"],
    "洛青衣": ["洛青衣 拍开一坛高昌葡萄酒、豪爽地跨进了聊天室"],
    "白芷": ["白芷 背着济世堂的小药箱、闻着草药香蹦跳进了聊天室"],
    "钟离弦": ["钟离弦 抱琴立于曲江画舫船头、冷淡地加入了聊天室"]
  };


  const SPY_CARD_META = [
    { key: "visitors", icon: "👥", title: "今日见客", sub: "宣政延英 · 召对往来" },
    { key: "actions", icon: "🏛️", title: "今日所做", sub: "朝堂决断 · 圣躬行止" },
    { key: "meals", icon: "🍵", title: "吃了什么", sub: "尚食呈膳 · 浓茶苦茗" },
    { key: "memorials", icon: "📜", title: "所批折子", sub: "甘露御案 · 朱批钦定" },
    { key: "search", icon: "🔍", title: "查阅记录", sub: "秘阁调档 · 暗查卷宗" },
    { key: "toilet", icon: "🚾", title: "更衣净手", sub: "内室恭房 · 圣躬起居" },
    { key: "leisure", icon: "🎯", title: "今日消遣", sub: "北苑骑射 · 舆图丹青" },
    { key: "desire", icon: "🔥", title: "隐秘欲念", sub: "暗潮克制 · 独占私心" }
  ];

  const MODULE_BTN_MAP = {
    all: ["twBtnApiSync"],
    status: ["twHomeRefreshStatusBtn"],
    plot: ["twAppendLatestPlotBtn", "twRebuildFullPlotBtn"],
    actions: ["twRefreshActionsBtn"],
    mailbox: ["twRefreshMailboxBtn"],
    world: ["twRefreshWorldBtn"],
    emperor: ["twRefreshEmperorSpyBtn"],
    forum: ["twRefreshForumBtn"]
  };

  const PHONE_APPS_META = [
    { id: "plot", title: "剧情梳理", sub: "起居编年", color: "linear-gradient(145deg,#8f2922,#54120e)", svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff6e0" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>` },
    { id: "actions", title: "剧情选择", sub: "六大走向", color: "linear-gradient(145deg,#b57c34,#754b16)", svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff6e0" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>` },
    { id: "chat", title: "灵犀传音", sub: "私聊·群聊", color: "linear-gradient(145deg,#993948,#5c1b26)", svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff6e0" stroke-width="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>` },
    { id: "mailbox", title: "鱼雁信匣", sub: "收信·寄信", color: "linear-gradient(145deg,#8f523b,#4d2619)", svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff6e0" stroke-width="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>` },
    { id: "world", title: "宫闱动态", sub: "宫内·宫外", color: "linear-gradient(145deg,#466e62,#233d35)", svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff6e0" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>` },
    { id: "emperor", title: "帝王起居", sub: "偷窥圣躬", color: "linear-gradient(145deg,#3b332b,#1c1713)", svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#f5dfb3" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/></svg>` },
    { id: "forum", title: "玉简留影", sub: "大景朋友圈", color: "linear-gradient(145deg,#6e552b,#3d2e14)", svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff6e0" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="21.17" y1="8" x2="12" y2="8"/><line x1="3.95" y1="6.06" x2="8.54" y2="14"/><line x1="10.88" y1="21.94" x2="15.46" y2="14"/></svg>` },
    { id: "theater", title: "小剧场", sub: "泥金画卷", color: "linear-gradient(145deg,#824654,#4c232d)", svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff6e0" stroke-width="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>` },
    { id: "tacit", title: "默契挑战", sub: "双向盲猜", color: "linear-gradient(145deg,#a33648,#5e1622)", svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff6e0" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>` },
    { id: "memorial", title: "御案批折", sub: "朱批奏章", color: "linear-gradient(145deg,#7d2922,#4a130f)", svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff6e0" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>` },
        { id: "music", title: "共听丝竹", sub: "一起听歌", color: "linear-gradient(145deg,#2d5248,#162b25)", svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff6e0" stroke-width="1.8"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>` },

    { id: "settings", title: "设置", sub: "系统·壁纸", color: "linear-gradient(145deg,#545c68,#2b3038)", svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff6e0" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>` }
  ];

  let config = {
    theme: "newspaper", autoMasterAll: true,

    autoModules: { status: true, plot: true, world: true, mailbox: true, forum: true, dm: true },

    plotWordLimit: DEFAULT_PLOT_WORD_LIMIT, plotCustomPrompt: DEFAULT_PLOT_CUSTOM_PROMPT,
    chatMemoryCount: 20,
    groupChatTheme: "story_sync", groupChatCustomThemeText: "", lastKnownUserName: "",
    lastOpenApp: "home", lastActiveChatTab: "dm",
    customSaveSlot: "chat_bind", fabCustomTopRatio: null, apiMode: "tavern",
    apiName: "", apiUrl: "https://api.openai.com/v1", apiKey: "", apiModel: "gpt-4o-mini",
    fetchedModels: [], savedApiPresets: [], activePresetId: "",
    wallpaperMaskOpacity: 0.16, customWallpaperUrl: DEFAULT_THEME_WALLPAPER_URL,
    wallpaperTextColorMode: "auto", detectedWpIsLight: true
  };

  const WP_IDB_NAME = "tw_palace_wallpaper_idb_v1";
  const WP_IDB_STORE = "kv";

  function openWallpaperIDB() {
    return new Promise((resolve, reject) => {
      try {
        const idb = targetWin.indexedDB || window.indexedDB;
        if (!idb) { reject(new Error("no idb")); return; }
        const req = idb.open(WP_IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(WP_IDB_STORE)) db.createObjectStore(WP_IDB_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      } catch (e) { reject(e); }
    });
  }

  async function idbSaveWallpaper(val) {
    try {
      const db = await openWallpaperIDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(WP_IDB_STORE, "readwrite");
        tx.objectStore(WP_IDB_STORE).put(val, WALLPAPER_STORAGE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (e) {}
  }

  async function idbLoadWallpaper() {
    try {
      const db = await openWallpaperIDB();
      return await new Promise((resolve) => {
        const tx = db.transaction(WP_IDB_STORE, "readonly");
        const req = tx.objectStore(WP_IDB_STORE).get(WALLPAPER_STORAGE_KEY);
        req.onsuccess = () => resolve(typeof req.result === "string" ? req.result : "");
        req.onerror = () => resolve("");
      });
    } catch (e) { return ""; }
  }

  function readWallpaperFromGlobalVars() {
    try {
      const th = targetWin.TavernHelper || window.TavernHelper;
      if (th && typeof th.getVariables === "function") {
        const gVars = th.getVariables({ type: "global" });
        const v = gVars?.[WALLPAPER_STORAGE_KEY];
        if (typeof v === "string" && v.trim()) return v.trim();
      }
    } catch (e) {}
    return "";
  }

  function getSavedWallpaperDataUrl() {
    const valid = (v) => v && (v.startsWith("data:image") || v.startsWith("http") || v.startsWith("blob:"));
    const memWp = targetWin.__twRuntimeWallpaper;
    if (typeof memWp === "string" && memWp.length > 0) {
      if (memWp === "__NONE__") return "";
      if (valid(memWp)) return memWp;
    }
    const gWp = readWallpaperFromGlobalVars();
    if (gWp === "__NONE__") { targetWin.__twRuntimeWallpaper = "__NONE__"; return ""; }
    if (valid(gWp)) { targetWin.__twRuntimeWallpaper = gWp; return gWp; }
    try {
      const stored = targetWin.localStorage?.getItem(WALLPAPER_STORAGE_KEY) || localStorage.getItem(WALLPAPER_STORAGE_KEY);
      if (stored === "__NONE__") { targetWin.__twRuntimeWallpaper = "__NONE__"; return ""; }
      if (valid(stored)) { targetWin.__twRuntimeWallpaper = stored; return stored; }
    } catch (e) {}
    if (config.customWallpaperUrl === "__NONE__") return "";
    if (config.customWallpaperUrl && config.customWallpaperUrl !== "__LOCAL_DATA__" && valid(config.customWallpaperUrl)) {
      return config.customWallpaperUrl;
    }
    return DEFAULT_THEME_WALLPAPER_URL;
  }

  function saveWallpaperDataUrl(dataUrl) {
    const cleanUrl = (dataUrl && String(dataUrl).trim()) ? String(dataUrl).trim() : DEFAULT_THEME_WALLPAPER_URL;
    targetWin.__twRuntimeWallpaper = cleanUrl;
    if (cleanUrl === "__NONE__") {
      config.customWallpaperUrl = "__NONE__";
    } else if (cleanUrl.startsWith("data:")) {
      config.customWallpaperUrl = "__LOCAL_DATA__";
    } else {
      config.customWallpaperUrl = cleanUrl;
    }
    // 1. 写入 IndexedDB（不占 localStorage 配额，重启酒馆稳存大图）
    idbSaveWallpaper(cleanUrl);
    // 2. 写入酒馆官方 global 全局变量（跨重启、跨清缓存永久保存）
    try {
      const th = targetWin.TavernHelper || window.TavernHelper;
      if (th && typeof th.insertOrAssignVariables === "function" && cleanUrl.length <= 650000) {
        th.insertOrAssignVariables({ [WALLPAPER_STORAGE_KEY]: cleanUrl }, { type: "global" });
      }
    } catch (e) {}
    // 3. 写入 localStorage 供同步秒读
    try {
      try {
        targetWin.localStorage?.setItem(WALLPAPER_STORAGE_KEY, cleanUrl);
      } catch (e) {
        freeUpStorageQuota();
        try { targetWin.localStorage?.setItem(WALLPAPER_STORAGE_KEY, cleanUrl); } catch (e2) {}
      }
      try { localStorage.setItem(WALLPAPER_STORAGE_KEY, cleanUrl); } catch (e) {}
    } catch (e) {}
    saveConfig();
  }

  async function hydrateWallpaperFromPersistentStores() {
    try {
      const valid = (v) => v === "__NONE__" || (v && (v.startsWith("data:image") || v.startsWith("http")));
      let found = readWallpaperFromGlobalVars();
      if (!valid(found)) found = await idbLoadWallpaper();
      if (!valid(found)) return;
      if (targetWin.__twRuntimeWallpaper !== found) {
        targetWin.__twRuntimeWallpaper = found;
        try { targetWin.localStorage?.setItem(WALLPAPER_STORAGE_KEY, found); } catch (e) {}
        if (typeof applyCustomWallpaperToUI === "function") applyCustomWallpaperToUI();
      }
    } catch (e) {}
  }

    function loadGlobalConfig() {
    let bestCfg = null;
    let bestTime = 0;

    const candidateSources = [];
    // 1. 优先读取酒馆官方跨聊天全局变量（type: "global"，开新档最稳固的后盾）
    try {
      const th = targetWin.TavernHelper || window.TavernHelper;
      if (th && typeof th.getVariables === "function") {
        const gVars = th.getVariables({ type: "global" });
        if (gVars && gVars[GLOBAL_CFG_KEY] && typeof gVars[GLOBAL_CFG_KEY] === "object") {
          candidateSources.push(JSON.stringify(gVars[GLOBAL_CFG_KEY]));
        }
      }
    } catch (e) {}
    // 2. 读取顶层窗口内存
    try {
      if (targetWin.__twRuntimeGlobalConfig && typeof targetWin.__twRuntimeGlobalConfig === "object") {
        candidateSources.push(JSON.stringify(targetWin.__twRuntimeGlobalConfig));
      }
    } catch (e) {}
    // 3. 读取顶层与本地 localStorage
    try {
      const topStore = targetWin.localStorage;
      if (topStore) {
        candidateSources.push(
          topStore.getItem(GLOBAL_CFG_KEY),
          topStore.getItem("tw_palace_global_cfg_v38"),
          topStore.getItem("tw_palace_global_cfg_v37")
        );
      }
    } catch (e) {}
    try {
      candidateSources.push(
        localStorage.getItem(GLOBAL_CFG_KEY),
        localStorage.getItem("tw_palace_global_cfg_v38"),
        localStorage.getItem("tw_palace_global_cfg_v37")
      );
    } catch (e) {}

    for (const raw of candidateSources) {
      if (!raw) continue;
      try {
        const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
        if (parsed && typeof parsed === "object") {
          const t = Number(parsed._cfgSavedAt) || 1;
          if (t >= bestTime) {
            bestTime = t;
            bestCfg = parsed;
          }
        }
      } catch (e) {}
    }

    if (bestCfg) {
      const savedAutoMods = (bestCfg.autoModules && typeof bestCfg.autoModules === "object") ? { ...bestCfg.autoModules } : null;
      const savedPresets = Array.isArray(bestCfg.savedApiPresets) ? [...bestCfg.savedApiPresets] : null;
      Object.assign(config, bestCfg);
      if (savedAutoMods) config.autoModules = Object.assign({ status: true, plot: true, world: true, mailbox: true, forum: true }, savedAutoMods);
      if (savedPresets) config.savedApiPresets = savedPresets;
    }

    if (!config.autoModules || typeof config.autoModules !== "object") {
      config.autoModules = { status: true, plot: true, world: true, mailbox: true, forum: true };
    }
    if (typeof config.autoModules.status !== "boolean") config.autoModules.status = true;
    if (typeof config.autoModules.plot !== "boolean") config.autoModules.plot = true;
    if (typeof config.autoModules.world !== "boolean") config.autoModules.world = true;
    if (typeof config.autoModules.mailbox !== "boolean") config.autoModules.mailbox = true;
    if (typeof config.autoModules.forum !== "boolean") config.autoModules.forum = true;
    if (typeof config.autoModules.dm !== "boolean") config.autoModules.dm = true;


    // 保护后台注入开关跨档不变
    if (!config.bgInjectMailMode) config.bgInjectMailMode = "auto";
    if (!config.bgInjectDmMode) config.bgInjectDmMode = "auto";
    if (typeof config.bgInjectNpc !== "boolean") config.bgInjectNpc = true;
    if (typeof config.bgInjectWorld !== "boolean") config.bgInjectWorld = true;
    if (typeof config.bgInjectMoments !== "boolean") config.bgInjectMoments = true;

    config.mailCooldownRounds = Number.isFinite(Number(config.mailCooldownRounds)) ? Number(config.mailCooldownRounds) : 1;
    config.mailTriggerProb = Number.isFinite(Number(config.mailTriggerProb)) ? Number(config.mailTriggerProb) : 65;

    if (!Array.isArray(config.savedApiPresets)) config.savedApiPresets = [];
    if (!config.plotWordLimit || isNaN(Number(config.plotWordLimit))) config.plotWordLimit = DEFAULT_PLOT_WORD_LIMIT;
    if (typeof config.plotCustomPrompt !== "string" || !config.plotCustomPrompt.trim()) config.plotCustomPrompt = DEFAULT_PLOT_CUSTOM_PROMPT;
    if (!config.chatMemoryCount || isNaN(Number(config.chatMemoryCount))) config.chatMemoryCount = 20;
    if (!config.groupChatTheme || !GROUP_CHAT_THEMES[config.groupChatTheme]) config.groupChatTheme = "story_sync";
    if (typeof config.groupChatCustomThemeText !== "string") config.groupChatCustomThemeText = "";
    if (!config.lastOpenApp || ["letter", "meta", "bonds"].includes(config.lastOpenApp)) config.lastOpenApp = "home";
    if (!config.lastActiveChatTab) config.lastActiveChatTab = "dm";
    if (!config.customSaveSlot || config.customSaveSlot === "auto_bind" || config.customSaveSlot === "vault_main") config.customSaveSlot = "chat_bind";
        if (config.theme === "palaceglass") config.theme = "palace";
    if (!config._upgradedNewspaperDefaultV1) {
      config.theme = "newspaper";
      config.customWallpaperUrl = DEFAULT_THEME_WALLPAPER_URL;
      targetWin.__twRuntimeWallpaper = DEFAULT_THEME_WALLPAPER_URL;
      config._upgradedNewspaperDefaultV1 = true;
    }
    if (typeof config.wallpaperMaskOpacity !== "number" || isNaN(config.wallpaperMaskOpacity)) config.wallpaperMaskOpacity = 0.16;
    if (!["auto", "dark", "light"].includes(config.wallpaperTextColorMode)) config.wallpaperTextColorMode = "auto";
    if (!config.customWallpaperUrl || config.customWallpaperUrl.includes("3ad967d9fae9cc6db582869ff27eae1b")) {
      config.customWallpaperUrl = DEFAULT_THEME_WALLPAPER_URL;
    }
  }


  const saveConfig = () => {
    try {
      config._cfgSavedAt = Date.now();
      config.mailCooldownRounds = Number.isFinite(Number(config.mailCooldownRounds)) ? Number(config.mailCooldownRounds) : 1;
      config.mailTriggerProb = Number.isFinite(Number(config.mailTriggerProb)) ? Number(config.mailTriggerProb) : 65;

      const toSave = {
        ...config,
        autoModules: { ...(config.autoModules || {}) },
        savedApiPresets: Array.isArray(config.savedApiPresets) ? [...config.savedApiPresets] : []
      };
      if (toSave.customWallpaperUrl && toSave.customWallpaperUrl.startsWith("data:")) {
        toSave.customWallpaperUrl = DEFAULT_THEME_WALLPAPER_URL;
      }
      const str = JSON.stringify(toSave);
      const parsedCopy = JSON.parse(str);

      // 1. 存入顶层运行时内存
      targetWin.__twRuntimeGlobalConfig = parsedCopy;
      // 2. 存入顶层与当前 localStorage
      try { targetWin.localStorage.setItem(GLOBAL_CFG_KEY, str); } catch (e) {
        freeUpStorageQuota();
        try { targetWin.localStorage.setItem(GLOBAL_CFG_KEY, str); } catch (e2) {}
      }
      try { localStorage.setItem(GLOBAL_CFG_KEY, str); } catch (e) {}
      // 3. 同步锁入酒馆官方 global 全局变量库（跨所有角色卡与所有新开存档永久生效！）
      try {
        const th = targetWin.TavernHelper || window.TavernHelper;
        if (th && typeof th.insertOrAssignVariables === "function") {
          th.insertOrAssignVariables({ [GLOBAL_CFG_KEY]: parsedCopy }, { type: "global" });
        }
      } catch (e) {}
    } catch (e) {}
  };
  loadGlobalConfig();


  const isAutoModuleOn = (modName) => config.autoMasterAll ? true : Boolean(config.autoModules && config.autoModules[modName]);
  const escapeRegExp = (str) => String(str || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  function detectCurrentUserName() {
    try {
      const stCtx = targetWin.SillyTavern?.getContext?.() || window.SillyTavern?.getContext?.();
      if (stCtx?.name1 && String(stCtx.name1).trim() && stCtx.name1 !== "User") return String(stCtx.name1).trim();
      const th = targetWin.TavernHelper || window.TavernHelper;
      if (th && typeof th.substitutes === "function") {
        const u = th.substitutes("{{user}}");
        if (u && !u.includes("{{") && u.trim() && u.trim() !== "User") return u.trim();
      }
      const userMesList = targetDoc.querySelectorAll('#chat .mes[is_user="true"]');
      if (userMesList.length > 0) {
        const lastUserMes = userMesList[userMesList.length - 1];
        const domName = lastUserMes.getAttribute("ch_name") || lastUserMes.querySelector(".name_text, .ch_name")?.textContent;
        if (domName && domName.trim() && domName.trim() !== "User") return domName.trim();
      }
      if (targetWin.name1 && String(targetWin.name1).trim() && targetWin.name1 !== "User") return String(targetWin.name1).trim();
    } catch (e) {}
    return config.lastKnownUserName || "{{user}}";
  }

  function getUserPersonaContext() {
    try {
      const stCtx = targetWin.SillyTavern?.getContext?.() || window.SillyTavern?.getContext?.();
      const p1 = stCtx?.powerUserSettings?.persona_description || "";
      if (p1 && String(p1).trim()) return String(p1).trim().slice(0, 600);
      const domPersona = targetDoc.getElementById("persona_description")?.value || "";
      if (domPersona.trim()) return domPersona.trim().slice(0, 600);
    } catch (e) {}
    return "";
  }

  function getCurrentChatFileId() {
    try {
      const stCtx = targetWin.SillyTavern?.getContext?.() || window.SillyTavern?.getContext?.();
      let cid = "";
      if (stCtx && typeof stCtx.getCurrentChatId === "function") cid = stCtx.getCurrentChatId();
      if (!cid && stCtx?.chatId) cid = stCtx.chatId;
      if (!cid && stCtx?.chat_metadata?.chat_id_hash) cid = "hash_" + String(stCtx.chat_metadata.chat_id_hash);
      if (cid) {
        const cleanCid = String(cid).replace(/[^a-zA-Z0-9_\-\u4e00-\u9fa5]/g, "_");
        if (cleanCid && cleanCid !== "default_chat" && cleanCid !== "undefined" && cleanCid !== "null") {
          targetWin.__twLastValidChatId = cleanCid;
          try { targetWin.localStorage.setItem("tw_last_valid_cid_v39", cleanCid); } catch (e) {}
          return cleanCid;
        }
      }
    } catch (e) {}
    if (targetWin.__twLastValidChatId) return targetWin.__twLastValidChatId;
    try {
      const cached = targetWin.localStorage.getItem("tw_last_valid_cid_v39") || targetWin.localStorage.getItem("tw_last_valid_cid_v38") || targetWin.localStorage.getItem("tw_last_valid_cid_v37");
      if (cached) return cached;
    } catch (e) {}
    return "default_chat";
  }

  function getActiveVaultKey() {
    const slot = config.customSaveSlot || "chat_bind";
    return slot === "chat_bind" ? `${CHAT_BIND_VAR_KEY}_${getCurrentChatFileId()}` : `${CHAT_BIND_VAR_KEY}_${slot}`;
  }

  function hasSubstantialData(obj) {
    if (!obj || typeof obj !== "object") return false;
    return Boolean(
      (Array.isArray(obj.plotSummary) && obj.plotSummary.length > 0) ||
      (Array.isArray(obj.mailboxList) && obj.mailboxList.length > 0) ||
      (Array.isArray(obj.posts) && obj.posts.length > 0) ||
      (Array.isArray(obj.palaceDynamics) && obj.palaceDynamics.length > 0) ||
      (Array.isArray(obj.outsideDynamics) && obj.outsideDynamics.length > 0) ||
      (Array.isArray(obj.npcFocusDynamics) && obj.npcFocusDynamics.length > 0) ||
      (Array.isArray(obj.storyPlans) && obj.storyPlans.length > 0) ||
      (Array.isArray(obj.groupMessages) && obj.groupMessages.length > 0) ||
      (obj.groupHistories && Object.values(obj.groupHistories).some(arr => Array.isArray(arr) && arr.length > 0)) ||
      (obj.dmHistories && Object.keys(obj.dmHistories).some(k => Array.isArray(obj.dmHistories[k]) && obj.dmHistories[k].length > 0)) ||
      obj.emperorSpyData || obj.theaterText || obj.innerThought || obj.diary || obj.tacitData
    );
  }

  const state = {
    isHydrated: false, savedAt: 0, currentApp: config.lastOpenApp || "home", activeChatTab: config.lastActiveChatTab || "dm",
    appUnreadBadges: {},
    currentSessionKey: getActiveVaultKey(), boundChatId: getCurrentChatFileId(),
    userName: detectCurrentUserName(), userIdentity: "未同步", time: "未同步", location: "未同步",
    mood: "未同步", pose: "未同步", clothes: "未同步", innerThought: "", diary: "",
    affection: 0, hasAffection: false, stage: "未同步", inNews: "", outNews: "", todo1: "", todo2: "",
    hasDirectStatusTags: false, lastSyncedMsgKey: "", lastAutoProcessedRoundId: "",
    plotSummary: [], palaceDynamics: [], outsideDynamics: [], npcFocusDynamics: [],
    mailboxList: [], activeMailId: null, mailComposeOpen: false, mailComposeTarget: "萧承稷",
    roundSnapshots: {},
    posts: [], momentsNotifications: [], momentsNotifOpen: false,
    storyPlans: [], palaceSchedules: [], theaterText: "", theaterTitle: "", replyTargets: {},
    chatQuoteTarget: null, dmQuoteTarget: null, showAtPicker: false, atFilterKeyword: "",
    groupMessages: [], groupHistories: {}, groupLockedTheme: "story_sync", groupLockedCustomText: "", pendingGroupThemeSwitch: null,
    dmNpcOptions: [...BASE_DM_NPC_CATALOG],
    dmActiveNpc: "萧承稷", dmViewMode: "list", dmUnreadCounts: {}, dmHistories: {}, dmTyping: false, dmTypingMap: {}, chatroomTyping: false,


    tacitMode: "guess_xiao", tacitTopic: "日常小习惯与怪癖", tacitData: null, tacitUserChoices: {},
    emperorSpyData: null, emperorSpyRevealed: {},
    emperorActiveDetailKey: null, emperorCardClickCount: 0, emperorPeekAccumulatedSec: 0,
    emperorNextCatchThreshold: Math.floor(Math.random() * 3) + 3,
    emperorNextTimeThresholdSec: Math.floor(Math.random() * 16) + 22,
    isAutoRunning: false, isGlobalRefreshing: false, refreshingModules: {}, hasUnreadFabGlow: false, apiLogs: []
  };

  targetWin.__twIsManuallyCleared = false;

    function addAppBadgeCount(appId, delta = 1, forceWhenOpen = false) {
    if (!appId) return;
    if (!forceWhenOpen && state.currentApp === appId && !targetDoc.getElementById("twModalOverlay")?.classList.contains("tw-hidden")) return;
    if (!state.appUnreadBadges) state.appUnreadBadges = {};
    state.appUnreadBadges[appId] = (Number(state.appUnreadBadges[appId]) || 0) + Math.max(1, Number(delta) || 1);
    renderPhoneHomeGrid();
    triggerFabGlowReminder();
  }


    function clearAppBadgeCount(appId) {
    if (!appId || !state.appUnreadBadges) return;
    delete state.appUnreadBadges[appId];
    renderPhoneHomeGrid();
  }

    // 计算某位 NPC 真正未读的消息条数（只统计对方发来的、且明确标记了 _unread: true 的新消息）
  function getActualDmUnreadCount(npcIdOrName) {
    if (!npcIdOrName || !state.dmHistories) return 0;
    const { pureName } = parsePureNameAndRole(npcIdOrName);
    const list = state.dmHistories[npcIdOrName] || state.dmHistories[pureName] || [];
    if (!Array.isArray(list) || !list.length) return 0;
    return list.filter(m => m && !m.self && !m.type && m._unread === true).length;
  }

  function addDmUnreadCount(npcIdOrName, delta = 1, forceAdd = false) {
    if (!npcIdOrName) return;
    const { pureName } = parsePureNameAndRole(npcIdOrName);
    const key = pureName || npcIdOrName;
    const isModalOpen = !targetDoc.getElementById("twModalOverlay")?.classList.contains("tw-hidden");
    const dmPaneActive = targetDoc.getElementById("tw-chat-pane-dm")?.classList.contains("active");
    const isViewingThisRoom = isModalOpen && state.currentApp === "chat" && dmPaneActive && state.dmViewMode === "room" && (state.dmActiveNpc === npcIdOrName || parsePureNameAndRole(state.dmActiveNpc).pureName === key);
    if (isViewingThisRoom) return;

    // 直接在该 NPC 刚刚新收到的最后 delta 条消息上打上 _unread: true 标记
    const list = state.dmHistories[npcIdOrName] || state.dmHistories[key] || [];
    if (Array.isArray(list) && list.length) {
      let markLeft = Math.max(1, Number(delta) || 1);
      for (let i = list.length - 1; i >= 0 && markLeft > 0; i--) {
        const msg = list[i];
        if (msg && !msg.self && !msg.type) {
          msg._unread = true;
          markLeft--;
        }
      }
    }
    if (!state.dmUnreadCounts || typeof state.dmUnreadCounts !== "object") state.dmUnreadCounts = {};
    state.dmUnreadCounts[key] = getActualDmUnreadCount(key);
    saveCurrentChatSessionData(false);
  }

  function clearDmUnreadCount(npcIdOrName) {
    if (!npcIdOrName) return;
    const { pureName } = parsePureNameAndRole(npcIdOrName);
    let hadChange = false;

    // 1. 将该 NPC 聊天记录里所有消息的 _unread 标记彻底清除为 false（永久已读烙印！）
    [npcIdOrName, pureName].filter(Boolean).forEach(k => {
      const list = state.dmHistories?.[k];
      if (Array.isArray(list)) {
        list.forEach(m => {
          if (m && m._unread) {
            m._unread = false;
            hadChange = true;
          }
        });
      }
    });

    // 2. 将 dmUnreadCounts 对应键值显式归零
    if (state.dmUnreadCounts && typeof state.dmUnreadCounts === "object") {
      for (const k of Object.keys(state.dmUnreadCounts)) {
        if (k === npcIdOrName || k === pureName || parsePureNameAndRole(k).pureName === pureName) {
          if (state.dmUnreadCounts[k] !== 0) {
            state.dmUnreadCounts[k] = 0;
            hadChange = true;
          }
        }
      }
    }
    if (hadChange) {
      saveCurrentChatSessionData(false);
    }
  }





    function explicitClearCurrentArchive() {
    state.savedAt = 0;
    state.userName = detectCurrentUserName();
    state.appUnreadBadges = {};
    state.userIdentity = "未同步"; state.time = "未同步"; state.location = "未同步";
    state.mood = "未同步"; state.pose = "未同步"; state.clothes = "未同步";
    state.innerThought = ""; state.diary = ""; state.affection = 0; state.hasAffection = false;
    state.stage = "未同步"; state.inNews = ""; state.outNews = ""; state.todo1 = ""; state.todo2 = "";
    state.hasDirectStatusTags = false; state.lastSyncedMsgKey = ""; state.lastAutoProcessedRoundId = "";
    state.plotSummary = []; state.palaceDynamics = []; state.outsideDynamics = []; state.npcFocusDynamics = [];
    state.mailboxList = []; state.activeMailId = null; state.mailComposeOpen = false;
    state.roundSnapshots = {};
    state.posts = []; state.momentsNotifications = []; state.momentsNotifOpen = false;
    state.storyPlans = []; state.theaterText = ""; state.theaterTitle = ""; state.replyTargets = {};
    state.chatQuoteTarget = null; state.dmQuoteTarget = null; state.showAtPicker = false; state.atFilterKeyword = "";
    state.groupMessages = []; state.groupHistories = {};
    state.groupLockedTheme = config.groupChatTheme || "story_sync";
    state.groupLockedCustomText = config.groupChatCustomThemeText || "";
    state.pendingGroupThemeSwitch = null;
    state.dmActiveNpc = "萧承稷"; state.dmViewMode = "list"; state.dmUnreadCounts = {}; state.dmHistories = {};

    state.tacitData = null; state.tacitUserChoices = {};
    state.dmTyping = false; state.chatroomTyping = false;
    state.emperorSpyData = null; state.emperorSpyRevealed = {}; state.emperorActiveDetailKey = null;
    state.emperorCardClickCount = 0; state.emperorPeekAccumulatedSec = 0;
    state.emperorNextCatchThreshold = Math.floor(Math.random() * 3) + 3;
    state.emperorNextTimeThresholdSec = Math.floor(Math.random() * 16) + 22;
    if (Array.isArray(state.actionOptions)) state.actionOptions = [];
    const ideaInp = targetDoc.getElementById("twStoryCustomIdea");
    if (ideaInp) ideaInp.value = "";
    const planListEl = targetDoc.getElementById("twStoryPlanList");
    if (planListEl) planListEl.innerHTML = `<div class="tw-empty-hint">目前空白，请点击手动刷新。</div>`;
    rootEl?.querySelectorAll("#twStoryPlanChips .tw-chip").forEach(c => c.classList.remove("active"));
    loadGlobalConfig();
  }


  function applyParsedPayloadToState(parsed) {
    if (!parsed || typeof parsed !== "object") return false;
    state.savedAt = Number(parsed.savedAt) || Date.now();
    if (parsed.lastSyncedMsgKey) state.lastSyncedMsgKey = parsed.lastSyncedMsgKey;
    if (parsed.userIdentity && parsed.userIdentity !== "未同步") state.userIdentity = parsed.userIdentity;
    if (parsed.time && parsed.time !== "未同步") state.time = parsed.time;
    if (parsed.location && parsed.location !== "未同步") state.location = parsed.location;
    if (parsed.mood && parsed.mood !== "未同步") state.mood = parsed.mood;
    if (parsed.pose && parsed.pose !== "未同步") state.pose = parsed.pose;
    if (parsed.clothes && parsed.clothes !== "未同步") state.clothes = parsed.clothes;
    if (parsed.innerThought) state.innerThought = parsed.innerThought;
    if (parsed.diary) state.diary = parsed.diary;
    if (parsed.hasAffection) { state.affection = Number(parsed.affection) || 0; state.hasAffection = true; }
    if (parsed.stage && parsed.stage !== "未同步") state.stage = parsed.stage;
    if (parsed.inNews) state.inNews = parsed.inNews;
    if (parsed.outNews) state.outNews = parsed.outNews;
    if (parsed.todo1) state.todo1 = parsed.todo1;
    if (parsed.todo2) state.todo2 = parsed.todo2;
    if (parsed.lastAutoProcessedRoundId) state.lastAutoProcessedRoundId = parsed.lastAutoProcessedRoundId;
    if (Array.isArray(parsed.plotSummary)) state.plotSummary = parsed.plotSummary;
    if (Array.isArray(parsed.palaceDynamics)) state.palaceDynamics = parsed.palaceDynamics;
    if (Array.isArray(parsed.outsideDynamics)) state.outsideDynamics = parsed.outsideDynamics;
    if (Array.isArray(parsed.npcFocusDynamics)) state.npcFocusDynamics = parsed.npcFocusDynamics;
    if (Array.isArray(parsed.mailboxList)) state.mailboxList = parsed.mailboxList;
    if (parsed.roundSnapshots && typeof parsed.roundSnapshots === "object") {
      state.roundSnapshots = parsed.roundSnapshots;
    }
    if (Array.isArray(parsed.posts)) state.posts = parsed.posts;
    if (Array.isArray(parsed.momentsNotifications)) state.momentsNotifications = parsed.momentsNotifications;
    if (Array.isArray(parsed.storyPlans)) state.storyPlans = parsed.storyPlans;
    if (Array.isArray(parsed.palaceSchedules)) state.palaceSchedules = parsed.palaceSchedules;
    if (parsed.theaterText !== undefined) state.theaterText = parsed.theaterText;
    if (parsed.theaterTitle !== undefined) state.theaterTitle = parsed.theaterTitle;
    if (parsed.groupHistories && typeof parsed.groupHistories === "object") {
      state.groupHistories = parsed.groupHistories;
    } else if (Array.isArray(state.groupMessages) && state.groupMessages.length) {
      const initKey = parsed.groupLockedTheme || "story_sync";
      state.groupHistories = { [initKey]: state.groupMessages };
    }
    state.groupLockedTheme = parsed.groupLockedTheme || "story_sync";
    state.groupLockedCustomText = parsed.groupLockedCustomText || "";
    if (!state.groupHistories[state.groupLockedTheme] || !state.groupHistories[state.groupLockedTheme].length) {
      config.groupChatTheme = "story_sync";
      state.groupLockedTheme = "story_sync";
    }
    if (parsed.tacitData !== undefined) state.tacitData = parsed.tacitData;
    if (parsed.tacitUserChoices && typeof parsed.tacitUserChoices === "object") state.tacitUserChoices = parsed.tacitUserChoices;
        if (parsed.dmActiveNpc) state.dmActiveNpc = parsed.dmActiveNpc;
    if (parsed.dmUnreadCounts && typeof parsed.dmUnreadCounts === "object") {
      state.dmUnreadCounts = { ...parsed.dmUnreadCounts };
    }
    try {
      const cid = getCurrentChatFileId();
      const rawLock = (targetWin.localStorage || localStorage).getItem(`tw_dm_unread_lock_${cid}`);
      if (rawLock) {
        const lockedMap = JSON.parse(rawLock);
        Object.keys(lockedMap).forEach(k => {
          if (lockedMap[k] === 0) state.dmUnreadCounts[k] = 0;
        });
      }
    } catch (e) {}

    if (parsed.dmHistories && typeof parsed.dmHistories === "object") state.dmHistories = parsed.dmHistories;

    if (Array.isArray(parsed.dmCustomNpcs) && parsed.dmCustomNpcs.length) {
      const merged = [...BASE_DM_NPC_CATALOG];
      parsed.dmCustomNpcs.forEach(c => { if (c && c.id && !merged.some(m => m.id === c.id)) merged.push(c); });
      state.dmNpcOptions = merged;
    }
    if (parsed.emperorSpyData !== undefined) state.emperorSpyData = parsed.emperorSpyData;
    if (parsed.emperorSpyRevealed && typeof parsed.emperorSpyRevealed === "object") state.emperorSpyRevealed = parsed.emperorSpyRevealed;
    state.emperorCardClickCount = Number(parsed.emperorCardClickCount) || 0;
    state.emperorPeekAccumulatedSec = Number(parsed.emperorPeekAccumulatedSec) || 0;
    state.emperorNextCatchThreshold = Number(parsed.emperorNextCatchThreshold) || (Math.floor(Math.random() * 3) + 3);
    state.emperorNextTimeThresholdSec = Number(parsed.emperorNextTimeThresholdSec) || (Math.floor(Math.random() * 16) + 22);
    deduplicateTimelineInPlace();
    return true;
  }

  let readFromTavernBackend = function (vaultKey) {
    if (targetWin.__twIsManuallyCleared) return null;
    try {
      const th = targetWin.TavernHelper || window.TavernHelper;
      if (th && typeof th.getVariables === "function") {
        const chatVars = th.getVariables({ type: "chat" });
        if (chatVars && chatVars[vaultKey] && hasSubstantialData(chatVars[vaultKey])) {
          return chatVars[vaultKey];
        }
      }
    } catch (e) {}
    try {
      const store = targetWin.localStorage || localStorage;
      const v38Key = vaultKey.replace("v39", "v38");
      const v37Key = vaultKey.replace("v39", "v37");
      const candidates = [
        store.getItem(SOLO_ARCHIVE_PREFIX + vaultKey),
        localStorage.getItem(SOLO_ARCHIVE_PREFIX + vaultKey),
        store.getItem("tw_palace_solo_archive_v38_" + v38Key),
        store.getItem("tw_palace_solo_archive_v37_" + v37Key)
      ];
      for (const raw of candidates) {
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.__cleared) return null;
          if (hasSubstantialData(parsed)) return parsed;
        }
      }
    } catch (e) {}
    return null;
  };

  let writeToTavernBackend = function (vaultKey, payload) {
    if (!payload || Object.keys(payload).length === 0 || payload.__cleared) {
      try {
        const store = targetWin.localStorage || localStorage;
        store.removeItem(SOLO_ARCHIVE_PREFIX + vaultKey);
        localStorage.removeItem(SOLO_ARCHIVE_PREFIX + vaultKey);
      } catch (e) {}
      return;
    }
    targetWin.__twIsManuallyCleared = false;
    try {
      const th = targetWin.TavernHelper || window.TavernHelper;
      if (th && typeof th.insertOrAssignVariables === "function") {
        th.insertOrAssignVariables({ [vaultKey]: payload }, { type: "chat" });
      }
    } catch (e) {}
    try {
      const store = targetWin.localStorage || localStorage;
      const str = JSON.stringify(payload);
      store.setItem(SOLO_ARCHIVE_PREFIX + vaultKey, str);
      try { localStorage.setItem(SOLO_ARCHIVE_PREFIX + vaultKey, str); } catch (e) {}
    } catch (quotaErr) {
      freeUpStorageQuota();
      try {
        const slimPayload = { ...payload, roundSnapshots: {} };
        const str = JSON.stringify(slimPayload);
        (targetWin.localStorage || localStorage).setItem(SOLO_ARCHIVE_PREFIX + vaultKey, str);
      } catch (e2) {}
    }
  };

  function saveRoundSnapshot(roundId) {
    if (!roundId) return;
    if (!state.roundSnapshots || typeof state.roundSnapshots !== "object") state.roundSnapshots = {};
    state.roundSnapshots[roundId] = {
      palaceDynamics: JSON.parse(JSON.stringify(state.palaceDynamics || [])),
      outsideDynamics: JSON.parse(JSON.stringify(state.outsideDynamics || [])),
      npcFocusDynamics: JSON.parse(JSON.stringify(state.npcFocusDynamics || [])),
      mailboxList: JSON.parse(JSON.stringify(state.mailboxList || []))
    };
    const keys = Object.keys(state.roundSnapshots);
    if (keys.length > 6) {
      delete state.roundSnapshots[keys[0]];
    }
  }

  function saveCurrentChatSessionData(forceAllowEmpty = false) {
    if (!state.isHydrated && !forceAllowEmpty) return;
    deduplicateTimelineInPlace();
    const curCid = getCurrentChatFileId();
    if (curCid === "default_chat" && state.boundChatId && state.boundChatId !== "default_chat") {
      return;
    }
    const vaultKey = getActiveVaultKey();
    state.currentSessionKey = vaultKey;
    state.boundChatId = curCid;
    state.savedAt = Date.now();
    const payload = {
      savedAt: state.savedAt, vaultKey, boundChatId: state.boundChatId,
      lastSyncedMsgKey: state.lastSyncedMsgKey,
      userIdentity: state.userIdentity, time: state.time, location: state.location,
      mood: state.mood, pose: state.pose, clothes: state.clothes,
      innerThought: state.innerThought, diary: state.diary,
      affection: state.affection, hasAffection: state.hasAffection, stage: state.stage,
      inNews: state.inNews, outNews: state.outNews, todo1: state.todo1, todo2: state.todo2,
      lastAutoProcessedRoundId: state.lastAutoProcessedRoundId,
      plotSummary: state.plotSummary, palaceDynamics: state.palaceDynamics,
      outsideDynamics: state.outsideDynamics, npcFocusDynamics: state.npcFocusDynamics,
      mailboxList: state.mailboxList, roundSnapshots: state.roundSnapshots,
      posts: state.posts, momentsNotifications: state.momentsNotifications,
      storyPlans: state.storyPlans, palaceSchedules: state.palaceSchedules,
      theaterText: state.theaterText, theaterTitle: state.theaterTitle,
      groupMessages: state.groupMessages, groupHistories: state.groupHistories,
      groupLockedTheme: state.groupLockedTheme, groupLockedCustomText: state.groupLockedCustomText,
      tacitData: state.tacitData, tacitUserChoices: state.tacitUserChoices,
      dmActiveNpc: state.dmActiveNpc, dmUnreadCounts: state.dmUnreadCounts, dmHistories: state.dmHistories,

      dmCustomNpcs: state.dmNpcOptions.filter(x => x.isDynamic),
      emperorSpyData: state.emperorSpyData, emperorSpyRevealed: state.emperorSpyRevealed,
      emperorCardClickCount: state.emperorCardClickCount,
      emperorPeekAccumulatedSec: state.emperorPeekAccumulatedSec,
      emperorNextCatchThreshold: state.emperorNextCatchThreshold,
      emperorNextTimeThresholdSec: state.emperorNextTimeThresholdSec
    };
    if (!forceAllowEmpty && !hasSubstantialData(payload)) {
      const existingBackendData = readFromTavernBackend(vaultKey);
      if (existingBackendData && hasSubstantialData(existingBackendData)) {
        applyParsedPayloadToState(existingBackendData);
        return;
      }
    }
    writeToTavernBackend(vaultKey, payload);
  }

  let loadChatSessionData = function (explicitChatSwitch = false) {
    if (explicitChatSwitch) targetWin.__twIsManuallyCleared = false;
    if (targetWin.__twIsManuallyCleared) { state.isHydrated = true; return false; }
    const curCid = getCurrentChatFileId();
    if (curCid === "default_chat" && hasSubstantialData(state)) {
      state.isHydrated = true;
      return true;
    }
    const vaultKey = getActiveVaultKey();
    state.currentSessionKey = vaultKey;
    state.boundChatId = curCid;
    const backendData = readFromTavernBackend(vaultKey);
    if (backendData && hasSubstantialData(backendData)) {
      if (explicitChatSwitch || !hasSubstantialData(state) || (Number(backendData.savedAt) || 0) >= (Number(state.savedAt) || 0)) {
        applyParsedPayloadToState(backendData);
      }
      state.isHydrated = true;
      return true;
    }
    state.isHydrated = true;
    return false;
  };

  targetDoc.addEventListener("visibilitychange", () => {
    if (targetDoc.hidden) {
      if (state.isHydrated && hasSubstantialData(state)) {
        saveCurrentChatSessionData(false);
      }
    } else {
      if (!hasSubstantialData(state)) {
        if (loadChatSessionData(false)) renderAll();
      }
    }
  });

  // 固定为日常鲜活古风白话风格 + 丰富题材库
  function getForumStylePromptBlock() {
    const uName = state.userName || detectCurrentUserName();
    return `\n【仿真古代朋友圈（玉简留影）铁律】：
1. 语言风格：日常鲜活的古风白话口吻！像真实的大景朝臣、东西六宫妃嫔、六局太监女官、长安坊市民众私下发朋友圈与唠嗑，要有强烈的身份反差感（例如：魏征连发朋友圈都在痛心疾首劝谏、赵度算盘珠子精打细算、柳宗元铁面讲律法、卢婉兮酸言酸语阴阳怪气、沈青禾小声晒草药、小禄子吐槽当差腿酸、秦老四晒鬼市黑货、阿古拉抱怨鸿胪寺伙食不如草原烤羊）。
2. 【十二大丰富题材（每条动态必须选不同题材，严禁扎堆晒茶点！）】：
   ① 前朝当值吐槽（早朝冻脚、门下省封驳吵架、户部催账、翰林院熬夜拟诏）；
   ② 东西六宫交锋与日常（承香殿投壶、玉照宫搭台听戏、淑景殿立规矩、凝华殿显摆翡翠、揽月阁掐尖、听竹轩雨夜抄书、翠微居晒药草）；
   ③ 内廷六局打工人心酸（尚食局苏云娘研制新酥山、尚衣局沈碧螺赶制吉服、大盈库冯保盘库、飞龙厩韩烈驯烈马、小太监跑腿八卦）；
   ④ 武将校场与边关风声（北苑跑马比剑、金吾卫秦武抓宵禁、朔方军报、西域汗血马）；
   ⑤ 长安东西市奇闻（醉仙楼新酿、西市波斯胡商穆罕晒宝石、鬼市夜开、渭水漕帮船队、曲江池钟离弦抚琴、太学沈星河骂世家、济世堂白芷晒毒草）；
   ⑥ 皇室宗亲日常（端王萧承泽偷溜猎犬怕被皇兄查功课、恭亲王萧承瑞抄佛经品画）。
3. 【去中心化】：最多只允许 1 条与 ${uName} 直接相关，其余必须展现大景王朝庞大鲜活的群像百态！
4. 【三端记忆互通】：若某位 NPC 曾在鱼雁信匣送礼写信或在私聊聊过某事，可在动态或评论里自然呼应。
5. 【绝对禁令】：全部采用真实纯姓名，严禁 AI 替 ${uName} 发布朋友圈或发表任何评论！`;
  }


  function isNpcMatchingUser(rawAuthorStr) {
    if (!rawAuthorStr) return false;
    const s = String(rawAuthorStr).trim();
    const uName = state.userName || detectCurrentUserName();
    if (uName && (s === uName || s.includes(`（${uName}`) || s.includes(`(${uName}`) || s.includes(`·${uName}`))) return true;
    if (/^(玩家|女主|user)$/i.test(s)) return true;
    return false;
  }

  // ====== 全员纯姓名与恒定大类身份映射表（永不因升降位而穿帮） ======
    // ====== 全员纯姓名与恒定大类身份映射表（键名保持纯文字，绝不带括号以防正则崩溃） ======
  const NPC_ROLE_LOOKUP = {
    "萧承稷": "圣上", "萧四郎": "民间", "萧四爷": "民间", "萧承泽": "宗室", "萧承瑞": "宗室", "萧承礼": "宗室",
    "谢知微": "皇后", "崔清漪": "后妃", "秦昭华": "后妃", "卢婉兮": "后妃", "苏枕月": "后妃",
    "柳如絮": "后妃", "伽罗湮": "后妃", "郑芷兰": "后妃", "周妙音": "后妃", "韩怜儿": "后妃", "沈青禾": "后妃",
    "沈砚": "前朝", "陆靖": "前朝", "陆靖": "前朝", "温言酌": "前朝", "霍惊弦": "前朝",
    "裴玄度": "前朝", "卫凛": "前朝", "谢崇道": "前朝", "崔玄礼": "前朝", "卢承宗": "前朝", "赵度": "前朝",
    "柳宗元": "前朝", "温庭筠": "前朝", "魏征": "前朝", "秦武": "前朝", "顾长风": "前朝", "侯君集": "前朝", "崔明远": "前朝",
    "赵怀安": "太监", "小禄子": "太监", "小顺子": "太监", "福全": "太监", "怀恩": "太监",
    "魏长顺": "太监", "冯保": "太监", "钱三禄": "太监", "王大宝": "太监", "小桂子": "太监",
    "宋姑姑": "女官", "苏云娘": "女官", "沈碧螺": "女官", "莫姑姑": "女官",
    "岁寒": "宫女", "惊蛰": "宫女", "绘春": "宫女", "锦书": "宫女", "翡翠": "宫女", "素心": "宫女",
    "红袖": "宫女", "丹橘": "宫女", "迎春": "宫女", "听雪": "宫女", "杏儿": "宫女", "书筠": "宫女", "阿禾": "宫女", "阿娜尔": "宫女",
    "谢无咎": "民间", "顾清商": "民间", "洛青衣": "民间", "白芷": "民间", "柳三娘": "民间",
    "沈星河": "民间", "燕十三": "民间", "钟离弦": "民间", "秦老四": "民间", "穆罕": "民间", "慧觉大师": "民间",
    "林清河": "前朝", "韩烈": "前朝",
    "赫连城": "外邦", "洛城": "民间", "阿古拉": "外邦", "赫连勃": "外邦", "赫连枭": "外邦", "拓跋燕": "外邦",
    "苍狼": "民间", "阿史那·苍": "外邦", "晚晴": "民间", "胡老六": "民间"
  };

  function parsePureNameAndRole(rawNameStr, fallbackTitle = "") {
    let s = String(rawNameStr || "").replace(/\[.*?\]/g, "").trim();
    if (!s) return { pureName: "宫人", role: "宫女", dropdownLabel: "宫人（宫女）" };

    // 专属识别：凡是赫连城/洛城/赫连铮/洛铮，pureName 保持纯名“赫连城”防正则崩，显示名 dropdownLabel 固定为“赫连城（洛城）”
    if (/^(?:赫连城|洛城|赫连铮|洛铮)(?:[（(/_·].*)?$/.test(s)) {
      return { pureName: "赫连城", role: "洛城", dropdownLabel: "赫连城（洛城）" };
    }

    const bracketMatches = [...s.matchAll(/[（(]([^）)]+)[）)]/g)];
    // ✅ 修复致命 Bug：必须是 bracketMatches[0][1].trim()，之前少写 [1] 导致对数组调 .trim() 直接崩掉整个脚本！
    let extractedRole = (bracketMatches.length && bracketMatches[0][1]) ? String(bracketMatches[0][1]).trim() : "";
    let pureName = s.replace(/[（(][^）)]*[）)]/g, "").replace(/[·•\-—_]/g, "").trim();

    if (bracketMatches.length && bracketMatches[0][1]) {
      const inside = String(bracketMatches[0][1]).split(/[·•\s]/)[0].trim();
      if (NPC_ROLE_LOOKUP[inside]) {
        pureName = inside;
        extractedRole = NPC_ROLE_LOOKUP[inside];
      }
    }
    if (!pureName) pureName = s;
    if (pureName === "陆靖") pureName = "陆靖";
    if (pureName === "赫连城" || pureName === "洛城" || pureName === "赫连铮" || pureName === "洛铮") {
      return { pureName: "赫连城", role: "洛城", dropdownLabel: "赫连城（洛城）" };
    }

    let finalRole = NPC_ROLE_LOOKUP[pureName] || "";
    if (!finalRole) {
      const rawHint = `${extractedRole} ${fallbackTitle}`;
      if (/(皇后|妃|嫔|昭仪|修仪|充仪|婕妤|美人|才人|宝林|选侍|采女|更衣|答应)/.test(rawHint)) finalRole = "后妃";
      else if (/(姑姑|尚食|尚衣|尚仪|尚宫|尚功|尚寝|司籍|司衣|女官|女史)/.test(rawHint)) finalRole = "女官";
      else if (/(太监|内侍|总管|公公|宦官|掌灯|传事|守库)/.test(rawHint)) finalRole = "太监";
      else if (/(宫女|婢|丫鬟|奉茶|掌事)/.test(rawHint)) finalRole = "宫女";
      else if (/(仆射|祭酒|国丈|尚书|侍郎|侍中|将军|太医|院判|大理寺|御史|学士|世子|侯|中郎将|节度使|都护|校书郎|朝臣)/.test(rawHint)) finalRole = "前朝";
      else finalRole = "民间";
    }

    const dropdownLabel = finalRole ? `${pureName}（${finalRole}）` : pureName;
    return { pureName, role: finalRole, dropdownLabel };
  }

  function deduplicateDmNpcOptions() {
    if (!Array.isArray(state.dmNpcOptions)) return;
    const seenPureNames = new Set();
    const cleaned = [];
    for (const item of state.dmNpcOptions) {
      if (!item) continue;
      const { pureName, role, dropdownLabel } = parsePureNameAndRole(item.name || item.id, item.title);
      if (!pureName || isNpcMatchingUser(pureName)) continue;
      if (seenPureNames.has(pureName)) {
        const exist = cleaned.find(x => parsePureNameAndRole(x.name || x.id).pureName === pureName);
        if (exist && item.inCurrentPlot) exist.inCurrentPlot = true;
        continue;
      }
      seenPureNames.add(pureName);
      item.id = pureName === "赫连城" ? "赫连城" : item.id;
      item.name = pureName === "赫连城" ? "赫连城（洛城）" : pureName;
      item.title = role || item.title || "宫廷人物";
      item.display = dropdownLabel;
      cleaned.push(item);
    }
    state.dmNpcOptions = cleaned;
  }




  function buildGroupSenderWithTitleHtml(rawSender, isSelf = false) {
    const uName = state.userName || detectCurrentUserName();
    const baseStyle = "display:inline-block;padding:1px 6px;margin-right:5px;font-size:9.5px;font-weight:bold;line-height:1.35;border-radius:4px;box-shadow:0 1px 3px rgba(0,0,0,0.22);letter-spacing:0.5px;vertical-align:middle;";
    const styleMap = {
      emperor: baseStyle + "background:linear-gradient(135deg,#4a120e 0%,#b88a3e 100%);color:#fffdf5;border:1px solid #ffe8a3;",
      consort: baseStyle + "background:linear-gradient(135deg,#8f3342 0%,#c97a86 100%);color:#fff8eb;border:1px solid #f2d1d5;",
      court:   baseStyle + "background:linear-gradient(135deg,#2c594e 0%,#5b8c80 100%);color:#fff8eb;border:1px solid #b8d8d0;",
      default: baseStyle + "background:linear-gradient(135deg,#852922 0%,#b88a3e 100%);color:#fff8eb;border:1px solid #e8c987;"
    };

    if (isSelf || rawSender === uName) {
      return `<span style="vertical-align:middle;">${uName}</span>`;
    }

    const { pureName, role } = parsePureNameAndRole(rawSender);
    let themeKey = "default";
    if (role === "圣上" || role === "皇后" || role === "宗室") themeKey = "emperor";
    else if (role === "后妃" || role === "女官" || role === "宫女") themeKey = "consort";
    else if (role === "前朝") themeKey = "court";


    const badgeHtml = role ? `<span style="${styleMap[themeKey]}">${role}</span>` : "";
    return `${badgeHtml}<span style="vertical-align:middle;">${enforceAddressingRules(pureName)}</span>`;
  }

  // 鱼雁信匣专属具体身份标识表（初始默认具体官职/位分，若正剧发生晋降则自动覆盖）
  const MAIL_SPECIFIC_TITLE_MAP = {
    "萧承稷": "圣上", "萧四郎": "外乡客", "萧四爷": "京城豪客",
    "萧承泽": "端王", "萧承瑞": "恭亲王", "萧承礼": "废庶人",
    "谢知微": "皇后", "崔清漪": "淑妃", "秦昭华": "德妃", "卢婉兮": "修仪", "苏枕月": "丽嫔",
    "柳如絮": "婕妤", "伽罗湮": "美人", "郑芷兰": "美人", "周妙音": "才人", "韩怜儿": "宝林", "沈青禾": "选侍",
    "沈砚": "中书侍郎", "陆靖": "镇国大将军", "陆靖": "镇国大将军", "温言酌": "太医署院判", "霍惊弦": "定远侯世子",
    "谢无咎": "四海商行老板", "裴玄度": "大理寺卿", "卫凛": "羽林中郎将", "谢崇道": "尚书右仆射",
    "崔玄礼": "门下侍中", "卢承宗": "吏部尚书", "赵度": "户部尚书", "柳宗元": "刑部尚书",
    "温庭筠": "翰林学士", "魏征": "御史大夫", "秦武": "左金吾卫大将军", "顾长风": "朔方节度使", "侯君集": "幽州节度使",
    "赵怀安": "内侍监大总管", "小禄子": "御前内侍", "小顺子": "传事太监", "福全": "掌灯太监", "怀恩": "立政殿首领太监",
    "岁寒": "掌事宫女", "惊蛰": "奉茶宫女", "绘春": "立政殿掌事宫女", "宋姑姑": "掌书女官", "苏云娘": "尚食女官",
    "沈碧螺": "司衣女官", "林清河": "御前太医", "魏长顺": "造办管事", "冯保": "守库太监", "韩烈": "御马监副使", "莫姑姑": "掌罚女官",
    "锦书": "淑景殿大宫女", "钱三禄": "淑景殿首领太监", "翡翠": "凝华殿大宫女", "素心": "流霞阁宫女", "红袖": "揽月阁宫女",
    "丹橘": "承香殿大宫女", "王大宝": "承香殿首领太监", "迎春": "玉照宫大宫女", "听雪": "听竹轩宫女", "杏儿": "翠微居宫女",
    "小桂子": "洒扫太监", "书筠": "芳林殿掌事宫女", "阿禾": "贴身宫女", "阿娜尔": "落星阁侍女",
    "顾清商": "听雨楼花魁", "洛青衣": "胡月酒肆老板娘", "白芷": "济世堂女医", "柳三娘": "百味斋掌柜",
    "崔明远": "秘书省校书郎", "沈星河": "国子监太学生", "燕十三": "漕帮总舵主", "钟离弦": "长安第一琴师",
    "秦老四": "黑市头目", "穆罕": "波斯胡商", "慧觉大师": "大慈恩寺主持",
    "赫连城": "洛城·北境互市使", "洛城": "北境互市豪商", "阿古拉": "铁勒三王子", "赫连勃": "铁勒老可汗", "赫连枭": "铁勒大王子",
    "拓跋燕": "北境互市副使", "苍狼": "浮玉山庄护卫", "阿史那·苍": "铁勒勇士", "晚晴": "贴身丫鬟", "胡老六": "浮玉山庄大管家"
  };

  function getDynamicMailSenderLabel(rawName) {
    let s = String(rawName || "").trim();
    if (!s) return s;
    const uName = state.userName || detectCurrentUserName();
    const { pureName } = parsePureNameAndRole(s);
    if (!pureName || pureName === uName) return pureName || s;

    // 1. 若 AI 发信时自带了具体官职/位分括号（且不是泛泛的大类词），可提取作为备选
    const bracketM = s.match(/[（(]([^）)]+)[）)]/);
    let aiRole = (bracketM && bracketM[1]) ? bracketM[1].replace(/^(?:正|从)[一二三四五六七八九]品\s*/, "").trim() : "";
    if (/^(后妃|前朝|太监|宫女|女官|民间|外邦|宗室|洛城)$/.test(aiRole)) aiRole = "";

    // 2. 自动扫描本档时间轴与近期正剧，检测该人物是否发生过晋封、降位或官职变动
    let plotChangedRole = "";
    try {
      const recentRaw = getRawChatList(16).map(m => stripMetaAndStatusTags(m.raw || "")).join("\n");
      const allSums = (state.plotSummary || []).map(x => x.summary || "").join("\n");
      const fullTxt = `${allSums}\n${recentRaw}`;
      const aliasMap = {
        "谢知微": ["谢知微", "谢皇后"],
        "崔清漪": ["崔清漪", "崔淑妃", "淑妃崔氏", "崔氏"],
        "秦昭华": ["秦昭华", "秦德妃", "德妃秦氏", "秦氏"],
        "卢婉兮": ["卢婉兮", "卢修仪", "修仪卢氏", "卢氏"],
        "苏枕月": ["苏枕月", "苏丽嫔", "丽嫔苏氏", "苏氏"],
        "柳如絮": ["柳如絮", "柳婕妤", "婕妤柳氏", "柳氏"],
        "伽罗湮": ["伽罗湮", "伽罗美人"],
        "郑芷兰": ["郑芷兰", "郑美人", "美人郑氏"],
        "周妙音": ["周妙音", "周才人", "才人周氏"],
        "韩怜儿": ["韩怜儿", "韩宝林", "宝林韩氏"],
        "沈青禾": ["沈青禾", "沈选侍", "选侍沈氏"]
      };
      const aliases = aliasMap[pureName] || [pureName];
      const aliasPattern = aliases.map(a => escapeRegExp(a)).join("|");
      if (new RegExp(aliasPattern).test(fullTxt)) {
        const rankList = "皇后|皇贵妃|贵妃|淑妃|德妃|贤妃|昭仪|修仪|充仪|昭容|修容|充容|昭媛|修媛|充媛|丽嫔|贵嫔|嫔|婕妤|美人|才人|宝林|御女|选侍|采女|更衣|庶人|答应|官女子|罪奴|罪妇|尚书令|中书令|侍中|仆射|宰相|尚书|侍郎|大理寺卿|大将军|节度使|大都护";
        const verbs = "晋封|册封|晋位|特晋|晋为|升为|封为|册为|拜为|改封|复封|降为|贬为|黜为|降作|贬作|降位|贬位|削为|废为";
        const reg1 = new RegExp(`(?:${aliasPattern})[^。！？\\n]{0,28}?(?:${verbs})(?:正[一二三四五六七八九]品|从[一二三四五六七八九]品|末等|低位)?(${rankList})`, "g");
        const reg2 = new RegExp(`(?:${verbs}|晋|封|贬|降|黜|废)[^。！？\\n]{0,12}?(?:${aliasPattern})[^。！？\\n]{0,14}?(?:为|作)(?:正[一二三四五六七八九]品|从[一二三四五六七八九]品|末等|低位)?(${rankList})`, "g");
        let m;
        while ((m = reg1.exec(fullTxt)) !== null) { if (m[1]) plotChangedRole = m[1]; }
        while ((m = reg2.exec(fullTxt)) !== null) { if (m[1]) plotChangedRole = m[1]; }
      }
    } catch (e) {}

    if (pureName === "赫连城") {
      return "赫连城（洛城·北境互市使）";
    }
    const finalSpecRole = plotChangedRole || MAIL_SPECIFIC_TITLE_MAP[pureName] || aiRole || NPC_ROLE_LOOKUP[pureName] || "";
    return finalSpecRole ? `${pureName}（${finalSpecRole}）` : pureName;
  }


  function formatConsortStandardName(rawName) {
    let s = String(rawName || "").trim();
    if (!s) return s;
    const { dropdownLabel } = parsePureNameAndRole(s);
    return dropdownLabel || s;
  }


  function upgradePlainJoinTipToFancy(rawJoinText) {
    let txt = cleanPureText(rawJoinText || "");
    if (!txt) return "霍惊弦 牵着西域细犬翻墙溜进了聊天室";
    const isPlain = /^(?:[\u4e00-\u9fa5A-Za-z0-9·（）()]+)\s*(?:加入了群聊|进入了聊天室|进入了群聊|加入聊天室)[。！!]?$/.test(txt);
    if (!isPlain && txt.length > 11) return txt;
    for (const [k, pool] of Object.entries(NPC_FANCY_JOIN_MAP)) {
      if (txt.includes(k)) return pool[Math.floor(Math.random() * pool.length)];
    }
    return txt;
  }

  function stripInlineRoleBrackets(text) {
    if (!text) return "";
    let s = enforceAddressingRules(text);
    s = s.replace(/(@[\u4e00-\u9fa5]{2,4})[（(][^）)\s]{1,8}[）)]/g, "$1");
    Object.keys(NPC_ROLE_LOOKUP || {}).forEach(pureName => {
      s = s.replace(new RegExp(`${pureName}[（(][^）)]{1,10}[）)]`, "g"), pureName);
    });
    return s;
  }

      function highlightMentionsHtml(rawText) {
    const uName = state.userName || detectCurrentUserName();
    let safe = stripInlineRoleBrackets(rawText || "");
    const knownNames = [
      "全体成员",
      uName,
      ...Object.keys(NPC_ROLE_LOOKUP || {}),
      ...(Array.isArray(state.dmNpcOptions) ? state.dmNpcOptions.map(x => parsePureNameAndRole(x.name || x.id).pureName) : [])
    ].filter(Boolean);
    const uniqueNames = [...new Set(knownNames)].sort((a, b) => b.length - a.length);
    const namePattern = uniqueNames.map(n => escapeRegExp(n)).join("|");
    if (!namePattern) return safe;

    // 精准锁死已知人名边界，哪怕AI没打空格也绝不把后面的正文吞进@高亮里，并自动补上1个空格与正文隔开
    const reg = new RegExp(`(@(?:${namePattern}))([\\s，。！？、：,:!?.]*)`, "g");
    return safe.replace(reg, (match, atPart, tailSep) => {
      const sep = tailSep || " ";
      return `<b class="tw-at-highlight">${atPart}</b>${sep}`;
    });
  }



  function normalizeMomentsRealName(rawName, fallbackIdx = 0) {
    const uName = state.userName || detectCurrentUserName();
    let s = String(rawName || "").trim();
    if (!s) return FALLBACK_MOMENTS_AUTHORS[fallbackIdx % FALLBACK_MOMENTS_AUTHORS.length];
    if (s === uName) return uName;
    const { pureName } = parsePureNameAndRole(enforceAddressingRules(s));
    return pureName || FALLBACK_MOMENTS_AUTHORS[fallbackIdx % FALLBACK_MOMENTS_AUTHORS.length];
  }

  function pickForumNick(obj, fallbackIdx = 0) {
    if (!obj || typeof obj !== "object") return FALLBACK_MOMENTS_AUTHORS[fallbackIdx % FALLBACK_MOMENTS_AUTHORS.length];
    if (obj.isSelfUser) return state.userName || detectCurrentUserName();
    const candidates = [obj.author, obj.realName, obj.trueName, obj.name, obj.user, obj.nick, obj.nickname, obj.sender, obj.poster, obj.speaker];
    for (const c of candidates) {
      if (typeof c === "string" && c.trim()) {
        const raw = c.trim();
        if (isNpcMatchingUser(raw)) return FALLBACK_MOMENTS_AUTHORS[fallbackIdx % FALLBACK_MOMENTS_AUTHORS.length];
        return normalizeMomentsRealName(raw, fallbackIdx);
      }
    }
    return FALLBACK_MOMENTS_AUTHORS[fallbackIdx % FALLBACK_MOMENTS_AUTHORS.length];
  }

  function pickForumText(obj) {
    if (!obj || typeof obj !== "object") return "";
    for (const c of [obj.text, obj.content, obj.comment, obj.reply, obj.body, obj.message, obj.msg]) {
      if (typeof c === "string" && c.trim()) return stripInlineRoleBrackets(enforceAddressingRules(c.trim()));
    }
    return "";
  }

  function triggerFabGlowReminder() {
    const ov = targetDoc.getElementById("twModalOverlay"), fb = targetDoc.getElementById("twFabBall");
    if (fb && ov && ov.classList.contains("tw-hidden")) { state.hasUnreadFabGlow = true; fb.classList.add("tw-fab-glow-active"); }
  }
  function clearFabGlowReminder() {
    state.hasUnreadFabGlow = false;
    targetDoc.getElementById("twFabBall")?.classList.remove("tw-fab-glow-active");
  }

  let toastTimer = null;
  function showModuleSuccessToast(moduleTitle, isAutoSync = false) {
    triggerFabGlowReminder();
    if (isAutoSync) return;
    const ov = targetDoc.getElementById("twModalOverlay");
    if (ov && ov.classList.contains("tw-hidden")) return;
    const toast = targetDoc.getElementById("twModuleToast"), txt = targetDoc.getElementById("twModuleToastText");
    if (!toast || !txt) return;
    txt.textContent = `✨ ${moduleTitle}`;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

    let wechatBannerTimer = null;
  function showWechatNotification(senderName, previewText, jumpTarget = { app: "chat", chatTab: "dm", npc: "", mailId: "" }) {
    triggerFabGlowReminder();
    const banner = targetDoc.getElementById("twWechatBanner"), avatarEl = targetDoc.getElementById("twWechatAvatar");
    const senderEl = targetDoc.getElementById("twWechatSender"), msgEl = targetDoc.getElementById("twWechatPreview");
    if (!banner || !senderEl || !msgEl) return;

    if (avatarEl) {
      // 清除外层默认背景与内边距，用来放真实头像
      avatarEl.style.background = "transparent";
      avatarEl.style.padding = "0";
      avatarEl.style.overflow = "hidden";

      const isGroup = jumpTarget.app === "chat" && jumpTarget.chatTab === "chatroom";
      if (isGroup) {
        // 群聊弹窗：显示古风朱砂金框「群」字印章头像（绝不再切出❓乱码）
        avatarEl.innerHTML = `<div class="tw-mom-avatar-box" style="width:36px;height:36px;background:linear-gradient(135deg,#8f2922 0%,#4a120e 100%);border:1.5px solid #ffe8a3;color:#fff8eb;font-size:15px;"><span>群</span></div>`;
      } else {
        // 单聊 / 信匣 / 朋友圈 / 听歌弹窗：提取出对应的 NPC 名字，直接渲染他的专属头像！
        let npcRaw = jumpTarget.npc || "";
        if (!npcRaw) {
          const bracketMatch = String(senderName || "").match(/【(.*?)】/);
          if (bracketMatch) {
            npcRaw = bracketMatch[1];
          } else {
            npcRaw = String(senderName || "")
              .replace(/^[^\u4e00-\u9fa5A-Za-z]+/, "")
              .replace(/（.*?）|\(.*?\)/g, "")
              .split(/[·：:\s]/)[0]
              .trim();
          }
        }
        const { pureName } = parsePureNameAndRole(npcRaw || "萧承稷");
        avatarEl.innerHTML = buildMomentsAvatarHtml(pureName || "萧承稷", false, 36);
      }
    }

    senderEl.textContent = String(senderName || "太微宫传信").replace(/^[\uD800-\uDBFF][\uDC00-\uDFFF]\s*/, "");
    msgEl.textContent = cleanPureText(previewText).slice(0, 44);
    banner.dataset.jumpApp = jumpTarget.app || "chat";
    banner.dataset.jumpChatTab = jumpTarget.chatTab || "dm";
    banner.dataset.jumpNpc = jumpTarget.npc || "";
    banner.dataset.jumpMailId = jumpTarget.mailId || "";
    banner.classList.add("show");
    if (wechatBannerTimer) clearTimeout(wechatBannerTimer);
    wechatBannerTimer = setTimeout(() => banner.classList.remove("show"), 5200);
  }


  function addApiLog(entry) {
    const now = new Date(), pad = (n) => String(n).padStart(2, "0");
    state.apiLogs.unshift({
      id: Date.now() + Math.random(),
      time: `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`,
      source: entry.source || "通用请求",
      mode: entry.mode || (config.apiMode === "custom" ? `自定义 · ${config.apiModel || "默认"}` : "酒馆主 API"),
      status: entry.status || "success", duration: entry.duration || 0, detail: entry.detail || ""
    });
    if (state.apiLogs.length > 40) state.apiLogs.pop();
    renderApiLogs();
  }

  function showApiErrorBanner(sourceName, errMsg) {
    const errBar = targetDoc.getElementById("twApiErrorBanner"), errTxt = targetDoc.getElementById("twApiErrorText");
    if (errBar && errTxt) { errTxt.textContent = `⚠️ API 调用出错 [${sourceName}]：${errMsg}`; errBar.classList.add("show"); }
  }
  function hideApiErrorBanner() { targetDoc.getElementById("twApiErrorBanner")?.classList.remove("show"); }

  function renderApiLogs() {
    const box = targetDoc.getElementById("twApiLogList"), countBadge = targetDoc.getElementById("twApiLogCountBadge");
    if (countBadge) countBadge.textContent = `共 ${state.apiLogs.length} 条`;
    if (!box) return;
    if (!state.apiLogs.length) { box.innerHTML = `<div class="tw-empty-hint" style="padding:10px;">暂无 API 调用记录</div>`; return; }
    box.innerHTML = state.apiLogs.map(log => {
      const isErr = log.status === "error";
      return `<div class="tw-log-item ${isErr ? "err" : "ok"}"><div class="tw-log-top"><span><b>[${log.time}] ${log.source}</b> · ${log.mode}</span><span class="tw-log-tag ${isErr ? "err" : "ok"}">${isErr ? "失败" : "成功"} · ${log.duration}ms</span></div><div class="tw-log-detail">${log.detail}</div></div>`;
    }).join("");
  }

  function deduplicateTimelineInPlace() {
    if (!Array.isArray(state.plotSummary) || state.plotSummary.length <= 1) return;
    const cleaned = [], seenRoundIds = new Set();
    for (const item of state.plotSummary) {
      if (!item || !item.summary) continue;
      const rid = item.roundId || item.turnKey || "";
      if (rid && rid !== "legacy" && seenRoundIds.has(rid)) {
        const existIdx = cleaned.findIndex(x => (x.roundId || x.turnKey) === rid);
        if (existIdx >= 0) cleaned[existIdx] = item;
        continue;
      }
      const prev = cleaned[cleaned.length - 1];
      if (prev && prev.time === item.time && prev.location === item.location && prev.summary.slice(0, 14) === item.summary.slice(0, 14)) {
        cleaned[cleaned.length - 1] = item;
        continue;
      }
      if (rid) seenRoundIds.add(rid);
      cleaned.push(item);
    }
    state.plotSummary = cleaned;
  }
  const saveTimeline = () => saveCurrentChatSessionData(false);

  if (state.userName && state.userName !== config.lastKnownUserName) {
    config.lastKnownUserName = state.userName;
    saveConfig();
  }

  const BRANCH_NPC_POOLS = {
    folk_city: [
      { id: "柳三娘", name: "柳三娘", display: "柳三娘（商行掌柜）", title: "商行掌柜", seal: "锦绣百味", keywords: ["柳三娘", "百味斋", "锦绣阁"], personality: "东市锦绣阁与百味斋大掌柜，四海商行下属，干脆利落、热情爽快，擅长点心与衣裙首饰，常与民女或坊间往来。" },
      { id: "白芷", name: "白芷", display: "白芷（坐堂女医）", title: "坐堂女医", seal: "济世白芷", keywords: ["白芷", "济世堂"], personality: "18岁西城延寿坊济世堂坐堂女医，温言酌记名弟子，聪明机灵、说话直接、胆子大。" },
      { id: "沈星河", name: "沈星河", display: "沈星河（太学生）", title: "太学生", seal: "兰亭星河", keywords: ["沈星河", "兰亭书局"], personality: "21岁国子监太学生、兰亭书局少东家（沈砚远房堂弟），正直傲骨、痛恨世家兼并，只当萧承稷是冷脸贵公子萧四郎。" },
      { id: "钟离弦", name: "钟离弦", display: "钟离弦（第一琴师）", title: "第一琴师", seal: "春水琴音", keywords: ["钟离弦", "春水舫"], personality: "29岁长安第一琴师、曲江春水舫常驻乐师，冷淡清高、不巴结权贵，唯遇知音方抚琴。" },
      { id: "燕十三", name: "燕十三", display: "燕十三（漕帮总舵主）", title: "漕帮总舵主", seal: "渭水漕印", keywords: ["燕十三", "漕帮", "广运潭"], personality: "33岁渭水漕帮总舵主，粗犷细心、重江湖义气，替萧承稷与谢无咎看守水路码头。" },
      { id: "秦老四", name: "秦老四", display: "秦老四（黑市头目）", title: "黑市头目", seal: "鬼市铜牌", keywords: ["秦老四", "白发鬼", "鬼市"], personality: "52岁西市地下黑市负责人，眼光毒辣，替谢无咎与便装萧承稷搜罗孤本舆图与稀罕物。" },
      { id: "穆罕", name: "穆罕", display: "穆罕（波斯胡商）", title: "波斯胡商", seal: "丝路商印", keywords: ["穆罕", "穆大胡子", "宝玉行"], personality: "40岁西市波斯宝玉行大老板，热情豪爽，手握西域良马与奇珍宝石货源。" },
      { id: "慧觉大师", name: "慧觉大师", display: "慧觉大师（佛寺主持）", title: "佛寺主持", seal: "慈恩慧觉", keywords: ["慧觉大师", "大慈恩寺"], personality: "68岁城南大慈恩寺主持，慈悲通透，早年曾接济冷院中的少年萧承稷。" },
      { id: "崔明远", name: "崔明远", display: "崔明远（校书郎）", title: "校书郎", seal: "清河明远", keywords: ["崔明远", "探花"], personality: "23岁清河崔氏嫡长孙、新科探花、秘书省校书郎，表面温和有礼，实则极重世家门第。" }
    ],
    wife: [
      { id: "苍狼", name: "苍狼", display: "苍狼（贴身护卫）", title: "浮玉山庄·护卫统领", seal: "王帐苍狼", keywords: ["苍狼", "阿史那·苍", "阿史那苍"], personality: "本名阿史那·苍，铁勒王帐第一勇士，沉默寡言、武艺高强，对少汗赫连城忠心耿耿。" },

      { id: "苍狼", name: "苍狼", display: "苍狼（贴身护卫）", title: "浮玉山庄·护卫统领", seal: "王帐苍狼", keywords: ["苍狼", "阿史那·苍", "阿史那苍"], personality: "本名阿史那·苍，铁勒王帐第一勇士，日常扮作浮玉山庄哑巴马夫，沉默寡言、武艺高强，对少汗赫连城与夫人死心塌地。" },
      { id: "晚晴", name: "晚晴", display: "晚晴（陪嫁丫鬟）", title: "浮玉山庄·陪嫁丫鬟", seal: "晚晴私记", keywords: ["晚晴"], personality: "女主贴身陪嫁丫鬟，活泼机灵、心直口快、唯女主是从，日常陪女主料理浮玉山庄内院并帮忙打掩护。" },
      { id: "胡老六", name: "胡老六", display: "胡老六（山庄大管家）", title: "浮玉山庄·大管家", seal: "浮玉商印", keywords: ["胡老六"], personality: "浮玉山庄大管家，实为铁勒驻长安二十年老暗桩，精明圆滑、八面玲珑，熟知京城权贵规矩与城外密道，对主母极为恭敬周到。" },
      { id: "拓跋燕", name: "拓跋燕", display: "拓跋燕（互市副使）", title: "铁勒使团·副使", seal: "拓跋鞭印", keywords: ["拓跋燕"], personality: "铁勒右贤王之女、北境互市使团副使，明艳泼辣、骄横善妒，自幼痴恋赫连城并以未来可汗妃自居，常在山庄或宫宴上找女主麻烦。" },
      { id: "赫连枭", name: "赫连枭", display: "赫连枭（铁勒大王子）", title: "铁勒汗国·大王子", seal: "北境主战", keywords: ["赫连枭", "大王子"], personality: "赫连城异母长兄，暴戾贪婪、有勇无谋，嫉恨赫连城掌权，暗中勾结大景旧党企图抓捕女主或刺杀赫连城。" }
    ]

  };

  function detectActiveStoryBranchAndWorldbook() {
    const recentMsgs = getRawChatList(10);
    const rawRecentFull = recentMsgs.map(m => m.raw || "").join("\n");
    const chatText = recentMsgs.map(m => stripMetaAndStatusTags(m.raw || "")).join("\n") + "\n" + (state.location || "") + "\n" + (state.userIdentity || "");
    const uId = String(state.userIdentity || "");

    const isOtherRouteLocked = /破镜重圆|罪奴|阶下囚|死囚|重犯|伴驾|宫女|女官|才人|美人|婕妤|充仪|修仪|昭仪|丽嫔|德妃|淑妃|贤妃|贵妃|皇后|选侍|宝林|后妃|嫔妃|舞姬|清倌|乐籍|民女/.test(uId);

    // 1. 敌妻线（浮玉山庄协议成婚）
    const isWifeRoute = !isOtherRouteLocked && (/敌妻|外使之妻|洛夫人|少汗夫人|互市使夫人|外妇/.test(uId) || /(浮玉山庄.*夫人|协议成婚|少汗夫人|洛夫人|主母.*浮玉山庄)/.test(chatText));

    // 2. 民间线/舞姬
    const isDancerRoute = !isWifeRoute && (/(清倌|听雨楼.*舞|平康坊.*舞姬|萧四爷|包场点舞|脱籍文书|乐籍)/.test(chatText) || /舞姬|清倌|乐籍/.test(uId));

    // 3. 破镜重圆线
    const isReunionRoute = !isWifeRoute && !isDancerRoute && (/破镜重圆|罪奴|阶下囚|死囚|重犯/.test(uId) || /(大理寺北狱|诏狱|重犯牢房|前朝旧案余孽|潜逃多年|政敌指使|设局构陷|铁链加身|罪奴.*伺候|提调入太微宫)/.test(chatText));

    // 4. 民间线/民女
    const isFolkGirlRoute = !isWifeRoute && !isDancerRoute && !isReunionRoute && (/(西厢房|落魄兄弟|独门小院|叩门求助|养伤.*烧火|养伤.*劈柴|化名.*萧四郎)/.test(chatText) || /民女/.test(uId));

    // 5. 后宫线
    const isHaremRoute = !isWifeRoute && !isDancerRoute && !isReunionRoute && !isFolkGirlRoute && (/(芳林殿|书筠|阿禾|晨昏定省|协理六宫)/.test(chatText) || /(才人|美人|婕妤|充仪|修仪|昭仪|丽嫔|德妃|淑妃|贤妃|贵妃|皇后|选侍|宝林|后妃|嫔妃)/.test(uId));

    // 6. 宫女线
    const isMaidRoute = !isWifeRoute && !isDancerRoute && !isReunionRoute && !isFolkGirlRoute && !isHaremRoute && (/(御前宫女|甘露殿.*当差|放还文书|宫籍|研墨奉茶)/.test(chatText) || /宫女|女官|婢/.test(uId));

    // 7. 穿越线与实时宫内/宫外场域判断（统一使用 chatText，绝不报未定义错误！）
    const isTransmigrationRoute = /(<穿越面板>|<系统横幅>|<系统语音>|<系统好感>|危机数值|本体占有欲|身穿|现代人)/.test(rawRecentFull) || /穿越|黑户|异魂/.test(uId);
    const locAndIdStr = `${uId} ${state.location || ""} ${chatText.slice(-400)}`;
    const isCurrentlyInFolk = (isFolkGirlRoute || isDancerRoute || /民女|百姓|黑户|白身|掌柜|医女|画师|游方|西市|东市|平康坊|听雨楼|醉仙楼|延寿坊|崇仁坊|曲江|终南山|忘机观|小院|坊间|宫外|荒郊/.test(locAndIdStr)) && !/太微宫|甘露殿|宣政殿|延英殿|芳林殿|承香殿|玉照宫|淑景殿|凝华殿|掖庭/.test(state.location || "");




    let dynamicWbNpcsText = "";
    const dynamicExtractedNpcs = [];
    try {
      const th = targetWin.TavernHelper || window.TavernHelper;
      const stCtx = targetWin.SillyTavern?.getContext?.() || window.SillyTavern?.getContext?.();
      let entries = [];
      if (stCtx?.worldInfo && Array.isArray(stCtx.worldInfo)) {
        entries = stCtx.worldInfo;
      } else if (th && typeof th.getWorldbook === "function") {
        const wbNames = th.getCharWorldbookNames?.("current") || {};
        const primaryWb = wbNames.primary || (Array.isArray(wbNames.additional) ? wbNames.additional[0] : "");
        if (primaryWb) {
          const wbData = th.getWorldbook(primaryWb);
          if (Array.isArray(wbData)) entries = wbData;
          else if (wbData?.entries) entries = Object.values(wbData.entries);
        }
      }

      const activeBlueContents = [];
      entries.forEach(ent => {
        if (!ent || ent.disable || ent.enabled === false) return;
        const content = String(ent.content || "");
        if (!content) return;
        const keys = Array.isArray(ent.key) ? ent.key : (typeof ent.key === "string" ? ent.key.split(",") : []);
        const isKeyTriggered = keys.some(k => k && String(k).trim() && chatText.includes(String(k).trim()));

        if (isKeyTriggered) {
          activeBlueContents.push(content);
          const npcMatches = content.matchAll(/姓名[:：]\s*["']?([^\n"']+?)["']?\s*\n+(?:[^\n]*\n){0,2}?\s*身份[:：]\s*["']?([^\n"']+?)["']?(?:\n|$)/g);
          for (const m of npcMatches) {
            const rawN = m[1].replace(/（.*?）|\(.*?\)/g, "").trim();
            const rawRole = m[2].split(/[·，,（(]/)[0].trim().slice(0, 8);
            if (rawN && rawN.length <= 5 && !NPC_ROLE_LOOKUP[rawN]) {
              NPC_ROLE_LOOKUP[rawN] = rawRole || "剧情人物";
              dynamicExtractedNpcs.push({ id: rawN, name: rawN, display: `${rawN}（${rawRole}）`, title: rawRole, keywords: [rawN], personality: `世界书蓝灯触发人物：${rawN}（${m[2]}）`, inCurrentPlot: true, isDynamic: true });
            }
          }
        }
      });
      if (activeBlueContents.length) {
        dynamicWbNpcsText = `\n【当前已触发的蓝灯分线世界书补充设定】：\n${activeBlueContents.join("\n").slice(0, 1400)}`;
      }
    } catch (e) {}

    return {
      isWifeRoute, isFolkGirlRoute, isDancerRoute, isReunionRoute, isHaremRoute, isMaidRoute, isTransmigrationRoute,
      isFolkRoute: isFolkGirlRoute || isDancerRoute || isCurrentlyInFolk,
      dynamicWbNpcsText, dynamicExtractedNpcs
    };
  }



      function getWorldAddressRules() {
    const uName = state.userName || detectCurrentUserName();
    const userSection = `一、当前女主叫：${uName}（直接写名字，严禁加【】方括号）。`;
    const { isWifeRoute, isFolkGirlRoute, isDancerRoute, isReunionRoute, isHaremRoute, isMaidRoute, dynamicWbNpcsText } = detectActiveStoryBranchAndWorldbook();

    // 不再用死板的预设身份覆盖剧情，强制所有模块（信件/私聊/点歌/朋友圈）100%读取正剧实际剧情！
    const branchRosterBlock = `\n6. 【🔥剧情绝对优先最高准则（严禁乱套预设身份）】：
   - ${uName} 当前的真实处境、身份以及与各个人物的关系，**必须 100% 严格依据上方提供的【最新正剧剧情】来读取和推演**！
   - 严禁脱离正剧剧情去套用其他分支的设定`;




    const allNpcRoster = `
【五、全员NPC名录与显示格式最高铁律】：
⚠️ 显示格式死命令：仅在【选人列表、群聊/朋友圈头衔栏、信件寄件人栏】显示职位（萧承稷的职位一律为「圣上」）；而在【小剧场正文、奏折朱批反应、书信正文、聊天台词、故事摘要】等一切文章叙述中，提及任何人物【只准写纯姓名（如萧承稷、沈砚、霍惊弦）】，严禁在文章人名后加（圣上）、（中书侍郎）等职业括号！方括号 [...] 仅供后台参考，严禁写出！
1. 【帝王皇室】：萧承稷（圣上）[男·居甘露殿，民间线化名萧四郎/萧四爷]、萧承泽（端王）[男·七弟]、萧承瑞（恭亲王）[男·长兄]、萧承礼（废庶人）[男·囚宗正寺]。
2. 【萧承稷生死挚友与前朝重臣】：沈砚（中书侍郎）、陆靖（镇国大将军）、谢无咎（皇商）、霍惊弦（定远侯世子）、温言酌（太医署院判）、卫凛（羽林中郎将）、裴玄度（大理寺卿）、谢崇道（尚书右仆射兼国子监祭酒，皇后之父/当朝国丈，表面温润谦和实则老谋深算以退为进）、崔玄礼（门下侍中）、卢承宗（吏部尚书）、赵度（户部尚书）、柳宗元（刑部尚书）、温庭筠（翰林学士）、魏征（御史大夫）、秦武（左金吾卫大将军）、顾长风（朔方节度使）、侯君集（幽州节度使）。
3. 【宫外长安民间与外邦NPC】：赫连城（洛城）[男·表面为北境互市使/豪商洛城，实为铁勒少汗狼主赫连城，萧承稷宿敌]、顾清商（听雨楼花魁）[女·平康坊老板娘兼皇城司暗探]、柳三娘（商行掌柜）[女·东市锦绣阁与百味斋大掌柜]、洛青衣（酒肆老板娘）[女·西市胡月酒肆老板娘]、白芷（坐堂女医）[女·延寿坊济世堂女医，温言酌弟子]、沈星河（太学生）[男·崇仁坊兰亭书局少东家，沈砚堂弟]、钟离弦（第一琴师）[男·曲江春水舫乐师]、崔明远（校书郎）[男·清河崔氏探花郎]、燕十三（漕帮总舵主）[男·广运潭码头大当家]、秦老四（黑市头目）[男·西市地下鬼市负责人]、阿古拉（铁勒质子）[男·鸿胪寺三王子]、穆罕（波斯胡商）[男·西市宝玉行大老板]、慧觉大师（佛寺主持）[男·大慈恩寺高僧]。
4. 【中宫皇后与东西六宫妃嫔】：谢知微（皇后）[女·居立政殿，太傅谢玄嫡孙女，与萧承稷青梅竹马；表面温厚宽仁、以养病分权淑德二妃，实则城府极深、腹黑偏执，极擅借刀杀人与捧杀]、崔清漪（淑妃）[女·居淑景殿]、秦昭华（德妃）[女·居承香殿]、卢婉兮（修仪）[女·居凝华殿]、苏枕月（丽嫔）[女·居玉照宫]、柳如絮（婕妤）[女·居听竹轩]、伽罗湮（美人）[女·居落星阁]、郑芷兰（美人）[女·居流霞阁]、周妙音（才人）[女·居揽月阁]、韩怜儿（宝林）[女·居秋水居]、沈青禾（选侍）[女·居翠微居]。


5. 【内廷宫人（均自称奴婢）】：赵怀安（内侍总管）[男·太监]、小禄子（御前内侍）[男·太监]、小顺子（传事太监）[男]、福全（掌灯太监）[男]、岁寒（掌事宫女）[女·甘露殿]、惊蛰（奉茶宫女）[女·甘露殿]、宋姑姑（掌书女官）[女·秘阁]、苏云娘（尚食女官）[女·尚食局]、沈碧螺（司衣女官）[女·尚衣局]、林清河（御前太医）[男·尚药局]、魏长顺（造办管事）[男·太监]、冯保（守库太监）[男·大盈库]、韩烈（御马监副使）[男·飞龙厩]、莫姑姑（掌罚女官）[女·暴室]、锦书（掌事宫女）[女]、钱三禄（首领太监）[男]、翡翠（贴身宫女）[女]、素心（贴身宫女）[女]、红袖（贴身宫女）[女]、丹橘（掌事宫女）[女]、王大宝（首领太监）[男]、迎春（贴身宫女）[女]、听雪（贴身宫女）[女]、杏儿（粗使宫女）[女]、小桂子（洒扫太监）[男]。（⚠️书筠、阿禾仅在女主为后妃身份时可用）。${branchRosterBlock}${dynamicWbNpcsText}`;

    return `\n【大景王朝世界观与人设最高铁律】：\n${userSection}\n二、萧承稷在宫廷线自称“朕”，在民间线（化名萧四郎/萧四爷未亮明身份期）及私下对熟人称“我”，严禁自称“孤”或“本王”！\n三、尊称萧承稷为“圣上/陛下/圣人”，后妃称“娘娘/某娘子”自称“妾/妾身”，宫人自称“奴婢”，年长女官称“姑姑”。\n四、严禁AI代替（${uName}）说话！${allNpcRoster}`;
  }

  function enforceAddressingRules(text) {
    if (!text) return "";
    const uName = state.userName || detectCurrentUserName();
    let res = String(text);
    res = res
      .replace(/【\s*(玩家|女主|user)\s*】/gi, uName)
      .replace(/玩家|女主/g, uName)
      .replace(/(?<!["'\w])user(?!["'\w])/gi, uName);
    if (config.lastKnownUserName && config.lastKnownUserName !== uName) {
      res = res.split(config.lastKnownUserName).join(uName);
    }
    if (uName !== "{{user}}") res = res.replace(/{{user}}/g, uName);
    if (uName) res = res.replace(new RegExp(`【\\s*(${escapeRegExp(uName)})\\s*】`, "g"), "$1");
    res = res.replace(/(?<![\u4e00-\u9fa5])孤(?![立身本女单高儿寡零魂芳傲岛负月灯木掌臣])/g, "朕");
    res = res
      .replace(/萧承稷（皇帝）/g, "萧承稷（圣上）")
      .replace(/萧承稷\(皇帝\)/g, "萧承稷（圣上）")
      .replace(/（大景天子）/g, "（圣上）")
      .replace(/甘露殿\s*·\s*皇帝/g, "甘露殿 · 圣上")
      .replace(/小主/g, "娘子").replace(/臣妾/g, "妾身").replace(/万岁爷/g, "圣上").replace(/皇上/g, "圣上")
      .replace(/老奴|奴才/g, "奴婢").replace(/嬷嬷/g, "姑姑").replace(/([崔卢沈陆赵柳温秦顾侯魏裴])大人/g, "$1公")
      .replace(/养心殿|乾清宫/g, "甘露殿").replace(/御书房/g, "延英殿").replace(/坤宁宫|凤仪宫|椒房殿/g, "立政殿")
      .replace(/翊坤宫|景仁宫|钟粹宫/g, "淑景殿").replace(/永寿宫|咸福宫/g, "承香殿").replace(/储秀宫|承乾宫/g, "凝华殿")
      .replace(/延禧宫|启祥宫/g, "玉照宫").replace(/慎刑司/g, "暴室").replace(/敬事房/g, "内侍监");
    return res;
  }

  function ensureUserNameInSummary(rawText) {
    let txt = enforceAddressingRules(rawText).trim();
    if (!txt) return "";
    const uName = state.userName || detectCurrentUserName();
    if (txt.includes(uName)) return txt;
    if (/^(她|少女|女子|新晋后妃|新晋嫔妃)/.test(txt)) return txt.replace(/^(她|少女|女子|新晋后妃|新晋嫔妃)/, uName);
    if (txt.includes("她")) return txt.replace("她", uName);
    if (/^(初入|入宫|在|于|前往|来到|居于|身处|偶遇|奉旨|蒙|获|被|因|与|随|听闻|收到|面对)/.test(txt)) return `${uName}${txt}`;
    return `${uName}：${txt}`;
  }

    // 自动剥离正文/文章/回复中的「人名（职业/位分）」括号，仅保留纯姓名
  function stripProseRoleBrackets(str) {
    if (!str) return "";
    let s = String(str);
    Object.keys(NPC_ROLE_LOOKUP || {}).forEach(pureName => {
      s = s.replace(new RegExp(`${pureName}\\s*[（(][^）)\\n]{1,12}[）)]`, "g"), pureName);
    });
    return s;
  }

    const cleanPureText = (raw) => stripProseRoleBrackets(enforceAddressingRules(
    String(raw || "")
      .replace(/<[^>]+>/g, "")
      .replace(/[`*#~|]/g, "")
      // 先用占位符保护 @名字 后面的空格不被吞掉
      .replace(/(@[\u4e00-\u9fa5]{1,5})[ \t]+/g, "$1\u00A0")
      .replace(/([\u4e00-\u9fa5，。！？；：、“”‘’（）《》【】…—])[ \t]+([\u4e00-\u9fa5，。！？；：、“”‘’（）《》【】…—])/g, "$1$2")
      .replace(/([\u4e00-\u9fa5，。！？；：、“”‘’（）《》【】…—])[ \t]+([\u4e00-\u9fa5，。！？；：、“”‘’（）《》【】…—])/g, "$1$2")
      .replace(/\u00A0/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim()
  ));




  function stripMetaAndStatusTags(raw) {
    if (!raw) return "";
    return String(raw)
      .replace(/<thinking>[\s\S]*?<\/thinking>/gi, "")
      .replace(/<xiao_chengji_cot>[\s\S]*?<\/xiao_chengji_cot>/gi, "")
      .replace(/<穿越面板>[\s\S]*?<\/穿越面板>/gi, "")
      .replace(/<(系统横幅|系统语音)>[\s\S]*?<\/\1>/gi, "")
      .replace(/<(角色名|时间|地点|天气|穿着|姿势|心情|心理活动|好感度数值|user身份|预留字段1|宫内见闻|帝王日记|待办1|待办2|预留字段2|宫外见闻)>[\s\S]*?<\/\1>/gi, "")
      .replace(/```[\s\S]*?```/g, "").replace(/<[^>]+>/g, "").replace(/\n{3,}/g, "\n\n").trim();
  }

  const styleEl = targetDoc.createElement("style");
  styleEl.id = "tw-floating-style";
  styleEl.textContent = `
    @import url("https://fontsapi.zeoseven.com/72/main/result.css");
    #tw-floating-root { --bg-paper:#f3ead8;--bg-card:rgba(251,246,234,0.92); --bg-nav:#e5d6bc; --bg-sub:rgba(226,211,183,0.62); --border-outer:#8c6239; --border-inner:#c4a472; --border-soft:#cbb58d; --head-grad:linear-gradient(135deg,#5e1d18 0%,#7d2922 55%,#511814 100%); --fab-grad:linear-gradient(145deg,#7a241d 0%,#4a120e 100%); --text-main:#2b2018; --text-sub:#6e5a49; --accent:#852922; --accent-strong:#591611; --gold:#b88a3e; --head-text:#f7ead0; --paper-vignette:inset 0 0 48px rgba(110,78,40,0.2); font-family:"STKaiti","Kaiti SC","Noto Serif SC","Songti SC","Microsoft YaHei",serif; color:var(--text-main); z-index:2147483647; }
    #tw-floating-root[data-theme="white"] { --bg-paper:#ffffff; --bg-card:rgba(250,250,252,0.92); --bg-nav:#f2f3f6; --bg-sub:rgba(242,244,248,0.75); --border-outer:#646c78; --border-inner:#c2c7d0; --border-soft:#dcdfe6; --head-grad:linear-gradient(135deg,#2c323b 0%,#404854 55%,#232830 100%); --fab-grad:linear-gradient(145deg,#3c4452 0%,#1e232b 100%); --text-main:#1d2129; --text-sub:#606875; --accent:#39424e; --accent-strong:#14181f; --gold:#9c8050; --head-text:#ffffff; --paper-vignette:inset 0 0 36px rgba(0,0,0,0.04); }
    #tw-floating-root[data-theme="celadon"] { --bg-paper:#e6efe9; --bg-card:rgba(244,250,247,0.92); --bg-nav:#cfdfd8; --bg-sub:rgba(205,223,215,0.68); --border-outer:#466e62; --border-inner:#86aba0; --border-soft:#a9c4bc; --head-grad:linear-gradient(135deg,#22423a 0%,#355e53 55%,#1d3831 100%); --fab-grad:linear-gradient(145deg,#355e53 0%,#1b362f 100%); --text-main:#1b2b27; --text-sub:#526e66; --accent:#2c594e; --accent-strong:#173830; --gold:#527d70; --head-text:#ebf5f1; --paper-vignette:inset 0 0 48px rgba(45,85,73,0.16); }
    #tw-floating-root[data-theme="obsidian"] { --bg-paper:#1e1b18; --bg-card:rgba(40,35,30,0.92); --bg-nav:#27221d; --bg-sub:rgba(53,46,39,0.75); --border-outer:#b88d44; --border-inner:#6e552b; --border-soft:#4d4134; --head-grad:linear-gradient(135deg,#120f0d 0%,#2b221a 55%,#14110e 100%); --fab-grad:linear-gradient(145deg,#382c20 0%,#14110e 100%); --text-main:#e6dac6; --text-sub:#a3927b; --accent:#d4a857; --accent-strong:#f0c97d; --gold:#c79a4b; --head-text:#f5dfb3; --paper-vignette:inset 0 0 55px rgba(0,0,0,0.55); }
    #tw-floating-root[data-theme="rouge"] { --bg-paper:#f7e8ea; --bg-card:rgba(254,246,247,0.92); --bg-nav:#edd1d6; --bg-sub:rgba(237,209,214,0.68); --border-outer:#9c515d; --border-inner:#cfa0a8; --border-soft:#dab3b9; --head-grad:linear-gradient(135deg,#6b2532 0%,#913948 55%,#591d28 100%); --fab-grad:linear-gradient(145deg,#993948 0%,#571b25 100%); --text-main:#361e22; --text-sub:#7d565d; --accent:#8f3342; --accent-strong:#631c28; --gold:#a85865; --head-text:#fff0f2; --paper-vignette:inset 0 0 48px rgba(135,60,75,0.16); }
    #tw-floating-root[data-theme="palace"] { --bg-paper:rgba(255, 250, 243, 0.85); --bg-card:rgba(255, 255, 255, 0.78); --bg-nav:rgba(250, 239, 222, 0.75); --bg-sub:rgba(247, 236, 218, 0.65); --border-outer:rgba(205, 162, 90, 0.85); --border-inner:rgba(255, 255, 255, 0.88); --border-soft:rgba(212, 175, 112, 0.42); --head-grad:linear-gradient(135deg, rgba(168, 52, 46, 0.88) 0%, rgba(201, 134, 68, 0.82) 52%, rgba(148, 42, 38, 0.88) 100%); --fab-grad:linear-gradient(145deg, rgba(182, 58, 50, 0.9) 0%, rgba(138, 38, 32, 0.92) 100%); --text-main:#332018; --text-sub:#785c49; --accent:#9e2f28; --accent-strong:#6e1813; --gold:#c99846; --head-text:#fffaf0; --paper-vignette:inset 0 0 38px rgba(255, 255, 255, 0.65); }
    #tw-floating-root[data-theme="newspaper"] { --bg-paper:#ece5d5; --bg-card:rgba(244,239,228,0.92); --bg-nav:#dfd6c3; --bg-sub:rgba(228,220,203,0.75); --border-outer:#221e1a; --border-inner:#524a40; --border-soft:#8c8273; --head-grad:linear-gradient(180deg, #1f1b18 0%, #2e2924 100%); --fab-grad:linear-gradient(145deg, #2b2622 0%, #14110f 100%); --text-main:#1a1715; --text-sub:#575047; --accent:#8f241e; --accent-strong:#14110f; --gold:#7a6a53; --head-text:#f4efe4; --paper-vignette:inset 0 0 40px rgba(40, 32, 22, 0.14); font-family:"Songti SC","Noto Serif SC","SimSun","STSong",serif; }
    #tw-floating-root * { box-sizing:border-box; }
    #tw-floating-root .tw-fab-calligraphy { font-family:"Zhi Mang Xing",cursive,serif !important; font-weight:normal !important; }
    #tw-floating-root.tw-chat-inactive { display:none !important; }
    @keyframes twPulseTyping { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
    @keyframes twBubblePop { from { opacity:0; transform:translateY(5px); } to { opacity:1; transform:translateY(0); } }
    @keyframes twSpinCw { to { transform:rotate(360deg); } }
    @keyframes twSpinCcw { to { transform:rotate(-360deg); } }
    @keyframes twPulseGlow { 0%,100% { transform:scale(1); opacity:.85; filter:drop-shadow(0 0 6px rgba(245,214,123,.45)); } 50% { transform:scale(1.06); opacity:1; filter:drop-shadow(0 0 14px rgba(255,232,158,.95)); } }
    @keyframes twMomHighlightFlash { 0%,100% { box-shadow:none; } 30%,70% { box-shadow:0 0 0 2.5px var(--accent), 0 0 16px rgba(133,41,34,0.45); background:rgba(184,138,62,0.16); } }
    .tw-mom-highlight-flash { animation:twMomHighlightFlash 1.8s ease-in-out; }
    .tw-fab-ball { position:fixed !important; top:calc(50vh - 27px); right:14px !important; left:auto !important; bottom:auto !important; width:54px; height:54px; background:transparent !important; border:none !important; border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer; user-select:none; touch-action:none; z-index:2147483645; box-shadow:none !important; overflow:visible !important; transition:transform .25s ease, opacity .18s ease; }
    .tw-fab-ball:hover { transform:scale(1.06) !important; }
    .tw-fab-ball.tw-fab-hidden-when-open { display:none !important; opacity:0 !important; pointer-events:none !important; }
    .tw-fab-dot { display:none; position:absolute; top:0px; right:0px; z-index:6; width:9px; height:9px; border-radius:50%; background:#e6392e; border:1.5px solid #fff8eb; box-shadow:0 0 8px rgba(230,57,46,0.85); }
    .tw-fab-ball.tw-fab-glow-active .tw-fab-dot { display:block; }
    .tw-wechat-banner { position:fixed; top:16px; left:50%; transform:translateX(-50%) translateY(-130%); width:360px; max-width:92vw; background:rgba(32, 35, 42, 0.94); color:#fff; backdrop-filter:blur(12px); border:1px solid rgba(212, 168, 87, 0.65); border-radius:12px; padding:10px 13px; display:flex; align-items:center; gap:10px; z-index:2147483647; box-shadow:0 10px 28px rgba(0,0,0,0.45); cursor:pointer; transition:transform .32s cubic-bezier(0.22, 1, 0.36, 1), opacity .28s ease; opacity:0; pointer-events:none; }
    .tw-wechat-banner.show { transform:translateX(-50%) translateY(0); opacity:1; pointer-events:auto; }
    .tw-wechat-avatar { width:36px; height:36px; border-radius:8px; background:linear-gradient(135deg,#852922,#b88a3e); color:#fff8eb; font-weight:bold; font-size:15px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
    .tw-wechat-body { flex:1; overflow:hidden; }
    .tw-wechat-top { display:flex; justify-content:space-between; align-items:center; font-size:12px; font-weight:bold; color:#f7ead0; margin-bottom:2px; }
    .tw-wechat-tag { font-size:10px; color:#5cdbd3; font-weight:normal; }
    .tw-wechat-preview { font-size:11.5px; color:#dcdcdc; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .tw-module-toast { position:fixed; top:68px; left:50%; transform:translateX(-50%) translateY(-20px); background:var(--head-grad); color:var(--head-text); border:1.5px solid var(--gold); padding:6px 16px; border-radius:20px; font-size:12px; font-weight:bold; letter-spacing:1px; box-shadow:0 6px 20px rgba(0,0,0,0.38); z-index:2147483647; opacity:0; pointer-events:none; transition:all .25s ease; }
    .tw-module-toast.show { transform:translateX(-50%) translateY(0); opacity:1; }
    .tw-modal-overlay { position:fixed; top:0; left:0; right:0; bottom:0; width:100vw; height:100vh; background:rgba(12,8,5,0.62); backdrop-filter:blur(3px); display:flex; align-items:center; justify-content:center; padding:10px; z-index:2147483646; opacity:1; transition:opacity .2s ease; }
    .tw-modal-overlay.tw-hidden { opacity:0; pointer-events:none; display:none !important; }

    .tw-panel { width:416px; max-width:95vw; height:760px; max-height:92vh; background-color:var(--bg-paper); background-image:repeating-linear-gradient(0deg,rgba(120,90,50,0.03) 0px,rgba(120,90,50,0.03) 1px,transparent 1px,transparent 5px),repeating-linear-gradient(90deg,rgba(120,90,50,0.025) 0px,rgba(120,90,50,0.025) 1px,transparent 1px,transparent 7px); border:4px solid var(--border-outer); outline:1.5px solid var(--gold); outline-offset:-7px; border-radius:34px; box-shadow:0 24px 65px rgba(5,2,1,0.82), inset 0 0 0 2px rgba(255,248,230,0.22), var(--paper-vignette); display:flex; flex-direction:column; overflow:hidden; position:relative; margin:auto; }
    .tw-panel.has-custom-wp { background-color:var(--bg-paper); background-image:none !important; }
    .tw-phone-wallpaper { position:absolute; inset:0; background-size:cover; background-position:center; background-repeat:no-repeat; z-index:0; pointer-events:none; transition:opacity .25s ease; }
    .tw-phone-wallpaper-mask { position:absolute; inset:0; background:rgba(18, 12, 8, 0.16); z-index:1; pointer-events:none; opacity:0; transition:opacity .25s ease; }
    .tw-panel.has-custom-wp .tw-phone-wallpaper-mask { opacity:1; }
    .tw-phone-statusbar { position:relative; z-index:5; padding:8px 18px 5px; background:var(--head-grad); color:var(--head-text); font-size:10.5px; display:flex; justify-content:space-between; align-items:center; letter-spacing:1px; border-bottom:1px solid rgba(255,240,200,0.22); }
    .tw-phone-notch { width:64px; height:5px; border-radius:4px; background:rgba(0,0,0,0.35); border:1px solid rgba(245,223,179,0.35); }
    .tw-app-header { position:relative; z-index:5; padding:8px 14px; background:var(--head-grad); color:var(--head-text); border-bottom:1.5px solid var(--border-outer); display:flex; justify-content:space-between; align-items:center; gap:6px; }
    .tw-app-header.home-mode { background:rgba(45, 22, 18, 0.55); backdrop-filter:blur(8px); border-bottom:1px solid rgba(245,223,179,0.28); }
    .tw-back-home-btn { padding:4px 9px; font-size:11.5px; font-weight:bold; color:var(--head-text); background:rgba(255,255,255,0.16); border:1px solid rgba(255,240,200,0.45); border-radius:14px; cursor:pointer; font-family:inherit; display:flex; align-items:center; gap:3px; }
    .tw-back-home-btn:hover { background:rgba(255,255,255,0.28); }
    .tw-head-title { font-size:14.5px; font-weight:bold; letter-spacing:1.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .tw-head-btns { display:flex; gap:5px; align-items:center; }
    .tw-mini-btn { padding:4px 8px; font-size:11px; color:var(--head-text); background:rgba(255,255,255,0.15); border:1px solid rgba(255,240,200,0.45); border-radius:12px; cursor:pointer; font-family:inherit; }
    .tw-mini-btn.api-btn { background:var(--border-outer); color:#fff8eb; font-weight:bold; border-color:#e8c987; }
    .tw-mini-btn:disabled { opacity:.55; cursor:wait; }
    .tw-manual-refresh-btn.disabled-gray, .tw-manual-refresh-btn:disabled { opacity:0.42 !important; filter:grayscale(100%) !important; cursor:not-allowed !important; pointer-events:none !important; }

    .tw-content { position:relative; z-index:4; flex:1; overflow-y:auto; padding:11px 12px 13px; font-size:12.5px; display:flex; flex-direction:column; }
    .tw-tab-page { display:none; flex-direction:column; flex:1; animation:twBubblePop .18s ease-out; }
    .tw-tab-page.active { display:flex; }
    @keyframes twTimeFloatGlow {
      0%, 100% { transform: translateY(0px); filter: drop-shadow(0 2px 8px rgba(212, 168, 87, 0.35)); }
      50% { transform: translateY(-2px); filter: drop-shadow(0 4px 14px rgba(245, 214, 123, 0.72)); }
    }
    @keyframes twStarTwinkle {
      0%, 100% { opacity: 0.55; transform: scale(0.92); }
      50% { opacity: 1; transform: scale(1.12); }
    }
    .tw-home-hero-card {
      background: transparent !important;
      backdrop-filter: none !important;
      border: none !important;
      box-shadow: none !important;
      padding: 18px 10px 14px !important;
      margin: 18px 0 22px !important;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: relative;
      user-select: none;
    }
    #tw-floating-root[data-theme="obsidian"] .tw-home-hero-card { background: transparent !important; }
    .tw-home-clock-ornament {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      width: 100%;
      animation: twTimeFloatGlow 4s ease-in-out infinite;
    }
    .tw-home-clock-wing {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: #d4a857;
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85), 0 0 8px rgba(255, 232, 163, 0.65);
      animation: twStarTwinkle 3s ease-in-out infinite;
    }
    .tw-home-clock-wing::before, .tw-home-clock-wing::after {
      content: "";
      display: inline-block;
      width: 22px;
      height: 1.5px;
      background: linear-gradient(90deg, transparent, #e8c987, transparent);
      box-shadow: 0 1px 3px rgba(0,0,0,0.6);
    }
    /* 核心时辰大字：双层高反差护眼描边，无论壁纸全白还是全黑都清晰锐利 */
    .tw-home-shichen {
      font-size: 22.5px !important;
      font-weight: 900 !important;
      letter-spacing: 3px !important;
      line-height: 1.4 !important;
      color: #381812;
      padding: 4px 14px;
      border-radius: 20px;
      background: radial-gradient(ellipse at center, rgba(255, 250, 240, 0.32) 0%, rgba(255, 250, 240, 0) 75%);
      text-shadow:
        -1.2px -1.2px 0 rgba(255, 252, 245, 0.96),
         1.2px -1.2px 0 rgba(255, 252, 245, 0.96),
        -1.2px  1.2px 0 rgba(255, 252, 245, 0.96),
         1.2px  1.2px 0 rgba(255, 252, 245, 0.96),
         0 2px 10px rgba(255, 248, 230, 0.95),
         0 4px 16px rgba(60, 30, 15, 0.35);
    }
    /* 当你在设置中选了「🤍 白字」或「乌金藏经」深色模式时，自动切换为鎏金浅色字 + 深墨立体黑边 */
    .tw-panel.wp-text-light .tw-home-shichen,
    #tw-floating-root[data-theme="obsidian"] .tw-panel:not(.wp-text-dark) .tw-home-shichen {
      color: #fff6dc !important;
      background: radial-gradient(ellipse at center, rgba(20, 14, 10, 0.36) 0%, rgba(20, 14, 10, 0) 75%);
      text-shadow:
        -1.2px -1.2px 0 rgba(25, 15, 10, 0.95),
         1.2px -1.2px 0 rgba(25, 15, 10, 0.95),
        -1.2px  1.2px 0 rgba(25, 15, 10, 0.95),
         1.2px  1.2px 0 rgba(25, 15, 10, 0.95),
         0 2px 10px rgba(0, 0, 0, 0.95),
         0 0 18px rgba(232, 201, 135, 0.75) !important;
    }
    .tw-home-clock-divider {
      width: 68%;
      height: 1.5px;
      margin-top: 6px;
      background: linear-gradient(90deg, transparent 0%, rgba(212, 168, 87, 0.85) 30%, #fff3c4 50%, rgba(212, 168, 87, 0.85) 70%, transparent 100%);
      box-shadow: 0 1px 6px rgba(0, 0, 0, 0.45), 0 0 10px rgba(245, 214, 123, 0.6);
      border-radius: 2px;
    }

    .tw-home-loc { font-size:11px; color:var(--text-sub); }
    .tw-home-mini-status { display:grid; grid-template-columns:1fr 1fr; gap:5px 8px; font-size:11.5px; line-height:1.45; }
    .tw-app-grid { display:grid; grid-template-columns:repeat(4, 1fr); gap:11px 6px; padding:2px; margin-bottom:auto; }
    .tw-app-item { position:relative; display:flex; flex-direction:column; align-items:center; text-align:center; cursor:pointer; user-select:none; transition:transform .16s ease; }
    .tw-app-item:hover { transform:translateY(-3px) scale(1.03); }
    .tw-app-item:active { transform:scale(0.95); }
    .tw-app-icon-wrap { position:relative; display:inline-flex; margin-bottom:4px; }
    .tw-app-icon-box { width:54px; height:54px; border-radius:14px; display:flex; align-items:center; justify-content:center; border:1.5px solid #e8c987; box-shadow:0 6px 14px rgba(0,0,0,0.28), inset 0 1px 2px rgba(255,255,255,0.35); position:relative; overflow:hidden; }
    .tw-app-icon-box::after { content:""; position:absolute; inset:3px; border:1px solid rgba(255,248,225,0.25); border-radius:10px; pointer-events:none; }
    .tw-app-badge { position:absolute; top:-5px; right:-6px; min-width:19px; height:19px; padding:0 5px; border-radius:10px; background:linear-gradient(135deg,#ff3b30,#c91c14); color:#fff; font-size:10px; font-weight:bold; display:flex; align-items:center; justify-content:center; border:1.5px solid #fff8eb; box-shadow:0 2px 6px rgba(0,0,0,0.45); z-index:4; pointer-events:none; font-family:sans-serif; }
    .tw-app-name { font-size:11.5px; font-weight:bold; color:var(--text-main); letter-spacing:0.5px; text-shadow:0 1px 3px rgba(255,255,255,0.85); line-height:1.2; transition:color .2s, text-shadow .2s; }
    .tw-app-sub { font-size:9px; color:var(--text-sub); margin-top:1px; transition:color .2s, text-shadow .2s; }
    .tw-panel.wp-text-dark .tw-app-name { color:#261710 !important; text-shadow:0 0 6px rgba(255,252,245,0.98), 0 1px 2px rgba(255,255,255,0.95) !important; }
    .tw-panel.wp-text-dark .tw-app-sub { color:#4a3325 !important; font-weight:bold; text-shadow:0 0 5px rgba(255,252,245,0.98), 0 1px 2px rgba(255,255,255,0.9) !important; }
    .tw-panel.wp-text-light .tw-app-name { color:#fff9ed !important; text-shadow:0 1px 4px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.82) !important; }
    .tw-panel.wp-text-light .tw-app-sub { color:#f0dec0 !important; text-shadow:0 1px 3px rgba(0,0,0,0.95) !important; }
    #tw-floating-root[data-theme="obsidian"] .tw-panel:not(.wp-text-dark) .tw-app-name { color:#f5dfb3; text-shadow:0 1px 4px rgba(0,0,0,0.9); }

    .tw-phone-dock { margin-top:10px; padding:8px 9px; background:rgba(251, 246, 234, 0.78); backdrop-filter:blur(12px); border:1.5px solid var(--border-outer); border-radius:20px; display:grid; grid-template-columns:repeat(4, 1fr); gap:6px; box-shadow:0 6px 18px rgba(0,0,0,0.18); }
    #tw-floating-root[data-theme="obsidian"] .tw-phone-dock { background:rgba(40, 35, 30, 0.82); }
    .tw-phone-dock .tw-app-icon-box { width:46px; height:46px; border-radius:12px; }
    .tw-phone-bottom-bar { position:relative; z-index:5; height:24px; background:var(--bg-nav); border-top:1px solid var(--border-soft); display:flex; align-items:center; justify-content:center; cursor:pointer; }
    .tw-phone-home-pill { width:108px; height:5px; border-radius:4px; background:var(--border-outer); opacity:0.75; transition:all .15s; }
    .tw-phone-bottom-bar:hover .tw-phone-home-pill { width:126px; opacity:1; background:var(--accent); }

    .tw-mail-item { background:var(--bg-sub); border:1px solid var(--border-soft); border-left:4px solid var(--border-outer); border-radius:8px; padding:9px 10px; margin-bottom:7px; cursor:pointer; transition:all .15s; position:relative; }
    .tw-mail-item.unread { border-left-color:var(--accent); background:var(--bg-card); box-shadow:0 3px 10px rgba(133,41,34,0.1); }
    .tw-mail-item:hover { transform:translateX(2px); border-color:var(--accent); }
    .tw-mail-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:3px; font-size:11px; }
    .tw-mail-title { font-size:13px; font-weight:bold; color:var(--accent-strong); margin-bottom:3px; }
    .tw-mail-preview { font-size:11.5px; color:var(--text-sub); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .tw-mail-paper { background:linear-gradient(180deg, #fbf4e4 0%, #f4e8ce 100%); border:1.5px solid #8c5a32; outline:1px dashed #c9a368; outline-offset:-5px; border-radius:9px; padding:13px 14px; color:#2b1d12; margin-bottom:9px; line-height:1.8; font-size:12.5px; position:relative; }
    #tw-floating-root[data-theme="obsidian"] .tw-mail-paper { background:linear-gradient(180deg, #2b241d 0%, #221c16 100%); color:#e8dcc8; border-color:#b88d44; }
    .tw-mail-seal { display:inline-block; padding:1px 7px; border:1.5px solid #a8201a; color:#a8201a; font-weight:bold; font-size:10px; border-radius:3px; transform:rotate(-3deg); float:right; }

    .tw-theater-scroll-card { background:linear-gradient(180deg, #fbf4e4 0%, #f4e8ce 50%, #efe0c0 100%); border:2px solid #8c5a32; outline:1px solid #c9a368; outline-offset:-6px; border-radius:10px; padding:15px 16px; color:#2b1d12; position:relative; box-shadow:inset 0 0 32px rgba(138, 96, 48, 0.2), 0 6px 16px rgba(0,0,0,0.1); max-height:390px; overflow-y:auto; }
    #tw-floating-root[data-theme="obsidian"] .tw-theater-scroll-card { background:linear-gradient(180deg, #2b241d 0%, #221c16 100%); color:#e8dcc8; border-color:#b88d44; outline-color:#6e552b; }
    .tw-theater-scroll-head { text-align:center; border-bottom:1.5px double #b88a3e; padding-bottom:8px; margin-bottom:10px; }
    .tw-theater-scroll-title { font-size:15px; font-weight:bold; color:#7d2019; letter-spacing:2px; margin-bottom:4px; }
    #tw-floating-root[data-theme="obsidian"] .tw-theater-scroll-title { color:#f0c97d; }
    .tw-theater-scroll-meta { display:flex; justify-content:center; gap:8px; font-size:10px; color:#785c49; }
    #tw-floating-root[data-theme="obsidian"] .tw-theater-scroll-meta { color:#a3927b; }
    .tw-theater-para { font-size:12.5px; line-height:1.88; margin:0 0 9px; text-indent:2em; text-align:justify; letter-spacing:0.4px; }
    .tw-theater-para.first-para { text-indent:0; }
    .tw-theater-dropcap { float:left; font-size:24px; font-weight:bold; line-height:1; padding:3px 6px; margin-right:6px; margin-top:2px; color:#fff8eb; background:#8f241e; border:1px solid #d4a857; border-radius:4px; font-family:"STKaiti","Kaiti SC",serif; }
    .tw-theater-quote { color:#7a1e18; font-weight:bold; }
    #tw-floating-root[data-theme="obsidian"] .tw-theater-quote { color:#f2c97d; }
    .tw-theater-scroll-foot { display:flex; justify-content:space-between; align-items:center; margin-top:12px; padding-top:8px; border-top:1px dashed rgba(140,90,50,0.4); font-size:10.5px; color:#785c49; }
    .tw-theater-stamp { padding:2px 8px; border:1.5px solid #a8201a; color:#a8201a; font-weight:bold; font-size:10px; border-radius:3px; letter-spacing:1.5px; transform:rotate(-4deg); background:rgba(168,32,26,0.06); }
    .tw-content:has(#tw-page-emperor.active) {
      background-image: linear-gradient(rgba(10, 6, 4, 0.14), rgba(10, 6, 4, 0.28)), url("${EMPEROR_BG_URL}") !important;
      background-size: cover !important;
      background-position: center !important;
    }
    .tw-content:has(#tw-page-emperor.active) #twApiStatusBar {
      background: rgba(20, 14, 10, 0.65) !important;
      color: #fff6d6 !important;
      border-color: rgba(255, 235, 190, 0.55) !important;
      backdrop-filter: blur(4px);
    }
    #tw-page-emperor {
      background-image: linear-gradient(rgba(10, 6, 4, 0.14), rgba(10, 6, 4, 0.28)), url("${EMPEROR_BG_URL}");
      background-size: cover;
      background-position: center;
      margin: -11px -12px -13px !important;
      padding: 14px 13px 18px !important;
      min-height: calc(100% + 24px) !important;
      border-radius: 0 !important;
    }
    #tw-page-emperor > .tw-box { background:rgba(20, 14, 10, 0.20) !important; backdrop-filter:blur(1.5px); border:1px solid rgba(255, 240, 200, 0.38) !important; }
    #tw-page-emperor .tw-sec-head, #tw-page-emperor .tw-label, #tw-page-emperor .tw-spy-tile-name, #tw-page-emperor .tw-spy-detail-header span { color:#ffffff !important; text-shadow:0 1px 4px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.8) !important; border-bottom-color:rgba(255,240,200,0.3) !important; }
    #tw-page-emperor .tw-spy-tile-sub, #tw-page-emperor .tw-empty-hint { color:#f5e6c8 !important; text-shadow:0 1px 3px rgba(0,0,0,0.95) !important; }
    #tw-page-emperor .tw-spy-tile { background:rgba(20, 14, 10, 0.32) !important; backdrop-filter:blur(2px); border:1.5px solid rgba(255, 235, 190, 0.5) !important; }
    #tw-page-emperor .tw-spy-seal-stamp { background:rgba(255, 245, 220, 0.18) !important; border:1.5px dashed #ffe8a3 !important; color:#ffffff !important; }
    #tw-page-emperor .tw-spy-entry-item { background:rgba(20, 14, 10, 0.45) !important; border:1px solid rgba(255, 240, 200, 0.35) !important; border-left:3.5px solid #ffe8a3 !important; color:#ffffff !important; text-shadow:0 1px 3px rgba(0,0,0,0.95) !important; }
    #tw-page-emperor .tw-spy-murmur-box { background:rgba(30, 18, 14, 0.52) !important; border:1.5px dashed #ffe8a3 !important; border-left:4px solid #ffe8a3 !important; color:#fff6d6 !important; text-shadow:0 1px 3px rgba(0,0,0,0.95) !important; }

    .tw-catch-modal { display:none; position:absolute; inset:0; background:rgba(15, 8, 6, 0.84); backdrop-filter:blur(5px); z-index:99; align-items:center; justify-content:center; padding:16px; }
    .tw-catch-modal.show { display:flex; }
    .tw-catch-card { width:100%; max-width:370px; background:var(--bg-paper); border:2px solid #9e241e; outline:1px solid var(--gold); outline-offset:-5px; border-radius:14px; padding:16px; box-shadow:0 16px 40px rgba(0,0,0,0.75); text-align:center; }
    .tw-catch-avatar-big { width:118px; height:118px; border-radius:18px; object-fit:cover; border:2.5px solid var(--gold); box-shadow:0 8px 22px rgba(158, 36, 30, 0.45); margin:0 auto 10px; display:block; }
    .tw-catch-title { font-size:15.5px; font-weight:bold; color:#9e241e; margin-bottom:8px; letter-spacing:1.5px; }
    .tw-catch-desc { font-size:12px; line-height:1.65; color:var(--text-main); margin-bottom:12px; text-align:left; background:var(--bg-sub); padding:9px 11px; border-radius:6px; border-left:3px solid #9e241e; max-height:320px; overflow-y:auto; white-space:pre-wrap; }

    .tw-tacit-q-card { background:var(--bg-sub); border:1px solid var(--border-soft); border-radius:8px; padding:9px 10px; margin-bottom:8px; }
    .tw-tacit-q-title { font-size:12.5px; font-weight:bold; color:var(--accent-strong); margin-bottom:6px; line-height:1.45; }
    .tw-tacit-opt { display:block; width:100%; text-align:left; padding:6px 9px; margin-bottom:5px; font-size:11.5px; background:var(--bg-card); border:1px solid var(--border-soft); border-radius:6px; cursor:pointer; font-family:inherit; color:var(--text-main); transition:all .14s; }
    .tw-tacit-opt.selected { background:var(--accent); color:#fff8eb; border-color:var(--border-outer); font-weight:bold; }
    .tw-tacit-opt.correct-mark { border:2px solid #2b7a3e; }
    .tw-tacit-comment { margin-top:5px; padding:6px 8px; background:rgba(133, 41, 34, 0.08); border-left:3px solid var(--accent); border-radius:4px; font-size:11.5px; color:var(--accent-strong); }

    .tw-grid2 { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:9px; }
    .tw-box { background:var(--bg-card); backdrop-filter:blur(8px); border:1px solid var(--border-soft); border-radius:10px; padding:10px 11px; margin-bottom:9px; }
    .tw-label { font-size:11px; color:var(--text-sub); }
    .tw-val { font-size:14.5px; font-weight:bold; color:var(--accent-strong); margin:2px 0; }
    .tw-bar { height:5px; background:var(--border-soft); border-radius:4px; overflow:hidden; margin-top:4px; }
    .tw-bar i { display:block; height:100%; width:0%; background:linear-gradient(90deg,var(--accent),var(--gold)); transition:width .35s; }
    .tw-sec-head { font-size:13px; font-weight:bold; color:var(--accent-strong); margin-bottom:7px; padding-bottom:4px; border-bottom:1px solid var(--border-soft); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:4px; }
    .tw-badge { display:inline-block; padding:1.5px 6px; font-size:10px; color:var(--accent); background:rgba(142,53,46,0.09); border:1px solid var(--border-soft); border-radius:4px; margin-right:4px; }
    .tw-row { padding:6px 0; border-bottom:1px dashed var(--border-soft); line-height:1.6; }
    .tw-row:last-child { border-bottom:0; }
    .tw-row b { color:var(--accent-strong); }
    .tw-spy-grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:6px; }
    .tw-spy-tile { position:relative; background:linear-gradient(145deg, rgba(251,246,234,0.48) 0%, rgba(226,211,183,0.36) 100%); backdrop-filter:blur(2px); border:1.5px solid rgba(140, 98, 57, 0.75); border-radius:10px; padding:10px 8px; cursor:pointer; transition:all .2s ease; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; min-height:92px; text-shadow:0 0 6px rgba(255,252,245,0.95); }
    #tw-floating-root[data-theme="obsidian"] .tw-spy-tile { background:linear-gradient(145deg, rgba(32,26,22,0.52) 0%, rgba(20,16,12,0.42) 100%); text-shadow:0 1px 4px rgba(0,0,0,0.95); }
    .tw-spy-tile:hover { transform:translateY(-2px); border-color:var(--accent); }
    .tw-spy-tile.visited { border-color:var(--gold); }
    .tw-spy-seal-stamp { width:30px; height:30px; border-radius:50%; background:rgba(133, 41, 34, 0.12); border:1.5px dashed var(--accent); color:var(--accent); display:flex; align-items:center; justify-content:center; font-size:14px; margin-bottom:4px; }
    .tw-spy-tile-name { font-size:12.5px; font-weight:bold; color:var(--accent-strong); }
    .tw-spy-tile-sub { font-size:9.5px; color:var(--text-sub); margin-top:2px; }
    .tw-spy-seal-hint { margin-top:4px; font-size:9px; padding:1.5px 7px; border-radius:10px; background:var(--accent); color:#fff8eb; }
    .tw-spy-tile.visited .tw-spy-seal-hint { background:var(--bg-sub); color:var(--accent-strong); border:1px solid var(--border-soft); }
    .tw-spy-detail-header { display:flex; justify-content:space-between; align-items:center; padding-bottom:8px; margin-bottom:10px; border-bottom:1.5px solid var(--border-outer); }
    .tw-spy-back-btn { padding:4px 10px; font-size:11px; font-weight:bold; background:var(--bg-sub); color:var(--accent-strong); border:1px solid var(--border-outer); border-radius:6px; cursor:pointer; font-family:inherit; }
    .tw-spy-entry-list { display:flex; flex-direction:column; gap:7px; margin-bottom:10px; }
    .tw-spy-entry-item { background:var(--bg-sub); border:1px solid var(--border-soft); border-left:3.5px solid var(--accent); border-radius:6px; padding:8px 10px; font-size:12px; line-height:1.65; }
    .tw-spy-murmur-box { padding:9px 11px; background:var(--bg-card); border:1.5px dashed var(--gold); border-left:4px solid var(--gold); border-radius:6px; font-size:12px; color:var(--accent-strong); line-height:1.6; }
    .tw-timeline { position:relative; padding-left:15px; margin-top:6px; }
    .tw-timeline::before { content:""; position:absolute; left:4px; top:6px; bottom:6px; width:2px; background:var(--border-outer); opacity:0.55; }
    .tw-tl-item { position:relative; padding:7px 0 9px 6px; border-bottom:1px dashed var(--border-soft); line-height:1.6; }
    .tw-tl-item:last-child { border-bottom:0; }
    .tw-tl-item::before { content:""; position:absolute; left:-14px; top:12px; width:8px; height:8px; border-radius:50%; background:var(--accent); border:1.5px solid var(--bg-paper); }
    .tw-tl-meta { display:flex; flex-wrap:wrap; gap:4px; align-items:center; margin-bottom:3px; }
    .tw-tl-time, .tw-tl-loc { display:inline-block; font-size:10.5px; font-weight:bold; padding:1px 6px; border-radius:4px; border:1px solid var(--border-soft); }
    .tw-tl-time { color:var(--accent-strong); background:var(--bg-sub); }
    .tw-tl-loc { color:var(--accent); background:rgba(142,53,46,0.08); }
    .tw-tl-summary { font-size:12px; color:var(--text-main); }
    .tw-empty-hint { text-align:center; color:var(--text-sub); padding:16px 10px; font-size:11.5px; line-height:1.6; font-style:italic; }
    .tw-input,.tw-select,.tw-textarea { width:100%; padding:6px 9px; font-size:12px; border:1px solid var(--border-soft); border-radius:6px; background:var(--bg-card); color:var(--text-main); margin-bottom:7px; font-family:inherit; }
    .tw-textarea { min-height:60px; resize:vertical; }
    .tw-forum-bar { display:flex; gap:6px; margin-bottom:8px; align-items:center; }
    .tw-forum-bar .tw-input { margin-bottom:0; flex:1; }
    .tw-refresh-forum-btn { padding:5px 10px; font-size:11px; font-weight:bold; background:var(--accent); color:#fff8eb; border:1px solid var(--border-outer); border-radius:6px; cursor:pointer; white-space:nowrap; font-family:inherit; }
    .tw-refresh-forum-btn:disabled { opacity:.55; cursor:wait; }
    .tw-ai-wait-btn { padding:6px 10px; font-size:13px; font-weight:bold; background:var(--bg-sub); color:var(--accent-strong); border:1.5px solid var(--border-outer); border-radius:6px; cursor:pointer; white-space:nowrap; font-family:inherit; display:flex; align-items:center; justify-content:center; min-width:34px; }
    .tw-ai-wait-btn::after { content:"✦"; font-size:13px; }
    .tw-ai-wait-btn:hover { background:var(--accent); color:#fff8eb; }
    .tw-ai-wait-btn:disabled { opacity:.45; cursor:wait; }

    /* ====== 仿真古代朋友圈（玉简留影）专属样式 ====== */
    .tw-moments-cover { position:relative; height:96px; border-radius:10px; background:linear-gradient(135deg, #5e1d18 0%, #2c1e16 60%, #7d2922 100%); border:1.5px solid var(--border-outer); margin-bottom:18px; padding:10px 12px; display:flex; flex-direction:column; justify-content:space-between; box-shadow:0 4px 12px rgba(0,0,0,0.18); }
    .tw-moments-cover-title { color:#f7ead0; font-size:14px; font-weight:bold; letter-spacing:2px; text-shadow:0 1px 4px rgba(0,0,0,0.8); }
    .tw-moments-cover-sub { color:#e6d2aa; font-size:10.5px; text-shadow:0 1px 2px rgba(0,0,0,0.8); }
    .tw-moments-user-float { position:absolute; right:14px; bottom:-12px; display:flex; align-items:center; gap:8px; z-index:3; }
    .tw-moments-user-name { color:#fff8eb; font-weight:bold; font-size:12.5px; text-shadow:0 1px 4px rgba(0,0,0,0.95); margin-bottom:10px; }
    .tw-mom-avatar-wrap { border-radius:9px; overflow:hidden; flex-shrink:0; box-shadow:0 2px 6px rgba(0,0,0,0.28); border:1.5px solid #e8c987; background:var(--bg-sub); }
    .tw-mom-avatar-img { width:100%; height:100%; object-fit:cover; display:block; }
    .tw-mom-avatar-box { border-radius:9px; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:16px; flex-shrink:0; box-shadow:0 2px 6px rgba(0,0,0,0.22), inset 0 0 6px rgba(255,255,255,0.2); position:relative; font-family:"STKaiti","Kaiti SC",serif; user-select:none; }
    .tw-mom-avatar-box::after { content:""; position:absolute; inset:2px; border:1px dashed rgba(255,248,230,0.38); border-radius:6px; pointer-events:none; }
    .tw-mom-card { display:flex; gap:10px; padding:11px 10px; background:var(--bg-card); border:1px solid var(--border-soft); border-radius:10px; margin-bottom:9px; transition:box-shadow .25s ease, background .25s ease; }
    .tw-mom-right { flex:1; min-width:0; }
    .tw-mom-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:4px; }
    .tw-mom-author { font-size:13px; font-weight:bold; color:var(--accent-strong); display:flex; align-items:center; gap:5px; }
    .tw-mom-role-tag { font-size:9.5px; font-weight:normal; padding:0.5px 5px; border-radius:4px; background:rgba(133,41,34,0.09); color:var(--accent); border:1px solid var(--border-soft); }
    .tw-mom-text { font-size:12.5px; line-height:1.62; color:var(--text-main); margin:4px 0 7px; white-space:pre-wrap; word-break:break-word; }
    .tw-mom-img-card { background:linear-gradient(135deg, rgba(251,244,228,0.9) 0%, rgba(235,221,195,0.85) 100%); border:1.5px solid #bfa06a; outline:1px dashed rgba(140,98,57,0.45); outline-offset:-4px; border-radius:8px; padding:9px 11px; margin:5px 0 8px; color:#3b2818; font-size:11.5px; line-height:1.55; position:relative; box-shadow:inset 0 0 18px rgba(140,98,57,0.12); }
    #tw-floating-root[data-theme="obsidian"] .tw-mom-img-card { background:linear-gradient(135deg, rgba(45,38,31,0.92), rgba(32,27,22,0.92)); border-color:#8c6d3b; color:#e6dac6; }
    .tw-mom-img-badge { display:inline-block; font-size:10px; font-weight:bold; color:#852922; background:rgba(133,41,34,0.1); border:1px solid rgba(133,41,34,0.3); padding:0.5px 6px; border-radius:4px; margin-bottom:4px; }
    #tw-floating-root[data-theme="obsidian"] .tw-mom-img-badge { color:#f0c97d; background:rgba(212,168,87,0.15); border-color:#b88d44; }
    .tw-mom-meta-row { display:flex; justify-content:space-between; align-items:center; font-size:10.5px; color:var(--text-sub); margin-top:4px; padding-bottom:4px; }
    .tw-mom-like-bar { font-size:11px; color:var(--accent-strong); padding:4px 8px; background:var(--bg-sub); border-radius:5px 5px 0 0; border-bottom:1px dashed var(--border-soft); line-height:1.45; }
    .tw-mom-notif-item { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:7px 9px; border-bottom:1px dashed var(--border-soft); cursor:pointer; border-radius:6px; transition:background .15s; font-size:11.5px; }
    .tw-mom-notif-item:hover { background:var(--bg-sub); }
    .tw-mom-notif-item.unread { background:rgba(133,41,34,0.08); font-weight:bold; }
    .tw-act-btn { background:none; border:0; color:var(--text-sub); font-size:11px; cursor:pointer; padding:2px 5px; font-family:inherit; }
    .tw-act-btn.liked { color:var(--accent); font-weight:bold; }
    .tw-del-btn { background:none; border:1px solid rgba(158, 36, 30, 0.35); border-radius:4px; color:#9e241e; font-size:9.5px; padding:0px 5px; cursor:pointer; line-height:1.4; font-family:inherit; }
    .tw-peek-recall-btn { background:rgba(142, 53, 46, 0.08); border:1px dashed var(--accent); border-radius:10px; color:var(--accent-strong); font-size:10px; padding:1px 7px; cursor:pointer; font-family:inherit; }
    .tw-recalled-reveal-box { margin-top:4px; padding:4px 9px; background:var(--bg-card); border-left:2.5px solid var(--gold); border-radius:4px; font-size:11px; color:var(--text-main); text-align:left; max-width:92%; }
    .tw-typing-row { align-self:flex-start; font-size:11px; color:var(--accent-strong); background:var(--bg-card); border:1px dashed var(--border-outer); padding:4px 11px; border-radius:12px; margin:2px 0; animation:twPulseTyping 1.2s infinite ease-in-out; }
    .tw-at-highlight { color:var(--accent); font-weight:bold; background:rgba(133, 41, 34, 0.08); padding:0 3px; border-radius:3px; }
    .tw-chat-msg.self .tw-at-highlight { color:#ffe8a3; background:rgba(255, 255, 255, 0.16); }
    .tw-at-picker-bar { display:none; padding:5px 8px; background:var(--bg-card); border:1.5px solid var(--border-outer); border-radius:6px; margin-bottom:5px; }
    .tw-at-picker-bar.active { display:block; }
    .tw-cmt-box { margin-top:4px; padding:6px 8px; background:var(--bg-sub); border-radius:5px; }
    .tw-cmt-line { font-size:11.5px; line-height:1.52; padding:3.5px 0; border-bottom:1px dashed var(--border-soft); display:flex; justify-content:space-between; align-items:flex-start; gap:5px; }
    .tw-cmt-line:last-of-type { border-bottom:0; }
    .tw-cmt-u { color:var(--accent-strong); font-weight:bold; cursor:pointer; }
    .tw-reply-npc-btn { background:none; border:1px solid var(--border-soft); border-radius:4px; color:var(--accent); font-size:10px; padding:2px 6px; cursor:pointer; white-space:nowrap; font-family:inherit; }
    .tw-reply-npc-btn:disabled { opacity:.5; cursor:wait; }
    .tw-reply-target-bar { display:none; justify-content:space-between; align-items:center; font-size:10.5px; color:var(--accent-strong); background:rgba(142,53,46,0.1); padding:3px 7px; border-radius:4px; margin-top:5px; }
    .tw-reply-target-bar.active { display:flex; }
    .tw-cmt-send { display:flex; gap:5px; margin-top:5px; }
    .tw-cmt-send input { flex:1; padding:5px 8px; font-size:11.5px; border:1px solid var(--border-soft); border-radius:5px; background:var(--bg-card); color:var(--text-main); font-family:inherit; }
    .tw-cmt-send button { padding:5px 9px; font-size:11px; background:var(--accent); color:#fff; border:0; border-radius:5px; cursor:pointer; font-family:inherit; }
    .tw-act-card { background:var(--bg-card); border:1px solid var(--border-soft); border-left:4px solid var(--accent); border-radius:7px; padding:9px 10px; margin-bottom:8px; cursor:pointer; }
    .tw-act-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:4px; }
    .tw-act-title { font-size:12.5px; font-weight:bold; color:var(--accent-strong); }
    .tw-send-hint { font-size:10px; color:var(--accent); font-weight:bold; }
    .tw-toggle-btn { padding:3px 10px; font-size:10.5px; font-weight:bold; border:1px solid var(--border-outer); border-radius:12px; cursor:pointer; font-family:inherit; background:var(--bg-sub); color:var(--text-main); }
    .tw-toggle-btn.on { background:var(--accent); color:#fff8eb; }
    .tw-toggle-btn.disabled-gray, .tw-toggle-btn:disabled { opacity:0.42 !important; filter:grayscale(100%); cursor:not-allowed !important; }
    .tw-sub-switch-row { display:flex; justify-content:space-between; align-items:center; padding:6px 8px; border-bottom:1px dashed var(--border-soft); }
    .tw-sub-switch-row:last-child { border-bottom:0; }
    .tw-api-mode-cards { display:grid; grid-template-columns:1fr 1fr; gap:7px; margin-bottom:9px; }
    .tw-api-mode-card { padding:8px 9px; border:1.5px solid var(--border-soft); border-radius:7px; background:var(--bg-sub); cursor:pointer; text-align:left; font-family:inherit; color:var(--text-main); }
    .tw-api-mode-card b { display:block; font-size:12px; color:var(--accent-strong); margin-bottom:2px; }
    .tw-api-mode-card span { font-size:10px; color:var(--text-sub); line-height:1.35; display:block; }
    .tw-api-mode-card.active { border-color:var(--accent); background:var(--bg-card); box-shadow:inset 0 0 0 1px var(--accent); }
    .tw-chip-row { display:flex; flex-wrap:wrap; gap:5px; margin-bottom:7px; }
    .tw-chip-row.tw-nowrap-scroll { flex-wrap:nowrap; overflow-x:auto; white-space:nowrap; scrollbar-width:none; padding-bottom:2px; margin-bottom:4px; }
    .tw-chip-row.tw-nowrap-scroll::-webkit-scrollbar { display:none; }
    .tw-chip { padding:3.5px 8px; font-size:10.5px; background:var(--bg-sub); border:1px solid var(--border-soft); color:var(--text-main); border-radius:12px; cursor:pointer; flex-shrink:0; }
    .tw-chip.active { background:var(--accent); color:#fff8eb; border-color:var(--border-outer); font-weight:bold; }
    .tw-game-tabs { display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:8px; }
    .tw-game-tab-btn { padding:6px 4px; font-size:11.5px; font-weight:bold; background:var(--bg-card); color:var(--text-main); border:1.5px solid var(--border-soft); border-radius:8px; cursor:pointer; font-family:inherit; }
    .tw-game-tab-btn.active { background:var(--accent); color:#fff8eb; border-color:var(--border-outer); }
    .tw-subgame-pane { display:none; }
    .tw-subgame-pane.active { display:block; }
    .tw-memorial-scroll { background:var(--bg-sub); border:1.5px double var(--border-outer); padding:10px 11px; border-radius:6px; margin-bottom:8px; line-height:1.65; }
    .tw-chat-theme-banner { background:linear-gradient(90deg, rgba(133,41,34,0.12), rgba(184,138,62,0.15), rgba(133,41,34,0.12)); border:1px solid var(--border-outer); border-radius:6px; padding:5px 9px; margin-bottom:6px; font-size:11px; color:var(--accent-strong); display:flex; justify-content:space-between; align-items:center; gap:6px; }

    .tw-chatroom-messages { height:400px; overflow-y:auto; background:var(--bg-sub); border:1px solid var(--border-soft); border-radius:8px; padding:9px 10px; margin-bottom:6px; display:flex; flex-direction:column; gap:7px; }
    .tw-chat-sys-tip { align-self:center; font-size:10px; color:var(--text-sub); background:rgba(140, 98, 57, 0.12); border:1px dashed var(--border-soft); padding:3px 10px; border-radius:12px; margin:2px 0; text-align:center; display:flex; flex-direction:column; align-items:center; gap:3px; }
    .tw-chat-sys-line { display:flex; align-items:center; gap:5px; flex-wrap:wrap; justify-content:center; }
    .tw-chat-msg { display:flex; flex-direction:column; align-self:flex-start; align-items:flex-start; width:fit-content; max-width:84%; animation:twBubblePop .22s ease-out; }
    .tw-chat-msg.self { align-self:flex-end; align-items:flex-end; }
    .tw-chat-head-row { display:flex; align-items:center; gap:5px; margin-bottom:2px; flex-wrap:wrap; }
    .tw-chat-sender { font-size:10px; color:var(--text-sub); font-weight:bold; }
    .tw-chat-quote-btn { background:none; border:1px solid var(--border-soft); border-radius:4px; color:var(--accent); font-size:9px; padding:0px 4px; cursor:pointer; font-family:inherit; }
    .tw-chat-bubble { display:inline-block; width:fit-content; max-width:100%; background:var(--bg-card); border:1px solid var(--border-soft); padding:6px 10px; border-radius:9px; line-height:1.45; font-size:12px; word-break:break-word; }

    .tw-chat-msg.self .tw-chat-bubble { background:var(--accent); color:#fff8eb; border-color:var(--border-outer); }
    .tw-chat-quoted-block { font-size:10px; padding:3px 6px; margin-bottom:4px; border-left:2px solid var(--border-outer); background:rgba(0,0,0,0.06); border-radius:4px; }
    .tw-chat-msg.self .tw-chat-quoted-block { border-left-color:rgba(255,248,235,0.75); background:rgba(255,255,255,0.14); color:#fff8eb; }
    .tw-chat-quote-bar { display:none; justify-content:space-between; align-items:center; font-size:10.5px; color:var(--accent-strong); background:rgba(142,53,46,0.1); border:1px dashed var(--border-soft); padding:4px 8px; border-radius:5px; margin-bottom:5px; }
    .tw-chat-quote-bar.active { display:flex; }
    .tw-theme-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:6px; margin-bottom:6px; }
    .tw-theme-btn { padding:7px; border:1.5px solid var(--border-soft); border-radius:6px; background:var(--bg-card); color:var(--text-main); font-size:11.5px; font-weight:bold; cursor:pointer; font-family:inherit; }
    .tw-theme-btn.active { border-color:var(--accent); color:var(--accent-strong); box-shadow:inset 0 0 0 1px var(--accent); }
    .tw-status-tip { font-size:11px; font-weight:bold; color:var(--accent-strong); background:var(--bg-sub); border:1.5px solid var(--accent); padding:6px 10px; border-radius:6px; margin-bottom:8px; display:none; }
    .tw-status-tip.show { display:block; }
    .tw-error-banner { display:none; justify-content:space-between; align-items:center; gap:8px; font-size:11px; font-weight:bold; color:#fff8f6; background:linear-gradient(135deg, #9e241e 0%, #6e1410 100%); border:1.5px solid #e69a8d; padding:6px 10px; border-radius:6px; margin-bottom:8px; }
    .tw-error-banner.show { display:flex; }
    .tw-error-close { background:rgba(255,255,255,0.18); border:1px solid rgba(255,255,255,0.45); color:#fff; font-size:10px; padding:1px 6px; border-radius:4px; cursor:pointer; font-family:inherit; }
    .tw-log-list { max-height:190px; overflow-y:auto; background:var(--bg-sub); border:1px solid var(--border-soft); border-radius:6px; padding:6px 8px; }
    .tw-log-item { padding:5px 6px; border-bottom:1px dashed var(--border-soft); font-size:10.5px; line-height:1.4; }
    .tw-log-item:last-child { border-bottom:0; }
    .tw-log-item.err { background:rgba(168, 36, 30, 0.08); border-left:3px solid #a8241e; padding-left:6px; }
    .tw-log-item.ok { border-left:3px solid var(--gold); padding-left:6px; }
    .tw-log-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:2px; }
    .tw-log-tag { font-size:9.5px; padding:1px 5px; border-radius:3px; font-weight:bold; }
    .tw-log-tag.ok { background:rgba(70, 120, 80, 0.16); color:#265934; }
    .tw-log-tag.err { background:rgba(168, 36, 30, 0.18); color:#9e1e18; }
    .tw-log-detail { color:var(--text-sub); word-break:break-all; }
     .tw-wp-preview { width:100%; height:92px; border-radius:8px; border:1.5px dashed var(--border-outer); background-size:cover; background-position:center; display:flex; align-items:center; justify-content:center; font-size:11px; color:var(--text-sub); margin-bottom:8px; overflow:hidden; position:relative; }
    .tw-wx-contact-list { height:435px; overflow-y:auto; display:flex; flex-direction:column; gap:6px; padding-right:2px; }
    .tw-wx-contact-item { display:flex; align-items:center; gap:10px; padding:8px 10px; background:var(--bg-sub); border:1px solid var(--border-soft); border-radius:10px; cursor:pointer; transition:all .15s ease; position:relative; }
    .tw-wx-contact-item:hover { background:var(--bg-card); border-color:var(--accent); transform:translateX(2px); }
    .tw-wx-contact-item.has-chat { background:var(--bg-card); border-left:3.5px solid var(--accent); }
    .tw-wx-avatar-wrap { position:relative; flex-shrink:0; display:flex; }
    .tw-wx-unread-dot { position:absolute; top:-4px; right:-5px; min-width:17px; height:17px; padding:0 4px; border-radius:9px; background:#e6392e; color:#fff; font-size:9.5px; font-weight:bold; display:flex; align-items:center; justify-content:center; border:1.5px solid #fff8eb; box-shadow:0 2px 5px rgba(0,0,0,0.35); z-index:3; font-family:sans-serif; }
    .tw-wx-contact-body { flex:1; min-width:0; display:flex; flex-direction:column; gap:3px; }
    .tw-wx-contact-top { display:flex; justify-content:space-between; align-items:center; gap:6px; }
    .tw-wx-contact-name { font-size:13px; font-weight:bold; color:var(--accent-strong); display:flex; align-items:center; gap:5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .tw-wx-contact-preview { font-size:11.5px; color:var(--text-sub); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .tw-wx-msg-row { display:flex; align-items:flex-start; gap:8px; width:100%; animation:twBubblePop .22s ease-out; }
    .tw-wx-msg-row.self { flex-direction:row-reverse; }
  `;

  targetDoc.head.appendChild(styleEl);

  const rootEl = targetDoc.createElement("div");
  rootEl.id = "tw-floating-root";
  rootEl.setAttribute("data-theme", config.theme || "xuanpaper");
  rootEl.innerHTML = `
      <div class="tw-fab-ball" id="twFabBall" title="点击展开太微玉简小手机（可上下拖动）">
      <span class="tw-fab-dot"></span>
      <span style="position:absolute;inset:-6px;border-radius:50%;background:radial-gradient(circle,rgba(232,193,98,.45) 0%,rgba(167,124,50,.15) 52%,transparent 72%);animation:twPulseGlow 3s ease-in-out infinite;pointer-events:none;"></span>
      <span style="position:absolute;inset:6px;border:1px solid rgba(245,214,123,.48);border-radius:5px;transform:rotate(45deg);box-shadow:0 0 10px rgba(217,185,106,.28);pointer-events:none;"></span>
      <span style="position:absolute;inset:0;border-radius:50%;border:1px solid rgba(245,214,123,.32);border-top:1.5px solid #fff0b8;border-bottom:1.5px solid #e5b95c;box-shadow:0 0 12px rgba(245,214,123,.38);animation:twSpinCw 14s linear infinite;pointer-events:none;">
        <span style="position:absolute;top:-2.5px;left:50%;margin-left:-2px;width:4px;height:4px;border-radius:50%;background:#fff6d1;box-shadow:0 0 8px #fff0b8,0 0 14px #e5b95c;"></span>
        <span style="position:absolute;bottom:-2.5px;left:50%;margin-left:-2px;width:4px;height:4px;border-radius:50%;background:#fff6d1;box-shadow:0 0 8px #fff0b8,0 0 14px #e5b95c;"></span>
      </span>
      <span style="position:absolute;inset:5px;border:1px dashed rgba(247,223,148,.88);border-radius:50%;animation:twSpinCcw 22s linear infinite;pointer-events:none;"></span>
      <span class="tw-fab-calligraphy" style="position:relative;z-index:2;display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,rgba(72,48,20,.72) 0%,rgba(42,28,12,.45) 88%);border:1px solid rgba(247,223,148,.75);box-shadow:inset 0 0 10px rgba(247,223,148,.42);color:#fff3c4;font-family:'Zhi Mang Xing',cursive,serif !important;font-size:20px;font-weight:normal !important;letter-spacing:.06em;text-indent:.06em;animation:twPulseGlow 3s ease-in-out infinite;">萧</span>
      <span class="tw-fab-calligraphy" style="position:absolute;right:0px;bottom:0px;z-index:3;width:14px;height:14px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#b33931,#7d221c);color:#fff2c6;border:1px solid #f5d67b;border-radius:3px;font-family:'Zhi Mang Xing',cursive,serif !important;font-size:9px;font-weight:normal !important;line-height:1;box-shadow:0 0 8px rgba(179,57,49,.6);">御</span>
    </div>
    <div class="tw-wechat-banner" id="twWechatBanner" title="点击直接打开查看">
      <div class="tw-wechat-avatar" id="twWechatAvatar">萧</div>
      <div class="tw-wechat-body">
        <div class="tw-wechat-top"><span id="twWechatSender">萧承稷</span><span class="tw-wechat-tag">刚刚 · 点击查看</span></div>
        <div class="tw-wechat-preview" id="twWechatPreview">你收到了一条新的传音…</div>
      </div>
    </div>
    <div class="tw-module-toast" id="twModuleToast"><span id="twModuleToastText">✨ 刷新成功</span></div>
    <div class="tw-modal-overlay tw-hidden" id="twModalOverlay">
      <div class="tw-panel" id="twMainPanel">
        <div class="tw-phone-wallpaper" id="twPhoneWallpaper"></div>
        <div class="tw-phone-wallpaper-mask" id="twPhoneWallpaperMask"></div>

                <div class="tw-catch-modal" id="twCatchModal">
          <div class="tw-catch-card">
            <div class="tw-catch-title">⚠️ 窥探圣躬过久 · 被当场抓包！</div>
            <div class="tw-catch-desc" id="twCatchDesc">赵怀安低着头刚把起居注合上，甘露殿内传来一声极轻的冷嗤。萧承稷指尖慢条斯理地转过墨玉扳指，淡色眼瞳隔着宫墙似已将你接连翻看他起居秘录的小动作尽收眼底，并向你发来了一道私密传音……</div>
            <button type="button" class="tw-refresh-forum-btn" id="twGoCaughtDmBtn" style="width:100%;padding:8px;">立即前往【灵犀传音·私聊】查看圣上质问</button>
          </div>
        </div>


        <div class="tw-catch-modal" id="twClearConfirmModal">
          <div class="tw-catch-card">
            <div class="tw-catch-title">⚠️ 确定要清空当前存档吗？</div>
            <div class="tw-catch-desc">此操作将彻底清除本档已生成的【故事时间轴、宫闱动态、鱼雁信匣、帝王起居、玉简朋友圈、灵犀传音与默契挑战】，清空后不可恢复。是否继续？</div>
            <div style="display:flex;gap:8px;justify-content:center;">
              <button type="button" class="tw-mini-btn" id="twCancelClearArchiveBtn" style="flex:1;padding:7px;background:var(--bg-sub);color:var(--text-main);border-color:var(--border-outer);font-weight:bold;">取消保留</button>
              <button type="button" class="tw-refresh-forum-btn" id="twConfirmClearArchiveBtn" style="flex:1;padding:7px;">确定清空</button>
            </div>
          </div>
        </div>

        <div class="tw-catch-modal" id="twThemeSwitchConfirmModal">
          <div class="tw-catch-card">
            <div class="tw-catch-title">🏮 切换群聊主题确认</div>
            <div class="tw-catch-desc" id="twThemeSwitchConfirmDesc">是否确认切换当前群聊主题并刷新话题？</div>
            <div style="display:flex;gap:8px;justify-content:center;">
              <button type="button" class="tw-mini-btn" id="twCancelThemeSwitchBtn" style="flex:1;padding:7px;background:var(--bg-sub);color:var(--text-main);border-color:var(--border-outer);font-weight:bold;">取消</button>
              <button type="button" class="tw-refresh-forum-btn" id="twConfirmThemeSwitchBtn" style="flex:1;padding:7px;">确认切换并刷新</button>
            </div>
          </div>
        </div>

        <div class="tw-phone-statusbar">
          <span id="twPhoneTopShichen">大景延昭 · 太微宫</span>
          <div class="tw-phone-notch"></div>
          <span id="twPhoneTopSignal">灵犀满格 · ❖ 玖成</span>
        </div>

        <div class="tw-app-header home-mode" id="twAppHeaderBar" style="display:none;">
          <div style="display:flex;align-items:center;gap:8px;width:100%;">
            <button type="button" class="tw-back-home-btn" id="twBackHomeBtn">← 返回</button>
            <div class="tw-head-title" id="twAppHeaderTitle" style="flex:1;text-align:center;padding-right:42px;">太微宫闻录</div>
          </div>
        </div>

        <div class="tw-content">
          <div class="tw-status-tip" id="twApiStatusBar">刷新中…</div>
          <div class="tw-error-banner" id="twApiErrorBanner"><span id="twApiErrorText">API 调用出错</span><button type="button" class="tw-error-close" id="twCloseErrorBannerBtn">知道了</button></div>

          <div class="tw-tab-page active" id="tw-page-home">
            <div class="tw-home-hero-card">
              <div class="tw-home-clock-ornament">
                <span class="tw-home-clock-wing">✦</span>
                <div class="tw-home-shichen" id="twHomeTimeTxt">延昭二年 · 待同步</div>
                <span class="tw-home-clock-wing">✦</span>
              </div>
              <div class="tw-home-clock-divider"></div>
            </div>
            <div class="tw-app-grid" id="twPhoneAppGrid"></div>
            <div class="tw-phone-dock" id="twPhoneDockGrid"></div>
          </div>



          <div class="tw-tab-page" id="tw-page-plot">
            <div class="tw-box">
              <div class="tw-sec-head"><span>故事时间轴</span><div style="display:flex;gap:5px;"><button type="button" class="tw-reply-npc-btn tw-manual-refresh-btn" id="twAppendLatestPlotBtn">同步最新一轮</button><button type="button" class="tw-reply-npc-btn tw-manual-refresh-btn" id="twRebuildFullPlotBtn" style="background:var(--accent);color:#fff;">全量重梳全部楼层</button></div></div>
              <div id="twPlotSummaryList"></div>
            </div>
          </div>

          <div class="tw-tab-page" id="tw-page-actions">
            <div class="tw-game-tabs" style="margin-bottom:8px;">
              <button type="button" class="tw-game-tab-btn active" data-acttab="plans">✨ 六大剧情走向</button>
            </div>
            <div class="tw-subgame-pane active" id="tw-act-pane-plans">
              <div class="tw-box">
                <div class="tw-sec-head">
                  <span>自定义剧情走向与灵感</span>
                  <button type="button" class="tw-refresh-forum-btn" id="twRefreshActionsBtn" style="padding:4px 10px;font-size:11px;cursor:pointer !important;">手动刷新</button>
                </div>
                <div class="tw-chip-row" id="twStoryPlanChips">
                  <span class="tw-chip" data-idea="未来三至五日的宫廷当差、伴驾起居与前朝后宫日程安排">📅 几日日程安排</span>
                  <span class="tw-chip" data-idea="临近宫廷节庆大典、游宴家宴、北苑骑射或出宫活动筹备安排">🏮 临近活动安排</span>
                  <span class="tw-chip" data-idea="暗生情愫与单独相处">感情升温</span>
                  <span class="tw-chip" data-idea="嫉妒吃醋与强势试探">圣上吃醋</span>
                  <span class="tw-chip" data-idea="六宫刁难或朝堂交锋">突发冲突</span>
                  <span class="tw-chip" data-idea="旧部密信或外邦异动">暗流伏笔</span>
                  <span class="tw-chip" data-idea="北苑游宴或微服出宫">游宴散心</span>
                  <span class="tw-chip" data-idea="深夜急召或意外撞破">意外变故</span>
                  <span class="tw-chip" data-idea="">✍️ 自定义（留空为随当前剧情生成）</span>
                </div>
                <input class="tw-input" id="twStoryCustomIdea" style="display:block !important;margin-bottom:0;margin-top:4px;" placeholder="点选上方标签，或点「✍️自定义」直接输入你想生成的剧情走向……">
              </div>
              <div class="tw-box"><div class="tw-sec-head"><span>六大剧情发展建议</span><span class="tw-badge">第三人称 · 点击导入</span></div><div id="twStoryPlanList"></div></div>
            </div>
            <div class="tw-subgame-pane" id="tw-act-pane-schedule">
              <div class="tw-box">
                <div class="tw-sec-head">
                  <span>🏮 宫廷日程 · 岁时大事件筹备</span>
                  <button type="button" class="tw-refresh-forum-btn tw-manual-refresh-btn" id="twRefreshScheduleBtn" style="padding:4px 10px;font-size:11px;">推演日程</button>
                </div>
                <div class="tw-chip-row" id="twScheduleEventChips">
                  <span class="tw-chip" data-sched="明日早朝与延英殿伴驾日常">📜 明日伴驾日常</span>
                  <span class="tw-chip" data-sched="初一十五东西六宫晨昏定省与请安交锋">🌺 六宫请安例会</span>
                  <span class="tw-chip" data-sched="北苑猎场跑马射箭与校场比武">🏹 北苑骑射练武</span>
                  <span class="tw-chip" data-sched="换上便装随圣上微服出宫夜游长安">🏮 微服出宫散心</span>
                </div>
                <input class="tw-input" id="twScheduleCustomInput" style="margin-bottom:0;" placeholder="输入你想安排的宫廷活动/大事件，留空则按当前时辰自动排程……">
              </div>
              <div class="tw-box">
                <div class="tw-sec-head"><span>📅 太微宫历 · 待办日程与盛事表</span><span class="tw-badge">点击推进至此日程</span></div>
                <div id="twPalaceScheduleList"></div>
              </div>
            </div>
          </div>

          <div class="tw-tab-page" id="tw-page-chat">
            <div class="tw-game-tabs">
              <button type="button" class="tw-game-tab-btn active" data-chattab="dm">💬 单人私密传音</button>
              <button type="button" class="tw-game-tab-btn" data-chattab="chatroom">🏮 太微宫茶话群聊</button>
            </div>
                        <div class="tw-subgame-pane active" id="tw-chat-pane-dm">
              <div class="tw-box" style="padding:8px 10px;margin-bottom:0;">
                <select id="twDmNpcSelect" style="display:none;"></select>

                <!-- 第一层：微信式联系人列表界面 -->
                <div id="twDmContactListView">
                  <div class="tw-sec-head" style="margin-bottom:6px;">
                    <span>📇 灵犀传音 · 联系人列表</span>
                    <div style="display:flex;gap:5px;align-items:center;">
                      <button type="button" class="tw-reply-npc-btn" id="twDmRefreshRosterBtn">🔄 刷新人物</button>
                    </div>
                  </div>
                  <input class="tw-input" id="twDmContactSearchInput" style="margin-bottom:7px;padding:4px 8px;" placeholder="🔍 搜索联系人姓名或职位……">
                  <div class="tw-wx-contact-list" id="twDmContactListBox"></div>
                </div>

                <!-- 第二层：点击联系人后进入的 1v1 聊天窗口 -->
                <div id="twDmChatRoomView" style="display:none;">
                  <div class="tw-sec-head" style="margin-bottom:6px;">
                    <div style="display:flex;align-items:center;gap:6px;min-width:0;">
                      <button type="button" class="tw-spy-back-btn" id="twDmBackToListBtn" style="padding:2px 8px;font-size:11px;">← 列表</button>
                      <span id="twDmChatHeaderTitle" style="font-size:13px;font-weight:bold;color:var(--accent-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">萧承稷（圣上）</span>
                    </div>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;">
                      <button type="button" class="tw-reply-npc-btn" id="twDmSyncStoryBtn" style="background:var(--accent);color:#fff;">同步开聊</button>
                      <button type="button" class="tw-reply-npc-btn" id="twDmExportOfflineBtn">转线下</button>
                      <button type="button" class="tw-reply-npc-btn" id="twDmClearBtn">清空</button>
                    </div>
                  </div>
                  <div class="tw-chatroom-messages" id="twDmBox"></div>
                  <div class="tw-chat-quote-bar" id="twDmQuoteBar"><span id="twDmQuoteText" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:82%;"></span><button type="button" class="tw-act-btn" id="twCancelDmQuoteBtn" style="color:var(--accent);font-weight:bold;">取消引用</button></div>
                  <div style="display:flex;gap:5px;align-items:stretch;">
                    <input class="tw-input" id="twDmInput" style="margin-bottom:0;flex:1;" placeholder="点「发送」仅发消息，点右侧按钮让对方回复……">
                    <button type="button" class="tw-refresh-forum-btn" id="twDmSendBtn">发送</button>
                    <button type="button" class="tw-ai-wait-btn" id="twDmWaitAiBtn" title="等待对方回复"></button>
                  </div>
                </div>
              </div>
            </div>

            <div class="tw-subgame-pane" id="tw-chat-pane-chatroom">
              <div class="tw-box" style="padding:8px 10px;margin-bottom:0;">
                <div class="tw-sec-head" style="margin-bottom:4px;padding-bottom:3px;">
                  <span style="font-size:11.5px;">太微群聊 · <span id="twChatroomRoleBadge">同步当前剧情</span></span>
                  <div style="display:flex;gap:4px;flex-wrap:wrap;">
                    <button type="button" class="tw-reply-npc-btn" id="twGroupExportOfflineBtn" style="border-color:var(--accent);font-weight:bold;">转线下填入酒馆</button>
                    <button type="button" class="tw-reply-npc-btn" id="twClearChatroomBtn">清空</button>
                  </div>
                </div>
                <div style="margin-bottom:5px;padding-bottom:4px;border-bottom:1px dashed var(--border-soft);">
                  <div class="tw-label" style="margin-bottom:3px;font-size:10px;">⇄ 左右滑动切换主题，每个主题独立聊天，点清空后当前所在群聊记录将清空</div>
                  <div class="tw-chip-row tw-nowrap-scroll" id="twGroupThemeChips">
                    <span class="tw-chip active" data-gtheme="story_sync">📍 同步当前剧情</span><span class="tw-chip" data-gtheme="user_empress_harem">👑 我是女帝</span><span class="tw-chip" data-gtheme="palace_gossip">🍉 深宫八卦</span>
                    <span class="tw-chip" data-gtheme="street_fun">🏮 市井趣闻</span><span class="tw-chip" data-gtheme="if_modern">💼 IF现代豪门</span><span class="tw-chip" data-gtheme="if_campus">🏫 IF皇家高中</span>
                    <span class="tw-chip" data-gtheme="if_scifi">🚀 IF星际舰队</span><span class="tw-chip" data-gtheme="if_genderbend">🌸 IF全员性转</span><span class="tw-chip" data-gtheme="custom">✍️ 自定义主题</span>
                  </div>
                  <div id="twGroupCustomThemeWrap" style="display:none;margin-top:3px;"><input class="tw-input" id="twGroupCustomThemeInput" style="margin-bottom:0;padding:3px 8px;" placeholder="输入你想看的群聊主题或IF线设定……"></div>
                </div>
                <div class="tw-chatroom-messages" id="twChatroomBox"></div>
                <div class="tw-chat-quote-bar" id="twChatQuoteBar"><span id="twChatQuoteText" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:82%;"></span><button type="button" class="tw-act-btn" id="twCancelChatQuoteBtn" style="color:var(--accent);font-weight:bold;">取消引用</button></div>
                <div class="tw-at-picker-bar" id="twAtPickerBar">
                  <div class="tw-label" style="margin-bottom:3px;">选择要 @艾特 的群成员：</div>
                  <div class="tw-chip-row tw-nowrap-scroll" id="twAtPickerChips" style="margin-bottom:0;"></div>
                </div>
                <div style="display:flex;gap:5px;align-items:stretch;">
                  <input class="tw-input" id="twChatroomInput" style="margin-bottom:0;flex:1;" placeholder="输入 @ 选人艾特，点「发送」仅发消息，点右侧按钮触发群友回复……">
                  <button type="button" class="tw-refresh-forum-btn" id="twChatroomSendBtn">发送</button>
                  <button type="button" class="tw-ai-wait-btn" id="twChatroomWaitAiBtn" title="等待群友回复"></button>
                </div>
              </div>
            </div>
          </div>

          <div class="tw-tab-page" id="tw-page-mailbox">
            <div class="tw-box">
              <div class="tw-sec-head">
                <span>🕊️ 鱼雁信匣 · 宫廷书信往来</span>
                <div style="display:flex;gap:5px;">
                  <button type="button" class="tw-reply-npc-btn" id="twToggleMailFreqBarBtn" style="display:none !important;">⚙️ 频率：<span id="twMailFreqBadgeTxt">随机</span></button>
                  <button type="button" class="tw-reply-npc-btn" id="twOpenComposeMailBtn" style="border-color:var(--accent);font-weight:bold;">✍️ 写信</button>
                  <button type="button" class="tw-refresh-forum-btn tw-manual-refresh-btn" id="twRefreshMailboxBtn" style="padding:3px 9px;font-size:11px;">查收新信</button>
                </div>

              </div>
              <div id="twMailFreqConfigBar" style="display:none;background:var(--bg-sub);border:1px dashed var(--border-outer);border-radius:8px;padding:8px 10px;margin-bottom:8px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
                  <b style="font-size:11.5px;color:var(--accent-strong);">⏱️ 自动收信频率调节（手动点“查收新信”不受限）</b>
                </div>
                <div class="tw-chip-row" id="twMailFreqPresetChips" style="margin-bottom:6px;">
                  <span class="tw-chip" data-mcd="0" data-mprob="100">🔥 每轮必来(100%)</span>
                  <span class="tw-chip" data-mcd="1" data-mprob="65">🕊️ 常用(隔1轮·65%)</span>
                  <span class="tw-chip" data-mcd="2" data-mprob="50">🌙 适中(隔2轮·50%)</span>
                  <span class="tw-chip" data-mcd="99" data-mprob="0">🔕 纯手动(关闭自动)</span>
                </div>
                <div style="display:flex;align-items:center;gap:8px;font-size:11px;">
                  <span class="tw-label" style="white-space:nowrap;">冷却间隔：至少隔</span>
                  <input type="number" id="twMailCooldownInput" min="0" max="20" value="1" class="tw-input" style="width:52px;margin-bottom:0;padding:2px 5px;text-align:center;">
                  <span class="tw-label" style="white-space:nowrap;">轮 | 触发概率：</span>
                  <input type="range" id="twMailProbRange" min="0" max="100" step="5" value="65" style="flex:1;">
                  <b id="twMailProbValTxt" style="min-width:32px;text-align:right;color:var(--accent);">65%</b>
                </div>
              </div>
              <div class="tw-label" style="margin-bottom:7px;">随剧情推进，相关人物会随机寄来书信或口谕。</div>
              <div id="twMailComposeBox" style="display:none;background:var(--bg-sub);border:1.5px solid var(--border-outer);border-radius:8px;padding:9px 10px;margin-bottom:9px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <b style="color:var(--accent-strong);">✉️ 撰写新信笺</b>
                  <button type="button" class="tw-act-btn" id="twCloseComposeMailBtn">收起 ✕</button>
                </div>
                <div style="display:flex;gap:6px;align-items:center;margin-bottom:6px;">
                  <span class="tw-label" style="white-space:nowrap;">收信人：</span>
                  <select class="tw-select" id="twMailTargetSelect" style="margin-bottom:0;flex:1;padding:4px 8px;"></select>
                </div>
                <input class="tw-input" id="twMailSubjectInput" placeholder="信笺标题（可留空自动拟定）……">
                <textarea class="tw-textarea" id="twMailBodyInput" placeholder="写下你想对TA倾诉、试探、托付或询问的信中内容……"></textarea>
                <input class="tw-input" id="twMailGiftInput" placeholder="随信附赠小物（可选，如：亲手做的桂花糕、平安香囊）……">
                <button type="button" class="tw-refresh-forum-btn" id="twSendNewMailBtn" style="width:100%;padding:7px;">🕊️ 遣人投递并等候回信</button>
              </div>
              <div id="twMailboxMainView"></div>
            </div>
          </div>

          <div class="tw-tab-page" id="tw-page-world">
            <div class="tw-box" style="padding:9px 11px;">
              <div class="tw-sec-head">
                <span>🌐 太微宫闱与长安百坊实时动态</span>
                <button type="button" class="tw-refresh-forum-btn tw-manual-refresh-btn" id="twRefreshWorldBtn" style="padding:3px 10px;font-size:11px;">刷新动态</button>
              </div>
              <div class="tw-label" id="twMapCurrentLocHint">📍 当前所在场域：太微宫 · 甘露殿</div>
            </div>
            <div class="tw-box"><div class="tw-sec-head"><span>🏮 宫内各处实时动向</span><span class="tw-badge">太微宫禁</span></div><div id="twPalaceWorldList"></div></div>
            <div class="tw-box"><div class="tw-sec-head"><span>🐎 长安百坊与边塞动向</span><span class="tw-badge">宫墙之外</span></div><div id="twOutsideWorldList"></div></div>
            <div class="tw-box"><div class="tw-sec-head"><span>👥 相关NPC焦点动态</span><span class="tw-badge">群像交集</span></div><div id="twNpcFocusWorldList"></div></div>
          </div>

          <div class="tw-tab-page" id="tw-page-emperor">
            <div class="tw-box">
              <div class="tw-sec-head"><span>甘露殿起居秘录·偷窥圣上</span><div style="display:flex;gap:6px;align-items:center;"><button type="button" class="tw-refresh-forum-btn tw-manual-refresh-btn" id="twRefreshEmperorSpyBtn" style="padding:4px 10px;font-size:11px;">偷窥刷新</button></div></div>
              <div class="tw-label" style="margin-bottom:6px;" id="twSpySubHint">点击下方任意暗格即可打开独立详情页，查看萧承稷今日吃了什么、做了什么、秘阁查阅记录与更衣净手状态……</div>
              <div id="twEmperorSpyList"></div>
            </div>
          </div>

          <!-- ====== 仿真古代朋友圈（玉简留影）：移除风格栏、增加消息通知抽屉与定位 ====== -->
          <div class="tw-tab-page" id="tw-page-forum">
                        <div class="tw-moments-cover">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                <div>
                  <div class="tw-moments-cover-title">玉简留影 · 大景朋友圈</div>
                  <div class="tw-moments-cover-sub" id="twCurrentForumAuthorPreview">宫闱与百坊实时日常 · 自动同步开启</div>
                </div>
                <button type="button" class="tw-mini-btn" id="twClearAllMomentsBtn" style="padding:2px 8px;font-size:10px;background:rgba(158,36,30,0.65);border-color:#f2c4cc;">🗑️ 清空</button>
              </div>
              <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">
                <button type="button" class="tw-mini-btn api-btn" id="twTogglePublishMomentBtn" style="padding:3px 9px;font-size:10.5px;">发朋友圈</button>
                <button type="button" class="tw-mini-btn" id="twToggleMomentsNotifBtn" style="padding:3px 9px;font-size:10.5px;position:relative;"> 消息 <span id="twMomentsNotifCountBadge" style="display:none;background:#e6392e;color:#fff;border-radius:8px;padding:0 5px;font-size:9.5px;font-weight:bold;margin-left:2px;">0</span></button>
                <button type="button" class="tw-mini-btn tw-manual-refresh-btn" id="twRefreshForumBtn" style="padding:3px 9px;font-size:10.5px;">刷朋友圈</button>
              </div>
              <div class="tw-moments-user-float" id="twMomentsCoverUserBox"></div>
            </div>


            <!-- 朋友圈互动消息通知抽屉（点消息即可直接滚动定位到对应朋友圈） -->
            <div class="tw-box" id="twMomentsNotifBox" style="display:none;border:1.5px solid var(--gold);padding:8px 10px;margin-bottom:8px;">
              <div class="tw-sec-head" style="margin-bottom:5px;">
                <span>🔔 互动消息通知（点击直接定位至该动态）</span>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="tw-reply-npc-btn" id="twClearMomentsNotifBtn">清空通知</button>
                  <button type="button" class="tw-act-btn" id="twCloseMomentsNotifBtn">收起 ✕</button>
                </div>
              </div>
              <div id="twMomentsNotifList" style="max-height:165px;overflow-y:auto;"></div>
            </div>

            <div class="tw-box" style="padding:6px 9px;margin-bottom:8px;">
              <input class="tw-input" id="twSearch" style="margin-bottom:0;padding:4px 8px;" placeholder="🔍 搜索朋友圈姓名或动态内容……">
            </div>

            <div class="tw-box" id="twPublishMomentBox" style="display:none;border:1.5px solid var(--accent);">
              <div class="tw-sec-head">
                <span>📸 发布我的朋友圈动态</span>
                <button type="button" class="tw-act-btn" id="twClosePublishMomentBtn">收起 ✕</button>
              </div>
              <textarea class="tw-textarea" id="twNewBody" style="min-height:52px;" placeholder="写下你此刻的心情、见闻或日常分享（若提起某位NPC送过的信物或私聊话题，对方会认出来并回应）……"></textarea>
              <input class="tw-input" id="twNewImgDesc" placeholder="🖼️ 附上图片/留影画面描述（可选，如：案头刚插的一支红梅与热茶）……">
              <button type="button" class="tw-refresh-forum-btn" id="twSendPost" style="width:100%;padding:7px;">✨ 发布朋友圈并唤起熟人点赞评论</button>
            </div>

            <div id="twForumList"></div>
          </div>

          <div class="tw-tab-page" id="tw-page-theater">
            <div class="tw-box">
              <div class="tw-sec-head">
                <span>🎭 太微宫小剧场生成</span>
                <button type="button" class="tw-reply-npc-btn" id="twClearTheaterBtn">清空小剧场</button>
              </div>
              <div class="tw-chip-row" id="twTheaterChips">
                <span class="tw-chip" data-style="深夜甘露殿批阅奏章时的暗中温存与口是心非">甘露夜读</span><span class="tw-chip" data-style="萧承稷看到旁人与你说话后暗中吃醋并冷脸宣示主权">圣上吃醋</span>
                <span class="tw-chip" data-style="便装微服出宫同游长安上元灯会或曲江春水舫">微服夜游</span><span class="tw-chip" data-style="东西六宫或前朝受委屈时萧承稷突然驾临护短撑腰">御前护短</span><span class="tw-chip" data-style="平行时空长安富家公子萧四郎与你的初遇">平行番外</span>
              </div>
              <textarea class="tw-textarea" id="twTheaterPrompt" placeholder="自由输入想看的小剧场主题，留空则紧扣最新剧情随机生成……"></textarea>
              <div style="display:flex;gap:8px;">
                <button type="button" class="tw-mini-btn api-btn" id="twGenTheaterBtn" style="flex:1;padding:7px;">✨ 执笔生成画卷剧场</button>
                <button type="button" class="tw-mini-btn" id="twInsertTheaterBtn" style="color:var(--text-main);border-color:var(--border-soft);">填入酒馆输入框</button>
              </div>
            </div>
            <div class="tw-box" style="padding:10px;">
              <div class="tw-sec-head"><span>📜 泥金画卷 · 剧场展阅</span><span class="tw-badge">精装排版</span></div>
              <div id="twTheaterResult"></div>
            </div>
          </div>

          <div class="tw-tab-page" id="tw-page-tacit">
            <div class="tw-game-tabs">
              <button type="button" class="tw-game-tab-btn active" data-tacitmode="guess_xiao">🎯 我猜萧承稷（圣上阅卷打分）</button>
              <button type="button" class="tw-game-tab-btn" data-tacitmode="xiao_guess_me">👑 萧承稷猜我（我出题考圣上）</button>
            </div>
            <div class="tw-box">
              <div class="tw-sec-head">
                <span id="twTacitModeTitle">选择挑战主题（结合人设与剧情抽5题）</span>
                <button type="button" class="tw-refresh-forum-btn" id="twGenTacitQuizBtn">🎲 抽取5道新题</button>
              </div>
              <div class="tw-chip-row" id="twTacitTopicChips">
                <span class="tw-chip active" data-ttopic="日常小习惯与起居怪癖" onclick="var i=document.getElementById('twTacitCustomTopic');if(i)i.value=this.getAttribute('data-ttopic');this.parentNode.querySelectorAll('.tw-chip').forEach(c=>c.classList.remove('active'));this.classList.add('active');">🍵 小习惯</span>
                <span class="tw-chip" data-ttopic="恋爱心意、占有欲与吃醋反应" onclick="var i=document.getElementById('twTacitCustomTopic');if(i)i.value=this.getAttribute('data-ttopic');this.parentNode.querySelectorAll('.tw-chip').forEach(c=>c.classList.remove('active'));this.classList.add('active');">💞 恋爱吃醋</span>
                <span class="tw-chip" data-ttopic="红绡帐暖与闺房私密癖好（NSFW尺度）" onclick="var i=document.getElementById('twTacitCustomTopic');if(i)i.value=this.getAttribute('data-ttopic');this.parentNode.querySelectorAll('.tw-chip').forEach(c=>c.classList.remove('active'));this.classList.add('active');">🔥 闺房私密(NSFW)</span>
                <span class="tw-chip" data-ttopic="朝堂帝王心术与逆鳞底线" onclick="var i=document.getElementById('twTacitCustomTopic');if(i)i.value=this.getAttribute('data-ttopic');this.parentNode.querySelectorAll('.tw-chip').forEach(c=>c.classList.remove('active'));this.classList.add('active');">🗡️ 圣上逆鳞</span>
                <span class="tw-chip" data-ttopic="微服出宫吃喝玩乐偏好" onclick="var i=document.getElementById('twTacitCustomTopic');if(i)i.value=this.getAttribute('data-ttopic');this.parentNode.querySelectorAll('.tw-chip').forEach(c=>c.classList.remove('active'));this.classList.add('active');">🏮 微服喜好</span>
                <span class="tw-chip" data-ttopic="" onclick="var i=document.getElementById('twTacitCustomTopic');if(i){i.value='';i.focus();}this.parentNode.querySelectorAll('.tw-chip').forEach(c=>c.classList.remove('active'));this.classList.add('active');">✍️ 自定义主题（留空为纯盲盒）</span>
              </div>
              <input class="tw-input" id="twTacitCustomTopic" style="display:block !important;margin-bottom:0;margin-top:4px;" value="日常小习惯与起居怪癖" placeholder="点选上方标签，或点「✍️自定义主题」自由输入想考他的题目方向……">
            </div>
            <div class="tw-box">
              <div class="tw-sec-head">
                <span>默契考卷（共5题 · 古风白话）</span>
                <button type="button" class="tw-reply-npc-btn" id="twShareTacitToDmBtn" style="display:none;background:var(--accent);color:#fff;">📤 转发结果给萧承稷私聊</button>
              </div>
              <div id="twTacitQuestionsBox"><div class="tw-empty-hint">请先选定上方主题并点击「🎲 抽取5道新题」开启默契大考验！</div></div>
              <button type="button" class="tw-refresh-forum-btn" id="twSubmitTacitBtn" style="display:none;width:100%;padding:8px;margin-top:6px;">呈交萧承稷批阅打分</button>
              <div id="twTacitResultBox" style="display:none;margin-top:10px;"></div>
            </div>
          </div>

          <div class="tw-tab-page" id="tw-page-memorial">
            <div class="tw-box">
              <div class="tw-sec-head"><span>甘露殿御案 · 代圣上朱批奏章</span><div style="display:flex;gap:5px;"><button type="button" class="tw-reply-npc-btn" id="twNextMemorialBtn">换一封预设折子</button><button type="button" class="tw-reply-npc-btn" id="twAiMemorialBtn" style="background:var(--accent);color:#fff;">AI生成新折子</button></div></div>
              <div class="tw-memorial-scroll"><div style="font-size:11px;color:var(--text-sub);margin-bottom:3px;" id="twMemAuthor"></div><div style="font-size:13px;font-weight:bold;color:var(--accent-strong);margin-bottom:5px;" id="twMemTitle"></div><div style="font-size:12px;" id="twMemContent"></div></div>
              <div class="tw-chip-row" id="twMemorialQuickChips"></div>
              <div style="display:flex;gap:6px;"><input class="tw-input" id="twMemorialCustomInput" style="margin-bottom:0;" placeholder="亲手写下你的朱批……"><button type="button" class="tw-refresh-forum-btn" id="twSubmitMemorialBtn">朱批用印</button></div>
            </div>
            <div class="tw-box"><div class="tw-sec-head"><span>萧承稷的反应与朱批点评</span></div><div id="twMemorialReaction" style="line-height:1.75;min-height:65px;white-space:pre-wrap;">挑选或输入朱批后点击“朱批用印”，即可查看萧承稷的反应。</div></div>
          </div>

                    <div class="tw-tab-page" id="tw-page-music"></div>


          <div class="tw-tab-page" id="tw-page-settings">
            <div class="tw-box" style="display:none !important;">
              <select class="tw-select" id="twSaveSlotSelect"><option value="chat_bind">自动绑定当前聊天记录</option></select>
              <button type="button" id="twResetFabPosBtn">悬浮球恢复居中</button>
            </div>
            <div class="tw-box">
              <div class="tw-sec-head"><span>🖼️ 桌面壁纸与图标文字颜色</span><span class="tw-badge">默认主题壁纸已启用</span></div>
              <div class="tw-wp-preview" id="twWpPreviewBox">当前使用默认古风宫廷壁纸</div>
              <div style="display:flex;gap:6px;margin-bottom:7px;align-items:center;">
                <label class="tw-refresh-forum-btn" id="twUploadWpLabel" style="flex:1;padding:6px;text-align:center;cursor:pointer;display:inline-block;margin:0;">
                  📂 选择本地图片上传
                  <input type="file" id="twDirectWpFileInput" accept="image/*" style="display:none;">
                </label>
                <button type="button" class="tw-reply-npc-btn" id="twResetDefaultWpBtn" style="padding:6px 8px;font-size:11px;">恢复默认壁纸</button>
                <button type="button" class="tw-reply-npc-btn" id="twClearWpBtn" style="padding:6px 8px;font-size:11px;">纯色宣纸</button>
              </div>
              <div style="display:flex;gap:5px;margin-bottom:8px;">
                <input class="tw-input" id="twWpUrlInput" style="margin-bottom:0;flex:1;padding:4px 8px;" placeholder="或直接粘贴图片网络链接 (https://...)…">
                <button type="button" class="tw-reply-npc-btn" id="twApplyWpUrlBtn" style="padding:4px 9px;background:var(--accent);color:#fff;">应用链接</button>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;padding-bottom:7px;border-bottom:1px dashed var(--border-soft);">
                <span class="tw-label">桌面图标字体颜色：</span>
                <div style="display:flex;gap:4px;" id="twWpTextColorModeGroup">
                  <button type="button" class="tw-reply-npc-btn" data-wp-tmode="auto">✨ 自动随壁纸</button>
                  <button type="button" class="tw-reply-npc-btn" data-wp-tmode="dark">🖤 黑字</button>
                  <button type="button" class="tw-reply-npc-btn" data-wp-tmode="light">🤍 白字</button>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="tw-label" style="white-space:nowrap;">壁纸暗角遮罩浓度：</span>
                <input type="range" id="twWpMaskRange" min="0" max="75" value="16" style="flex:1;">
                <span class="tw-label" id="twWpMaskValTxt">16%</span>
              </div>
            </div>
            <div class="tw-box">
              <div class="tw-sec-head"><span>🎨 配色方案切换</span><span class="tw-badge">七色可选</span></div>
              <div class="tw-theme-grid">
                <button type="button" class="tw-theme-btn" data-theme-val="xuanpaper">古法宣黄</button><button type="button" class="tw-theme-btn" data-theme-val="palace">宫阙螺钿</button>
                <button type="button" class="tw-theme-btn" data-theme-val="newspaper">长安邸报</button><button type="button" class="tw-theme-btn" data-theme-val="white">纯白凝脂</button>
                <button type="button" class="tw-theme-btn" data-theme-val="celadon">天青汝窑</button><button type="button" class="tw-theme-btn" data-theme-val="obsidian">乌金藏经</button>
                <button type="button" class="tw-theme-btn" data-theme-val="rouge" style="grid-column:1 / -1;">薛涛花笺</button>
              </div>
            </div>
            <div class="tw-box">
              <div class="tw-sec-head"><span>自动刷新总控与分模块开关</span><span class="tw-badge" id="twAutoMasterStatusHint">总控开启中</span></div>
              <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;background:var(--bg-sub);border:1px solid var(--border-soft);border-radius:6px;margin-bottom:8px;">
                <div><b style="color:var(--accent-strong);">一键开启自动刷新</b><div class="tw-label">关闭总开关后可单独开关各模块自动刷新（删楼时同步回滚）</div></div>
                <button type="button" class="tw-toggle-btn" id="twMasterAutoToggleBtn">已开启</button>
              </div>
              <div id="twSubAutoSwitchList">
                <div class="tw-sub-switch-row" data-sub-row="plot"><span>① 剧情梳理（时间轴）</span><button type="button" class="tw-toggle-btn tw-sub-auto-btn" data-mod="plot">已开启</button></div>
                <div class="tw-sub-switch-row" data-sub-row="world"><span>② 宫闱动态（宫内/宫外/NPC）</span><button type="button" class="tw-toggle-btn tw-sub-auto-btn" data-mod="world">已开启</button></div>
                <div class="tw-sub-switch-row" data-sub-row="mailbox"><span>③ 鱼雁信匣（随剧情收信弹窗）</span><button type="button" class="tw-toggle-btn tw-sub-auto-btn" data-mod="mailbox">已开启</button></div>
                <div class="tw-sub-switch-row" data-sub-row="forum"><span>④ 玉简留影</span><button type="button" class="tw-toggle-btn tw-sub-auto-btn" data-mod="forum">已开启</button></div>
                <div class="tw-sub-switch-row" data-sub-row="dm"><span>⑤ 灵犀传音（NPC随机主动发消息）</span><button type="button" class="tw-toggle-btn tw-sub-auto-btn" data-mod="dm">已开启</button></div>
              </div>

            </div>


            <div class="tw-box">
              <div class="tw-sec-head">
                <span>🎭 正剧后台静默注入控制台</span>
                <span class="tw-badge" id="twBgInjectTokenBadge">当前注入：约 0 Token</span>
              </div>
              <div class="tw-label" style="margin-bottom:7px;">将小手机内的古风平行动态静默同步给酒馆AI（每轮自动覆盖不累加，且严守视角边界防止萧承稷全知）：</div>
              <div class="tw-sub-switch-row" style="padding:6px 4px;">
                <span><b>① 鱼雁信匣</b>（注入方式）</span>
                <select class="tw-select" id="twBgInjectMailModeSelect" style="width:155px;margin-bottom:0;padding:3px 6px;font-size:11px;">
                  <option value="auto">自动(最新3封+置顶)</option>
                  <option value="manual">仅手动勾选的信件</option>
                  <option value="off">关闭不注入</option>
                </select>
              </div>
              <div class="tw-sub-switch-row" style="padding:6px 4px;">
                <span><b>② 灵犀私聊</b>（单人传音记忆）</span>
                <select class="tw-select" id="twBgInjectDmModeSelect" style="width:155px;margin-bottom:0;padding:3px 6px;font-size:11px;">
                  <option value="auto">自动(近期私聊对象最新记录)</option>
                  <option value="active">仅当前选中传音对象</option>
                  <option value="off">关闭不注入</option>
                </select>
              </div>
              <div class="tw-sub-switch-row" style="padding:6px 4px;">
                <span><b>③ 相关NPC动态</b>（群像暗涌）</span>
                <button type="button" class="tw-toggle-btn on" id="twBgInjectNpcToggle">已开启</button>
              </div>
              <div class="tw-sub-switch-row" style="padding:6px 4px;">
                <span><b>④ 宫内外世界动态</b>（太微/长安风声）</span>
                <button type="button" class="tw-toggle-btn on" id="twBgInjectWorldToggle">已开启</button>
              </div>
              <details style="margin-top:7px;background:var(--bg-sub);padding:6px 8px;border-radius:6px;border:1px dashed var(--border-soft);">
                <summary style="font-size:11px;color:var(--accent-strong);cursor:pointer;font-weight:bold;">👁️ 点击展开预览当前实际注入给AI的后台文本</summary>
                <div id="twBgInjectPreviewText" style="font-size:10.5px;color:var(--text-sub);white-space:pre-wrap;margin-top:5px;line-height:1.5;max-height:140px;overflow-y:auto;">（暂无注入内容）</div>
              </details>
            </div>

            <div class="tw-box">
              <div class="tw-sec-head"><span>聊天记忆条数与剧情摘要设置</span><span class="tw-badge" id="twPlotPromptBadge">记忆${config.chatMemoryCount}条 · 摘要${config.plotWordLimit}字</span></div>
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;padding-bottom:7px;border-bottom:1px dashed var(--border-soft);"><span class="tw-label" style="white-space:nowrap;">单聊/群聊记忆携带条数：</span><input type="number" min="4" max="60" class="tw-input" id="twChatMemoryCountInput" style="margin-bottom:0;width:80px;" value="${config.chatMemoryCount}"><span class="tw-label">条</span></div>
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:7px;"><span class="tw-label" style="white-space:nowrap;">单幕摘要目标字数：</span><input type="number" min="15" max="300" class="tw-input" id="twPlotWordLimitInput" style="margin-bottom:0;width:85px;" value="${config.plotWordLimit}"><span class="tw-label">字以内</span></div>
              <textarea class="tw-textarea" id="twPlotCustomPromptInput" style="min-height:50px;"></textarea>
              <div style="display:flex;justify-content:flex-end;gap:6px;"><button type="button" class="tw-reply-npc-btn" id="twResetPlotPromptBtn" style="padding:4px 9px;font-size:11px;">恢复默认</button><button type="button" class="tw-reply-npc-btn" id="twSavePlotPromptBtn" style="padding:4px 11px;font-size:11px;background:var(--accent);color:#fff;">保存设置</button></div>
            </div>
            <div class="tw-box">
              <div class="tw-sec-head"><span>API 通道选择与配置保存</span><span class="tw-badge" id="twCurrentApiBadge">酒馆主 API</span></div>
              <div class="tw-api-mode-cards">
                <button type="button" class="tw-api-mode-card" id="twModeCardTavern" data-api-mode="tavern"><b>① 使用酒馆主 API</b><span>直接调用酒馆当前主模型接口</span></button>
                <button type="button" class="tw-api-mode-card" id="twModeCardCustom" data-api-mode="custom"><b>② 使用其他 API</b><span>自定义接口，支持保存多个配置</span></button>
              </div>
              <div id="twCustomApiFields" style="display:none;padding-top:4px;border-top:1px dashed var(--border-soft);">
                <div style="display:flex;gap:6px;align-items:center;margin-bottom:7px;"><span class="tw-label" style="white-space:nowrap;">已存配置：</span><select class="tw-select" id="twSavedApiPresetSelect" style="margin-bottom:0;flex:1;"><option value="">-- 新建 / 当前编辑配置 --</option></select><button type="button" class="tw-reply-npc-btn" id="twDeleteApiPresetBtn" style="padding:5px 8px;">删除</button></div>
                <div class="tw-label" style="margin-bottom:3px;">配置名称</div><input class="tw-input" id="twApiNameInput" placeholder="输入自定义配置名称">
                <div class="tw-label" style="margin-bottom:3px;">API 接口地址</div><input class="tw-input" id="twApiUrlInput" placeholder="https://api.openai.com/v1">
                <div class="tw-label" style="margin-bottom:3px;">API Key 密钥</div><input class="tw-input" id="twApiKeyInput" type="password" placeholder="sk-...">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span class="tw-label">模型名称</span><button type="button" class="tw-mini-btn api-btn" id="twFetchModelsBtn" style="padding:2px 8px;font-size:10.5px;">拉取模型</button></div>
                <input class="tw-input" id="twApiModelInput" placeholder="gpt-4o-mini / claude-3-5-sonnet / deepseek-chat">
                <div id="twModelSelectWrap" style="display:none;margin-bottom:8px;"><select class="tw-select" id="twModelSelectDropdown"></select></div>
              </div>
              <div style="display:flex;justify-content:space-between;gap:8px;margin-top:6px;">
                <button type="button" class="tw-mini-btn" id="twTestApiBtn" style="background:var(--bg-sub);color:var(--accent-strong);border-color:var(--border-outer);font-weight:bold;">测试当前 API</button>
                <button type="button" class="tw-mini-btn api-btn" id="twSaveConfigBtn">保存并启用配置</button>
              </div>
              <div class="tw-status-tip" id="twApiTestResult" style="margin-top:8px;margin-bottom:0;"></div>
            </div>
            <div class="tw-box">
              <div class="tw-sec-head"><span>API 调用监控日志</span><div style="display:flex;gap:6px;align-items:center;"><span class="tw-badge" id="twApiLogCountBadge">共 0 条</span><button type="button" class="tw-reply-npc-btn" id="twClearApiLogsBtn">清空日志</button></div></div>
              <div class="tw-log-list" id="twApiLogList"></div>
            </div>
          </div>
        </div>

        <div class="tw-phone-bottom-bar" id="twPhoneBottomHomeBar" style="position:relative;display:flex;align-items:center;justify-content:center;">
          <div class="tw-phone-home-pill" id="twPhoneHomePillBtn" title="点击返回太微玉简桌面"></div>
          <button type="button" id="twBottomBackBtn" title="返回上一级 / 桌面" style="position:absolute;right:22px;background:rgba(140,98,57,0.14);border:1px solid var(--border-soft);color:var(--accent-strong);border-radius:10px;padding:1px 9px;font-size:10.5px;font-weight:bold;cursor:pointer;line-height:1.35;font-family:inherit;">↩ 返回</button>
        </div>

      </div>
    </div>
  `;
  targetDoc.body.appendChild(rootEl);
  const fab = targetDoc.getElementById("twFabBall"), overlay = targetDoc.getElementById("twModalOverlay");
  let modalJustOpenedAt = 0;

  function syncFabVisibilityWithModal() {
    if (!fab || !overlay) return;
    const isModalOpen = !overlay.classList.contains("tw-hidden");
    fab.classList.toggle("tw-fab-hidden-when-open", isModalOpen);
  }

  function setModalOpenState(open) {
    if (!overlay) return;
    overlay.classList.toggle("tw-hidden", !open);
    syncFabVisibilityWithModal();
    if (open) {
      modalJustOpenedAt = Date.now();
      const targetApp = config.lastOpenApp || state.currentApp || "home";
      openAppPage(targetApp);
      if (targetApp === "chat") {
        const targetTab = config.lastActiveChatTab || state.activeChatTab || "dm";
        state.activeChatTab = targetTab;
        rootEl.querySelectorAll("button[data-chattab]").forEach(b => b.classList.toggle("active", b.dataset.chattab === targetTab));
        targetDoc.getElementById("tw-chat-pane-dm")?.classList.toggle("active", targetTab === "dm");
        targetDoc.getElementById("tw-chat-pane-chatroom")?.classList.toggle("active", targetTab === "chatroom");
        scrollChatBoxesToBottom();
      }
      clearFabGlowReminder();
      syncFromWorldbookAndChat(false);
    }
  }

  function scrollChatBoxesToBottom() {
    requestAnimationFrame(() => {
      const dmBox = targetDoc.getElementById("twDmBox");
      if (dmBox) dmBox.scrollTop = dmBox.scrollHeight;
      const roomBox = targetDoc.getElementById("twChatroomBox");
      if (roomBox) roomBox.scrollTop = roomBox.scrollHeight;
    });
  }

  function scrollPlotTimelineToBottom() {
    requestAnimationFrame(() => {
      const contentBox = rootEl.querySelector(".tw-content");
      if (contentBox && state.currentApp === "plot") {
        contentBox.scrollTop = contentBox.scrollHeight;
      }
    });
  }

      function handleSmartBackNavigation() {
    const dmPaneEl = targetDoc.getElementById("tw-chat-pane-dm");
    const dmRoomEl = targetDoc.getElementById("twDmChatRoomView");
    const isDmRoomVisible = state.currentApp === "chat" &&
      (state.activeChatTab === "dm" || (dmPaneEl && dmPaneEl.classList.contains("active"))) &&
      (state.dmViewMode === "room" || (dmRoomEl && dmRoomEl.style.display !== "none"));

    if (isDmRoomVisible) {
      if (state.dmActiveNpc) clearDmUnreadCount(state.dmActiveNpc);
      state.dmViewMode = "list";
      state.dmQuoteTarget = null;
      saveCurrentChatSessionData(false);
      renderDmSection();
      return;
    }
    if (state.currentApp === "mailbox" && (state.activeMailId !== null || state.mailComposeOpen)) {
      state.activeMailId = null;
      state.mailComposeOpen = false;
      renderMailboxSection();
      return;
    }

    if (state.currentApp === "emperor" && state.emperorActiveDetailKey) {
      state.emperorActiveDetailKey = null;
      renderEmperorSpySection();
      return;
    }
    openAppPage("home");
  }

  function openAppPage(appId, keepSubView = false) {
    state.currentApp = appId || "home";
    config.lastOpenApp = state.currentApp;
    saveConfig();
    clearAppBadgeCount(state.currentApp);

        if (state.currentApp === "chat" && !keepSubView) {
      state.dmViewMode = "list";
    }
    if (state.currentApp === "mailbox" && !keepSubView) {
      state.activeMailId = null;
      state.mailComposeOpen = false;
    }

    if (state.currentApp === "emperor" && !keepSubView) {
      state.emperorActiveDetailKey = null;
    }

    const isHome = state.currentApp === "home";
    const headerBar = targetDoc.getElementById("twAppHeaderBar");
    const backBtn = targetDoc.getElementById("twBackHomeBtn");
    const titleEl = targetDoc.getElementById("twAppHeaderTitle");

    if (headerBar) {
      headerBar.style.display = isHome ? "none" : "flex";
      headerBar.classList.toggle("home-mode", isHome);
    }
    if (backBtn) backBtn.style.display = isHome ? "none" : "inline-flex";
    if (titleEl && !isHome) {
      const meta = PHONE_APPS_META.find(a => a.id === state.currentApp);
      titleEl.textContent = meta ? meta.title : "太微宫闻录";
    }

    rootEl.querySelectorAll(".tw-tab-page").forEach(p => {
      p.classList.toggle("active", p.id === `tw-page-${state.currentApp}`);
    });
    const contentBox = rootEl.querySelector(".tw-content");
    if (state.currentApp === "plot") {
      scrollPlotTimelineToBottom();
      setTimeout(scrollPlotTimelineToBottom, 60);
    } else if (contentBox) {
      contentBox.scrollTop = 0;
    }
    if (state.currentApp === "chat") {
      scrollChatBoxesToBottom();
      setTimeout(scrollChatBoxesToBottom, 60);
    }
    if (state.currentApp === "mailbox") {
      renderMailboxSection();
    }
  }

  function renderPhoneHomeGrid() {
    const mainGrid = targetDoc.getElementById("twPhoneAppGrid");
    const dockGrid = targetDoc.getElementById("twPhoneDockGrid");
    if (!mainGrid || !dockGrid) return;
    const badges = state.appUnreadBadges || {};
    const buildBadgeHtml = (appId) => {
      const cnt = Number(badges[appId]) || 0;
      if (cnt <= 0) return "";
      return `<span class="tw-app-badge">${cnt > 99 ? "99+" : cnt}</span>`;
    };

    mainGrid.innerHTML = PHONE_APPS_META.map(app => `
      <div class="tw-app-item" data-open-app="${app.id}">
        <div class="tw-app-icon-wrap">
          <div class="tw-app-icon-box" style="background:${app.color};">${app.svg}</div>
          ${buildBadgeHtml(app.id)}
        </div>
        <div class="tw-app-name">${app.title}</div>
        <div class="tw-app-sub">${app.sub}</div>
      </div>
    `).join("");

    const plotApp = PHONE_APPS_META.find(a => a.id === "plot") || PHONE_APPS_META[0];
    dockGrid.innerHTML = `
      <div class="tw-app-item" data-open-app="plot" title="打开剧情梳理">
        <div class="tw-app-icon-wrap" style="margin-bottom:2px;">
          <div class="tw-app-icon-box" style="background:${plotApp.color};">${plotApp.svg}</div>
          ${buildBadgeHtml("plot")}
        </div>
        <div class="tw-app-name" style="font-size:10.5px;">剧情梳理</div>
      </div>

      <div class="tw-app-item tw-manual-refresh-btn" id="twBtnApiSync" title="一键同步刷新全部模块">
        <div class="tw-app-icon-wrap" style="margin-bottom:2px;">
          <div class="tw-app-icon-box" style="background:linear-gradient(145deg,#852922,#4a120e);">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff6e0" stroke-width="2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
          </div>
        </div>
        <div class="tw-app-name" style="font-size:10.5px;">刷新</div>
      </div>

      <div class="tw-app-item" id="twBtnClearAll" title="清空当前存档数据">
        <div class="tw-app-icon-wrap" style="margin-bottom:2px;">
          <div class="tw-app-icon-box" style="background:linear-gradient(145deg,#6e552b,#3d2e14);">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff6e0" stroke-width="1.9"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </div>
        </div>
        <div class="tw-app-name" style="font-size:10.5px;">清空</div>
      </div>

      <div class="tw-app-item" id="twBtnClose" title="收起关闭小手机">
        <div class="tw-app-icon-wrap" style="margin-bottom:2px;">
          <div class="tw-app-icon-box" style="background:linear-gradient(145deg,#3b332b,#1c1713);">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#f5dfb3" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </div>
        </div>
        <div class="tw-app-name" style="font-size:10.5px;">关手机</div>
      </div>
    `;
  }
  renderPhoneHomeGrid();

  function detectImageLuminance(imgSrc, callback) {
    if (!imgSrc) { callback(true); return; }
    const img = new Image();
    if (!imgSrc.startsWith("data:")) img.crossOrigin = "Anonymous";
    img.onload = function () {
      try {
        const cvs = targetDoc.createElement("canvas");
        cvs.width = 24; cvs.height = 24;
        const ctx = cvs.getContext("2d");
        ctx.drawImage(img, 0, 0, 24, 24);
        const data = ctx.getImageData(0, 0, 24, 24).data;
        let sum = 0, count = 0;
        for (let i = 0; i < data.length; i += 4) {
          const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
          sum += lum; count++;
        }
        const avgLum = count ? (sum / count) : 180;
        callback(avgLum >= 128);
      } catch (e) {
        callback(true);
      }
    };
    img.onerror = function () { callback(true); };
    img.src = imgSrc;
  }

  function applyCustomWallpaperToUI() {
    const wpEl = targetDoc.getElementById("twPhoneWallpaper");
    const maskEl = targetDoc.getElementById("twPhoneWallpaperMask");
    const panelEl = targetDoc.getElementById("twMainPanel");
    const previewEl = targetDoc.getElementById("twWpPreviewBox");
    const rangeEl = targetDoc.getElementById("twWpMaskRange");
    const valTxt = targetDoc.getElementById("twWpMaskValTxt");
    const urlInp = targetDoc.getElementById("twWpUrlInput");
    const dataUrl = getSavedWallpaperDataUrl();
    const maskOp = typeof config.wallpaperMaskOpacity === "number" ? config.wallpaperMaskOpacity : 0.16;

    if (rangeEl && targetDoc.activeElement !== rangeEl) rangeEl.value = Math.round(maskOp * 100);
    if (valTxt) valTxt.textContent = `${Math.round(maskOp * 100)}%`;
    if (maskEl) maskEl.style.background = `rgba(18, 12, 8, ${maskOp})`;
    if (urlInp && targetDoc.activeElement !== urlInp) {
      urlInp.value = (dataUrl && dataUrl.startsWith("http") && dataUrl !== DEFAULT_THEME_WALLPAPER_URL) ? dataUrl : "";
    }

    rootEl.querySelectorAll("#twWpTextColorModeGroup button").forEach(b => {
      const isAct = b.dataset.wpTmode === (config.wallpaperTextColorMode || "auto");
      b.style.background = isAct ? "var(--accent)" : "";
      b.style.color = isAct ? "#fff8eb" : "";
    });

    if (dataUrl) {
if (wpEl) {
        wpEl.style.backgroundImage = `url("${dataUrl}")`;
        wpEl.style.backgroundSize = "cover";
        wpEl.style.backgroundPosition = "center";
        wpEl.innerHTML = `<img src="${dataUrl}" onerror="if(this.dataset.fb){this.style.display='none';}else{this.dataset.fb='1';this.src='${DEFAULT_THEME_WALLPAPER_URL}';}" style="width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;">`;
      }      if (panelEl) {
        panelEl.classList.add("has-custom-wp");
        const mode = config.wallpaperTextColorMode || "auto";
        let useDarkText = true;
        if (mode === "dark") useDarkText = true;
        else if (mode === "light") useDarkText = false;
        else {
          const effectiveLight = config.detectedWpIsLight !== false && maskOp < 0.42;
          useDarkText = effectiveLight;
        }
        panelEl.classList.toggle("wp-text-dark", useDarkText);
        panelEl.classList.toggle("wp-text-light", !useDarkText);
      }
      if (previewEl) {
        const isDef = dataUrl === DEFAULT_THEME_WALLPAPER_URL;
        previewEl.style.backgroundImage = `url("${dataUrl}")`;
        previewEl.innerHTML = `<img src="${dataUrl}" onerror="this.onerror=null;this.src='${DEFAULT_THEME_WALLPAPER_URL}';" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;"><span style="position:relative;z-index:1;background:rgba(0,0,0,0.62);color:#fff8eb;padding:3px 9px;border-radius:12px;font-size:10.5px;">${isDef ? "已启用默认古风宫廷壁纸" : "已启用自定义壁纸"}</span>`;
      }
    } else {
      if (wpEl) {
        wpEl.style.backgroundImage = "none";
        wpEl.innerHTML = "";
      }
      if (panelEl) {
        panelEl.classList.remove("has-custom-wp", "wp-text-dark", "wp-text-light");
      }
      if (previewEl) {
        previewEl.style.backgroundImage = "none";
        previewEl.innerHTML = `<span style="font-size:11px;color:var(--text-sub);">当前使用纯色古风宣纸底纹</span>`;
      }
    }
  }
 applyCustomWallpaperToUI();
  hydrateWallpaperFromPersistentStores();
  setTimeout(hydrateWallpaperFromPersistentStores, 900);

  function compressAndSaveImageFile(file) {
    if (!file) return;
    showModuleSuccessToast("正在加载超清壁纸…");
    const reader = new FileReader();
    reader.onload = function (ev) {
      const rawDataUrl = ev.target?.result;
      if (!rawDataUrl) return;
      const img = new Image();
      img.onload = function () {
        try {
          const canvas = targetDoc.createElement("canvas");
          const maxW = 720, maxH = 1280;
          let w = img.width || 720, h = img.height || 1280;
          if (w > maxW || h > maxH) {
            const ratio = Math.min(maxW / w, maxH / h);
            w = Math.round(w * ratio);
            h = Math.round(h * ratio);
          }
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(img, 0, 0, w, h);
          // 阶梯压缩到 <= 420KB，确保 localStorage 与酒馆 global 变量都能稳存
          let outUrl = canvas.toDataURL("image/jpeg", 0.84);
          for (const q of [0.74, 0.64, 0.54, 0.45]) {
            if (outUrl.length <= 420000) break;
            outUrl = canvas.toDataURL("image/jpeg", q);
          }
          saveWallpaperDataUrl(outUrl);
          applyCustomWallpaperToUI();
          detectImageLuminance(outUrl, (isLight) => {
            config.detectedWpIsLight = isLight;
            saveConfig();
            applyCustomWallpaperToUI();
            showModuleSuccessToast(`超清壁纸已应用（已匹配${isLight ? "深色墨字" : "浅色金字"}）`);
          });
        } catch (err) {
          saveWallpaperDataUrl(rawDataUrl);
          applyCustomWallpaperToUI();
          showModuleSuccessToast("超清壁纸已应用");
        }
      };
      img.onerror = function () {
        saveWallpaperDataUrl(rawDataUrl);
        applyCustomWallpaperToUI();
        showModuleSuccessToast("壁纸已应用");
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  }

  targetDoc.getElementById("twDirectWpFileInput")?.addEventListener("change", (ev) => {
    const f = ev.target.files?.[0];
    if (f) compressAndSaveImageFile(f);
    ev.target.value = "";
  });

  targetDoc.getElementById("twApplyWpUrlBtn")?.addEventListener("click", () => {
    const u = targetDoc.getElementById("twWpUrlInput")?.value.trim() || "";
    if (!u) { showModuleSuccessToast("请先输入图片网络链接"); return; }
    saveWallpaperDataUrl(u);
    applyCustomWallpaperToUI();
    detectImageLuminance(u, (isLight) => {
      config.detectedWpIsLight = isLight;
      saveConfig();
      applyCustomWallpaperToUI();
      showModuleSuccessToast("网络壁纸应用成功");
    });
  });
  targetDoc.getElementById("twResetDefaultWpBtn")?.addEventListener("click", () => {
    targetWin.__twRuntimeWallpaper = DEFAULT_THEME_WALLPAPER_URL;
    saveWallpaperDataUrl(DEFAULT_THEME_WALLPAPER_URL);
    applyCustomWallpaperToUI();
    detectImageLuminance(DEFAULT_THEME_WALLPAPER_URL, (isLight) => {
      config.detectedWpIsLight = isLight;
      saveConfig();
      applyCustomWallpaperToUI();
      showModuleSuccessToast("已恢复默认主题壁纸");
    });
  });
  targetDoc.getElementById("twClearWpBtn")?.addEventListener("click", () => {
    saveWallpaperDataUrl("__NONE__");
    applyCustomWallpaperToUI();
    showModuleSuccessToast("已切换为纯色宣纸底纹");
  });
  targetDoc.getElementById("twWpMaskRange")?.addEventListener("input", (e) => {
    const v = Number(e.target.value) || 0;
    config.wallpaperMaskOpacity = Math.max(0, Math.min(0.85, v / 100));
    saveConfig();
    applyCustomWallpaperToUI();
  });
  targetDoc.getElementById("twWpTextColorModeGroup")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-wp-tmode]");
    if (!btn) return;
    config.wallpaperTextColorMode = btn.dataset.wpTmode || "auto";
    saveConfig();
    applyCustomWallpaperToUI();
  });

  rootEl.addEventListener("click", (e) => {
    if (e.target.closest("#twBottomBackBtn") || e.target.closest("#twBackHomeBtn")) {
      e.preventDefault();
      e.stopPropagation();
      handleSmartBackNavigation();
      return;
    }
    if (e.target.closest("#twBtnApiSync")) {
      e.preventDefault();
      e.stopPropagation();
      syncAllWithAI();
      return;
    }
    if (e.target.closest("#twBtnClearAll")) {
      e.preventDefault();
      e.stopPropagation();
      targetDoc.getElementById("twClearConfirmModal")?.classList.add("show");
      return;
    }
    if (e.target.closest("#twBtnClose")) {
      e.preventDefault();
      e.stopPropagation();
      setModalOpenState(false);
      return;
    }
    const appCard = e.target.closest("[data-open-app]");
    if (appCard) {
      if (Date.now() - modalJustOpenedAt < 380) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      openAppPage(appCard.dataset.openApp);
      return;
    }
  });
  targetDoc.getElementById("twPhoneBottomHomeBar")?.addEventListener("click", (e) => {
    if (e.target.closest("#twBottomBackBtn")) return;
    openAppPage("home");
  });

  rootEl.querySelectorAll("button[data-chattab]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeChatTab = btn.dataset.chattab || "dm";
      config.lastActiveChatTab = state.activeChatTab;
      saveConfig();
      rootEl.querySelectorAll("button[data-chattab]").forEach(b => b.classList.toggle("active", b === btn));
      targetDoc.getElementById("tw-chat-pane-dm")?.classList.toggle("active", state.activeChatTab === "dm");
      targetDoc.getElementById("tw-chat-pane-chatroom")?.classList.toggle("active", state.activeChatTab === "chatroom");
      scrollChatBoxesToBottom();
      setTimeout(scrollChatBoxesToBottom, 50);
    });
  });

  function pinFabToRightCenter(forceResetToCenter = false) {
    if (!fab) return;
    if (forceResetToCenter) { config.fabCustomTopRatio = null; saveConfig(); }
    fab.style.setProperty("position", "fixed", "important");
    fab.style.setProperty("right", "14px", "important");
    fab.style.setProperty("left", "auto", "important");
    fab.style.setProperty("bottom", "auto", "important");
    fab.style.setProperty("transform", "none", "important");
    const vh = targetWin.innerHeight || targetDoc.documentElement.clientHeight || 0;
    if (typeof config.fabCustomTopRatio === "number" && !isNaN(config.fabCustomTopRatio) && config.fabCustomTopRatio >= 0.05 && config.fabCustomTopRatio <= 0.92 && vh > 240) {
      const targetTopPx = Math.max(20, Math.min(vh - 76, Math.round(vh * config.fabCustomTopRatio)));
      fab.style.setProperty("top", `${targetTopPx}px`, "important");
    } else {
      fab.style.setProperty("top", "calc(50vh - 27px)", "important");
    }
  }
  pinFabToRightCenter(false);
  targetWin.addEventListener("resize", () => pinFabToRightCenter(false));

  let dragging = false, moved = false, startY = 0, startTop = 0;
  fab.addEventListener("pointerdown", (e) => {
    dragging = true; moved = false; startY = e.clientY;
    startTop = fab.getBoundingClientRect().top;
    try { fab.setPointerCapture(e.pointerId); } catch (err) {}
  });
  fab.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dy = e.clientY - startY;
    if (Math.abs(dy) > 5) moved = true;
    if (moved) {
      const vh = targetWin.innerHeight || targetDoc.documentElement.clientHeight || 800;
      const newTop = Math.max(20, Math.min(vh - 76, startTop + dy));
      fab.style.setProperty("top", `${newTop}px`, "important");
      config.fabCustomTopRatio = newTop / vh;
    }
  });
  fab.addEventListener("pointerup", (e) => {
    if (!dragging) return;
    dragging = false;
    try { fab.releasePointerCapture(e.pointerId); } catch (err) {}
    if (moved) {
      saveConfig();
    } else {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = overlay.classList.contains("tw-hidden");
      if (willOpen) modalJustOpenedAt = Date.now();
      setTimeout(() => setModalOpenState(willOpen), 45);
    }
  });
  fab.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
  });

  const gThemeBar = targetDoc.getElementById("twGroupThemeChips");
  if (gThemeBar) {
    let gDrag = false, gStartX = 0, gScrollLeft = 0;
    gThemeBar.addEventListener("pointerdown", (e) => { gDrag = true; gStartX = e.clientX; gScrollLeft = gThemeBar.scrollLeft; });
    gThemeBar.addEventListener("pointermove", (e) => { if (gDrag && Math.abs(e.clientX - gStartX) > 4) { gThemeBar.scrollLeft = gScrollLeft - (e.clientX - gStartX); } });
    ["pointerup", "pointerleave", "pointercancel"].forEach(ev => gThemeBar.addEventListener(ev, () => { gDrag = false; }));
  }

  targetWin.addEventListener("beforeunload", () => {
    if (state.isHydrated && hasSubstantialData(state)) saveCurrentChatSessionData(false);
  });

  targetDoc.getElementById("twResetFabPosBtn")?.addEventListener("click", () => {
    pinFabToRightCenter(true);
    showModuleSuccessToast("悬浮球已恢复居中位置");
  });

  targetDoc.getElementById("twCloseErrorBannerBtn")?.addEventListener("click", hideApiErrorBanner);
  targetDoc.getElementById("twClearApiLogsBtn")?.addEventListener("click", () => { state.apiLogs = []; renderApiLogs(); });

  // 支持点击顶部弹窗直接跳进对应联系人的私聊对话框（不停留在列表页）
  targetDoc.getElementById("twWechatBanner")?.addEventListener("click", (e) => {
    const banner = e.currentTarget;
    banner.classList.remove("show");
    setModalOpenState(true);
    const jumpApp = banner.dataset.jumpApp || "chat";
    const jumpChatTab = banner.dataset.jumpChatTab || "dm";
    const jumpNpc = banner.dataset.jumpNpc || "";
    const jumpMailId = banner.dataset.jumpMailId || "";
    openAppPage(jumpApp);
    if (jumpApp === "mailbox") {
      if (jumpMailId) state.activeMailId = Number(jumpMailId) || jumpMailId;
      renderMailboxSection();
    } else if (jumpApp === "forum" && jumpMailId) {
      setTimeout(() => scrollToMomentPostById(jumpMailId), 120);
    } else if (jumpApp === "chat") {
      state.activeChatTab = jumpChatTab;
      config.lastActiveChatTab = jumpChatTab;
      saveConfig();
      rootEl.querySelectorAll("button[data-chattab]").forEach(b => b.classList.toggle("active", b.dataset.chattab === jumpChatTab));
      targetDoc.getElementById("tw-chat-pane-dm")?.classList.toggle("active", jumpChatTab === "dm");
      targetDoc.getElementById("tw-chat-pane-chatroom")?.classList.toggle("active", jumpChatTab === "chatroom");
      if (jumpChatTab === "dm" && jumpNpc) {
        state.dmActiveNpc = jumpNpc;
        state.dmViewMode = "room"; // 直接进入对话框
        clearDmUnreadCount(jumpNpc);
        saveCurrentChatSessionData(false);
        renderDmSection();
        scrollChatBoxesToBottom();
      }
    }
  });

  targetDoc.getElementById("twGoCaughtDmBtn")?.addEventListener("click", () => {
    targetDoc.getElementById("twCatchModal")?.classList.remove("show");
    state.emperorActiveDetailKey = null;
    openAppPage("chat");
    state.activeChatTab = "dm";
    config.lastActiveChatTab = "dm";
    saveConfig();
    rootEl.querySelectorAll("button[data-chattab]").forEach(b => b.classList.toggle("active", b.dataset.chattab === "dm"));
    targetDoc.getElementById("tw-chat-pane-dm")?.classList.add("active");
    targetDoc.getElementById("tw-chat-pane-chatroom")?.classList.remove("active");
    state.dmActiveNpc = "萧承稷";
    state.dmViewMode = "room"; // 抓包后直接进入萧承稷对话框
    clearDmUnreadCount("萧承稷");
    saveCurrentChatSessionData(false);
    renderDmSection();
    scrollChatBoxesToBottom();
  });


  function setModuleRefreshing(modKey, isRef, tipMessage = "") {
    if (!state.refreshingModules) state.refreshingModules = {};
    state.refreshingModules[modKey] = isRef;
    const btnIds = MODULE_BTN_MAP[modKey] || [];
    btnIds.forEach(id => {
      const btn = targetDoc.getElementById(id);
      if (btn) {
        btn.disabled = isRef;
        btn.classList.toggle("disabled-gray", isRef);
      }
    });
    const anyActive = Object.values(state.refreshingModules).some(Boolean);
    state.isGlobalRefreshing = Boolean(state.refreshingModules.all);
    const tip = targetDoc.getElementById("twApiStatusBar");
    if (tip) {
      if (anyActive && tipMessage) {
        tip.classList.add("show");
        tip.textContent = tipMessage;
      } else if (!anyActive) {
        tip.classList.remove("show");
      }
    }
  }

  function setGlobalRefreshingState(isRefreshing, tipMessage = "") {
    ["all", "status", "plot", "actions", "mailbox", "world", "emperor", "forum"].forEach(k => setModuleRefreshing(k, isRefreshing, tipMessage));
  }

  function getPlotSummaryInstruction() {
    const uName = state.userName || detectCurrentUserName();
    const limit = Math.max(15, Math.min(300, Number(config.plotWordLimit) || DEFAULT_PLOT_WORD_LIMIT));
    const custom = (config.plotCustomPrompt || DEFAULT_PLOT_CUSTOM_PROMPT).trim();
    return `字数严格控制在 ${limit} 字以内；要求：${custom}，必须自然写出名字 ${uName}，严禁加方括号或圆括号解释`;
  }

  const getUserFullTag = () => {
    state.userName = detectCurrentUserName();
    return (state.userIdentity && state.userIdentity !== "未同步") ? state.userIdentity : "未同步";
  };

  function checkIsXiaoChat() {
    try {
      const chatEl = targetDoc.getElementById("chat");
      if (!chatEl) return true;
      const stCtx = targetWin.SillyTavern?.getContext?.() || window.SillyTavern?.getContext?.();
      if (stCtx) {
        if (stCtx.characterId === undefined && !stCtx.groupId) return false;
        const cName = String(stCtx.name2 || "") + String(stCtx.characters?.[stCtx.characterId]?.name || "");
        if (cName.includes("萧承稷") || cName.includes("太微") || cName.includes("大景")) return true;
        const lastMes = String(stCtx.chat?.[stCtx.chat.length - 1]?.mes || "");
        if (lastMes.includes("萧承稷") || lastMes.includes("<角色名>萧承稷") || lastMes.includes("太微宫") || lastMes.includes("甘露殿")) return true;
      }
      return true;
    } catch (e) { return true; }
  }

  let isCatchTriggering = false;

  targetWin.__twCheckTimer = setInterval(() => {
    try {
      if (sandboxWin !== targetWin && sandboxWin.frameElement && !sandboxWin.frameElement.isConnected) {
        destroyTaiweiUI();
        return;
      }
    } catch (e) {}

    if (targetDoc.hidden) return;

    if (!checkIsXiaoChat()) {
      rootEl.classList.add("tw-chat-inactive");
      setModalOpenState(false);
      return;
    }
    rootEl.classList.remove("tw-chat-inactive");
    const curCid = getCurrentChatFileId();
    if ((config.customSaveSlot || "chat_bind") === "chat_bind" && curCid !== "default_chat" && curCid !== state.boundChatId) {
      const nextKey = `${CHAT_BIND_VAR_KEY}_${curCid}`;
      const nextData = readFromTavernBackend(nextKey);
      state.boundChatId = curCid;
      state.currentSessionKey = nextKey;
      if (nextData && hasSubstantialData(nextData)) {
        explicitClearCurrentArchive();
        applyParsedPayloadToState(nextData);
        renderAll();
      } else {
        const rawMsgs = getRawChatList(0);
        if (!targetDoc.hidden && rawMsgs.length <= 2) {
          explicitClearCurrentArchive();
          syncFromWorldbookAndChat(false);
          renderAll();
        }
      }
      return;
    }

    if (!hasSubstantialData(state)) {
      if (loadChatSessionData(false)) renderAll();
    }
    const latestDetectedName = detectCurrentUserName();
    if (latestDetectedName && latestDetectedName !== state.userName) {
      const prevName = state.userName;
      state.userName = latestDetectedName;
      if (prevName && state.plotSummary.length) {
        state.plotSummary = state.plotSummary.map(item => ({
          ...item,
          summary: ensureUserNameInSummary(String(item.summary || "").split(prevName).join(latestDetectedName))
        }));
        saveCurrentChatSessionData(false);
      }
      config.lastKnownUserName = latestDetectedName;
      saveConfig();
      renderAll();
    }

    const empPage = targetDoc.getElementById("tw-page-emperor");
    const catchModal = targetDoc.getElementById("twCatchModal");
    if (overlay && !overlay.classList.contains("tw-hidden") && empPage && empPage.classList.contains("active") && state.emperorActiveDetailKey && state.emperorSpyData && (!catchModal || !catchModal.classList.contains("show")) && !isCatchTriggering) {
      state.emperorPeekAccumulatedSec = (Number(state.emperorPeekAccumulatedSec) || 0) + 1;
      if (state.emperorPeekAccumulatedSec >= (state.emperorNextTimeThresholdSec || 25)) {
        const meta = SPY_CARD_META.find(x => x.key === state.emperorActiveDetailKey);
        triggerEmperorCaughtEvent(meta ? meta.title : "起居秘录", "盯看秘录时间过久");
      }
    }
  }, 1000);

  const normalizeBaseUrl = (u) => (u || "").trim().replace(/\/+$/, "").replace(/\/(chat\/completions|models)$/, "");

  async function callAI(promptText, sourceName = "闻录请求") {
    state.userName = detectCurrentUserName();
    const fullPrompt = `${promptText}\n\n${getWorldAddressRules()}`;
    const startTime = Date.now();
    const modeLabel = config.apiMode === "custom" ? `自定义 · ${config.apiName || config.apiModel || "默认"}` : "酒馆主 API";
    try {
      let rawOut = "";
      if (config.apiMode === "custom") {
        const base = normalizeBaseUrl(config.apiUrl), key = (config.apiKey || "").trim(), model = (config.apiModel || "gpt-4o-mini").trim();
        if (!base || !key) throw new Error("未填写自定义 API 地址或 Key");
        const url = base.endsWith("/v1") ? `${base}/chat/completions` : `${base}/v1/chat/completions`;
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": `Bearer ${key}` },
          body: JSON.stringify({ model, messages: [{ role: "user", content: fullPrompt }], temperature: 0.88 })
        });
        if (!res.ok) {
          let errBody = ""; try { errBody = await res.text(); } catch (e) {}
          throw new Error(`HTTP ${res.status} ${errBody ? errBody.slice(0, 80) : res.statusText}`);
        }
        const data = await res.json();
        rawOut = data.choices?.[0]?.message?.content || "";
      } else {
        const th = targetWin.TavernHelper || window.TavernHelper || window;
        if (typeof th.generateRaw === "function") rawOut = await th.generateRaw({ ordered_prompts: [{ role: "user", content: fullPrompt }] });
        else if (typeof th.generate === "function") rawOut = await th.generate({ user_input: fullPrompt, should_stream: false });
        else if (typeof targetWin.generateQuietPrompt === "function") rawOut = await targetWin.generateQuietPrompt(fullPrompt, false, false);
        else throw new Error("未检测到酒馆主 API，请在设置切换为使用其他 API");
      }
      if (!rawOut || !String(rawOut).trim()) throw new Error("API 返回内容为空");
      const finalOut = enforceAddressingRules(rawOut);
      addApiLog({ source: sourceName, mode: modeLabel, status: "success", duration: Date.now() - startTime, detail: `返回 ${finalOut.length} 字：${cleanPureText(finalOut).slice(0, 55)}…` });
      return finalOut;
    } catch (err) {
      const errMsg = err?.message || String(err);
      addApiLog({ source: sourceName, mode: modeLabel, status: "error", duration: Date.now() - startTime, detail: `错误原因：${errMsg}` });
      showApiErrorBanner(sourceName, errMsg);
      throw err;
    }
  }

  function fillUserChatInput(text) {
    try {
      let cleaned = enforceAddressingRules(text || "");
      cleaned = cleaned
        .replace(/<[^>]+>/g, "")
        .replace(/^[\s#* fullwidth＃＊\-—=~`>+]+/gm, "")
        .replace(/[-—=]{2,}/g, "")
        .replace(/[`*~_]/g, "")
        .replace(/\n{2,}/g, "\n")
        .trim();

      const th = targetWin.TavernHelper || window.TavernHelper;
      if (th && typeof th.setInput === "function") {
        th.setInput(cleaned);
      } else {
        const el = targetDoc.getElementById("send_textarea") || targetDoc.querySelector("#send_form textarea");
        if (el) {
          el.value = cleaned;
          el.dispatchEvent(new Event("input", { bubbles: true }));
          el.focus();
        }
      }
      setModalOpenState(false);
    } catch (e) {}
  }

  const getTag = (s, t) => { const m = (s || "").match(new RegExp(`<${t}>([\\s\\S]*?)<\\/${t}>`, "i")); return m ? m[1].trim() : ""; };

  function getRawChatList(limit = 0) {
    const fullList = [], curUserName = detectCurrentUserName();
    try {
      const stCtx = targetWin.SillyTavern?.getContext?.() || window.SillyTavern?.getContext?.();
      if (stCtx?.chat?.length) {
        let aiCounter = 0;
        stCtx.chat.forEach((m, absIdx) => {
          const raw = m.mes || m.message || "", isUser = !!m.is_user;
          if (!isUser && raw) aiCounter++;
          if (raw) fullList.push({ absIdx, aiRoundNum: isUser ? 0 : aiCounter, name: isUser ? curUserName : (m.name || "萧承稷"), isUser, raw });
        });
        if (fullList.length) return limit > 0 ? fullList.slice(-limit) : fullList;
      }
    } catch (e) {}
    try {
      const allDom = Array.from(targetDoc.querySelectorAll("#chat .mes"));
      let aiCounter = 0;
      allDom.forEach((el, absIdx) => {
        const isUser = el.getAttribute("is_user") === "true";
        const name = isUser ? curUserName : (el.getAttribute("ch_name") || el.querySelector(".ch_name")?.textContent || "萧承稷");
        const raw = el.querySelector(".mes_text")?.innerHTML || el.querySelector(".mes_text")?.innerText || "";
        if (!isUser && raw) aiCounter++;
        if (raw) fullList.push({ absIdx, aiRoundNum: isUser ? 0 : aiCounter, name, isUser, raw });
      });
    } catch (e) {}
    return limit > 0 ? fullList.slice(-limit) : fullList;
  }

  const buildStableRoundId = (aiRoundNum, absIdx, cleanBody) => `ai_r${aiRoundNum}_m${absIdx}_${(cleanBody || "").slice(0, 24).replace(/\s+/g, "")}`;

  function pruneDeletedRoundsAndRestoreSnapshot() {
    try {
      const fullList = getRawChatList(0);
      const aliveRoundIds = new Set();
      let lastAliveRoundId = "";
      let maxAliveAiRoundNum = 0;

      fullList.forEach(m => {
        if (m.isUser) return;
        const body = stripMetaAndStatusTags(m.raw);
        if (!body) return;
        maxAliveAiRoundNum = Math.max(maxAliveAiRoundNum, m.aiRoundNum || 0);
        const rid = buildStableRoundId(m.aiRoundNum, m.absIdx, body);
        aliveRoundIds.add(rid);
        lastAliveRoundId = rid;
      });

      if (maxAliveAiRoundNum === 0) {
        if (state.plotSummary.length || (state.mailboxList && state.mailboxList.length) || state.posts.length) {
          state.plotSummary = [];
          state.mailboxList = [];
          state.posts = [];
          state.momentsNotifications = [];
          state.palaceDynamics = [];
          state.outsideDynamics = [];
          state.npcFocusDynamics = [];
          state.activeMailId = null;
          state.lastAutoProcessedRoundId = "";
          saveCurrentChatSessionData(true);
          if (typeof syncAncientWorldToTavernPrompt === "function") syncAncientWorldToTavernPrompt();
          renderAll();
        }
        return;
      }

      let hasChanged = false;
      const beforePlotLen = state.plotSummary.length;
      state.plotSummary = state.plotSummary.filter((node, idx) => {
        const rid = node.roundId || node.turnKey || "";
        if (rid.startsWith("ai_r")) return aliveRoundIds.has(rid);
        return idx < maxAliveAiRoundNum;
      });
      if (state.plotSummary.length !== beforePlotLen) hasChanged = true;

      // 删楼同步裁剪自动生成的朋友圈动态
      if (Array.isArray(state.posts) && state.posts.length) {
        const beforePostsLen = state.posts.length;
        state.posts = state.posts.filter(post => {
          if (!post) return false;
          if (post.roundId && post.roundId.startsWith("ai_r") && !aliveRoundIds.has(post.roundId)) return false;
          return true;
        });
        if (state.posts.length !== beforePostsLen) hasChanged = true;
      }

      if (Array.isArray(state.mailboxList) && state.mailboxList.length) {
        const beforeMailLen = state.mailboxList.length;
        state.mailboxList = state.mailboxList.filter(mail => {
          if (!mail) return false;
          if (mail.roundId && mail.roundId.startsWith("ai_r") && !aliveRoundIds.has(mail.roundId)) return false;
          if (typeof mail.roundNum === "number" && mail.roundNum > maxAliveAiRoundNum) return false;
          if (Array.isArray(mail.replies) && mail.replies.length) {
            const beforeRepLen = mail.replies.length;
            mail.replies = mail.replies.filter(rep => {
              if (rep.roundId && rep.roundId.startsWith("ai_r") && !aliveRoundIds.has(rep.roundId)) return false;
              if (typeof rep.roundNum === "number" && rep.roundNum > maxAliveAiRoundNum) return false;
              return true;
            });
            if (mail.replies.length !== beforeRepLen) hasChanged = true;
          }
          return true;
        });

        if (state.mailboxList.length !== beforeMailLen) {
          hasChanged = true;
          if (state.activeMailId && !state.mailboxList.some(m => String(m.id) === String(state.activeMailId))) {
            state.activeMailId = null;
          }
        }
      }

      if (hasChanged || (state.lastAutoProcessedRoundId && state.lastAutoProcessedRoundId.startsWith("ai_r") && !aliveRoundIds.has(state.lastAutoProcessedRoundId))) {
        state.lastAutoProcessedRoundId = lastAliveRoundId;
        if (lastAliveRoundId && state.roundSnapshots && state.roundSnapshots[lastAliveRoundId]) {
          const snap = state.roundSnapshots[lastAliveRoundId];
          if (Array.isArray(snap.palaceDynamics)) state.palaceDynamics = snap.palaceDynamics;
          if (Array.isArray(snap.outsideDynamics)) state.outsideDynamics = snap.outsideDynamics;
          if (Array.isArray(snap.npcFocusDynamics)) state.npcFocusDynamics = snap.npcFocusDynamics;
        }
        saveCurrentChatSessionData(false);
        if (typeof syncAncientWorldToTavernPrompt === "function") syncAncientWorldToTavernPrompt();
        renderAll();
      }
    } catch (e) {}
  }

  function getFullStoryContext() {
    const fullList = getRawChatList(0);
    const totalAiRounds = fullList.filter(m => !m.isUser && stripMetaAndStatusTags(m.raw).length > 0).length;
    const list = fullList.slice(-12);
    if (!list.length) return { historyText: "", lastSceneEnding: "", lastFullTurn: "", latestRoundText: "", latestRoundId: "", latestAiHasStatusBar: false, totalAiRounds: 0 };
    let latestAiHasStatusBar = false, latestAiMsg = null;
    for (let i = list.length - 1; i >= 0; i--) {
      if (!list[i].isUser) {
        latestAiMsg = list[i];
        const r = list[i].raw || "";
        latestAiHasStatusBar = Boolean(getTag(r, "时间") || getTag(r, "地点") || getTag(r, "好感度数值") || getTag(r, "心理活动") || getTag(r, "帝王日记"));
        break;
      }
    }
    const cleanedTurns = list.map((m) => ({
      absIdx: m.absIdx, aiRoundNum: m.aiRoundNum, name: m.name, isUser: m.isUser,
      body: stripMetaAndStatusTags(m.raw), timeTag: getTag(m.raw, "时间"), locTag: getTag(m.raw, "地点")
    })).filter(x => x.body.length > 0);
    if (!cleanedTurns.length) return { historyText: "", lastSceneEnding: "", lastFullTurn: "", latestRoundText: "", latestRoundId: "", latestAiHasStatusBar, totalAiRounds };
    const historyParts = cleanedTurns.slice(0, -1).map((t, i) => `第${i + 1}段·${t.name}：\n${t.body.length > 600 ? "…" + t.body.slice(-600) : t.body}`);
    const lastTurn = cleanedTurns[cleanedTurns.length - 1];
    const prevTurn = cleanedTurns.length >= 2 ? cleanedTurns[cleanedTurns.length - 2] : null;
    const lastFullTurn = lastTurn.body.length > 2200 ? "…" + lastTurn.body.slice(-2200) : lastTurn.body;
    const lastSceneEnding = lastTurn.body.slice(-550);
    const latestRoundText = (prevTurn ? `${prevTurn.name}：\n${prevTurn.body.slice(-600)}\n\n` : "") + `${lastTurn.name}：\n${lastFullTurn}`;
    let latestRoundId = "";
    let latestAiRoundNum = totalAiRounds;
    if (latestAiMsg) {
      latestAiRoundNum = latestAiMsg.aiRoundNum || totalAiRounds;
      const aiCleanBody = stripMetaAndStatusTags(latestAiMsg.raw);
      if (aiCleanBody) latestRoundId = buildStableRoundId(latestAiMsg.aiRoundNum, latestAiMsg.absIdx, aiCleanBody);
    }
    return { historyText: historyParts.join("\n\n"), lastFullTurn: `最新一楼完整剧情·${lastTurn.name}：\n${lastFullTurn}`, lastSceneEnding, latestRoundText, latestRoundId, latestAiRoundNum, latestAiHasStatusBar, totalAiRounds };
  }

    function getRelationshipAndFamiliarityContext() {
    const timelineTail = state.plotSummary.slice(-8).map((x, i) => `${i + 1}. [${x.time}·${x.location}] ${x.summary}`).join("\n");
    const { latestRoundText } = getFullStoryContext();
    const userPersona = getUserPersonaContext();
    const idLabel = state.userIdentity !== "未同步" ? state.userIdentity : state.userName;

    // 自动扫描本档全部时间轴与近期正剧中的【位分晋降 / 官职任免 / 禁足受罚】关键变动句，后台强制同步给所有模块AI！
    let rankSyncBlock = "";
    try {
      const recentRawMsgs = getRawChatList(16).map(m => stripMetaAndStatusTags(m.raw || "")).join("\n");
      const allPlotSums = (state.plotSummary || []).map(x => x.summary || "").join("\n");
      const combinedHistory = `${allPlotSums}\n${recentRawMsgs}`;
      const sentences = combinedHistory.split(/[。！？!?\n]+/).map(s => s.trim()).filter(Boolean);
      const rankChangeReg = /(晋封|册封|晋为|升为|封为|降为|贬为|黜为|降作|贬作|降位|贬位|夺去.*位分|削去.*位分|贬入冷宫|贬为庶人|复宠|恢复.*位分|禁足|撤去.*协理六宫|调任|升任|革职|停职)/;
      const matchedChanges = [];
      sentences.forEach(sen => {
        if (rankChangeReg.test(sen) && sen.length >= 4 && sen.length <= 95) {
          const cleanSen = cleanPureText(sen);
          if (cleanSen && !matchedChanges.includes(cleanSen)) matchedChanges.push(cleanSen);
        }
      });
      if (matchedChanges.length > 0) {
        rankSyncBlock = `\n6. 【🔥后台实时位分/官职/处境变动记忆库（最高优先级！小手机内所有NPC发消息、写信、发朋友圈、聊八卦时必须已知晓并严格同步以下变动，严禁再按变动前的旧位分说话！）】：\n   · ` + matchedChanges.slice(-6).join("\n   · ");
      }
    } catch (e) {}

    return `\n【当前世界背景、人设与时间线参考】：\n1. 当前身份：${idLabel}，当前地点：${state.location}，当前时间：${state.time}。\n2. ${state.userName} 的人设与性格特征：${userPersona || "（请直接根据下方近期剧情中她的言行举止、性情反应来推演）"}。\n3. 萧承稷对 ${state.userName} 好感度：${state.hasAffection ? state.affection : 0}（${state.stage || "【淡漠观察】"}），当前心情：${state.mood}。\n4. 近期时间轴脉络：\n${timelineTail || "刚开局"}\n5. 最新酒馆剧情节选：\n${latestRoundText ? latestRoundText.slice(-650) : "暂无"}${rankSyncBlock}`;
  }


  // ====== 三端记忆互通中枢：串联同一个 NPC 的【鱼雁信匣 + 灵犀私聊 + 朋友圈动态与评论】 ======
  function getNpcCrossAppMemoryBlock(npcName) {
    const { pureName } = parsePureNameAndRole(npcName || "");
    if (!pureName) return "";
    const uName = state.userName || detectCurrentUserName();
    const parts = [];

    // 1. 鱼雁信匣记忆（包含送过的礼物与回信）
    if (Array.isArray(state.mailboxList) && state.mailboxList.length) {
      const relatedMails = state.mailboxList.filter(m => {
        if (!m) return false;
        const sPure = parsePureNameAndRole(m.sender).pureName;
        const rPure = parsePureNameAndRole(m.recipient).pureName;
        return sPure === pureName || rPure === pureName || String(m.sender).includes(pureName) || String(m.recipient).includes(pureName);
      });
      if (relatedMails.length) {
        const mailLines = relatedMails.slice(0, 5).map(m => {
          const base = `· 书信《${m.title}》（${m.direction === "out" ? `${uName}寄给${pureName}` : `${pureName}寄给${uName}`}）：“${m.body}”${m.gift ? ` | 🎁随信送出礼物：【${m.gift}】` : ""}`;
          const rep = Array.isArray(m.replies) && m.replies.length
            ? "\n    " + m.replies.map(r => `↳ ${r.sender}回信：“${r.text}”${r.gift ? `（附礼：${r.gift}）` : ""}`).join("\n    ")
            : "";
          return base + rep;
        }).join("\n");
        parts.push(`【🕊️ 鱼雁信匣往来与送礼记忆】：\n${mailLines}`);
      }
    }

    // 2. 灵犀私聊记忆
    if (state.dmHistories && typeof state.dmHistories === "object") {
      const dmKey = Object.keys(state.dmHistories).find(k => parsePureNameAndRole(k).pureName === pureName);
      const dmList = dmKey ? state.dmHistories[dmKey] : [];
      const validDm = (Array.isArray(dmList) ? dmList : []).filter(x => !x.type && x.text).slice(-6);
      if (validDm.length) {
        const dmLines = validDm.map(x => `  · ${parsePureNameAndRole(x.sender).pureName}：“${x.text}”`).join("\n");
        parts.push(`【💬 灵犀传音私聊记忆】：\n${dmLines}`);
      }
    }

    // 3. 朋友圈（玉简留影）公开记忆（仅限该 NPC 自己发的动态、女主公开晒出的动态、或该 NPC 参与评论的动态）
    if (Array.isArray(state.posts) && state.posts.length) {
      const relatedPosts = state.posts.filter(p => {
        if (!p) return false;
        const aPure = parsePureNameAndRole(p.author).pureName;
        const hasNpcCmt = Array.isArray(p.comments) && p.comments.some(c => parsePureNameAndRole(c.user).pureName === pureName);
        return aPure === pureName || p.isSelfUser || hasNpcCmt;
      }).slice(0, 4);
      if (relatedPosts.length) {
        const momLines = relatedPosts.map(p => {
          const imgStr = p.imageDesc ? `[留影画境：${p.imageDesc}]` : "";
          const cmts = (p.comments || [])
            .filter(c => {
              const cu = parsePureNameAndRole(c.user).pureName;
              return cu === pureName || cu === uName || c.isSelfUser;
            })
            .slice(-4)
            .map(c => `${c.user}${c.replyTo ? `回复${c.replyTo}` : ""}：“${c.text}”`)
            .join("；");
          return `  · [${p.author}的公开朋友圈]：“${p.content}”${imgStr}${cmts ? ` | 评论：${cmts}` : ""}`;
        }).join("\n");
        parts.push(`【📸 朋友圈（玉简留影）公开动态记忆】：\n${momLines}`);
      }
    }

    // 🔒 最高优先级视角隔离锁：彻底阻断酒馆后台 <taiwei_world_context> 里其他 NPC 的私下信件泄露！
    const povIsolationRule = `\n【🔒 视角局限与私密信件隔离最高死命令（违者严重OOC）】：\n1. 鱼雁信匣中的书信是绝对一对一私密的！【${pureName}】只能知晓上方列出的、与【${pureName}本人】收发的书信与礼物！\n2. 即使你在上下文或 <taiwei_world_context> 中看到了沈砚、宋姑姑、赵怀安或其他任何人与 ${uName} 的“私下尺素/往来书信/私下传话”，只要收发信人不是【${pureName}】，且 ${uName} 未在当前私聊或公开朋友圈亲口告诉【${pureName}】，【${pureName}】在逻辑上 100% 毫不知情！严禁在私聊中提及、试探或点破任何其他 NPC 寄给 ${uName} 的信件内容与字句！\n`;

    if (!parts.length) return povIsolationRule;
    return `${povIsolationRule}\n【🔗 仅限 ${pureName} 本人与 ${uName} 知晓的跨端互通记忆（信匣+私聊+公开朋友圈）】：\n${parts.join("\n")}\n`;
  }

  // 兼容旧调用点，统一指向三端互通记忆
  function getNpcMailMemoryBlock(npcName) {
    return getNpcCrossAppMemoryBlock(npcName);
  }

  // 构建全局近期跨端记忆 + 历史朋友圈上下文记忆（供刷新朋友圈与评论时全员连续记忆）
  function getGlobalCrossAppSummaryForMoments() {
    const uName = state.userName || detectCurrentUserName();
    const lines = [];

    // 1. 历史朋友圈记忆（携带最近 10 条已发动态、附图描述与代表性评论）
    if (Array.isArray(state.posts) && state.posts.length) {
      const recentPosts = state.posts.slice(0, 10);
      lines.push(`【📸 朋友圈近期已发动态记忆（共${recentPosts.length}条，新动态与评论必须记住前面发过的内容，可自然延续前情、回应晒图或接梗，且严禁重复雷同！特に注意 ${uName} 发过的动态）】：`);
      recentPosts.forEach((p, idx) => {
        const who = p.isSelfUser ? `★${uName}(女主本人)` : p.author;
        const imgStr = p.imageDesc ? ` [附图：${p.imageDesc}]` : "";
        const cmtPreview = Array.isArray(p.comments) && p.comments.length
          ? ` | 评论区：` + p.comments.slice(-3).map(c => `${c.user}${c.replyTo ? `回${c.replyTo}` : ""}：“${c.text}”`).join("；")
          : "";
        lines.push(`  ${idx + 1}. [${who}]：“${p.content}”${imgStr}${cmtPreview}`);
      });
    }

    // 2. 鱼雁信匣近期书信与随信礼物记忆
    if (Array.isArray(state.mailboxList) && state.mailboxList.length) {
      state.mailboxList.slice(0, 4).forEach(m => {
        const giftTxt = m.gift ? `（随信附赠礼物：【${m.gift}】）` : "";
        lines.push(`· 信匣记录：${m.sender} 致 ${m.recipient}《${m.title}》：“${m.body.slice(0, 45)}…”${giftTxt}`);
      });
    }

    // 3. 灵犀私聊近期对话记忆
    if (state.dmHistories && typeof state.dmHistories === "object") {
      Object.keys(state.dmHistories).slice(0, 4).forEach(k => {
        const arr = (state.dmHistories[k] || []).filter(x => !x.type && x.text).slice(-2);
        if (arr.length) {
          lines.push(`· 私聊记录（与${parsePureNameAndRole(k).pureName}）：` + arr.map(x => `${x.sender}：“${x.text}”`).join(" / "));
        }
      });
    }

    if (!lines.length) return "";
    return `\n【🔗 朋友圈上下文与三端互通记忆库】：\n${lines.join("\n")}\n`;
  }


  function applyFallbackStatusIfMissing(fs) {
    if (!fs || typeof fs !== "object") return;
    if (fs.time && (state.time === "未同步" || !state.hasDirectStatusTags)) state.time = enforceAddressingRules(fs.time);
    if (fs.location && (state.location === "未同步" || !state.hasDirectStatusTags)) state.location = enforceAddressingRules(fs.location);
    if (fs.userIdentity && (state.userIdentity === "未同步" || !state.hasDirectStatusTags)) state.userIdentity = String(fs.userIdentity).trim();
    if (fs.clothes && (state.clothes === "未同步" || !state.hasDirectStatusTags)) state.clothes = enforceAddressingRules(fs.clothes);
    if (fs.pose && (state.pose === "未同步" || !state.hasDirectStatusTags)) state.pose = enforceAddressingRules(fs.pose);
    if (fs.mood && (state.mood === "未同步" || !state.hasDirectStatusTags)) state.mood = enforceAddressingRules(fs.mood);
    if (fs.innerThought && (!state.innerThought || !state.hasDirectStatusTags)) state.innerThought = enforceAddressingRules(fs.innerThought);
    if (fs.diary && (!state.diary || !state.hasDirectStatusTags)) state.diary = enforceAddressingRules(fs.diary);
    if (fs.todo1 && (!state.todo1 || !state.hasDirectStatusTags)) state.todo1 = enforceAddressingRules(fs.todo1);
    if (fs.todo2 && (!state.todo2 || !state.hasDirectStatusTags)) state.todo2 = enforceAddressingRules(fs.todo2);
        if (fs.affection !== undefined && !isNaN(Number(fs.affection)) && !state.hasAffection) {
      state.affection = Number(fs.affection); state.hasAffection = true;
    }

    if (fs.stage && (state.stage === "未同步" || !state.hasDirectStatusTags)) state.stage = enforceAddressingRules(fs.stage);
    saveCurrentChatSessionData(false);
  }

  function upsertTimelineNode(roundId, timeStr, locStr, summaryStr) {
    const cleanSum = ensureUserNameInSummary(summaryStr);
    if (!cleanSum) return;
    const nodeObj = { roundId: roundId || `manual_${Date.now()}`, time: enforceAddressingRules(timeStr || state.time || "延昭二年"), location: enforceAddressingRules(locStr || state.location || "太微宫"), summary: cleanSum };
    if (roundId) {
      const existingIdx = state.plotSummary.findIndex(x => (x.roundId || x.turnKey) === roundId);
      if (existingIdx >= 0) { state.plotSummary[existingIdx] = nodeObj; saveTimeline(); return; }
    }
    const lastIdx = state.plotSummary.length - 1;
    if (lastIdx >= 0 && state.plotSummary[lastIdx].summary === nodeObj.summary) return;
    state.plotSummary.push(nodeObj);
    saveTimeline();
  }

  async function syncFromWorldbookAndChat(triggerAuto = false) {
    try {
      if (!state.isHydrated || !hasSubstantialData(state)) loadChatSessionData(false);
      state.userName = detectCurrentUserName();
      const messages = getRawChatList(10);
      let latestAiFound = false;
      state.hasDirectStatusTags = false;
      for (let i = messages.length - 1; i >= 0; i--) {
        const raw = messages[i]?.raw || "";
        if (!raw) continue;
        const time = getTag(raw, "萧承稷时辰") || getTag(raw, "赫连城时辰") || getTag(raw, "时辰") || getTag(raw, "时间");
        const loc = getTag(raw, "萧承稷所在") || getTag(raw, "赫连城所在") || getTag(raw, "地点");
        const clothes = getTag(raw, "萧承稷衣冠") || getTag(raw, "穿着");
        const pose = getTag(raw, "萧承稷行止") || getTag(raw, "姿势");

        const mood = getTag(raw, "心情"), thought = getTag(raw, "心理活动");
        const rawAffTag = getTag(raw, "好感度数值") || getTag(raw, "好感度") || getTag(raw, "好感");
        const stage = getTag(raw, "好感度阶段");
        const uId = getTag(raw, "user身份"), inN = getTag(raw, "宫内见闻"), diary = getTag(raw, "帝王日记"), td1 = getTag(raw, "待办1"), td2 = getTag(raw, "待办2"), outN = getTag(raw, "宫外见闻");

        // 强力提取好感度数字：既支持 <好感度数值>51.5</好感度数值>，也兼容美化渲染后的“好感度数值：51 / 100”
        let parsedAff = NaN;
        if (rawAffTag && !rawAffTag.includes("{{")) {
          const numMatch = String(rawAffTag).match(/[+-]?\d+(?:\.\d+)?/);
          if (numMatch) parsedAff = Number(numMatch[0]);
        } else {
          const fallbackAffMatch = String(raw).match(/(?:<好感度(?:数值)?>|好感度(?:数值)?\s*[:：])\s*([+-]?\d+(?:\.\d+)?)/i);
          if (fallbackAffMatch) parsedAff = Number(fallbackAffMatch[1]);
        }

        if (time || loc || !isNaN(parsedAff) || stage || uId || inN || outN || thought || diary) {
          if (!latestAiFound && !messages[i].isUser) state.hasDirectStatusTags = true;
          if (time && !time.includes("{{")) state.time = time;
          if (loc && !loc.includes("{{")) state.location = enforceAddressingRules(loc);
          if (clothes && !clothes.includes("{{")) state.clothes = clothes;
          if (pose && !pose.includes("{{")) state.pose = pose;
          if (mood && !mood.includes("{{")) state.mood = mood;
          if (thought && !thought.includes("{{")) state.innerThought = enforceAddressingRules(thought);
          if (diary && !diary.includes("{{")) state.diary = enforceAddressingRules(diary);
          if (!isNaN(parsedAff)) { state.affection = parsedAff; state.hasAffection = true; }

          if (stage && !stage.includes("{{")) state.stage = stage;
          if (uId && !uId.includes("{{")) {
            state.userIdentity = uId.replace(/<[^>]+>/g, "").trim();
          }
          if (td1 && !td1.includes("{{")) state.todo1 = enforceAddressingRules(td1);
          if (td2 && !td2.includes("{{")) state.todo2 = enforceAddressingRules(td2);
          if (inN && !inN.includes("{{")) state.inNews = enforceAddressingRules(inN);
          if (outN && !outN.includes("{{")) state.outNews = enforceAddressingRules(outN);
          if (hasSubstantialData(state)) saveCurrentChatSessionData(false);
          break;
        }
        if (!messages[i].isUser) latestAiFound = true;
      }
    } catch (e) {}
    scanChatForActiveDmNpcs();
    renderAll();

    const { lastSceneEnding, latestRoundId, totalAiRounds } = getFullStoryContext();
    if (triggerAuto && totalAiRounds >= 2 && lastSceneEnding && latestRoundId) {
      if (state.isAutoRunning || state.lastAutoProcessedRoundId === latestRoundId) return;
      state.isAutoRunning = true;
      state.lastAutoProcessedRoundId = latestRoundId;
      saveCurrentChatSessionData(false);
      try { await runEnabledAutoRefreshTasks(latestRoundId, totalAiRounds); }
      finally { state.isAutoRunning = false; }
    }
  }

  // ====== 自动刷新总任务：新增自动刷新朋友圈（每轮自动置顶新增 2~3 条） ======
    // ====== 核心单次 API 合并刷新引擎（1次请求同时完成：状态卡 + 时间轴 + 宫闱动态 + 鱼雁信匣 + 朋友圈） ======
    async function executeUnifiedBatchSync(opts = { isAuto: false, currentRoundId: "" }) {
    await syncFromWorldbookAndChat(false);
    const isAuto = Boolean(opts.isAuto);
    const uName = state.userName || detectCurrentUserName();
    const ctxObj = getFullStoryContext() || {};
    const lastFullTurn = ctxObj.lastFullTurn || "";
    const lastSceneEnding = ctxObj.lastSceneEnding || "";
    const latestRoundText = ctxObj.latestRoundText || "";
    const latestRoundId = opts.currentRoundId || ctxObj.latestRoundId || "";
    const latestAiRoundNum = ctxObj.latestAiRoundNum || 1;
    const latestAiHasStatusBar = ctxObj.latestAiHasStatusBar;

    // 1. 判定本次需要合并生成的模块
    const doStatus = false;

    const alreadyInTimeline = Boolean(latestRoundId && state.plotSummary.some(x => (x.roundId || x.turnKey) === latestRoundId));
    const doPlot = isAutoModuleOn("plot") && (!isAuto || !alreadyInTimeline);
    const doWorld = isAutoModuleOn("world");
    const doForum = isAutoModuleOn("forum");
    const forumCountStr = "2";
    const forumMaxSlice = 2;

    // 1.5 判定「NPC随机轮数主动发私聊消息 (doAutoDm)」是否满足触发条件（每隔 1~3 轮不固定随机触发）
    const storeDm = targetWin.localStorage || localStorage;
    const dmCntKey = "tw_dm_rounds_since_last_" + getCurrentChatFileId();
    const dmTargetKey = "tw_dm_next_target_rounds_" + getCurrentChatFileId();
    let doAutoDm = false;
    if (isAuto && isAutoModuleOn("dm")) {
      let dmRoundsSince = Number(storeDm.getItem(dmCntKey) || 0) + 1;
      let dmTargetRounds = Number(storeDm.getItem(dmTargetKey) || 0);
      if (!dmTargetRounds || dmTargetRounds < 1) {
        dmTargetRounds = Math.floor(Math.random() * 3) + 1; // 随机 1~3 轮
        try { storeDm.setItem(dmTargetKey, String(dmTargetRounds)); } catch (e) {}
      }
      try { storeDm.setItem(dmCntKey, String(dmRoundsSince)); } catch (e) {}
      if (dmRoundsSince >= dmTargetRounds) {
        doAutoDm = true;
      }
    }

    // 2. 判定信匣是否满足触发条件（保底机制：每满 3~4 轮必来一封信，且未真正收到信前绝不清零计数！）
    const store = targetWin.localStorage || localStorage;
    const cdKey = "tw_mail_rounds_since_last_" + getCurrentChatFileId();
    const targetMailKey = "tw_mail_next_random_gap_" + getCurrentChatFileId();
    let doMail = false;
    if (!isAuto) {
      doMail = true;
    } else if (isAutoModuleOn("mailbox")) {
      let roundsSince = Number(store.getItem(cdKey) ?? state.mailRoundsSinceLast ?? 0) + 1;
      state.mailRoundsSinceLast = roundsSince;
      let nextRandomGap = Number(store.getItem(targetMailKey) || 0);
      if (!nextRandomGap || nextRandomGap < 2 || nextRandomGap > 4) {
        // 锁定在 3 或 4 轮（约 6~8 楼）必触发一次
        nextRandomGap = Math.random() < 0.5 ? 3 : 4;
        try { store.setItem(targetMailKey, String(nextRandomGap)); } catch (e) {}
      }
      try { store.setItem(cdKey, String(roundsSince)); } catch (e) {}
      // 只要累计轮数达到 3~4 轮（或者当前信匣一封信都还没有且已走过2轮），立刻强制触发收信！
      const isMailboxEmpty = !Array.isArray(state.mailboxList) || state.mailboxList.length === 0;
      if (roundsSince >= nextRandomGap || (isMailboxEmpty && roundsSince >= 2)) {
        doMail = true;
      }
    }



        if (!doStatus && !doPlot && !doWorld && !doMail && !doForum && !doAutoDm) return;


    // 3. 组装单次复合 JSON 结构与提示词要求（完整支持六大剧情线与防重复轮换）
    const relCtx = getRelationshipAndFamiliarityContext();
    const crossMem = typeof getGlobalCrossAppSummaryForMoments === "function" ? getGlobalCrossAppSummaryForMoments() : "";
    const plotInstruction = getPlotSummaryInstruction();
    const recentMailSenders = (state.mailboxList || []).slice(0, 4).map(m => `${m.sender}《${m.title}》`).join("、");
    const { isWifeRoute, isDancerRoute, isFolkGirlRoute, isReunionRoute, isHaremRoute, isMaidRoute } = detectActiveStoryBranchAndWorldbook();

    const schemaFields = [];
    const ruleNotes = [];

    if (doStatus) {
      schemaFields.push(`"fallbackStatus": {"time":"当前年号日期时辰","location":"萧承稷所在宫殿","userIdentity":"${state.userIdentity !== "未同步" ? state.userIdentity : uName}","clothes":"萧承稷衣着十字内","pose":"萧承稷动作十字内","mood":"四字情绪","innerThought":"萧承稷第一人称真实心声，自称朕，28字内","affection":${state.hasAffection ? state.affection : 10},"stage":"${state.stage !== "未同步" ? state.stage : "【淡漠观察】"}"}`);
    }
    if (doPlot) {
      schemaFields.push(`"latestTimelineNode": {"time":"本轮具体时间","location":"本轮具体地点","summary":"仅概括最新这一轮进展，遵守：${plotInstruction}"}`);
    }
        if (doWorld) {
      schemaFields.push(`"palaceDynamics": [{"npc":"纯姓名","event":"宫内实时动向50字内","tag":"宫殿地点"}],\n"outsideDynamics": [{"npc":"纯姓名","event":"长安或边关动向50字内","tag":"坊市或边关"}],\n"npcFocusDynamics": [{"npc":"纯姓名","event":"重点NPC在各自场所的行动55字内（严禁写准备写信或重复送礼）","tag":"人物动向"}]`);
      ruleNotes.push(`- 【宫闱动态】：palaceDynamics(3条)、outsideDynamics(3条)、npcFocusDynamics(3条)，npc字段一律只写纯姓名（不加位分括号），事件内容须同步最新剧情中的位分与官职升降，严禁与信匣送礼重复。`);
    }
    if (doMail) {
      schemaFields.push(`"newMail": {"sender":"寄信人姓名（后妃带位分，宫人带职责）","title":"紧扣本轮剧情的信笺标题8字内","seal":"四字印鉴","body":"直接回应或延伸本轮正剧事件的书信正文90至130字","gift":"随信附赠之物（无则填\\"无\\"）","isInvite":false}`);
      ruleNotes.push(`- 【鱼雁信匣（剧情第一优先级）】：必须严格读取本轮最新正剧剧情中发生的具体事件，挑选一位与本轮事件相关、未在现场与${uName}面对面独处且不在近期已寄信名单（${recentMailSenders || "无"}）中的人物，围绕本轮刚发生的事给${uName}寄信！若信中明确邀请${uName}去某处相见/赴约/同游/叙话，则 "isInvite" 填 true（此时不要送东西，"gift" 填 "无"）；若只是单纯送东西、叮嘱或问候，则 "isInvite" 填 false！`);
    }



    if (doForum) {
      const recentCooldownAuthors = [...new Set(
        (state.posts || []).slice(0, 10).filter(p => !p.isSelfUser && p.author).map(p => parsePureNameAndRole(p.author).pureName)
      )];
      const activePlotNpcs = state.dmNpcOptions
        .filter(x => x.inCurrentPlot && !recentCooldownAuthors.includes(x.name))
        .map(x => `${x.name}（${x.title}）`)
        .slice(0, 6)
        .join("、");
      const freshAutoPool = Object.entries(NPC_ROLE_LOOKUP)
        .filter(([name]) => {
          if (name === "萧四郎" || name === "萧四爷" || name === "萧承礼") return false;
          if (!isWifeRoute && ["赫连城", "洛城", "赫连勃", "赫连枭", "拓跋燕", "苍狼", "阿史那·苍", "胡老六"].includes(name)) return false;

          return !recentCooldownAuthors.includes(name) && !isNpcMatchingUser(name);
        })
        .map(([name, role]) => `${name}（${role}）`)
        .sort(() => Math.random() - 0.5)
        .slice(0, 12)
        .join("、");
            const curIdStr = (state.userIdentity && state.userIdentity !== "未同步") ? state.userIdentity : "当前剧情身份";
      const curLocStr = (state.location && state.location !== "未同步") ? state.location : "当前场景";
      const isOutPalaceNow = /民女|百姓|黑户|白身|舞姬|清倌|外妇|敌妻|夫人|西市|东市|平康坊|听雨楼|醉仙楼|浮玉山庄|延寿坊|崇仁坊|曲江|终南山|忘机观|坊间|宫外/.test(`${curIdStr} ${curLocStr}`);

      const routeFocusHint = isWifeRoute
        ? `当前 ${state.userName} 身份为【${curIdStr}（居${curLocStr}）】，请多刷赫连城（洛城）、浮玉山庄与使团众人（苍狼、晚晴、胡老六、拓跋燕）以及萧承稷与朝堂重臣挚友的动态！`
        : isDancerRoute
          ? `当前 ${state.userName} 身份为【${curIdStr}（${curLocStr}）】，请多刷听雨楼顾清商、琴师钟离弦、崔明远、洛青衣、柳三娘，以及萧承稷与微服挚友（谢无咎、霍惊弦、沈砚、陆靖、温言酌）的动态！`
          : isFolkGirlRoute
            ? `当前 ${state.userName} 身份为【${curIdStr}（${curLocStr}）】，请多刷萧承稷、沈砚、陆靖、谢无咎、霍惊弦、温言酌和长安街坊（柳三娘、白芷、沈星河、洛青衣、燕十三、秦老四、慧觉大师）的动态！`
            : isReunionRoute
              ? `当前 ${state.userName} 身处【破镜重圆线（当前身份：${curIdStr}，地点：${curLocStr}）】，请结合当前剧情已登场人物（${activePlotNpcs || "萧承稷、沈砚、陆靖、赵怀安、谢无咎、裴玄度、温言酌"}）及宫廷内外众人的日常来刷动态！`
              : isHaremRoute
                ? `当前 ${state.userName} 身份为【后宫·${curIdStr}（居${curLocStr}）】，请多刷萧承稷与挚友、东西六宫诸妃（秦昭华、苏枕月、崔清漪、卢婉兮、柳如絮、伽罗湮、沈青禾、韩怜儿）、书筠与阿禾及前朝近臣太医的动态！`
                : isOutPalaceNow
                  ? `当前 ${state.userName} 的实时身份为【${curIdStr}】、身处宫外【${curLocStr}】，请严格按照她当前的宫外身份与所处环境，优先刷她身边已登场的剧情人物（${activePlotNpcs || "萧承稷、谢无咎、霍惊弦、沈砚、陆靖、温言酌"}）以及长安坊市民间NPC（柳三娘、白芷、洛青衣、顾清商、钟离弦、沈星河、燕十三、秦老四等）的动态！`
                  : `当前 ${state.userName} 的实时身份为【${curIdStr}】、身处宫内【${curLocStr}】，请严格按照她当前的宫廷身份，优先刷与她产生交集的剧情人物（${activePlotNpcs || "萧承稷、赵怀安、小禄子、岁寒、惊蛰、沈砚、陆靖、温言酌、霍惊弦"}）、六尚局女官（苏云娘、沈碧螺、宋姑姑）及六宫娘娘的动态！`;


      schemaFields.push(`"momentsPosts": [{"author":"NPC纯姓名","location":"发布地点","content":"日常鲜活古风白话朋友圈正文28至65字（贴合各自官职位分性格，题材多样）","imageDesc":"附带的留影画面描述（无图则填\\"\\"）","likesUsers":["点赞NPC纯姓名1","点赞NPC纯姓名2"],"comments":[{"user":"评论NPC纯姓名","replyTo":"被回复NPC纯姓名（直接评动态则填\\"\\"）","text":"鲜活回复35字内"}]}]`);
      ruleNotes.push(`- 【玉简留影（朋友圈防重复铁律）】：生成 ${forumCountStr} 条实名动态（每条配 3~4 条评论），${routeFocusHint}。**严禁让近期刚发过帖的冷却人物【${recentCooldownAuthors.join("、") || "无"}】再次担任发帖人 author**！请优先从本轮新鲜轮换池【${freshAutoPool}】中挑选互不相同的角色发帖，每条题材必须不同，最多 1 条提及 ${uName}；author、user、replyTo 均只写纯姓名，严禁替 ${uName} 发动态或评论！`);
    }
        if (doAutoDm) {
      const memLimit = Math.max(6, Math.min(60, Number(config.chatMemoryCount) || 20));
      const dmMemoryLines = [];
      Object.entries(state.dmHistories || {}).forEach(([k, arr]) => {
        if (!Array.isArray(arr) || !arr.length) return;
        const pure = parsePureNameAndRole(k).pureName;
        const validMsgs = arr.filter(m => !m.type && m.text).slice(-Math.min(8, memLimit));
        if (validMsgs.length) {
          dmMemoryLines.push(`  · [与${pure}已聊过的私聊记录]：` + validMsgs.map(m => `${m.sender}：“${m.text}”`).join(" ➔ "));
        }
      });
      const dmMemoryBlock = dmMemoryLines.length ? `\n    【目前已有的私聊记忆（严禁重复以下已经问过或聊过的话！）】：\n${dmMemoryLines.slice(0, 6).join("\n")}` : "";

      schemaFields.push(`"autoDmMessage": {"sender":"主动发消息的NPC纯姓名","title":"极简职位或身份","messages":["第一条全新私聊消息15至45字","第二条补充消息（可选）"]}`);
      ruleNotes.push(`- 【灵犀传音（NPC随剧情主动发私聊·严禁重复与严禁上帝视角）】：挑 1 位此时未与${uName}当面独处交谈的 NPC 主动发来 1~2 条私聊。**① 防重复铁律：请先核对下方已有的私聊记忆，凡是之前在私聊里已经问过的问题、送过的东西或${uName}已回复过的事，绝对禁止换个说法再问一遍！必须顺着最新一轮正剧的新进展或开启全新话题！② 严守信息差：若该NPC刚才在正剧中未出场，严禁未卜先知点破现场细节！**${dmMemoryBlock}`);
    }



    const prompt = `你是《太微宫闻录》全模块合一总控史官。请通过这一次回复，同时完成以下所有开启模块的同步推演！
${ruleNotes.join("\n")}
${crossMem}
本轮最新剧情：
${latestRoundText || lastFullTurn}
${lastSceneEnding}
${relCtx}
请严格输出一个纯 JSON 对象（不要任何多余解释，严格包含以下字段）：
{
${schemaFields.join(",\n")}
}`;

    const resp = await callAI(prompt, isAuto ? "全模块单次自动同步" : "全模块单次一键刷新");
    const cleanJsonStr = String(resp || "").replace(/```json|```/gi, "").trim();
    const m = cleanJsonStr.match(/{[\s\S]*}/);
    if (!m) return;

    const p = JSON.parse(m[0]);

    // ① 解析状态卡
    if (doStatus && p.fallbackStatus) {
      applyFallbackStatusIfMissing(p.fallbackStatus);
    }

    // ② 解析故事时间轴
    if (doPlot && p.latestTimelineNode && (p.latestTimelineNode.summary || p.latestTimelineNode.event)) {
      upsertTimelineNode(latestRoundId, p.latestTimelineNode.time, p.latestTimelineNode.location, p.latestTimelineNode.summary || p.latestTimelineNode.event);
      addAppBadgeCount("plot", 1);
    }

    // ③ 解析宫闱动态
    if (doWorld) {
      if (Array.isArray(p.palaceDynamics)) state.palaceDynamics = p.palaceDynamics.map(x => ({ npc: enforceAddressingRules(x.npc), event: enforceAddressingRules(x.event), tag: enforceAddressingRules(x.tag || "太微宫内") }));
      if (Array.isArray(p.outsideDynamics)) state.outsideDynamics = p.outsideDynamics.map(x => ({ npc: enforceAddressingRules(x.npc), event: enforceAddressingRules(x.event), tag: enforceAddressingRules(x.tag || "宫墙之外") }));
      if (Array.isArray(p.npcFocusDynamics)) state.npcFocusDynamics = p.npcFocusDynamics.map(x => ({ npc: enforceAddressingRules(x.npc), event: enforceAddressingRules(x.event), tag: enforceAddressingRules(x.tag || "相关NPC") }));
      addAppBadgeCount("world", 1);
    }

    // ④ 解析鱼雁信匣来信（成功入匣后才归零计数；若AI在合并JSON里漏写了newMail，自动触发独立补发！）
    if (doMail) {
      if (p.newMail && p.newMail.sender && p.newMail.body) {
        const nm = p.newMail;
        const senderStd = getDynamicMailSenderLabel(enforceAddressingRules(nm.sender));
        if (!isNpcMatchingUser(senderStd)) {
          state.mailRoundsSinceLast = 0;
          const nextGap = Math.random() < 0.5 ? 3 : 4;
          try {
            store.setItem(cdKey, "0");
            store.setItem(targetMailKey, String(nextGap));
          } catch (err) {}
          const giftClean = (nm.gift && nm.gift !== "无" && nm.gift !== "none") ? enforceAddressingRules(nm.gift) : "";
        const newMailObj = {
          id: Date.now() + 10,
          roundId: latestRoundId || "",
          roundNum: latestAiRoundNum || 0,
          direction: "in",
          unread: true,
          injectToBg: false,
          isInvite: typeof nm.isInvite === "boolean" ? nm.isInvite : undefined,
          inviteStatus: "pending",
          sender: senderStd,
          recipient: uName,
          time: state.time !== "未同步" ? state.time : "刚刚",
          title: enforceAddressingRules(nm.title || `${senderStd}来信`),
          seal: enforceAddressingRules(nm.seal || "谨封"),
          body: cleanPureText(nm.body),
          gift: giftClean,
          replies: []
        };

          state.mailboxList.unshift(newMailObj);
          addAppBadgeCount("mailbox", 1);
          showWechatNotification(
            `🕊️ 收到【${senderStd}】的来信`,
            `《${newMailObj.title}》：${newMailObj.body}`,
            { app: "mailbox", mailId: String(newMailObj.id) }
          );
        }
      } else if (typeof checkAndReceivePlotMail === "function") {
        // 兜底保障：如果合并请求里AI偷懒漏写了newMail字段，立即调用独立收信函数100%补发一封！
        setTimeout(() => checkAndReceivePlotMail(null, false), 600);
      }
    }

    // ⑤ 解析朋友圈（玉简留影）并强制去重置顶追加
    if (doForum && Array.isArray(p.momentsPosts) && p.momentsPosts.length) {
      const rawPosts = p.momentsPosts.filter(x => !isNpcMatchingUser(x.author || x.user));
      const batchSeenAuthors = new Set((state.posts || []).slice(0, 3).map(post => parsePureNameAndRole(post.author).pureName));
      const dedupedRawPosts = [];
      for (const item of rawPosts) {
        const candAuthor = pickForumNick(item, Math.floor(Math.random() * 12));
        if (!batchSeenAuthors.has(candAuthor) || dedupedRawPosts.length === 0) {
          batchSeenAuthors.add(candAuthor);
          dedupedRawPosts.push({ ...item, _resolvedAuthor: candAuthor });
        }
      }

      const newPosts = dedupedRawPosts.slice(0, forumMaxSlice).map((x, i) => {
        const authorPure = x._resolvedAuthor || pickForumNick(x, i);
        const likesArr = Array.isArray(x.likesUsers)
          ? x.likesUsers.map(u => normalizeMomentsRealName(u)).filter(u => u && !isNpcMatchingUser(u))
          : [];
        return {
          id: Date.now() + i + Math.floor(Math.random() * 1000),
          roundId: isAuto ? (latestRoundId || "") : "",
          isSelfUser: false,
          author: authorPure,
          location: enforceAddressingRules(x.location || ""),
          time: state.time !== "未同步" ? state.time : "刚刚",
          content: pickForumText(x),
          imageDesc: x.imageDesc && String(x.imageDesc).trim() && x.imageDesc !== "无" ? enforceAddressingRules(String(x.imageDesc).trim()) : "",
          likesUsers: likesArr,
          likes: likesArr.length || (Math.floor(Math.random() * 10) + 2),
          liked: false,
          comments: Array.isArray(x.comments)
            ? x.comments
                .filter(c => !isNpcMatchingUser(c.user || c.nick || c.author))
                .map((c, cIdx) => ({
                  isSelfUser: false,
                  user: pickForumNick(c, i * 5 + cIdx + 1),
                  replyTo: c.replyTo && String(c.replyTo).trim() ? normalizeMomentsRealName(c.replyTo) : "",
                  text: pickForumText(c)
                }))
                .filter(c => c.text)
            : []
        };
      });
      if (!Array.isArray(state.posts)) state.posts = [];
      state.posts = [...newPosts, ...state.posts];
      if (state.posts.length > 60) state.posts = state.posts.slice(0, 60);
      addAppBadgeCount("forum", newPosts.length);
    }
    // ⑥ 解析 NPC 随机轮数主动发来的私聊消息
    if (doAutoDm && p.autoDmMessage && p.autoDmMessage.sender && Array.isArray(p.autoDmMessage.messages) && p.autoDmMessage.messages.length) {
      const dmObj = p.autoDmMessage;
      const { pureName: dmPure, role: dmRole, dropdownLabel: dmDisplay } = parsePureNameAndRole(enforceAddressingRules(dmObj.sender), enforceAddressingRules(dmObj.title || ""));
      if (dmPure && !isNpcMatchingUser(dmPure)) {
        // 重置计数并随机生成下一次触发的不固定轮数（1~3轮）
        const nextRandomRounds = Math.floor(Math.random() * 3) + 1;
        try {
          storeDm.setItem(dmCntKey, "0");
          storeDm.setItem(dmTargetKey, String(nextRandomRounds));
        } catch (e) {}

        let matchedOpt = state.dmNpcOptions.find(x => parsePureNameAndRole(x.id || x.name).pureName === dmPure);
        if (!matchedOpt) {
          matchedOpt = {
            id: dmPure,
            name: dmPure,
            display: dmDisplay,
            title: dmRole || "剧情人物",
            seal: `${dmPure.slice(0, 2)}私印`,
            personality: "贴合当前正剧剧情与人设",
            inCurrentPlot: true,
            isDynamic: true
          };
          state.dmNpcOptions.splice(1, 0, matchedOpt);
          deduplicateDmNpcOptions();
        }
        const targetId = matchedOpt.id;
        if (!Array.isArray(state.dmHistories[targetId])) state.dmHistories[targetId] = [];
        state.dmHistories[targetId].push({ type: "system", text: `🔔 ${dmPure} 随剧情主动向你发来传音` });

        let lastDmTxt = "";
        let dmAdded = 0;
        dmObj.messages.slice(0, 2).forEach(rawMsg => {
          const cleanTxt = cleanPureText(rawMsg);
          if (cleanTxt) {
            state.dmHistories[targetId].push({ sender: dmPure, text: cleanTxt, self: false });
            lastDmTxt = cleanTxt;
            dmAdded++;
          }
        });
        if (dmAdded > 0) {
          addDmUnreadCount(targetId, dmAdded, true);
          addAppBadgeCount("chat", dmAdded);
          showWechatNotification(
            `💬 ${dmPure}（主动传音）`,
            lastDmTxt,
            { app: "chat", chatTab: "dm", npc: targetId }
          );
        }

      }
    }

    if (latestRoundId) saveRoundSnapshot(latestRoundId);
    saveCurrentChatSessionData(false);
    if (typeof syncAncientWorldToTavernPrompt === "function") syncAncientWorldToTavernPrompt();
    renderAll();
  }


    async function runEnabledAutoRefreshTasks(currentRoundId = "", totalAiRounds = 0) {
    const runStatus = isAutoModuleOn("status"), runPlot = isAutoModuleOn("plot"), runWorld = isAutoModuleOn("world"), runMail = isAutoModuleOn("mailbox"), runForum = isAutoModuleOn("forum"), runDm = isAutoModuleOn("dm");
    if (!runStatus && !runPlot && !runWorld && !runMail && !runForum && !runDm) return;

    setGlobalRefreshingState(true, "正在自动同步，时间较长…");
    try {
      await executeUnifiedBatchSync({ isAuto: true, currentRoundId });
      showModuleSuccessToast("自动同步完成", true);
    } catch (e) {}
    finally {
      setGlobalRefreshingState(false);
    }
  }

  async function autoGenerateCorePlotData(fromGlobalTask = false, opts = { doStatus: true, doPlot: true }) {
    if (!fromGlobalTask) {
      if (opts.doStatus) setModuleRefreshing("status", true, "状态卡刷新中…");
      if (opts.doPlot) setModuleRefreshing("plot", true, "剧情梳理刷新中…");
    }
    try {
      await syncFromWorldbookAndChat(false);
      const uName = state.userName;
      const { latestRoundText, latestRoundId, latestAiHasStatusBar } = getFullStoryContext();
      const needFallbackStatus = opts.doStatus && (!latestAiHasStatusBar || state.clothes === "未同步" || !state.innerThought || !fromGlobalTask);
      const existingTail = state.plotSummary.slice(-4).map((x, i) => `${i + 1}. [${x.time} · ${x.location}] ${ensureUserNameInSummary(x.summary)}`).join("\n");
      const plotInstruction = getPlotSummaryInstruction();
      const promptParts = [];
      if (needFallbackStatus) {
        promptParts.push(`"fallbackStatus": {"time":"当前年号日期时辰","location":"萧承稷所在宫殿","userIdentity":"${state.userIdentity !== "未同步" ? state.userIdentity : uName}","clothes":"萧承稷衣着十字内","pose":"萧承稷动作十字内","mood":"四字情绪","innerThought":"萧承稷第一人称真实心声，自称朕，28字内","affection":${state.hasAffection ? state.affection : 10},"stage":"${state.stage !== "未同步" ? state.stage : "【淡漠观察】"}"}`);
      }
      if (opts.doPlot) {
        promptParts.push(`"latestTimelineNode": {"time":"本轮具体时间","location":"本轮具体地点","summary":"仅概括最新这一轮新进展，遵守要求：${plotInstruction}"}`);
      }
      if (!promptParts.length) return;
      const prompt = `你是《太微宫闻录》史官同步助手。当前人物：${uName}。\n已记录脉络：\n${existingTail || "暂无"}\n本轮最新剧情：\n${latestRoundText}\n请输出纯 JSON 对象：\n{\n${promptParts.join(",\n")}\n}`;
      const resp = await callAI(prompt, opts.doPlot ? "剧情梳理与状态同步" : "首页状态同步");
      const m = String(resp).match(/{[\s\S]*}/);
      if (m) {
        const p = JSON.parse(m[0]);
        if (needFallbackStatus && p.fallbackStatus) applyFallbackStatusIfMissing(p.fallbackStatus);
        if (opts.doPlot) {
          const node = p.latestTimelineNode || (Array.isArray(p.newTimelineNodes) ? p.newTimelineNodes[0] : null);
          if (node && (node.summary || node.event)) {
            upsertTimelineNode(latestRoundId, node.time, node.location, node.summary || node.event);
            addAppBadgeCount("plot", 1);
          }
        }
        if (latestRoundId) saveRoundSnapshot(latestRoundId);
        saveCurrentChatSessionData(false);
        renderAll();
        if (!fromGlobalTask) showModuleSuccessToast(opts.doPlot ? "剧情梳理已更新 (+1)" : "首页状态已刷新");
      }
    } catch (e) {}
    finally {
      if (!fromGlobalTask) {
        if (opts.doStatus) setModuleRefreshing("status", false);
        if (opts.doPlot) setModuleRefreshing("plot", false);
      }
    }
  }

  async function rebuildFullLongTimeline(fromGlobalTask = false) {
    const btn = targetDoc.getElementById("twRebuildFullPlotBtn");
    if (btn) btn.textContent = "刷新中…";
    if (!fromGlobalTask) setModuleRefreshing("plot", true, "全量重梳时间轴中…");
    try {
      await syncFromWorldbookAndChat(false);
      const uName = state.userName, allList = getRawChatList(0), aiRoundMeta = [];
      allList.forEach((m) => {
        if (m.isUser) return;
        const body = stripMetaAndStatusTags(m.raw);
        if (!body) return;
        const t = getTag(m.raw, "时间") || state.time || "延昭二年";
        const l = enforceAddressingRules(getTag(m.raw, "地点") || state.location || "太微宫");
        const roundId = buildStableRoundId(m.aiRoundNum, m.absIdx, body);
        const snippet = body.length > 520 ? body.slice(0, 180) + "……" + body.slice(-340) : body;
        aiRoundMeta.push({ roundNum: aiRoundMeta.length + 1, roundId, time: t, location: l, text: `第${aiRoundMeta.length + 1}轮 | 时间：${t} | 地点：${l}：\n${snippet}` });
      });
      const sliceMeta = aiRoundMeta.slice(-18);
      const { latestRoundId } = getFullStoryContext();
      const plotInstruction = getPlotSummaryInstruction();
      const prompt = `你是《太微宫闻录》编年史官。当前人物：${uName}。请在 longTimeline 数组中按顺序每一轮对应输出 1 幕（共 ${sliceMeta.length} 幕），summary 遵守要求：${plotInstruction}。\n历史记录：\n${sliceMeta.map(x => x.text).join("\n\n")}\n请直接输出纯 JSON 对象：\n{"longTimeline":[{"time":"具体时间","location":"具体地点","summary":"该轮事件摘要"}]}`;
      const resp = await callAI(prompt, "全量重梳时间轴");
      const m = String(resp).match(/{[\s\S]*}/);
      if (m) {
        const p = JSON.parse(m[0]);
        if (Array.isArray(p.longTimeline) && p.longTimeline.length) {
          state.plotSummary = p.longTimeline.map((node, i) => {
            const matchedMeta = sliceMeta[i] || sliceMeta[sliceMeta.length - 1];
            const rid = (i === p.longTimeline.length - 1 && latestRoundId) ? latestRoundId : (matchedMeta?.roundId || `hist_${i}`);
            return { roundId: rid, time: enforceAddressingRules(node.time || matchedMeta?.time || state.time || "延昭二年"), location: enforceAddressingRules(node.location || matchedMeta?.location || state.location || "太微宫"), summary: ensureUserNameInSummary(node.summary || node.event || "") };
          }).filter(x => x.summary);
          addAppBadgeCount("plot", 1);
        }
        if (latestRoundId) {
          state.lastAutoProcessedRoundId = latestRoundId;
          saveRoundSnapshot(latestRoundId);
        }
        saveCurrentChatSessionData(false);
        renderAll();
        if (!fromGlobalTask) showModuleSuccessToast("全量时间轴已更新 (+1)");
      }
    } catch (e) {}
    finally {
      if (btn) btn.textContent = "全量重梳全部楼层";
      if (!fromGlobalTask) setModuleRefreshing("plot", false);
    }
  }

  async function refreshStatusOnly() {
    const btn = targetDoc.getElementById("twHomeRefreshStatusBtn");
    if (btn) btn.textContent = "刷新中…";
    try { await autoGenerateCorePlotData(false, { doStatus: true, doPlot: false }); }
    finally { if (btn) btn.textContent = "刷新状态"; }
  }

  function renderMailTargetSelect() {
    const sel = targetDoc.getElementById("twMailTargetSelect");
    if (!sel) return;
    sel.innerHTML = state.dmNpcOptions.map(n => `<option value="${n.id}" ${n.id === state.mailComposeTarget ? "selected" : ""}>${n.inCurrentPlot ? "【剧情登场】" : ""}${getDynamicMailSenderLabel(n.name || n.id)}</option>`).join("");
  }


  function renderMailboxSection() {
    syncMailFreqUI();
    renderMailTargetSelect();
    const composeBox = targetDoc.getElementById("twMailComposeBox");
    if (composeBox) composeBox.style.display = state.mailComposeOpen ? "block" : "none";

    const view = targetDoc.getElementById("twMailboxMainView");
    if (!view) return;
    if (!Array.isArray(state.mailboxList)) state.mailboxList = [];

    if (state.activeMailId) {
      const mail = state.mailboxList.find(m => String(m.id) === String(state.activeMailId));
      if (!mail) {
        state.activeMailId = null;
        renderMailboxSection();
        return;
      }
      if (mail.unread) {
        mail.unread = false;
        saveCurrentChatSessionData(false);
      }
      const npcName = mail.direction === "out" ? mail.recipient : mail.sender;
      // 智能判定是否为「邀请user去某地赴约/相见」的邀约信（单纯送东西的信不触发）
      const checkIsInviteMail = (mObj) => {
        if (!mObj || mObj.direction === "out") return false;
        if (typeof mObj.isInvite === "boolean") return mObj.isInvite;
        const txt = `${mObj.title || ""} ${mObj.body || ""}`;
        const hasInviteWords = /(邀你|相邀|赴约|一叙|小聚|一聚|一见|相见|同游|夜游|赏月|赏梅|赏花|听曲|品茗|对弈|小坐|叙话|来.*殿|来.*阁|来.*轩|来.*宫|来.*楼|来.*舫|移步|过府|屈尊|候你|恭候|静候.*光临|得闲.*一聚)/.test(txt);
        const isPureGift = Boolean(mObj.gift && !/(邀|叙|聚|赴约|移步|同游|候你|来.*坐)/.test(txt));
        return hasInviteWords && !isPureGift;
      };

      const isInvite = checkIsInviteMail(mail);
      let inviteBoxHtml = "";
      if (isInvite) {
        const curStatus = mail.inviteStatus || "pending"; // "pending" | "accepted" | "rejected"
        const statusDesc = curStatus === "accepted"
          ? `<span style="color:#265934;font-weight:bold;">✅ 已接受邀约（已纳入正剧后台记忆）</span>`
          : curStatus === "rejected"
            ? `<span style="color:#9e241e;font-weight:bold;">❌ 已婉拒邀约（不会纳入正剧后台记忆）</span>`
            : `<span style="color:#7d2019;">⏳ 此信含有赴约邀请，请选择是否应约：</span>`;

        inviteBoxHtml = `
          <div style="margin-top:8px;padding:7px 9px;background:rgba(184,138,62,0.12);border:1.5px solid #b88a3e;border-radius:6px;font-size:11.5px;">
            <div style="margin-bottom:6px;">💌 <b>邀约抉择：</b>${statusDesc}</div>
            <div style="display:flex;gap:7px;">
              <button type="button" class="tw-reply-npc-btn" data-mail-invite-act="accept" data-mail-id="${mail.id}" style="flex:1;padding:5px;font-weight:bold;${curStatus === "accepted" ? "background:#2d5248;color:#fff8eb;border-color:#2d5248;" : "border-color:#2d5248;color:#2d5248;"}">✅ 接受邀约</button>
              <button type="button" class="tw-reply-npc-btn" data-mail-invite-act="reject" data-mail-id="${mail.id}" style="flex:1;padding:5px;font-weight:bold;${curStatus === "rejected" ? "background:#9e241e;color:#fff8eb;border-color:#9e241e;" : "border-color:#9e241e;color:#9e241e;"}">❌ 拒绝邀约</button>
            </div>
          </div>`;
      }

      const repliesHtml = (Array.isArray(mail.replies) && mail.replies.length)
        ? `<div style="margin-bottom:9px;"><div class="tw-label" style="margin-bottom:5px;">📜 鱼雁往来回函记录：</div>` + mail.replies.map(r => `
            <div style="background:var(--bg-sub);border-left:3px solid ${r.isSelf ? "var(--gold)" : "var(--accent)"};padding:7px 9px;border-radius:6px;margin-bottom:6px;font-size:12px;line-height:1.65;">
              <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--text-sub);margin-bottom:2px;">
                <b>${enforceAddressingRules(r.sender)}</b><span>${enforceAddressingRules(r.time || state.time || "刚刚")}</span>
              </div>
              <div>${enforceAddressingRules(r.text)}</div>
              ${r.gift ? `<div style="margin-top:4px;font-size:11px;color:var(--accent-strong);">🎁 随函附物：<b>${enforceAddressingRules(r.gift)}</b></div>` : ""}
            </div>
          `).join("") + `</div>`
        : "";

      view.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <button type="button" class="tw-spy-back-btn" id="twBackToMailListBtn">← 返回信匣列表</button>
            <button type="button" class="tw-del-btn" data-del-mail="${mail.id}">销毁此信</button>
          </div>
          <div class="tw-mail-paper">
            <span class="tw-mail-seal">${enforceAddressingRules(mail.seal || "谨封")}</span>
            <div style="font-size:14px;font-weight:bold;color:#7d2019;margin-bottom:4px;">《${enforceAddressingRules(mail.title || "宫廷书信")}》</div>
            <div style="font-size:10.5px;color:#785c49;margin-bottom:8px;border-bottom:1px dashed rgba(140,90,50,0.35);padding-bottom:5px;">
              <span>寄信人：<b>${enforceAddressingRules(mail.sender)}</b></span> · <span>收信人：<b>${enforceAddressingRules(mail.recipient || state.userName)}</b></span> · <span>${enforceAddressingRules(mail.time || state.time || "延昭二年")}</span>
            </div>
            <div style="white-space:pre-wrap;text-indent:2em;margin-bottom:8px;">${enforceAddressingRules(mail.body)}</div>
            ${mail.gift ? `<div style="padding:5px 8px;background:rgba(168,32,26,0.08);border:1px dashed #a8201a;border-radius:5px;font-size:11.5px;color:#7d2019;">🎁 <b>随信附赠 / 呈物：</b>${enforceAddressingRules(mail.gift)}</div>` : ""}
            ${inviteBoxHtml}
          </div>
          ${repliesHtml}
          <div style="background:var(--bg-sub);border:1px solid var(--border-soft);border-radius:8px;padding:8px 9px;margin-bottom:8px;">
            <div class="tw-label" style="margin-bottom:4px;">✒️ 提笔回信给【${enforceAddressingRules(npcName)}】：</div>
            <textarea class="tw-textarea" id="twReplyMailTextarea" style="min-height:52px;margin-bottom:6px;" placeholder="写下你的回信内容，对方将结合书信、私聊与朋友圈记忆回函……"></textarea>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              <button type="button" class="tw-refresh-forum-btn" id="twReplyMailSendBtn" data-mail-id="${mail.id}" style="flex:1;padding:6px;">🕊️ 寄出回信</button>
              <button type="button" class="tw-reply-npc-btn" id="twToggleMailBgPinBtn" data-mail-id="${mail.id}" style="padding:6px 7px;font-weight:bold;${mail.injectToBg ? "background:#2d5248;color:#fff8eb;border-color:#2d5248;" : "border-color:var(--border-outer);"}">${mail.injectToBg ? "📌 已入后台" : "📌 纳入后台"}</button>
              <button type="button" class="tw-reply-npc-btn" id="twSyncMailToDmBtn" data-mail-id="${mail.id}" style="padding:6px 7px;font-weight:bold;border-color:var(--accent);">💬 转私聊</button>
              <button type="button" class="tw-reply-npc-btn" id="twSyncMailToStoryBtn" data-mail-id="${mail.id}" style="padding:6px 7px;background:var(--accent);color:#fff;">🎭 填酒馆</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (!state.mailboxList.length) {
      view.innerHTML = `<div class="tw-empty-hint">信匣目前空空如也。<br>随剧情推进，相关NPC会主动寄来信笺；你也可以点击上方「✍️ 写信」或「查收新信」！</div>`;
      return;
    }

    view.innerHTML = state.mailboxList.map(m => {
      const isOut = m.direction === "out";
      const badgeTxt = isOut ? `寄给 ${m.recipient}` : `来自 ${m.sender}`;
      let statusBadge = "";
      if (m.inviteStatus === "accepted") {
        statusBadge = `<span class="tw-badge" style="background:#2d5248;color:#fff;">✅已应约</span>`;
      } else if (m.inviteStatus === "rejected") {
        statusBadge = `<span class="tw-badge" style="background:#7a6a53;color:#fff;">❌已婉拒</span>`;
      } else if (m.injectToBg) {
        statusBadge = `<span class="tw-badge" style="background:#2b5b84;color:#fff;">📌已入后台</span>`;
      }
      const replyCount = Array.isArray(m.replies) ? m.replies.length : 0;
      return `
        <div class="tw-mail-item ${m.unread ? "unread" : ""}" data-open-mail="${m.id}">
          <div class="tw-mail-top">
            <div>
              ${m.unread ? '<span class="tw-badge" style="background:var(--accent);color:#fff;">新信未拆</span>' : ""}
              ${statusBadge}
              <span class="tw-badge">${enforceAddressingRules(badgeTxt)}</span>
              ${replyCount ? `<span class="tw-label">(${replyCount}封回函)</span>` : ""}
            </div>
            <span class="tw-label">${enforceAddressingRules(m.time || "刚刚")}</span>
          </div>
          <div class="tw-mail-title">《${enforceAddressingRules(m.title || "无题信笺")}》</div>
          <div class="tw-mail-preview">${enforceAddressingRules(m.body || "")}</div>
          ${m.gift ? `<div style="font-size:10.5px;color:var(--accent);margin-top:3px;">🎁 附：${enforceAddressingRules(m.gift)}</div>` : ""}
        </div>
      `;
    }).join("");
  }


  const GLOBAL_MAIL_FREQ_KEY = "tw_palace_global_mail_freq_lock_v1";

  function loadGlobalMailFreqLock() {
    try {
      const raw = (targetWin.localStorage && targetWin.localStorage.getItem(GLOBAL_MAIL_FREQ_KEY))
               || localStorage.getItem(GLOBAL_MAIL_FREQ_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          const cd = Number(parsed.cd);
          const prob = Number(parsed.prob);
          if (Number.isFinite(cd)) config.mailCooldownRounds = cd;
          if (Number.isFinite(prob)) config.mailTriggerProb = prob;
          return;
        }
      }
    } catch (e) {}
    if (!Number.isFinite(Number(config.mailCooldownRounds))) config.mailCooldownRounds = 1;
    if (!Number.isFinite(Number(config.mailTriggerProb))) config.mailTriggerProb = 65;
  }

  function saveGlobalMailFreqLock(cdVal, probVal) {
    const cd = Number.isFinite(Number(cdVal)) ? Math.max(0, Math.min(99, Number(cdVal))) : 1;
    const prob = Number.isFinite(Number(probVal)) ? Math.max(0, Math.min(100, Number(probVal))) : 65;
    config.mailCooldownRounds = cd;
    config.mailTriggerProb = prob;
    const payload = JSON.stringify({ cd, prob, savedAt: Date.now() });
    try {
      if (targetWin.localStorage) targetWin.localStorage.setItem(GLOBAL_MAIL_FREQ_KEY, payload);
    } catch (e) {}
    try {
      localStorage.setItem(GLOBAL_MAIL_FREQ_KEY, payload);
    } catch (e) {}
    saveConfig();
  }
  loadGlobalMailFreqLock();

  function syncMailFreqUI() {
    loadGlobalMailFreqLock();
    const cd = Number(config.mailCooldownRounds);
    const prob = Number(config.mailTriggerProb);

    const badge = targetDoc.getElementById("twMailFreqBadgeTxt");
    if (badge) {
      badge.textContent = prob <= 0 ? "纯手动" : (cd <= 0 ? `每轮·${prob}%` : `隔${cd}轮·${prob}%`);
    }
    const cdInp = targetDoc.getElementById("twMailCooldownInput");
    if (cdInp && targetDoc.activeElement !== cdInp) cdInp.value = cd > 20 ? 20 : cd;
    const probRange = targetDoc.getElementById("twMailProbRange");
    if (probRange && targetDoc.activeElement !== probRange) probRange.value = prob;
    const probTxt = targetDoc.getElementById("twMailProbValTxt");
    if (probTxt) probTxt.textContent = `${prob}%`;

    rootEl.querySelectorAll("#twMailFreqPresetChips .tw-chip").forEach(chip => {
      const cCd = Number(chip.getAttribute("data-mcd"));
      const cProb = Number(chip.getAttribute("data-mprob"));
      const isMatch = (prob <= 0 && cProb === 0) || (prob > 0 && cCd === cd && cProb === prob);
      chip.classList.toggle("active", isMatch);
    });
  }

  rootEl.addEventListener("click", (e) => {
    if (e.target.closest("#twToggleMailFreqBarBtn")) {
      e.preventDefault();
      e.stopPropagation();
      const bar = targetDoc.getElementById("twMailFreqConfigBar");
      if (bar) {
        bar.style.display = bar.style.display === "none" ? "block" : "none";
        syncMailFreqUI();
      }
      return;
    }

    const freqChip = e.target.closest("#twMailFreqPresetChips .tw-chip");
    if (freqChip) {
      e.preventDefault();
      e.stopPropagation();
      const newCd = Number(freqChip.getAttribute("data-mcd"));
      const newProb = Number(freqChip.getAttribute("data-mprob"));
      saveGlobalMailFreqLock(isNaN(newCd) ? 1 : newCd, isNaN(newProb) ? 65 : newProb);

      if (config.mailTriggerProb > 0) {
        state.mailRoundsSinceLast = config.mailCooldownRounds;
        try {
          targetWin.localStorage.setItem("tw_mail_round_cnt_" + getCurrentChatFileId(), String(config.mailCooldownRounds));
        } catch (err) {}
      }

      syncMailFreqUI();
      showModuleSuccessToast(`已全局保存收信频率：${freqChip.textContent.trim()}`);
      return;
    }
  });

  rootEl.addEventListener("input", (e) => {
    if (e.target && e.target.id === "twMailCooldownInput") {
      const newCd = Math.max(0, Math.min(20, Number(e.target.value) || 0));
      saveGlobalMailFreqLock(newCd, config.mailTriggerProb);
      syncMailFreqUI();
    } else if (e.target && e.target.id === "twMailProbRange") {
      const newProb = Math.max(0, Math.min(100, Number(e.target.value) || 0));
      saveGlobalMailFreqLock(config.mailCooldownRounds, newProb);
      syncMailFreqUI();
    }
  });

  async function checkAndReceivePlotMail(e, isAutoFromPlot = false) {
    if (e && typeof e.preventDefault === "function") {
      e.preventDefault();
      e.stopPropagation();
    }

    const store = targetWin.localStorage || localStorage;
    const cdKey = "tw_mail_rounds_since_last_" + getCurrentChatFileId();

    // 自动触发时大幅降低频率（仅 22% 概率触发）；手动点击“查收新信”则 100% 立即收信
    if (isAutoFromPlot && Math.random() > 0.22) return;

    const btn = targetDoc.getElementById("twRefreshMailboxBtn");


    if (btn) {
      btn.disabled = false;
      btn.classList.remove("disabled-gray");
      btn.textContent = "查收中…";
    }
    if (!isAutoFromPlot) setModuleRefreshing("mailbox", true, "正在查收宫内外飞鸽传书与内侍密函…");

    try {
      await syncFromWorldbookAndChat(false);
      const ctxObj = getFullStoryContext() || {};
      const lastFullTurn = ctxObj.lastFullTurn || "";
      const lastSceneEnding = ctxObj.lastSceneEnding || "";
      const latestRoundId = ctxObj.latestRoundId || "";
      const latestAiRoundNum = ctxObj.latestAiRoundNum || 0;
      const relCtx = getRelationshipAndFamiliarityContext();
      const uName = state.userName || "{{user}}";
      const recentMailSenders = (state.mailboxList || []).slice(0, 4).map(m => `${m.sender}《${m.title}》`).join("、");
      const crossMem = getGlobalCrossAppSummaryForMoments();

                   const prompt = `你是《太微宫闻录》鱼雁信匣总管。
请先阅读下方正剧剧情与已发生的时间轴脉络：
===================
${lastFullTurn}
${lastSceneEnding}
===================
【🚫 严禁上帝视角与信息差最高铁律（违者严重OOC）】：
1. **先判知情权，再定写信内容**：
   - **情况A（在场经历者/已获通报者）**：如果某位 NPC 在上方剧情中**已经亲自出场、亲眼见证、或刚刚与 ${uName} 分开**，他知晓此事，可以在离开后寄信回应或叮嘱刚才发生的事。
   - **情况B（未出场的不知情者）**：如果某位 NPC **根本没有在上方剧情中出现、人也不在现场**，他绝对不可能隔墙长眼、在 ${uName} 刚做完某事的一瞬间就未卜先知！此时若选他寄信，**只准写他基于过往已经发生过的旧剧情、他自己手头的差事、或节气日常发来的问候信件，绝对禁止在信里点破或提及 ${uName} 刚刚在非公开场合发生的事**！
2. **在场与排重铁律**：正剧结尾正与 ${uName} 面对面独处交谈的人严禁同时寄信；近期已寄信名单：${recentMailSenders || "暂无"}（请勿重复）。
${relCtx}
${crossMem}
请输出纯 JSON 对象（若信件是邀请${uName}去某地赴约/相见/小聚，则 "isInvite" 填 true 且 "gift" 填 "无"；若是单纯送礼或日常问候叮嘱，则 "isInvite" 填 false）：
{"shouldSend":true,"sender":"寄信人姓名（后妃带位分，宫人/女官可带职责）","title":"紧扣当前剧情的信笺标题8字内","seal":"四字印鉴或落款","body":"紧扣刚刚发生的正剧事件的书信正文90至140字","gift":"随信附赠之物（无则填“无”）","isInvite":false}`;





      const resp = await callAI(prompt, "鱼雁信匣收信判定");
      const m = String(resp).match(/{[\s\S]*}/);
      if (m) {
        const p = JSON.parse(m[0]);
        if (p.sender && p.body) {
          const senderStd = formatConsortStandardName(enforceAddressingRules(p.sender));
          if (!isNpcMatchingUser(senderStd)) {
            state.mailRoundsSinceLast = 0;
            try { store.setItem(cdKey, "0"); } catch (err) {}
            const giftClean = (p.gift && p.gift !== "无" && p.gift !== "none") ? enforceAddressingRules(p.gift) : "";
            const newMail = {
              id: Date.now(),
              roundId: latestRoundId || "",
              roundNum: latestAiRoundNum || 0,
              direction: "in",
              unread: true,
              injectToBg: false,
              isInvite: typeof p.isInvite === "boolean" ? p.isInvite : undefined,
              inviteStatus: "pending",
              sender: senderStd,
              recipient: uName,
              time: state.time !== "未同步" ? state.time : "刚刚",
              title: enforceAddressingRules(p.title || `${senderStd}来信`),
              seal: enforceAddressingRules(p.seal || "谨封"),
              body: cleanPureText(p.body),
              gift: giftClean,
              replies: []
            };

            state.mailboxList.unshift(newMail);
            addAppBadgeCount("mailbox", 1);
            if (latestRoundId) saveRoundSnapshot(latestRoundId);
            saveCurrentChatSessionData(false);
            if (typeof syncAncientWorldToTavernPrompt === "function") syncAncientWorldToTavernPrompt();
            renderMailboxSection();
            showWechatNotification(
              `🕊️ 收到【${senderStd}】的来信`,
              `《${newMail.title}》：${newMail.body}`,
              { app: "mailbox", mailId: String(newMail.id) }
            );
          }
        }
      }
    } catch (err) {
      console.error("[太微宫闻录] 查收新信异常：", err);
    } finally {
      const resetBtn = targetDoc.getElementById("twRefreshMailboxBtn");
      if (resetBtn) {
        resetBtn.disabled = false;
        resetBtn.classList.remove("disabled-gray");
        resetBtn.textContent = "查收新信";
      }
      if (!isAutoFromPlot) setModuleRefreshing("mailbox", false);
    }
  }

  async function sendOrReplyMail(existingMailId = null) {
    const isReply = Boolean(existingMailId);
    let targetNpc = state.mailComposeTarget || "萧承稷";
    let userBody = "";
    let userTitle = "";
    let userGift = "";
    let mailObj = null;

    if (isReply) {
      mailObj = state.mailboxList.find(m => String(m.id) === String(existingMailId));
      if (!mailObj) return;
      targetNpc = mailObj.direction === "out" ? mailObj.recipient : mailObj.sender;
      userBody = targetDoc.getElementById("twReplyMailTextarea")?.value.trim() || "";
      if (!userBody) { showModuleSuccessToast("请先写下回信内容"); return; }
    } else {
      targetNpc = targetDoc.getElementById("twMailTargetSelect")?.value || "萧承稷";
      userTitle = targetDoc.getElementById("twMailSubjectInput")?.value.trim() || "";
      userBody = targetDoc.getElementById("twMailBodyInput")?.value.trim() || "";
      userGift = targetDoc.getElementById("twMailGiftInput")?.value.trim() || "";
      if (!userBody) { showModuleSuccessToast("请先写下信件正文"); return; }
    }

    const cleanTarget = String(targetNpc || "").replace(/（.*?）|\(.*?\)/g, "").trim();
    const npcMeta = state.dmNpcOptions.find(x =>
      x.id === targetNpc || x.name === targetNpc ||
      x.id.replace(/（.*?）|\(.*?\)/g, "").trim() === cleanTarget ||
      x.name.replace(/（.*?）|\(.*?\)/g, "").trim() === cleanTarget
    ) || {
      id: targetNpc,
      name: targetNpc,
      title: targetNpc.includes("（") ? (targetNpc.match(/（(.*?)）/)?.[1] || "宫廷人物") : "大景人物",
      personality: `严格依据世界书中【${targetNpc}】的真实身份、位分、职责与性格回信（非萧承稷本人严禁自称“朕”）`
    };

    const btnId = isReply ? "twReplyMailSendBtn" : "twSendNewMailBtn";
    const btn = targetDoc.getElementById(btnId);
    if (btn) { btn.disabled = true; btn.textContent = "飞鸽传书中…"; }

    try {
      const ctxObj = getFullStoryContext() || {};
      const latestRoundId = ctxObj.latestRoundId || "";
      const latestAiRoundNum = ctxObj.latestAiRoundNum || 1;
      const relCtx = getRelationshipAndFamiliarityContext();
      const crossMem = getNpcCrossAppMemoryBlock(npcMeta.name);

      if (!isReply) {
        mailObj = {
          id: Date.now(),
          roundId: latestRoundId,
          roundNum: latestAiRoundNum,
          direction: "out",
          unread: false,
          sender: state.userName,
          recipient: npcMeta.name,
          time: state.time !== "未同步" ? state.time : "刚刚",
          title: enforceAddressingRules(userTitle || `致${npcMeta.name}书`),
          seal: `${state.userName}手启`,
          body: enforceAddressingRules(userBody),
          gift: enforceAddressingRules(userGift),
          replies: []
        };
        state.mailboxList.unshift(mailObj);
        state.mailComposeOpen = false;
        state.activeMailId = mailObj.id;
        targetDoc.getElementById("twMailSubjectInput").value = "";
        targetDoc.getElementById("twMailBodyInput").value = "";
        targetDoc.getElementById("twMailGiftInput").value = "";
      } else {
        if (!Array.isArray(mailObj.replies)) mailObj.replies = [];
        mailObj.replies.push({
          roundId: latestRoundId,
          roundNum: latestAiRoundNum,
          isSelf: true,
          sender: state.userName,
          time: state.time !== "未同步" ? state.time : "刚刚",
          text: enforceAddressingRules(userBody)
        });
        const repInput = targetDoc.getElementById("twReplyMailTextarea");
        if (repInput) repInput.value = "";
      }
      saveCurrentChatSessionData(false);
      renderMailboxSection();
      if (typeof syncAncientWorldToTavernPrompt === "function") syncAncientWorldToTavernPrompt();

      const isEmperorTarget = npcMeta.name.includes("萧承稷");
      const threadContext = `主信件《${mailObj.title}》（${mailObj.sender} ➔ ${mailObj.recipient}）：“${mailObj.body}”${mailObj.gift ? `（随信附物：${mailObj.gift}）` : ""}\n` +
        (mailObj.replies || []).map(r => `[${r.sender}回函]：“${r.text}”`).join("\n");

      const prompt = `${state.userName} 刚刚向【${npcMeta.name}（${npcMeta.title}）】寄出了一封信函/回信！
【当前回信人身份锁定】：本次提笔回信的人是【${npcMeta.name}】，绝对不是别人！
人设要求：${npcMeta.personality}（${isEmperorTarget ? "萧承稷必自称朕，禁称孤" : `⚠️注意：回信人是${npcMeta.name}，严禁使用萧承稷的口吻，严禁自称“朕”！`}）
${relCtx}
${crossMem}
当前这封信的完整往来内容：
${threadContext}
请让【${npcMeta.name}】以TA自己的真实身份、口吻，结合书信、私聊及朋友圈记忆亲笔写一封回信（约80~130字），并可选择是否随回信回赠一件符合TA身份的小物。
请输出纯 JSON 对象：
{"replyText":"${npcMeta.name}的回信古风正文80至130字","returnGift":"随回信附赠之物（无则填“无”）"}`;

      const resp = await callAI(prompt, `信匣回函·${npcMeta.name}`);
      const m = String(resp).match(/{[\s\S]*}/);
      if (m) {
        const p = JSON.parse(m[0]);
        const rTxt = cleanPureText(p.replyText || "");
        const rGift = (p.returnGift && p.returnGift !== "无" && p.returnGift !== "none") ? enforceAddressingRules(p.returnGift) : "";
        if (rTxt) {
          if (!Array.isArray(mailObj.replies)) mailObj.replies = [];
          mailObj.replies.push({
            roundId: latestRoundId,
            roundNum: latestAiRoundNum,
            isSelf: false,
            sender: npcMeta.name,
            time: state.time !== "未同步" ? state.time : "刚刚",
            text: rTxt,
            gift: rGift
          });
          addAppBadgeCount("mailbox", 1);
          saveCurrentChatSessionData(false);
          renderMailboxSection();
          if (typeof syncAncientWorldToTavernPrompt === "function") syncAncientWorldToTavernPrompt();
          showWechatNotification(
            `🕊️ 收到【${npcMeta.name}】的回信`,
            `《${mailObj.title}》回函：${rTxt}`,
            { app: "mailbox", mailId: String(mailObj.id) }
          );
        }
      }
    } catch (err) {}
    finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = isReply ? "🕊️ 寄出回信" : "🕊️ 遣人投递并等候回信";
      }
    }
  }

  async function syncMailToDmAndOpen(mailId) {
    const mail = state.mailboxList.find(m => String(m.id) === String(mailId));
    if (!mail) return;
    const rawNpcName = mail.direction === "out" ? mail.recipient : mail.sender;
    const { pureName, role, dropdownLabel } = parsePureNameAndRole(rawNpcName);
    let npcMeta = state.dmNpcOptions.find(x => parsePureNameAndRole(x.id || x.name).pureName === pureName);
    if (!npcMeta) {
      npcMeta = { id: pureName, name: pureName, display: dropdownLabel, title: role || "宫廷人物", personality: "贴合人设", inCurrentPlot: true, isDynamic: true };
      state.dmNpcOptions.unshift(npcMeta);
      deduplicateDmNpcOptions();
    }
    const targetId = npcMeta.id;
    state.dmActiveNpc = targetId;
    state.dmViewMode = "room"; // 直接进入该联系人的私聊对话框！
    if (typeof clearDmUnreadCount === "function") clearDmUnreadCount(targetId);
    if (!Array.isArray(state.dmHistories[targetId])) state.dmHistories[targetId] = [];

    const nowTs = Date.now();
    if (!state.dmLastActiveTs) state.dmLastActiveTs = {};
    state.dmLastActiveTs[pureName] = nowTs;
    state.dmLastActiveTs[targetId] = nowTs;

    const latestReply = (Array.isArray(mail.replies) && mail.replies.length) ? mail.replies[mail.replies.length - 1] : null;
    const summaryTip = `📜 已携书信《${mail.title}》转入私聊${mail.gift ? `（附：${mail.gift}）` : ""}`;
    state.dmHistories[targetId].push({ type: "system", text: summaryTip, _ts: nowTs });

    openAppPage("chat");
    state.activeChatTab = "dm";
    config.lastActiveChatTab = "dm";
    saveConfig();
    rootEl.querySelectorAll("button[data-chattab]").forEach(b => b.classList.toggle("active", b.dataset.chattab === "dm"));
    targetDoc.getElementById("tw-chat-pane-dm")?.classList.add("active");
    targetDoc.getElementById("tw-chat-pane-chatroom")?.classList.remove("active");
    state.dmTyping = true;
    renderDmSection();
    scrollChatBoxesToBottom();

    try {
      const relCtx = getRelationshipAndFamiliarityContext();
      const prompt = `${state.userName} 刚刚拆阅了与【${pureName}】的往来书信《${mail.title}》（信件内容：“${mail.body}”${latestReply ? `，最新回函：“${latestReply.text}”` : ""}${mail.gift ? `，随信物品：${mail.gift}` : ""}），并直接通过私聊找到了 ${pureName}。\n请让 ${pureName} 顺着这封信的内容与随信物品，自然地向 ${state.userName} 发出 1~2 条简短私聊消息（萧承稷必自称朕，禁称孤）！\n${relCtx}\n输出纯 JSON 数组：\n[{"sender":"${pureName}","text":"顺着信件内容说的话"}]`;
      const resp = await callAI(prompt, `携信转私聊·${pureName}`);
      state.dmTyping = false;
      const m = String(resp).match(/\[[\s\S]*\]/);
      if (m) {
        const arr = JSON.parse(m[0]).filter(x => !isNpcMatchingUser(x.sender));
        for (const item of arr) {
          if (item && item.text) {
            const msgTs = Date.now();
            state.dmHistories[targetId].push({ sender: pureName, text: cleanPureText(item.text), self: false, _ts: msgTs });
            state.dmLastActiveTs[pureName] = msgTs;
            state.dmLastActiveTs[targetId] = msgTs;
          }
        }
      }
      saveCurrentChatSessionData(false);
      renderDmSection();
      scrollChatBoxesToBottom();
    } catch (e) {
      state.dmTyping = false;
      renderDmSection();
    }
  }


  async function syncMailToTavernStoryAndFill(mailId) {
    const mail = state.mailboxList.find(m => String(m.id) === String(mailId));
    if (!mail) return;
    const btn = targetDoc.getElementById("twSyncMailToStoryBtn");
    if (btn) { btn.disabled = true; btn.textContent = "转化中…"; }
    try {
      const { lastSceneEnding } = getFullStoryContext();
      const repliesText = (mail.replies || []).map(r => `${r.sender}回信：“${r.text}”${r.gift ? `（附：${r.gift}）` : ""}`).join("\n");
      const prompt = `请将下方鱼雁信匣中的书信《${mail.title}》（寄信人：${mail.sender}，收信人：${mail.recipient}，正文：“${mail.body}”${mail.gift ? `，随信附物：${mail.gift}` : ""}\n${repliesText}）自然转化为一段符合大景王朝宫廷背景的【第三人称拆信/收礼/写信入戏】剧情描写（约130字），用于直接衔接酒馆当前主线场景（${lastSceneEnding || state.location}）。严禁出现邮箱、手机、APP等现代词。`;
      const resp = await callAI(prompt, `拆信入戏·《${mail.title}》`);
      const sceneText = cleanPureText(resp);
      if (sceneText) {
        fillUserChatInput(sceneText);
        showModuleSuccessToast("书信剧情已填入酒馆输入框");
      }
    } catch (e) {}
    finally {
      if (btn) { btn.disabled = false; btn.textContent = "🎭 填酒馆"; }
    }
  }

  targetDoc.getElementById("twOpenComposeMailBtn")?.addEventListener("click", () => {
    state.mailComposeOpen = !state.mailComposeOpen;
    state.activeMailId = null;
    renderMailboxSection();
  });
  targetDoc.getElementById("twCloseComposeMailBtn")?.addEventListener("click", () => {
    state.mailComposeOpen = false;
    renderMailboxSection();
  });
  targetDoc.getElementById("twMailTargetSelect")?.addEventListener("change", (e) => {
    state.mailComposeTarget = e.target.value || "萧承稷";
  });
  targetDoc.getElementById("twSendNewMailBtn")?.addEventListener("click", () => sendOrReplyMail(null));
  targetDoc.getElementById("twRefreshMailboxBtn")?.addEventListener("click", (e) => checkAndReceivePlotMail(e, false));

  targetDoc.getElementById("twMailboxMainView")?.addEventListener("click", (e) => {
    const openItem = e.target.closest("[data-open-mail]");
    if (openItem) {
      state.activeMailId = openItem.dataset.openMail;
      renderMailboxSection();
      return;
    }
    if (e.target.closest("#twBackToMailListBtn")) {
      state.activeMailId = null;
      renderMailboxSection();
      return;
    }
    const delBtn = e.target.closest("[data-del-mail]");
    if (delBtn) {
      const id = delBtn.dataset.delMail;
      state.mailboxList = (state.mailboxList || []).filter(m => String(m.id) !== String(id));
      state.activeMailId = null;
      saveCurrentChatSessionData(false);
      renderMailboxSection();
      syncAncientWorldToTavernPrompt();
      showModuleSuccessToast("已销毁该信笺");
      return;
    }
    const inviteActBtn = e.target.closest("button[data-mail-invite-act]");
    if (inviteActBtn) {
      const act = inviteActBtn.dataset.mailInviteAct;
      const mObj = state.mailboxList.find(m => String(m.id) === String(inviteActBtn.dataset.mailId));
      if (mObj) {
        if (act === "accept") {
          mObj.inviteStatus = "accepted";
          mObj.injectToBg = true;
          mObj._updatedAt = Date.now();
          showModuleSuccessToast("✅ 已接受邀约！该信件已纳入正剧后台记忆");
        } else {
          mObj.inviteStatus = "rejected";
          mObj.injectToBg = false;
          showModuleSuccessToast("❌ 已婉拒邀约！该信件不会纳入正剧后台记忆");
        }
        saveCurrentChatSessionData(false);
        renderMailboxSection();
        syncAncientWorldToTavernPrompt();
      }
      return;
    }
    const pinBtn = e.target.closest("#twToggleMailBgPinBtn");
    if (pinBtn) {
      const mObj = state.mailboxList.find(m => String(m.id) === String(pinBtn.dataset.mailId));
      if (mObj) {
        mObj.injectToBg = !mObj.injectToBg;
        if (mObj.injectToBg && mObj.inviteStatus === "rejected") mObj.inviteStatus = "accepted";
        mObj._updatedAt = Date.now();
        saveCurrentChatSessionData(false);
        renderMailboxSection();
        syncAncientWorldToTavernPrompt();
        showModuleSuccessToast(mObj.injectToBg ? "📌 已将该信件纳入正剧后台记忆" : "已从后台记忆移出该信件");
      }
      return;
    }

    const repBtn = e.target.closest("#twReplyMailSendBtn");
    if (repBtn) {
      sendOrReplyMail(repBtn.dataset.mailId);
      return;
    }
    const dmBtn = e.target.closest("#twSyncMailToDmBtn");
    if (dmBtn) {
      syncMailToDmAndOpen(dmBtn.dataset.mailId);
      return;
    }
    const storyBtn = e.target.closest("#twSyncMailToStoryBtn");
    if (storyBtn) {
      syncMailToTavernStoryAndFill(storyBtn.dataset.mailId);
    }
  });

  function extractSpyEntriesList(infoObj) {
    if (!infoObj || typeof infoObj !== "object") return ["暂无具体记录"];
    const cleanNumPrefix = (s) => enforceAddressingRules(String(s || "").replace(/^【?第\s*[0-9一二三四五六七八九十]+\s*条】?\s*/g, "").trim());
    if (Array.isArray(infoObj.entries) && infoObj.entries.length) return infoObj.entries.map(cleanNumPrefix).filter(Boolean);
    if (Array.isArray(infoObj.items) && infoObj.items.length) return infoObj.items.map(cleanNumPrefix).filter(Boolean);
    if (typeof infoObj.detail === "string" && infoObj.detail.trim()) {
      const parts = infoObj.detail.split(/(?:；|\n|。)/).map(cleanNumPrefix).filter(Boolean);
      return parts.length ? parts.map(p => p.endsWith("。") ? p : p + "。") : [cleanNumPrefix(infoObj.detail)];
    }
    return ["暂无具体记录"];
  }

  function renderEmperorSpySection() {
    const box = targetDoc.getElementById("twEmperorSpyList"), subHint = targetDoc.getElementById("twSpySubHint");
    if (!box) return;
    if (!state.emperorSpyData) {
      if (subHint) subHint.style.display = "block";
      box.innerHTML = `<div class="tw-empty-hint">目前尚未偷窥到圣上今日起居秘录，请点击右上角「偷窥刷新」生成八大暗格卡片。</div>`;
      return;
    }
    const d = state.emperorSpyData, revealed = state.emperorSpyRevealed || {};
    if (state.emperorActiveDetailKey) {
      const meta = SPY_CARD_META.find(x => x.key === state.emperorActiveDetailKey) || SPY_CARD_META[0];
      const info = d[meta.key] || {}, entries = extractSpyEntriesList(info);
      if (subHint) subHint.style.display = "none";
      box.innerHTML = `
        <div class="tw-spy-detail-page">
          <div class="tw-spy-detail-header">
            <button type="button" class="tw-spy-back-btn" id="twSpyBackToGridBtn">← 返回总览</button>
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="font-size:13.5px;font-weight:bold;color:var(--accent-strong);">${meta.icon} ${meta.title}</span>
              <span class="tw-badge">心情：${enforceAddressingRules(info.mood || "沉静")}</span>
            </div>
          </div>
          <div class="tw-label" style="margin-bottom:6px;">📜 内侍监暗记明细：</div>
          <div class="tw-spy-entry-list">${entries.map((line) => `<div class="tw-spy-entry-item">${line}</div>`).join("")}</div>
          <div class="tw-spy-murmur-box"><b>💭 萧承稷此刻内心碎碎念：</b><br>“${enforceAddressingRules(info.murmur || "……")}”</div>
        </div>`;
      return;
    }
    if (subHint) subHint.style.display = "block";
    box.innerHTML = `<div class="tw-spy-grid">` + SPY_CARD_META.map(meta => {
      const isVisited = Boolean(revealed[meta.key]);
      return `<div class="tw-spy-tile ${isVisited ? "visited" : ""}" data-spy-key="${meta.key}"><div class="tw-spy-seal-stamp">${meta.icon}</div><div class="tw-spy-tile-name">${meta.title}</div><div class="tw-spy-tile-sub">${meta.sub}</div><span class="tw-spy-seal-hint">${isVisited ? "已掀封 · 点击重看" : "朱印封缄 · 点击打开"}</span></div>`;
    }).join("") + `</div>`;
  }

  async function triggerEmperorCaughtEvent(clickedCardTitle = "起居秘录", catchReason = "接连翻看多份暗格") {
    if (isCatchTriggering) return;
    isCatchTriggering = true;
    state.emperorCardClickCount = 0; state.emperorPeekAccumulatedSec = 0;
    state.emperorNextCatchThreshold = Math.floor(Math.random() * 3) + 3;
    state.emperorNextTimeThresholdSec = Math.floor(Math.random() * 16) + 22;
    saveCurrentChatSessionData(false);
    try {
      const relCtx = getRelationshipAndFamiliarityContext();
      const prompt = `${state.userName} 刚刚偷偷翻看甘露殿起居秘录【${clickedCardTitle}】（原因：${catchReason}），被萧承稷当场察觉抓包！\n${relCtx}\n萧承稷必自称“朕”（禁称孤），请输出纯 JSON：\n{"catchScene":"65字左右第三人称描写萧承稷察觉时的冷峻反应","dmQuestion":"萧承稷发给 ${state.userName} 的私聊质问消息（45字内，自称朕）"}`;
      const resp = await callAI(prompt, "圣上抓包质问联动");
      const m = String(resp).match(/{[\s\S]*}/);
      let catchScene = `赵怀安刚把甘露殿起居注合上，殿内便传来一声极轻的冷哼。萧承稷指尖慢条斯理地转过墨玉扳指，早已将 ${state.userName} 偷看他【${clickedCardTitle}】的举动尽收眼底。`;
      let dmQuestion = `抱着朕的【${clickedCardTitle}】看了这么久还没看够？${state.userName}，自己过来甘露殿当面问朕。`;
      if (m) {
        const parsed = JSON.parse(m[0]);
        if (parsed.catchScene) catchScene = cleanPureText(parsed.catchScene);
        if (parsed.dmQuestion) dmQuestion = cleanPureText(parsed.dmQuestion);
      }
      if (!Array.isArray(state.dmHistories["萧承稷"])) state.dmHistories["萧承稷"] = [];
      const catchGroupId = "catch_" + Date.now();
      state.dmHistories["萧承稷"].push({ type: "system", isCaughtEvent: true, catchGroupId, text: `⚠️ 你偷看【${clickedCardTitle}】已被萧承稷当场抓包` });
            state.dmHistories["萧承稷"].push({ sender: "萧承稷", isCaughtEvent: true, catchGroupId, text: dmQuestion, self: false });
      addDmUnreadCount("萧承稷", 1, true);
      addAppBadgeCount("chat", 1);

      addAppBadgeCount("chat", 1);
      saveCurrentChatSessionData(false);
      renderDmSection();
      const descEl = targetDoc.getElementById("twCatchDesc");
      if (descEl) descEl.textContent = catchScene;
      targetDoc.getElementById("twCatchModal")?.classList.add("show");
      showWechatNotification("萧承稷（抓包质问）", dmQuestion, { app: "chat", chatTab: "dm", npc: "萧承稷" });
    } catch (e) {}
    finally { isCatchTriggering = false; }
  }

  targetDoc.getElementById("twEmperorSpyList")?.addEventListener("click", async (e) => {
    if (e.target.closest("#twSpyBackToGridBtn")) {
      e.stopPropagation();
      state.emperorActiveDetailKey = null;
      renderEmperorSpySection();
      return;
    }
    const tile = e.target.closest(".tw-spy-tile");
    if (!tile) return;
    const key = tile.dataset.spyKey;
    if (!key) return;
    if (!state.emperorSpyRevealed) state.emperorSpyRevealed = {};
    state.emperorSpyRevealed[key] = true;
    state.emperorActiveDetailKey = key;
    state.emperorCardClickCount = (Number(state.emperorCardClickCount) || 0) + 1;
    state.emperorPeekAccumulatedSec = (Number(state.emperorPeekAccumulatedSec) || 0) + 3;
    saveCurrentChatSessionData(false);
    renderEmperorSpySection();
    const meta = SPY_CARD_META.find(x => x.key === key);
    if (state.emperorCardClickCount >= (state.emperorNextCatchThreshold || 3)) {
      await triggerEmperorCaughtEvent(meta ? meta.title : "起居秘录", "接连翻看多份起居暗格");
    }
  });

  async function refreshEmperorSpyOnly() {
    const btn = targetDoc.getElementById("twRefreshEmperorSpyBtn");
    if (btn) btn.textContent = "偷窥中…";
    setModuleRefreshing("emperor", true, "正在偷窥圣上今日八事清单…");
    try {
      await syncFromWorldbookAndChat(false);
      const { lastFullTurn, lastSceneEnding } = getFullStoryContext();
      const relCtx = getRelationshipAndFamiliarityContext();
      const prompt = `你是甘露殿秘密起居注记录官。请结合当前最新剧情与萧承稷的人设，生成萧承稷今日的 8 项私密日常状态：visitors（今日见客）、actions（今日所做）、meals（吃了什么）、memorials（所批折子）、search（查阅记录）、toilet（更衣净手/如厕起居）、leisure（今日消遣）、desire（隐秘欲念）。\n每个分类包含 entries（3~4条具体明细数组，直接写内容不要加编号）、mood（四字心情）、murmur（第一人称碎碎念，必自称朕，禁称孤）。\n最新剧情：${lastFullTurn}\n${lastSceneEnding}\n${relCtx}\n请输出纯 JSON 对象：\n{"visitors":{"entries":["明细1","明细2","明细3"],"mood":"四字","murmur":"自称朕"},"actions":{"entries":["明细1","明细2","明细3"],"mood":"四字","murmur":"自称朕"},"meals":{"entries":["早膳明细","午膳明细","晚膳夜茶明细"],"mood":"四字","murmur":"自称朕"},"memorials":{"entries":["折子1","折子2","折子3"],"mood":"四字","murmur":"自称朕"},"search":{"entries":["查阅1","查阅2","查阅3"],"mood":"四字","murmur":"自称朕"},"toilet":{"entries":["晨起盥洗更衣","午后恭房如厕与净手","夜间沐浴更衣"],"mood":"四字","murmur":"自称朕"},"leisure":{"entries":["消遣1","消遣2","消遣3"],"mood":"四字","murmur":"自称朕"},"desire":{"entries":["暗念1","暗念2","暗念3"],"mood":"四字","murmur":"自称朕"}}`;
      const resp = await callAI(prompt, "圣上日常八事窥探");
      const m = String(resp).match(/{[\s\S]*}/);
      if (m) {
        state.emperorSpyData = JSON.parse(m[0]);
        state.emperorSpyRevealed = {};
        state.emperorActiveDetailKey = null;
        state.emperorCardClickCount = 0;
        state.emperorPeekAccumulatedSec = 0;
        addAppBadgeCount("emperor", 1);
        saveCurrentChatSessionData(false);
        renderEmperorSpySection();
        showModuleSuccessToast("帝王起居已刷新 (+1)");
      }
    } catch (e) {}
    finally {
      if (btn) btn.textContent = "偷窥刷新";
      setModuleRefreshing("emperor", false);
    }
  }

  window.__twRunStoryPlans = targetWin.__twRunStoryPlans = function () {
    generateStoryPlansOnly();
  };

  async function generatePalaceScheduleOnly() {
    const btn = targetDoc.getElementById("twRefreshScheduleBtn");
    if (btn) { btn.disabled = true; btn.textContent = "排程中…"; }
    setModuleRefreshing("actions", true, "太微宫日程与大事件推演中…");
    try {
      await syncFromWorldbookAndChat(false);
      const uName = state.userName || "{{user}}";
      const customTheme = targetDoc.getElementById("twScheduleCustomInput")?.value.trim() || "";
      const { lastFullTurn, lastSceneEnding } = getFullStoryContext();
      const relCtx = getRelationshipAndFamiliarityContext();

      const focusRule = customTheme
        ? `用户指定了本次日程/大事件主题：【${customTheme}】！请围绕该主题，拆解或衍生出 4 个不同阶段的宫廷日程或大事件节点！`
        : `请紧密结合当前正剧时间（${state.time}）与处境，为 ${uName} 排定接下来最值得推进的 4 项【太微宫日程与大事件】！`;

      const prompt = `你是《太微宫闻录》尚宫局与太常寺司历女官。\n${focusRule}\n最新剧情：\n${lastFullTurn}\n${lastSceneEnding}\n${relCtx}\n要求：每一项日程包含 type、timeSlot、location、title（12字内）、desc（45字内）、prompt（点击后直接填入酒馆输入框的第三人称时间推进与开场描写，约95字）。\n请直接输出纯 JSON 对象：\n{"schedules":[{"type":"伴驾日程","timeSlot":"明日卯时","location":"甘露殿至宣政殿","title":"日程标题","desc":"日程内容简述","prompt":"点击填入酒馆输入框的第三人称时间推进与事件开场描写95字左右"}]}`;

      const resp = await callAI(prompt, "宫廷日程与大事件推演");
      const m = String(resp).match(/{[\s\S]*}/);
      if (m) {
        const parsed = JSON.parse(m[0]);
        if (Array.isArray(parsed.schedules)) {
          state.palaceSchedules = parsed.schedules.slice(0, 4).map(s => ({
            type: enforceAddressingRules(s.type || "宫廷日程"),
            timeSlot: enforceAddressingRules(s.timeSlot || "近日"),
            location: enforceAddressingRules(s.location || "太微宫"),
            title: enforceAddressingRules(s.title || "宫廷活动"),
            desc: enforceAddressingRules(s.desc || ""),
            prompt: enforceAddressingRules(s.prompt || "")
          }));
          saveCurrentChatSessionData(false);
          renderActions();
          showModuleSuccessToast("宫廷日程与大事件已排定");
        }
      }
    } catch (e) {}
    finally {
      if (btn) { btn.disabled = false; btn.textContent = "推演日程"; }
      setModuleRefreshing("actions", false);
    }
  }

  rootEl.addEventListener("click", (e) => {
    const actTabBtn = e.target.closest("button[data-acttab]");
    if (actTabBtn) {
      const tab = actTabBtn.dataset.acttab || "plans";
      rootEl.querySelectorAll("button[data-acttab]").forEach(b => b.classList.toggle("active", b === actTabBtn));
      targetDoc.getElementById("tw-act-pane-plans")?.classList.toggle("active", tab === "plans");
      targetDoc.getElementById("tw-act-pane-schedule")?.classList.toggle("active", tab === "schedule");
      return;
    }

    const schedChip = e.target.closest("#twScheduleEventChips .tw-chip");
    if (schedChip) {
      const inp = targetDoc.getElementById("twScheduleCustomInput");
      if (inp) inp.value = schedChip.dataset.sched || "";
      rootEl.querySelectorAll("#twScheduleEventChips .tw-chip").forEach(c => c.classList.toggle("active", c === schedChip));
      return;
    }

    if (e.target.closest("#twRefreshScheduleBtn")) {
      generatePalaceScheduleOnly();
      return;
    }

    const schedCard = e.target.closest(".tw-act-card[data-sched-idx]");
    if (schedCard) {
      const idx = Number(schedCard.dataset.schedIdx);
      const item = state.palaceSchedules?.[idx];
      if (item) {
        fillUserChatInput(item.prompt || `${item.timeSlot}，${item.location}。${item.desc}`);
        showModuleSuccessToast(`已推进至日程：${item.title}`);
      }
    }
  });

  async function generateStoryPlansOnly() {
    const btn = targetDoc.getElementById("twRefreshActionsBtn");
    if (btn) btn.textContent = "刷新中…";
    setModuleRefreshing("actions", true, "剧情选择生成中…");
    try {
      await syncFromWorldbookAndChat(false);
      const uName = state.userName, customIdea = targetDoc.getElementById("twStoryCustomIdea")?.value.trim() || "";
      const { lastFullTurn, lastSceneEnding } = getFullStoryContext(), relCtx = getRelationshipAndFamiliarityContext();
      const customDirective = customIdea ? `请围绕「${customIdea}」衍生 6 个完整事件开端！` : `请结合当前剧情构思 6 个完整事件开端（升温剧情、冲突剧情、平行事件、暗流伏笔、日常插曲、破局转折）。`;
      const prompt = `你是《太微宫闻录》剧情总策划。\n${lastFullTurn}\n${lastSceneEnding}\n${relCtx}\n${customDirective}\n要求全第三人称（直接写${uName}、萧承稷），只写事件开端悬念，不写结果。输出纯 JSON：\n{"storyPlans":[{"tag":"升温剧情","title":"标题12字内","desc":"简述45字内","prompt":"点击填入对话框的第三人称事件开端描写85字左右"}]}`;
      const resp = await callAI(prompt, "剧情选择生成");
      const m = String(resp).match(/{[\s\S]*}/);
      if (m) {
        const parsed = JSON.parse(m[0]);
        if (Array.isArray(parsed.storyPlans)) {
          state.storyPlans = parsed.storyPlans.slice(0, 6).map(a => ({ tag: enforceAddressingRules(a.tag || "剧情走向"), title: enforceAddressingRules(a.title || ""), desc: enforceAddressingRules(a.desc || ""), prompt: enforceAddressingRules(a.prompt || "") }));
          addAppBadgeCount("actions", 1);
        }
        saveCurrentChatSessionData(false);
        renderActions();
        showModuleSuccessToast("剧情选择已更新 (+1)");
      }
    } catch (e) {}
    finally {
      if (btn) btn.textContent = "手动刷新";
      setModuleRefreshing("actions", false);
    }
  }

  async function refreshWorldOnly(e, fromGlobalTask = false) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    const btn = targetDoc.getElementById("twRefreshWorldBtn");
    if (btn) btn.textContent = "刷新中…";
    if (!fromGlobalTask) setModuleRefreshing("world", true, "宫闱动态刷新中…");
    try {
      await syncFromWorldbookAndChat(false);
      const { lastFullTurn, lastSceneEnding, latestRoundId } = getFullStoryContext();

      const recentMailsInfo = (state.mailboxList || []).slice(0, 5).map(m => {
        const giftStr = m.gift ? `（已在信中送出物品：${m.gift}）` : "";
        return `· ${m.sender}致${m.recipient}《${m.title}》：${m.body.slice(0, 45)}…${giftStr}`;
      }).join("\n");

      const antiDupMailRule = recentMailsInfo
        ? `\n【⚠️ 严禁与鱼雁信匣重复最高铁律】：\n以下是信匣中刚刚已经送达的书信与随信物品：\n${recentMailsInfo}\n在生成下方的宫内、宫外及【相关NPC焦点动态】时，严禁再次写送出相同物品或正在写信！\n`
        : `\n【⚠️ 职能边界铁律】：动态只写人物在各自场所的行动、朝堂后宫交锋与暗中部署，严禁写准备写信或派人送礼！\n`;

            const relCtx = getRelationshipAndFamiliarityContext();
      const prompt = `请根据最新剧情推演此刻同步发生的：1.宫内各处实时动向(3条)；2.长安百坊与边塞动向(3条)；3.与 ${state.userName} 有交集的重点NPC专属动态(3条)。所有 npc 字段一律只写纯姓名（严禁加位分或官职括号，但事件内容须严格贴合最新剧情中的位分/职位升降变动）。\n${antiDupMailRule}\n最新剧情：\n${lastFullTurn}\n${lastSceneEnding}\n${relCtx}\n输出纯 JSON：\n{"palaceDynamics":[{"npc":"纯姓名","event":"动向50字内","tag":"宫殿地点"}],"outsideDynamics":[{"npc":"纯姓名","event":"动向50字内","tag":"坊市或边关"}],"npcFocusDynamics":[{"npc":"纯姓名","event":"人物在各自场所的行动或暗中部署55字内","tag":"人物动向"}]}`;

      const resp = await callAI(prompt, "宫闱动态刷新");
      const m = String(resp).match(/{[\s\S]*}/);
      if (m) {
        const p = JSON.parse(m[0]);
        if (Array.isArray(p.palaceDynamics)) state.palaceDynamics = p.palaceDynamics.map(x => ({ npc: enforceAddressingRules(x.npc), event: enforceAddressingRules(x.event), tag: enforceAddressingRules(x.tag || "太微宫内") }));
        if (Array.isArray(p.outsideDynamics)) state.outsideDynamics = p.outsideDynamics.map(x => ({ npc: enforceAddressingRules(x.npc), event: enforceAddressingRules(x.event), tag: enforceAddressingRules(x.tag || "宫墙之外") }));
        if (Array.isArray(p.npcFocusDynamics)) state.npcFocusDynamics = p.npcFocusDynamics.map(x => ({ npc: enforceAddressingRules(x.npc), event: enforceAddressingRules(x.event), tag: enforceAddressingRules(x.tag || "相关NPC") }));
        addAppBadgeCount("world", 1);
        if (latestRoundId) saveRoundSnapshot(latestRoundId);
        saveCurrentChatSessionData(false);
        renderWorldLists();
        if (typeof syncAncientWorldToTavernPrompt === "function") syncAncientWorldToTavernPrompt();
        if (!fromGlobalTask) showModuleSuccessToast("宫闱动态已刷新 (+1)");
      }
    } catch (err) {}
    finally {
      if (btn) btn.textContent = "刷新动态";
      if (!fromGlobalTask) setModuleRefreshing("world", false);
    }
  }

  // ====== 朋友圈互动消息通知管理与定位跳转 ======
  function addMomentNotification(item) {
    if (!item || !item.postId) return;
    if (!Array.isArray(state.momentsNotifications)) state.momentsNotifications = [];
    state.momentsNotifications.unshift({
      id: Date.now() + Math.random(),
      postId: item.postId,
      fromUser: item.fromUser || "宫中好友",
      type: item.type || "comment", // "like" | "comment"
      text: item.text || "",
      time: state.time !== "未同步" ? state.time : "刚刚",
      unread: true
    });
    if (state.momentsNotifications.length > 35) state.momentsNotifications.pop();
    renderMomentsNotifBox();
  }

  function renderMomentsNotifBox() {
    const badgeEl = targetDoc.getElementById("twMomentsNotifCountBadge");
    const boxEl = targetDoc.getElementById("twMomentsNotifBox");
    const listEl = targetDoc.getElementById("twMomentsNotifList");
    const notifs = Array.isArray(state.momentsNotifications) ? state.momentsNotifications : [];
    const unreadCnt = notifs.filter(n => n.unread).length;

    if (badgeEl) {
      badgeEl.style.display = unreadCnt > 0 ? "inline-block" : "none";
      badgeEl.textContent = unreadCnt > 99 ? "99+" : String(unreadCnt);
    }
    if (boxEl) {
      boxEl.style.display = state.momentsNotifOpen ? "block" : "none";
    }
    if (!listEl) return;
    if (!notifs.length) {
      listEl.innerHTML = `<div class="tw-empty-hint" style="padding:10px;">暂无朋友圈互动通知</div>`;
      return;
    }
    listEl.innerHTML = notifs.map(n => {
      const actDesc = n.type === "like" ? `♥ 赞了你的朋友圈` : `💬 回复了你：“${enforceAddressingRules(n.text)}”`;
      return `
        <div class="tw-mom-notif-item ${n.unread ? "unread" : ""}" data-jump-post-id="${n.postId}" data-notif-id="${n.id}">
          <div style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <b style="color:var(--accent-strong);">${enforceAddressingRules(n.fromUser)}</b> ${actDesc}
          </div>
          <span class="tw-label" style="white-space:nowrap;">定位 ➔</span>
        </div>
      `;
    }).join("");
  }

  function scrollToMomentPostById(postId) {
    if (!postId) return;
    const searchInp = targetDoc.getElementById("twSearch");
    if (searchInp && searchInp.value) {
      searchInp.value = "";
      renderForum("");
    }
    const cardEl = targetDoc.getElementById(`tw-mom-post-${postId}`);
    if (cardEl) {
      cardEl.scrollIntoView({ behavior: "smooth", block: "center" });
      cardEl.classList.remove("tw-mom-highlight-flash");
      void cardEl.offsetWidth;
      cardEl.classList.add("tw-mom-highlight-flash");
    } else {
      showModuleSuccessToast("该条朋友圈已被删除");
    }
  }

  // ====== 仿真古代朋友圈刷新：自动刷新 2~3 条 / 手动刷新 6~8 条，全部置顶追加在原有动态上方！ ======
  async function refreshForumOnly(e, fromGlobalTask = false, isAutoMode = false) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    const btn = targetDoc.getElementById("twRefreshForumBtn");
    if (btn) btn.textContent = "刷新中…";
    const targetCountStr = isAutoMode ? "3" : "6";
    const maxSliceCount = isAutoMode ? 3 : 6;
    if (!fromGlobalTask) setModuleRefreshing("forum", true, `正在刷新朋友圈…`);
    try {
      await syncFromWorldbookAndChat(false);
      const { lastFullTurn, lastSceneEnding, latestRoundId } = getFullStoryContext();
      const relCtx = getRelationshipAndFamiliarityContext();
      const styleBlock = getForumStylePromptBlock();
      const crossMem = getGlobalCrossAppSummaryForMoments();
                  const { isWifeRoute, isDancerRoute, isFolkGirlRoute, isReunionRoute, isHaremRoute, isMaidRoute } = detectActiveStoryBranchAndWorldbook();

      // 1. 提取最近 10 条已发过朋友圈的作者进入“冷却黑名单”，强制本轮换人发帖
      const recentCooldownAuthors = [...new Set(
        (state.posts || []).slice(0, 10).filter(p => !p.isSelfUser && p.author).map(p => parsePureNameAndRole(p.author).pureName)
      )];
      const activePlotNpcs = state.dmNpcOptions
        .filter(x => x.inCurrentPlot && !recentCooldownAuthors.includes(x.name))
        .map(x => `${x.name}（${x.title}）`)
        .slice(0, 8)
        .join("、");
      const existingRecentAuthors = (state.posts || []).slice(0, 8).map(p => `${p.author}：“${String(p.content || "").slice(0, 22)}”`).join("；");

      // 2. 从全员名录中剔除冷却黑名单，随机洗牌抽出 14 位新鲜面孔供本轮轮换
      const shuffledFreshNpcs = Object.entries(NPC_ROLE_LOOKUP)
        .filter(([name]) => {
          if (name === "萧四郎" || name === "萧四爷" || name === "萧承礼") return false;
                    if (!isWifeRoute && ["赫连城", "洛城", "赫连勃", "赫连枭", "拓跋燕", "苍狼", "阿史那·苍", "胡老六"].includes(name)) return false;

          return !recentCooldownAuthors.includes(name) && !isNpcMatchingUser(name);
        })
        .map(([name, role]) => `${name}（${role}）`)
        .sort(() => Math.random() - 0.5)
        .slice(0, 14)
        .join("、");

        const routeFocusHint = isWifeRoute
        ? `当前 ${state.userName} 身处【敌妻线（延寿坊浮玉山庄）】，请多刷协议夫君赫连城（洛城）、浮玉山庄与使团众人（苍狼、晚晴、胡老六、拓跋燕、赫连枭）以及暗中较劲的圣上萧承稷与朝堂重臣挚友的朋友圈！`

        : isDancerRoute
          ? `当前 ${state.userName} 身处【民间线/舞姬（平康坊听雨楼）】，请多刷听雨楼顾清商、琴师钟离弦、探花崔明远、洛青衣、柳三娘，以及化名“萧四爷”包场点舞的萧承稷与微服挚友（谢无咎、霍惊弦、沈砚、陆靖、温言酌）的朋友圈！`
          : isFolkGirlRoute
            ? `当前 ${state.userName} 身处【民间线/民女（长安小院）】，请多刷萧承稷（萧四郎）、沈砚、陆靖，以及谢无咎、霍惊弦、温言酌和长安街坊（柳三娘、白芷、沈星河、洛青衣、燕十三、秦老四、慧觉大师）的朋友圈！`
            : isReunionRoute
              ? `当前 ${state.userName} 身处【破镜重圆线】，请结合当前阶段（大理寺北狱关押审讯或提调太微宫罪奴近身伺候），多刷宫外NPC，萧承稷、知晓当年旧情的沈砚、陆靖、赵怀安、谢无咎、大理寺裴玄度、太医温言酌及宫廷众人的朋友圈！`
              : isHaremRoute
                ? `当前 ${state.userName} 身处【后宫线（居芳林殿）】，请多刷萧承稷和他的挚友、芳林殿宫女书筠与阿禾、西六宫（秦昭华、苏枕月、柳如絮、沈青禾、韩怜儿）、东六宫（崔清漪、卢婉兮、郑芷兰、周妙音）以及前朝近臣太医的朋友圈！`
                : `当前 ${state.userName} 身处【宫女线（甘露殿御前当差）】，请结合剧情中联系紧密的人物（${activePlotNpcs || "萧承稷、赵怀安、小禄子、岁寒、惊蛰、沈砚、陆靖、温言酌、霍惊弦、六尚局女官与六宫娘娘"}）的日常来刷朋友圈！`;

      const prompt = `请新生成 ${targetCountStr} 条《大景朋友圈（玉简留影）》实时动态，每条动态配 3~5 条 NPC 评论。
【仿真古代朋友圈核心规则】：
1. 【全员真名实名制】：author 与评论里的 user、replyTo 必须直接写 NPC 的纯姓名（如“萧承稷”、“苏枕月”、“霍惊弦”、“沈砚”、“柳三娘”、“小禄子”），严禁使用网名或匿名马甲！不需要帖子标题！
2. 【🚫 发帖人防重复死命令】：
   - 近期已发过动态的冷却黑名单：【${recentCooldownAuthors.join("、") || "无"}】（本轮严禁黑名单中的人物再次担任发帖人 author！但他们可以在别人的评论区里评论互动）。
   - 本轮优先推荐的新鲜发帖候选池：【${shuffledFreshNpcs}】（且本轮生成的每条动态 author 必须 100% 互不相同，涵盖不同身份圈层！）。
3. 【内容与留影画卷描述】：
   - content 为朋友圈正文（贴合各自官职/位分/性格的日常感悟、当差吐槽、美食、练武、坊市奇闻或宫闱暗讽，25~65字，每条题材必须不同）；
   - imageDesc 为附带的仿真古风图片/留影画面描述（可为约一半动态配上画面描述，纯文字动态则填 "" 空字符串）。
4. 【去中心化与防重复】：${routeFocusHint} 本次生成的动态里【最多只允许 1 条】提及 ${state.userName}，其余必须分享各 NPC 自己的日常生活或剧情延伸趣事！已有前排动态：${existingRecentAuthors || "无"}（请勿重复相同内容）。
5. 【评论区双向互动】：每条动态的 comments 数组中，既有直接评论动态主人的（replyTo 填 ""），也有回复楼上其他评论者的（replyTo 填楼上某位评论 NPC 的纯姓名）！严禁替 ${state.userName} 发朋友圈或评论！
${crossMem}
当前剧情背景：
${lastFullTurn}
${lastSceneEnding}
${relCtx}
${styleBlock}
请输出纯 JSON 数组（共 ${targetCountStr} 项，每项 author 必须完全不同且避开冷却黑名单）：
[{"author":"NPC纯姓名","location":"发布地点","content":"朋友圈纯文字正文","imageDesc":"附带的图片画面描述（无图则填\"\"）","likesUsers":["点赞NPC纯姓名1","点赞NPC纯姓名2"],"comments":[{"user":"评论NPC纯姓名","replyTo":"被回复的NPC纯姓名（直接评论主动态则填\"\"）","text":"评论内容40字内"}]}]`;

      const resp = await callAI(prompt, isAutoMode ? "自动刷新朋友圈(2~3条)" : "手动刷新朋友圈(6~8条)");
      const m = String(resp).match(/\[[\s\S]*\]/);
      if (m) {
        const rawPosts = JSON.parse(m[0]).filter(x => !isNpcMatchingUser(x.author || x.user));
        // 代码层去重：确保同批次内绝不出现同名 author，且不与当前最顶上前3条撞人
        const batchSeenAuthors = new Set((state.posts || []).slice(0, 3).map(p => parsePureNameAndRole(p.author).pureName));
        const dedupedRawPosts = [];
        for (const item of rawPosts) {
          const candAuthor = pickForumNick(item, dedupedRawPosts.length);
          if (!batchSeenAuthors.has(candAuthor) || dedupedRawPosts.length === 0) {
            batchSeenAuthors.add(candAuthor);
            dedupedRawPosts.push({ ...item, _resolvedAuthor: candAuthor });
          }
        }

        const newPosts = dedupedRawPosts.slice(0, maxSliceCount).map((x, i) => {
          const authorPure = x._resolvedAuthor || pickForumNick(x, i);
          const likesArr = Array.isArray(x.likesUsers)
            ? x.likesUsers.map(u => normalizeMomentsRealName(u)).filter(u => u && !isNpcMatchingUser(u))
            : [];
          return {
            id: Date.now() + i + Math.floor(Math.random() * 1000),
            roundId: isAutoMode ? (latestRoundId || "") : "",
            isSelfUser: false,
            author: authorPure,
            location: enforceAddressingRules(x.location || ""),
            time: state.time !== "未同步" ? state.time : "刚刚",
            content: pickForumText(x),
            imageDesc: x.imageDesc && String(x.imageDesc).trim() && x.imageDesc !== "无" ? enforceAddressingRules(String(x.imageDesc).trim()) : "",
            likesUsers: likesArr,
            likes: likesArr.length || (Math.floor(Math.random() * 10) + 2),
            liked: false,
            comments: Array.isArray(x.comments)
              ? x.comments
                  .filter(c => !isNpcMatchingUser(c.user || c.nick || c.author))
                  .map((c, cIdx) => ({
                    isSelfUser: false,
                    user: pickForumNick(c, i * 5 + cIdx + 1),
                    replyTo: c.replyTo && String(c.replyTo).trim() ? normalizeMomentsRealName(c.replyTo) : "",
                    text: pickForumText(c)
                  }))
                  .filter(c => c.text)
              : []
          };
        });

        // ✅ 核心改造：将新刷出的朋友圈置顶插入在原有朋友圈上方，不覆盖旧动态！
        if (!Array.isArray(state.posts)) state.posts = [];
        state.posts = [...newPosts, ...state.posts];
        if (state.posts.length > 60) state.posts = state.posts.slice(0, 60);


        addAppBadgeCount("forum", newPosts.length);
        saveCurrentChatSessionData(false);
        renderForum(targetDoc.getElementById("twSearch").value);
        if (!fromGlobalTask) showModuleSuccessToast(`已置顶新增 ${newPosts.length} 条朋友圈动态`);
      }
    } catch (err) {}
    finally {
      if (btn) btn.textContent = "🔄 刷新朋友圈";
      if (!fromGlobalTask) setModuleRefreshing("forum", false);
    }
  }

      async function syncAllWithAI() {
    setGlobalRefreshingState(true, "正在同步刷新，时间比较长…");
    try {
      await executeUnifiedBatchSync({ isAuto: false });
      showModuleSuccessToast("同步刷新完毕！");
    } catch (e) {
      setGlobalRefreshingState(false);
    } finally {
      setGlobalRefreshingState(false);
      renderAll();
    }
  }



  // ====== 朋友圈评论互动触发：支持三端记忆互通 + 自动生成点赞与评论消息通知 ======
  async function triggerNpcCommentReply(post, text, targetNpc, isNewPost = false) {
    const randomReplyCount = isNewPost ? 5 : 4;
    const uName = state.userName || detectCurrentUserName();
    setModuleRefreshing("forum", true, "好友们正在点赞评论…");
    try {
      const relCtx = getRelationshipAndFamiliarityContext();
      const styleBlock = getForumStylePromptBlock();
      const globalCrossMem = getGlobalCrossAppSummaryForMoments();
      const specificCrossMem = targetNpc ? getNpcCrossAppMemoryBlock(targetNpc) : (post.author !== uName ? getNpcCrossAppMemoryBlock(post.author) : "");

      const existingComments = Array.isArray(post.comments) ? post.comments : [];
      const fullThreadHistory = existingComments.map((c, idx) => {
        const repPrefix = c.replyTo ? ` 回复 ${c.replyTo}` : "";
        return `[${idx + 1}楼] ${c.user}${repPrefix}：${c.text}`;
      }).join("\n");

      const imgContext = post.imageDesc ? `（附留影画面：[${post.imageDesc}]）` : "";
      const actionDesc = isNewPost
        ? `刚刚 ${uName} 发布了一条新的朋友圈动态：“${post.content}”${imgContext}！\n请先挑选 3~6 位与 ${uName} 熟识或相关的 NPC（如萧承稷及剧情相关人物）放入 newLikes 数组为她点赞，再让 4~5 位 NPC 发表评论（若 ${uName} 在朋友圈提到了某人送过的礼物、信件或私聊的事，该当事人必须认出来并做出回应！评论区 NPC 之间也可以互相回复抬杠）！`
        : `在【${post.author}】的朋友圈动态（“${post.content}”${imgContext}）下方，刚刚 ${uName} ${targetNpc ? `专门点名回复了【${targetNpc}】` : "发表了评论"}：“${text}”。\n${targetNpc ? `请务必让被点名的【${targetNpc}】第一个直接回复 ${uName}（设置 "replyTo": "${uName}"），随后动态主人【${post.author}】或其他熟人也顺着接话或互相回复！` : `请让动态主人【${post.author}】优先回复 ${uName}（设置 "replyTo": "${uName}"），同时其他熟人也顺着评论或互相回复！`}`;

      const prompt = `这里是《大景朋友圈（玉简留影）》评论区互动现场（全员真名实名制）。\n动态作者：${post.author}\n动态内容：“${post.content}”${imgContext}\n已有评论记录：\n${fullThreadHistory || "（尚无评论）"}\n${actionDesc}\n${globalCrossMem}\n${specificCrossMem}\n${styleBlock}\n${relCtx}\n请输出纯 JSON 对象（含新增点赞名单 newLikes 与 ${randomReplyCount} 条新评论 comments，user 与 replyTo 均只写纯姓名，严禁替 ${uName} 发言）：\n{"newLikes":["点赞NPC纯姓名1","点赞NPC纯姓名2"],"comments":[{"user":"评论NPC纯姓名","replyTo":"被回复人纯姓名（直接评论动态则填\"\"）","text":"鲜活回复40字内"}]}`;

      const resp = await callAI(prompt, "朋友圈评论互动");
      const m = String(resp).match(/{[\s\S]*}/) || String(resp).match(/\[[\s\S]*\]/);
      if (m) {
        const parsed = JSON.parse(m[0]);
        const newLikes = Array.isArray(parsed.newLikes) ? parsed.newLikes : [];
        const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.comments) ? parsed.comments : []);

        if (!Array.isArray(post.likesUsers)) post.likesUsers = [];
        newLikes.forEach(lk => {
          const cleanLk = normalizeMomentsRealName(lk);
          if (cleanLk && !isNpcMatchingUser(cleanLk) && !post.likesUsers.includes(cleanLk)) {
            post.likesUsers.push(cleanLk);
            // 如果是女主自己发的朋友圈，别人点赞时写入通知
            if (post.isSelfUser) {
              addMomentNotification({ postId: post.id, fromUser: cleanLk, type: "like", text: "赞了你的朋友圈" });
            }
          }
        });
        post.likes = Math.max(post.likes || 0, post.likesUsers.length);
        saveCurrentChatSessionData(false);
        renderForum(targetDoc.getElementById("twSearch").value);

        const validReplies = arr.filter(r => !isNpcMatchingUser(r.user || r.nick || r.author));
        let lastNotifUser = "", lastNotifText = "";
        for (let i = 0; i < validReplies.length; i++) {
          const r = validReplies[i];
          const rUser = pickForumNick(r, i + post.comments.length);
          const rTo = r.replyTo && String(r.replyTo).trim() ? normalizeMomentsRealName(r.replyTo) : "";
          const replyTxt = pickForumText(r);
          if (rUser && replyTxt) {
            await new Promise(res => setTimeout(res, 360));
            post.comments.push({ isSelfUser: false, user: rUser, replyTo: rTo, text: replyTxt });
            // 如果这条动态是女主发的，或者该评论直接回复了女主，自动计入顶部「🔔 消息」通知！
            if (post.isSelfUser || rTo === uName) {
              addMomentNotification({ postId: post.id, fromUser: rUser, type: "comment", text: replyTxt });
              lastNotifUser = rUser;
              lastNotifText = replyTxt;
            }
            saveCurrentChatSessionData(false);
            renderForum(targetDoc.getElementById("twSearch").value);
          }
        }
        addAppBadgeCount("forum", 1);
        if (lastNotifUser && lastNotifText) {
          showWechatNotification(`📸 朋友圈回复 · ${lastNotifUser}`, lastNotifText, { app: "forum", mailId: String(post.id) });
        } else {
          showModuleSuccessToast("朋友圈收到新的点赞与回复");
        }
      }
    } catch (e) {}
    finally { setModuleRefreshing("forum", false); }
  }

  function scanChatForActiveDmNpcs() {
    try {
      const recentMsgs = getRawChatList(18);
      const combinedText = recentMsgs.map(m => m.raw).join("\n") + "\n" + state.plotSummary.map(p => p.summary).join("\n") + "\n" + (state.location || "") + "\n" + (state.userIdentity || "");

      const { isWifeRoute, isFolkRoute, dynamicExtractedNpcs } = detectActiveStoryBranchAndWorldbook();

      const pool = [...BASE_DM_NPC_CATALOG];
      if (isWifeRoute) {
        BRANCH_NPC_POOLS.wife.forEach(n => { if (!pool.some(x => x.id === n.id)) pool.splice(1, 0, { ...n }); });
      }
      if (isFolkRoute) {
        BRANCH_NPC_POOLS.folk_city.forEach(n => { if (!pool.some(x => x.id === n.id)) pool.splice(1, 0, { ...n }); });
      }
      (dynamicExtractedNpcs || []).forEach(n => {
        if (!pool.some(x => x.id === n.id)) pool.splice(1, 0, n);
      });
      state.dmNpcOptions.filter(x => x && x.isDynamic).forEach(n => {
        if (!pool.some(x => parsePureNameAndRole(x.id || x.name).pureName === parsePureNameAndRole(n.id || n.name).pureName)) {
          pool.push(n);
        }
      });

      const activeFirst = [], rest = [];
      pool.forEach(npc => {
        if (npc.id === "萧承稷") { activeFirst.unshift(npc); return; }
        const pure = parsePureNameAndRole(npc.name || npc.id).pureName;
        const kws = npc.keywords || [pure];
        if (kws.some(k => k && combinedText.includes(k))) {
          activeFirst.push({ ...npc, inCurrentPlot: true });
        } else {
          rest.push({ ...npc, inCurrentPlot: false });
        }
      });
      state.dmNpcOptions = [...activeFirst, ...rest];
      deduplicateDmNpcOptions();
    } catch (e) {}
  }

  async function refreshDmRosterFromPlotAndWorldbook() {
    const btn = targetDoc.getElementById("twDmRefreshRosterBtn");
    if (btn) { btn.disabled = true; btn.textContent = "扫描中…"; }
    try {
      deduplicateDmNpcOptions();
      scanChatForActiveDmNpcs();
      const { lastFullTurn, historyText } = getFullStoryContext();
      const prompt = `扫描当前剧情，列出最适合与 ${state.userName} 联系的 4~6 位登场人物。\n${historyText.slice(-800)}\n${lastFullTurn}\n输出纯 JSON 数组：\n[{"id":"纯姓名（极简职位）","title":"极简职位","personality":"性格与说话口吻"}]`;
      const resp = await callAI(prompt, "扫描剧情可选人物");
      const m = String(resp).match(/\[[\s\S]*\]/);
      if (m) {
        JSON.parse(m[0]).forEach(item => {
          if (!item || !item.id) return;
          const { pureName, role, dropdownLabel } = parsePureNameAndRole(enforceAddressingRules(item.id), enforceAddressingRules(item.title || ""));
          if (!pureName || pureName === state.userName || isNpcMatchingUser(pureName)) return;

          const existing = state.dmNpcOptions.find(x => parsePureNameAndRole(x.id || x.name).pureName === pureName);
          if (existing) {
            existing.inCurrentPlot = true;
            existing.display = dropdownLabel;
          } else {
            state.dmNpcOptions.splice(1, 0, {
              id: pureName,
              name: pureName,
              display: dropdownLabel,
              title: role || "剧情人物",
              seal: `${pureName.slice(0, 2)}私印`,
              personality: enforceAddressingRules(item.personality || "贴合当前剧情人设"),
              inCurrentPlot: true,
              isDynamic: true
            });
          }
        });
        deduplicateDmNpcOptions();
        saveCurrentChatSessionData(false);
        renderDmSection();
        if (typeof renderMailTargetSelect === "function") renderMailTargetSelect();
        renderAtPickerBar();
        showModuleSuccessToast("已更新可选人物名单");
      }
    } catch (e) { deduplicateDmNpcOptions(); scanChatForActiveDmNpcs(); renderDmSection(); }
    finally { if (btn) { btn.disabled = false; btn.textContent = "🔄 刷新人物"; } }
  }

  function renderDmNpcDropdown() {
    deduplicateDmNpcOptions();
    const sel = targetDoc.getElementById("twDmNpcSelect");
    if (!sel) return;
    sel.innerHTML = state.dmNpcOptions.map(n => {
      const { dropdownLabel } = parsePureNameAndRole(n.name || n.id, n.title);
      return `<option value="${n.id}" ${n.id === state.dmActiveNpc ? "selected" : ""}>${n.inCurrentPlot ? "【剧情登场】" : ""}${dropdownLabel}</option>`;
    }).join("");
  }

  function updateDmQuoteBar() {
    const bar = targetDoc.getElementById("twDmQuoteBar"), txt = targetDoc.getElementById("twDmQuoteText"), inp = targetDoc.getElementById("twDmInput");
    const { pureName } = parsePureNameAndRole(state.dmActiveNpc || "萧承稷");
    if (!bar || !txt) return;
    if (state.dmQuoteTarget) {
      const qPure = parsePureNameAndRole(state.dmQuoteTarget.sender).pureName;
      bar.classList.add("active");
      txt.innerHTML = `正在引用 <b>${qPure}</b>：“${state.dmQuoteTarget.text}”`;
      if (inp) inp.placeholder = `引用回复 ${pureName}（点发送仅发消息，点右侧按钮让对方回复）……`;
    } else {
      bar.classList.remove("active"); txt.innerHTML = "";
      if (inp) inp.placeholder = `给 ${pureName} 发消息（点「发送」仅发消息，点右侧按钮让对方回复）……`;
    }
  }

      function renderDmSection() {
    renderDmNpcDropdown();
    if (!state.dmViewMode) state.dmViewMode = "list";
    if (!state.dmUnreadCounts) state.dmUnreadCounts = {};

    const listView = targetDoc.getElementById("twDmContactListView");
    const roomView = targetDoc.getElementById("twDmChatRoomView");
    const contactBox = targetDoc.getElementById("twDmContactListBox");
    const searchKw = (targetDoc.getElementById("twDmContactSearchInput")?.value || "").trim().toLowerCase();

    if (listView && roomView) {
      const inRoom = state.dmViewMode === "room";
      listView.style.display = inRoom ? "none" : "block";
      roomView.style.display = inRoom ? "block" : "none";
    }

    // 1. 渲染微信式联系人列表
    if (contactBox) {
      if (state.dmViewMode === "room" && state.dmActiveNpc && typeof clearDmUnreadCount === "function") {
        clearDmUnreadCount(state.dmActiveNpc);
      }
      if (!state.dmLastActiveTs) state.dmLastActiveTs = {};
      if (!state._dmPrevLenMap) state._dmPrevLenMap = {};
      state.dmNpcOptions.forEach((n, idx) => {
        const pure = parsePureNameAndRole(n.name || n.id).pureName;
        const hist = state.dmHistories[n.id] || state.dmHistories[pure] || [];
        const curLen = hist.length;
        const lastMsg = curLen > 0 ? hist[curLen - 1] : null;
        if (lastMsg && !lastMsg._ts) {
          const prevLen = state._dmPrevLenMap[pure] ?? curLen;
          lastMsg._ts = curLen > prevLen ? Date.now() : (1000 - idx);
        }
        state._dmPrevLenMap[pure] = curLen;
        if (lastMsg && lastMsg._ts) {
          state.dmLastActiveTs[pure] = Math.max(state.dmLastActiveTs[pure] || 0, lastMsg._ts);
        }
      });

            const sortedNpcs = [...state.dmNpcOptions].sort((a, b) => {
        const aPure = parsePureNameAndRole(a.name || a.id).pureName;
        const bPure = parsePureNameAndRole(b.name || b.id).pureName;
        const aHist = state.dmHistories[a.id] || state.dmHistories[aPure] || [];
        const bHist = state.dmHistories[b.id] || state.dmHistories[bPure] || [];

        const aUnread = typeof getActualDmUnreadCount === "function" ? getActualDmUnreadCount(aPure) : 0;
        const bUnread = typeof getActualDmUnreadCount === "function" ? getActualDmUnreadCount(bPure) : 0;
        if ((aUnread > 0) !== (bUnread > 0)) return bUnread - aUnread;

        const aHas = aHist.length > 0 ? 1 : 0;
        const bHas = bHist.length > 0 ? 1 : 0;
        if (aHas !== bHas) return bHas - aHas;
        if (aHas && bHas) {
          const aTs = aHist[aHist.length - 1]?._ts || state.dmLastActiveTs[aPure] || 0;
          const bTs = bHist[bHist.length - 1]?._ts || state.dmLastActiveTs[bPure] || 0;
          if (aTs !== bTs) return bTs - aTs;
        }

        if (aPure === "萧承稷") return -1;
        if (bPure === "萧承稷") return 1;
        if (Boolean(a.inCurrentPlot) !== Boolean(b.inCurrentPlot)) return a.inCurrentPlot ? -1 : 1;
        return 0;
      });

      const filteredNpcs = sortedNpcs.filter(n => {
        if (!searchKw) return true;
        const { pureName, role, dropdownLabel } = parsePureNameAndRole(n.name || n.id, n.title);
        return `${pureName}${role}${dropdownLabel}${n.title || ""}`.toLowerCase().includes(searchKw);
      });

      contactBox.innerHTML = filteredNpcs.map(n => {
        const { pureName, role } = parsePureNameAndRole(n.name || n.id, n.title);
        const displayName = pureName === "赫连城" ? "赫连城（洛城）" : pureName;
        const displayRole = pureName === "赫连城" ? "外邦" : role;
        const avatarHtml = buildMomentsAvatarHtml(pureName, false, 42);
        const hist = state.dmHistories[n.id] || state.dmHistories[pureName] || [];
        const lastMsg = [...hist].reverse().find(m => m && (m.text || m.originalText));
        let previewStr = "点击发起私密传音…";
        if (lastMsg) {
          if (lastMsg.type === "recall") previewStr = `[${lastMsg.text}]`;
          else if (lastMsg.type) previewStr = lastMsg.text;
          else previewStr = `${lastMsg.self ? "我: " : ""}${cleanPureText(lastMsg.text)}`;
        } else if (n.inCurrentPlot) {
          previewStr = "✨ 当前剧情登场人物 · 点击传音";
        }
        const unreadCnt = typeof getActualDmUnreadCount === "function" ? getActualDmUnreadCount(pureName) : 0;
        const unreadHtml = unreadCnt > 0 ? `<span class="tw-wx-unread-dot">${unreadCnt > 99 ? "99+" : unreadCnt}</span>` : "";
        const plotBadge = n.inCurrentPlot ? `<span class="tw-badge" style="font-size:9px;padding:0 4px;margin:0;">剧情中</span>` : "";

        return `
          <div class="tw-wx-contact-item ${hist.length ? "has-chat" : ""}" data-wx-npc-id="${n.id}">
            <div class="tw-wx-avatar-wrap">
              ${avatarHtml}
              ${unreadHtml}
            </div>
            <div class="tw-wx-contact-body">
              <div class="tw-wx-contact-top">
                <div class="tw-wx-contact-name">
                  <span>${displayName}</span>
                  ${displayRole ? `<span class="tw-mom-role-tag">${enforceAddressingRules(displayRole)}</span>` : ""}
                </div>
                ${plotBadge}
              </div>
              <div class="tw-wx-contact-preview">${enforceAddressingRules(previewStr)}</div>
            </div>
          </div>
        `;
      }).join("") || `<div class="tw-empty-hint">未找到匹配的联系人</div>`;
    }

    // 2. 渲染点进去后的 1v1 聊天窗口
    const box = targetDoc.getElementById("twDmBox");
    if (!box) return;
    const npcId = state.dmActiveNpc || "萧承稷";
    const { pureName: activePureName, dropdownLabel: activeFullLabel } = parsePureNameAndRole(npcId);
    const headerTitleEl = targetDoc.getElementById("twDmChatHeaderTitle");
    if (headerTitleEl) headerTitleEl.textContent = activeFullLabel;

    if (!Array.isArray(state.dmHistories[npcId]) && Array.isArray(state.dmHistories[activePureName])) {
      state.dmHistories[npcId] = state.dmHistories[activePureName];
    }
    if (!Array.isArray(state.dmHistories[npcId])) {
      state.dmHistories[npcId] = [];
    }
    const list = state.dmHistories[npcId];

    // 使用 capture 捕获阶段 + stopImmediatePropagation() 彻底阻断底下旧监听器二次翻转！
    if (!box._hasBoundRecallFix) {
      box._hasBoundRecallFix = true;
      box.addEventListener("click", function (e) {
        const curNpcId = state.dmActiveNpc || "萧承稷";
        const curPure = parsePureNameAndRole(curNpcId).pureName;
        const curList = state.dmHistories[curNpcId] || state.dmHistories[curPure] || [];

        const qBtn = e.target.closest("button[data-dm-quote-idx]");
        if (qBtn) {
          e.preventDefault(); e.stopImmediatePropagation();
          const targetMsg = curList[Number(qBtn.getAttribute("data-dm-quote-idx"))];
          if (targetMsg && !targetMsg.type) {
            state.dmQuoteTarget = { sender: targetMsg.sender, text: targetMsg.text };
            updateDmQuoteBar();
            targetDoc.getElementById("twDmInput")?.focus();
          }
          return;
        }
        const pBtn = e.target.closest("button[data-dm-peek-idx]");
        if (pBtn) {
          e.preventDefault(); e.stopImmediatePropagation();
          const idx = Number(pBtn.getAttribute("data-dm-peek-idx"));
          const targetMsg = curList[idx];
          if (targetMsg && targetMsg.type === "recall") {
            const prevScroll = box.scrollTop;
            targetMsg.showRecalled = !Boolean(targetMsg.showRecalled);
            saveCurrentChatSessionData(false);
            renderDmSection();
            box.scrollTop = prevScroll;
          }
          return;
        }
        const delCatchBtn = e.target.closest("button[data-dm-del-catch-idx]");
        if (delCatchBtn) {
          e.preventDefault(); e.stopImmediatePropagation();
          const idx = Number(delCatchBtn.getAttribute("data-dm-del-catch-idx"));
          const targetMsg = curList[idx];
          if (targetMsg) {
            if (targetMsg.catchGroupId) {
              state.dmHistories[curNpcId] = curList.filter(item => item.catchGroupId !== targetMsg.catchGroupId);
            } else {
              curList.splice(idx, 1);
            }
            saveCurrentChatSessionData(false);
            renderDmSection();
          }
          return;
        }
        const dBtn = e.target.closest("button[data-dm-del-idx]");
        if (dBtn) {
          e.preventDefault(); e.stopImmediatePropagation();
          const idx = Number(dBtn.getAttribute("data-dm-del-idx"));
          if (idx >= 0 && idx < curList.length) {
            const prevScroll = box.scrollTop;
            curList.splice(idx, 1);
            saveCurrentChatSessionData(false);
            renderDmSection();
            box.scrollTop = prevScroll;
          }
          return;
        }
      }, true);
    }

    const isCurrentNpcTyping = Boolean(state.dmTypingMap && (state.dmTypingMap[npcId] || state.dmTypingMap[activePureName]));
    if (!list.length && !isCurrentNpcTyping) {

      box.innerHTML = `<div class="tw-empty-hint" style="margin:auto;">当前与【${activeFullLabel}】的传音记录为空白。<br>点「发送」可先发出消息，点右侧 ✦ 按钮让对方回复，或点右上角「同步开聊」。</div>`;
      updateDmQuoteBar();
      return;
    }

    const htmlItems = list.map((m, idx) => {
      const delBtnHtml = `<button type="button" class="tw-del-btn" data-dm-del-idx="${idx}" style="pointer-events:auto;cursor:pointer;">删除</button>`;
      if (m.type === "recall") {
        const isSelfRecall = Boolean(m.selfRecall || m.recallBy === state.userName);
        const recallSecretText = m.originalText || m.recalledText || m.rawText || "（对方手快撤回了半句话，字迹已模糊）";
        const peekBtn = !isSelfRecall
          ? `<button type="button" class="tw-peek-recall-btn" data-dm-peek-idx="${idx}" style="pointer-events:auto;cursor:pointer;">${m.showRecalled ? "收起" : "点击查看撤回内容"}</button>`
          : "";
        const revealBox = (!isSelfRecall && m.showRecalled)
          ? `<div class="tw-recalled-reveal-box" style="display:block !important;margin-top:6px;">${enforceAddressingRules(recallSecretText)}</div>`
          : "";
        return `<div class="tw-chat-sys-tip"><div class="tw-chat-sys-line"><span>— ${enforceAddressingRules(m.text)} —</span>${peekBtn}${delBtnHtml}</div>${revealBox}</div>`;
      }
      if (m.type === "system" || m.type === "join") {
        const isCatchTip = Boolean(m.isCaughtEvent || (m.text && m.text.includes("抓包")));
        const catchBtnHtml = isCatchTip
          ? `<button type="button" class="tw-del-btn" data-dm-del-catch-idx="${idx}" style="pointer-events:auto;cursor:pointer;">删除抓包话题</button>`
          : delBtnHtml;
        return `<div class="tw-chat-sys-tip"><div class="tw-chat-sys-line"><span>— ${enforceAddressingRules(m.text)} —</span>${catchBtnHtml}</div></div>`;
      }
      const senderPure = m.self ? state.userName : parsePureNameAndRole(m.sender).pureName;
      const msgAvatarHtml = buildMomentsAvatarHtml(senderPure, Boolean(m.self), 34);
      const quoteHtml = m.quote ? `<div class="tw-chat-quoted-block">「${parsePureNameAndRole(m.quote.sender).pureName}：${m.quote.text}」</div>` : "";
      const isCatchMsg = Boolean(m.isCaughtEvent || (idx > 0 && list[idx - 1]?.type === "system" && String(list[idx - 1]?.text || "").includes("抓包")));
      const actionBtns = m.self
        ? delBtnHtml
        : `<button type="button" class="tw-chat-quote-btn" data-dm-quote-idx="${idx}" style="pointer-events:auto;cursor:pointer;">引用</button>${delBtnHtml}${isCatchMsg ? `<button type="button" class="tw-del-btn" data-dm-del-catch-idx="${idx}" style="pointer-events:auto;cursor:pointer;">删抓包</button>` : ""}`;
      return `
        <div class="tw-wx-msg-row ${m.self ? "self" : ""}">
          ${msgAvatarHtml}
          <div class="tw-chat-msg ${m.self ? "self" : ""}" style="max-width:78%;">
            <div class="tw-chat-head-row"><span class="tw-chat-sender">${senderPure}</span>${actionBtns}</div>
            <div class="tw-chat-bubble">${quoteHtml}<div>${highlightMentionsHtml(m.text)}</div></div>
          </div>
        </div>`;
    });
    if (isCurrentNpcTyping) {
      htmlItems.push(`<div class="tw-typing-row">💬 ${activePureName} 正在输入中……</div>`);
    }

    box.innerHTML = htmlItems.join("");
    box.scrollTop = box.scrollHeight;
    updateDmQuoteBar();
    if (typeof syncAncientWorldToTavernPrompt === "function") syncAncientWorldToTavernPrompt();
  }



    function appendDmUserMessageOnly(userMsg, targetNpcIdOverride = "") {
    const rawId = targetNpcIdOverride || state.dmActiveNpc || "萧承稷";
    const { pureName } = parsePureNameAndRole(rawId);
    const npcId = pureName || rawId;
    const quotedObj = state.dmQuoteTarget ? { ...state.dmQuoteTarget } : null;
    state.dmQuoteTarget = null;
    if (!Array.isArray(state.dmHistories[npcId])) {
      state.dmHistories[npcId] = Array.isArray(state.dmHistories[rawId]) ? state.dmHistories[rawId] : [];
    }
    state.dmHistories[npcId].push({ sender: state.userName, text: enforceAddressingRules(userMsg), quote: quotedObj, self: true, _ts: Date.now() });
    if (rawId !== npcId) state.dmHistories[rawId] = state.dmHistories[npcId];
    saveCurrentChatSessionData(false);
    renderDmSection();
  }

  async function triggerDmAiReply() {
    // 1. 立即锁死发起请求那一刻的联系人 ID，后续哪怕用户切去跟别人聊天也绝不串窗！
    const lockedRawId = state.dmActiveNpc || "萧承稷";
    const { pureName: lockedPureName } = parsePureNameAndRole(lockedRawId);
    const lockedNpcId = lockedPureName || lockedRawId;

    const inp = targetDoc.getElementById("twDmInput");
    if (inp && inp.value.trim()) {
      appendDmUserMessageOnly(inp.value.trim(), lockedNpcId);
      inp.value = "";
    }

    // 如果该 NPC 已经在回复中，避免重复并发点击
    if (!state.dmTypingMap) state.dmTypingMap = {};
    if (state.dmTypingMap[lockedNpcId]) return;

    const npcMeta = state.dmNpcOptions.find(x => parsePureNameAndRole(x.id || x.name).pureName === lockedPureName)
      || BASE_DM_NPC_CATALOG.find(x => parsePureNameAndRole(x.id || x.name).pureName === lockedPureName)
      || { id: lockedNpcId, name: lockedPureName, title: NPC_ROLE_LOOKUP[lockedPureName] || "大景人物", personality: `严格贴合世界书中【${lockedPureName}】的真实身份与性格` };

    if (!Array.isArray(state.dmHistories[lockedNpcId])) {
      state.dmHistories[lockedNpcId] = Array.isArray(state.dmHistories[lockedRawId]) ? state.dmHistories[lockedRawId] : [];
    }

    state.dmTypingMap[lockedNpcId] = true;
    state.dmTypingMap[lockedRawId] = true;
    renderDmSection();

    try {
      const memLimit = Math.max(4, Math.min(60, Number(config.chatMemoryCount) || 20));
      const historySlice = state.dmHistories[lockedNpcId].slice(-memLimit);
      const hist = historySlice.map(m => {
        if (m.type === "recall") return `[系统提示：${m.text}（撤回内容为：“${m.originalText || ""}”，对方已看到撤回动作）]`;
        if (m.type) return `[${m.text}]`;
        const quotePrefix = (m.quote && m.quote.sender) ? `（引用了 ${m.quote.sender} 的消息：“${m.quote.text}”）` : "";
        return `${m.sender}${quotePrefix}：${m.text}`;
      }).join("\n");
      const relCtx = getRelationshipAndFamiliarityContext();
      const crossMem = getNpcCrossAppMemoryBlock(lockedPureName);
      const { isWifeRoute } = detectActiveStoryBranchAndWorldbook();
            const routeExtraLock = (lockedPureName === "赫连城" || lockedPureName === "洛城")
        ? `\n【🚫马甲与防串线死命令】：1. 若 ${state.userName} 称呼他为“洛城/洛公子”或正剧未掉马，他必须以豪商“洛城”自居，绝对禁止纠正她的称呼、禁止自曝“我是赫连城”！2. ${!isWifeRoute ? `当前绝非敌妻线，他与 ${state.userName} 没有任何夫妻关系，严禁称她为夫人！` : ""}`
        : "";


      const prompt = `这里是 ${state.userName} 与【${lockedPureName}（${npcMeta.title}）】的 1对1 独立私密对话。\n人设：${npcMeta.personality}（萧承稷必自称朕，禁称孤；非萧承稷严禁自称朕）${routeExtraLock}\n${relCtx}\n${crossMem}\n最近与 ${lockedPureName} 的对话记录：\n${hist || "（暂无对话，请主动开启话题）"}\n请让 ${lockedPureName} 直接回复 1~3 条简短自然的消息（严守视角局限，若其本人不在正剧现场则不知晓未公开的密事）。如果对方情绪微妙、口误失言或口是心非，可随机在某条消息设置 "recall": true。严禁替 ${state.userName} 发言！\n直接输出纯 JSON 数组：\n[{"sender": "${lockedPureName}", "text": "回复内容", "recall": false}]`;

      const resp = await callAI(prompt, `灵犀传音·${lockedPureName}`);
      state.dmTypingMap[lockedNpcId] = false;
      state.dmTypingMap[lockedRawId] = false;
      renderDmSection();

      let arr = [];
      const m = String(resp).match(/\[[\s\S]*\]/);
      if (m) {
        try {
          arr = JSON.parse(m[0]);
        } catch (err) {
          const itemMatches = [...m[0].matchAll(/"text"\s*:\s*"([\s\S]*?)"\s*(?:,\s*"recall"\s*:\s*(true|false))?\s*}/g)];
          arr = itemMatches.map(im => ({ sender: lockedPureName, text: im[1], recall: im[2] === "true" }));
        }
      }

      arr = (Array.isArray(arr) ? arr : []).filter(item => item && !isNpcMatchingUser(item.sender));
      let lastReplyText = "", addedCount = 0;
      for (let i = 0; i < arr.length; i++) {
        const item = arr[i];
        if (!item || !item.text) continue;
        await new Promise(r => setTimeout(r, i === 0 ? 300 : 580));
        const cleanTxt = cleanPureText(item.text);
        lastReplyText = cleanTxt;
        addedCount++;
        const msgObj = { sender: lockedPureName, text: cleanTxt, self: false, _ts: Date.now() };
        state.dmHistories[lockedNpcId].push(msgObj);
        if (lockedRawId !== lockedNpcId) state.dmHistories[lockedRawId] = state.dmHistories[lockedNpcId];
        saveCurrentChatSessionData(false);
        renderDmSection();
        if (item.recall === true || (arr.length > 1 && i === 0 && Math.random() < 0.2)) {
          await new Promise(r => setTimeout(r, 1150));
          const idx = state.dmHistories[lockedNpcId].indexOf(msgObj);
          if (idx !== -1) {
            state.dmHistories[lockedNpcId][idx] = { type: "recall", selfRecall: false, recallBy: lockedPureName, originalText: cleanTxt, showRecalled: false, text: `${lockedPureName} 撤回了一条消息`, _ts: Date.now() };
            saveCurrentChatSessionData(false);
            renderDmSection();
          }
        }
      }
      if (addedCount > 0) {
        if (typeof addDmUnreadCount === "function") addDmUnreadCount(lockedNpcId, addedCount, false);
        addAppBadgeCount("chat", addedCount);
      }
      if (lastReplyText) showWechatNotification(`💬 ${lockedPureName}（私密传音）`, lastReplyText, { app: "chat", chatTab: "dm", npc: lockedNpcId });
    } catch (e) {}
    finally {
      if (state.dmTypingMap) {
        state.dmTypingMap[lockedNpcId] = false;
        state.dmTypingMap[lockedRawId] = false;
      }
      renderDmSection();
    }
  }

  async function syncDmWithCurrentStory() {
    const lockedRawId = state.dmActiveNpc || "萧承稷";
    const { pureName: lockedPureName } = parsePureNameAndRole(lockedRawId);
    const lockedNpcId = lockedPureName || lockedRawId;

    if (!state.dmTypingMap) state.dmTypingMap = {};
    if (state.dmTypingMap[lockedNpcId]) return;

    const npcMeta = state.dmNpcOptions.find(x => parsePureNameAndRole(x.id || x.name).pureName === lockedPureName)
      || BASE_DM_NPC_CATALOG.find(x => parsePureNameAndRole(x.id || x.name).pureName === lockedPureName)
      || BASE_DM_NPC_CATALOG[0];

    const btn = targetDoc.getElementById("twDmSyncStoryBtn");
    if (btn) { btn.disabled = true; btn.textContent = "同步中…"; }
    state.dmTypingMap[lockedNpcId] = true;
    state.dmTypingMap[lockedRawId] = true;
    renderDmSection();
    try {
      await syncFromWorldbookAndChat(false);
      const { lastFullTurn, lastSceneEnding } = getFullStoryContext(), relCtx = getRelationshipAndFamiliarityContext();
      const crossMem = getNpcCrossAppMemoryBlock(lockedPureName);
      const { isWifeRoute } = detectActiveStoryBranchAndWorldbook();
            const routeExtraLock = (lockedPureName === "赫连城" || lockedPureName === "洛城")
        ? `\n【🚫马甲与防串线死命令】：1. 若 ${state.userName} 称呼他为“洛城/洛公子”或正剧未掉马，他必须以豪商“洛城”自居，绝对禁止纠正她的称呼、禁止自曝“我是赫连城”！2. ${!isWifeRoute ? `当前绝非敌妻线，他与 ${state.userName} 没有任何夫妻关系，严禁称她为夫人！` : ""}`
        : "";


      // 读取你设置的单聊记忆条数（chatMemoryCount），防止他重复问已经聊过或回答过的问题！
      const memLimit = Math.max(6, Math.min(60, Number(config.chatMemoryCount) || 20));
      const existingDmList = (state.dmHistories[lockedNpcId] || state.dmHistories[lockedRawId] || []).filter(m => (!m.type || m.type === "recall") && (m.text || m.originalText));
      const dmHistoryTranscript = existingDmList.slice(-memLimit).map(m => {
        if (m.type === "recall") return `[${m.recallBy} 撤回了一条消息：“${m.originalText || ""}”]`;
        return `${m.sender}：“${m.text}”`;
      }).join("\n");

      const prompt = `根据当前最新剧情进展，让【${lockedPureName}（${npcMeta.title}）】主动给 ${state.userName} 发来 1~2 条新的私聊消息！
人设：${npcMeta.personality}${routeExtraLock}
【📜 你们之前的私聊历史记录（共携带最近 ${existingDmList.slice(-memLimit).length} 条记忆，必须严格承接！）】：
${dmHistoryTranscript || "（尚无私聊记录）"}
【🚫 严禁重复发问与炒冷饭最高死命令】：
1. 请仔细核对上方【你们之前的私聊历史记录】！凡是在私聊记录里**已经问过的问题、已经送过的东西、或者 ${state.userName} 已经回答/解释过的事情，绝对禁止再次重复发问或重提**！
2. 必须在已有私聊记录的基础上**往后推进新话题**（结合下方最新一轮正剧的新变化，或者顺着私聊最后一句自然开启新的关心、试探或日常互动；若该人物未在最新现场出场，严禁开上帝视角点破密室细节）。
${lastFullTurn}
${lastSceneEnding}
${relCtx}
${crossMem}
输出纯 JSON 数组：
[{"sender": "${lockedPureName}", "text": "承接前文且绝不重复旧问题的全新私聊消息"}]`;
      const resp = await callAI(prompt, `传音同步剧情·${lockedPureName}`);

      state.dmTypingMap[lockedNpcId] = false;
      state.dmTypingMap[lockedRawId] = false;
      renderDmSection();
      const m = String(resp).match(/\[[\s\S]*\]/);
      if (m) {
        if (!Array.isArray(state.dmHistories[lockedNpcId])) {
          state.dmHistories[lockedNpcId] = Array.isArray(state.dmHistories[lockedRawId]) ? state.dmHistories[lockedRawId] : [];
        }
        state.dmHistories[lockedNpcId].push({ type: "system", text: `已同步剧情 · ${lockedPureName} 向你发来传音`, _ts: Date.now() });
        const arr = JSON.parse(m[0]).filter(item => !isNpcMatchingUser(item.sender));
        let lastTxt = "", cnt = 0;
        for (const item of arr) {
          if (item && item.text) {
            await new Promise(r => setTimeout(r, 450));
            lastTxt = cleanPureText(item.text);
            cnt++;
            state.dmHistories[lockedNpcId].push({ sender: lockedPureName, text: lastTxt, self: false, _ts: Date.now() });
            if (lockedRawId !== lockedNpcId) state.dmHistories[lockedRawId] = state.dmHistories[lockedNpcId];
            saveCurrentChatSessionData(false);
            renderDmSection();
          }
        }
        if (cnt > 0) {
          if (typeof addDmUnreadCount === "function") addDmUnreadCount(lockedNpcId, cnt, false);
          addAppBadgeCount("chat", cnt);
        }
        if (lastTxt) showWechatNotification(`💬 ${lockedPureName}（剧情传音）`, lastTxt, { app: "chat", chatTab: "dm", npc: lockedNpcId });
      }
    } catch (e) {}
    finally {
      if (state.dmTypingMap) {
        state.dmTypingMap[lockedNpcId] = false;
        state.dmTypingMap[lockedRawId] = false;
      }
      renderDmSection();
      if (btn) { btn.disabled = false; btn.textContent = "同步开聊"; }
    }
  }


  async function convertDmToOfflineSceneAndFill() {
    const npcId = state.dmActiveNpc || "萧承稷";
    const npcMeta = state.dmNpcOptions.find(x => x.id === npcId) || BASE_DM_NPC_CATALOG[0];
    const list = (state.dmHistories[npcId] || []).filter(m => !m.type && m.text);
    const btn = targetDoc.getElementById("twDmExportOfflineBtn");
    if (!list.length) { showModuleSuccessToast("当前传音为空，请先聊几句再转化"); return; }
    if (btn) { btn.disabled = true; btn.textContent = "转化中…"; }
    try {
      const memLimit = Math.max(4, Math.min(60, Number(config.chatMemoryCount) || 20));
      const recentChat = list.slice(-memLimit).map(m => `${m.sender}：“${m.text}”`).join("\n");
      const { lastSceneEnding } = getFullStoryContext();
      const prompt = `请将下方 ${state.userName} 与【${npcMeta.name}】在灵犀传音中的对话自然转化为一段符合大景王朝背景的【线下当面交谈或内侍传话】第三人称剧情描写（约120字），严禁出现手机、微信、私聊等现代词。\n当前场景：${lastSceneEnding || state.location}\n对话记录：\n${recentChat}`;
      const resp = await callAI(prompt, `传音转线下剧情·${npcMeta.name}`);
      const sceneText = cleanPureText(resp);
      if (sceneText) { fillUserChatInput(sceneText); showModuleSuccessToast("已转化为线下剧情并填入酒馆输入框"); }
    } catch (e) {}
    finally { if (btn) { btn.disabled = false; btn.textContent = "转线下填入酒馆"; } }
  }

  function isGroupThemeIfOrCustom(themeKeyOverride = "") {
    const key = themeKeyOverride || state.groupLockedTheme || config.groupChatTheme || "story_sync";
    const preset = GROUP_CHAT_THEMES[key];
    return Boolean(preset?.isIf || key === "custom" || key === "user_empress_harem" || key.startsWith("if_"));
  }

  async function exportGroupChatToTavernOffline() {
    const list = (state.groupMessages || []).filter(m => (!m.type || m.type === "recall") && (m.text || m.originalText));
    if (!list.length) {
      showModuleSuccessToast("当前群聊记录为空，请先刷新或聊几句");
      return;
    }
    const btn = targetDoc.getElementById("twGroupExportOfflineBtn");
    const activeThemeKey = state.groupLockedTheme || config.groupChatTheme || "story_sync";
    const isIfMode = isGroupThemeIfOrCustom(activeThemeKey);
    const themeName = getThemeDisplayNameByKey(activeThemeKey, state.groupLockedCustomText || config.groupChatCustomThemeText);
    const customThemeTxt = (state.groupLockedCustomText || config.groupChatCustomThemeText || "").trim();
    const themeDesc = (activeThemeKey === "custom" && customThemeTxt) ? customThemeTxt : (GROUP_CHAT_THEMES[activeThemeKey]?.desc || themeName);
    const memLimit = Math.max(8, Math.min(60, Number(config.chatMemoryCount) || 25));
    const chatTranscript = list.slice(-memLimit).map(m => {
      if (m.type === "recall") return `[${m.recallBy} 撤回了一句话：“${m.originalText}”]`;
      const q = (m.quote && m.quote.sender) ? `（回复 @${m.quote.sender}）` : "";
      return `${m.sender}${q}：“${m.text}”`;
    }).join("\n");

    if (btn) { btn.disabled = true; btn.textContent = "转化中…"; }
    try {
      if (!isIfMode) {
        const { lastSceneEnding } = getFullStoryContext();
        const prompt = `请将下方《太微群聊（主题：${themeName}）》中众人与 ${state.userName} 的对话与热闹动向，自然转化为一段符合大景王朝宫廷/长安背景的【线下当面偶遇交谈、茶会闲话或宫人传话】第三人称场景描写（约140字），用于直接衔接酒馆主线剧情。严禁出现群聊、手机、艾特、撤回等现代词汇。\n当前主线场景：${lastSceneEnding || state.location}\n群聊记录：\n${chatTranscript}`;
        const resp = await callAI(prompt, `群聊转线下场景·${themeName}`);
        const sceneText = cleanPureText(resp);
        if (sceneText) {
          fillUserChatInput(sceneText);
          showModuleSuccessToast("群聊已转化为线下场景并填入酒馆");
        }
      } else {
        const prompt = `请将下方【${themeName}】群聊中的互动内容，转化为一段约150字的第三人称线下开场剧情描写（紧接群聊里刚刚聊到的事件往下演）。\n背景设定：${themeDesc}\n群聊记录：\n${chatTranscript}`;
        const resp = await callAI(prompt, `IF线群聊转酒馆·${themeName}`);
        const sceneText = cleanPureText(resp);
        const fullExportText = `【平行时空/特殊主题剧场：${themeName}】\n【当前世界背景与身份设定：${themeDesc}】\n\n${sceneText}`;
        fillUserChatInput(fullExportText);
        showModuleSuccessToast(`已带【${themeName}】背景说明填入酒馆输入框`);
      }
    } catch (e) {}
    finally {
      if (btn) { btn.disabled = false; btn.textContent = "转线下填入酒馆"; }
    }
  }

  targetDoc.getElementById("twGroupExportOfflineBtn")?.addEventListener("click", exportGroupChatToTavernOffline);

  function renderTacitSection() {
    rootEl.querySelectorAll("button[data-tacitmode]").forEach(b => b.classList.toggle("active", b.dataset.tacitmode === state.tacitMode));
    const titleEl = targetDoc.getElementById("twTacitModeTitle");
    if (titleEl) {
      titleEl.textContent = state.tacitMode === "guess_xiao"
        ? `我猜萧承稷（选圣上最可能选的答案）`
        : `萧承稷猜我（先勾出你自己的真实答案考圣上）`;
    }
    const qBox = targetDoc.getElementById("twTacitQuestionsBox");
    const subBtn = targetDoc.getElementById("twSubmitTacitBtn");
    const resBox = targetDoc.getElementById("twTacitResultBox");
    const shareBtn = targetDoc.getElementById("twShareTacitToDmBtn");
    if (!qBox || !subBtn || !resBox) return;

    if (!state.tacitData || !Array.isArray(state.tacitData.questions) || !state.tacitData.questions.length) {
      qBox.innerHTML = `<div class="tw-empty-hint">请先选定上方主题并点击「🎲 抽取5道新题」开启古风默契大考验！</div>`;
      subBtn.style.display = "none";
      resBox.style.display = "none";
      if (shareBtn) shareBtn.style.display = "none";
      return;
    }

    const qs = state.tacitData.questions;
    const isSubmitted = Boolean(state.tacitData.submitted);
    qBox.innerHTML = qs.map((q, qIdx) => {
      const userPick = state.tacitUserChoices[qIdx];
      const optsHtml = (q.options || []).map((optText, oIdx) => {
        const isSel = userPick === oIdx;
        let markClass = "";
        if (isSubmitted) {
          const targetAns = state.tacitMode === "guess_xiao" ? q.xiaoAnswerIndex : q.xiaoGuessIndex;
          if (oIdx === targetAns) markClass = "correct-mark";
        }
        return `<button type="button" class="tw-tacit-opt ${isSel ? "selected" : ""} ${markClass}" data-qidx="${qIdx}" data-oidx="${oIdx}" ${isSubmitted ? "disabled" : ""}>${["甲", "乙", "丙", "丁"][oIdx] || "·"}、 ${enforceAddressingRules(optText)}</button>`;
      }).join("");

      let feedbackHtml = "";
      if (isSubmitted) {
        if (state.tacitMode === "guess_xiao") {
          const xiaoIdx = Number(q.xiaoAnswerIndex) || 0;
          const isHit = userPick === xiaoIdx;
          feedbackHtml = `<div class="tw-tacit-comment"><b>${isHit ? "✅ 猜中圣心" : `❌ 猜错（圣上真实心意：${["甲", "乙", "丙", "丁"][xiaoIdx]}）`}</b><br>萧承稷朱批：“${enforceAddressingRules(q.xiaoComment || "……")}”</div>`;
        } else {
          const xiaoGuess = Number(q.xiaoGuessIndex) || 0;
          const isHit = userPick === xiaoGuess;
          feedbackHtml = `<div class="tw-tacit-comment"><b>${isHit ? `✅ 圣上猜中了你（他选了 ${["甲", "乙", "丙", "丁"][xiaoGuess]}）` : `❌ 圣上猜错了（他选了 ${["甲", "乙", "丙", "丁"][xiaoGuess]}，你的真实答案是 ${["甲", "乙", "丙", "丁"][userPick]}）`}</b><br>萧承稷反应：“${enforceAddressingRules(q.xiaoReaction || "……")}”</div>`;
        }
      }
      return `<div class="tw-tacit-q-card"><div class="tw-tacit-q-title">第 ${["一", "二", "三", "四", "五"][qIdx] || (qIdx + 1)} 题：${enforceAddressingRules(q.question)}</div>${optsHtml}${feedbackHtml}</div>`;
    }).join("");

    if (!isSubmitted) {
      subBtn.style.display = "block";
      subBtn.textContent = state.tacitMode === "guess_xiao" ? "呈交萧承稷朱批打分" : "锁定我的答案 · 请圣上盲猜";
      resBox.style.display = "none";
      if (shareBtn) shareBtn.style.display = "none";
    } else {
      subBtn.style.display = "none";
      resBox.style.display = "block";
      if (shareBtn) shareBtn.style.display = "inline-block";
      resBox.innerHTML = `
        <div class="tw-spy-murmur-box">
          <div style="font-size:14px;font-weight:bold;color:#9e241e;margin-bottom:4px;">🏆 灵犀默契得分：${state.tacitData.score} / 100 分（契合 ${state.tacitData.hitCount} / 5 题）</div>
          <div><b>👑 萧承稷御笔总评：</b><br>“${enforceAddressingRules(state.tacitData.overallRoast || "尚可。")}”</div>
        </div>
      `;
    }
  }

  rootEl.querySelectorAll("button[data-tacitmode]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.tacitMode = btn.dataset.tacitmode || "guess_xiao";
      state.tacitData = null;
      state.tacitUserChoices = {};
      renderTacitSection();
    });
  });

  targetDoc.getElementById("twGenTacitQuizBtn")?.addEventListener("click", async () => {
    const btn = targetDoc.getElementById("twGenTacitQuizBtn");
    const customT = targetDoc.getElementById("twTacitCustomTopic")?.value.trim() || "";
    const activeTopic = customT || state.tacitTopic || "日常小习惯与起居怪癖";
    if (btn) { btn.disabled = true; btn.textContent = "拟题中…"; }
    try {
      await syncFromWorldbookAndChat(false);
      const relCtx = getRelationshipAndFamiliarityContext();
      const userPersona = getUserPersonaContext();
      const { lastFullTurn } = getFullStoryContext();
      const styleRule = `【语言风格与剧情结合死命令】：\n1. 全程题目、四个选项与点评必须采用**白话**（唐代宫廷日常口语与白话结合，自然生动，严禁出现现代网络词）！\n2. 必须紧密结合当前酒馆已发生的剧情事件、萧承稷人设以及 ${state.userName} 的人设（${userPersona || "参考最新酒馆剧情表现"}）来量身定制题目！`;

      if (state.tacitMode === "guess_xiao") {
        const prompt = `请围绕主题【${activeTopic}】，结合大景圣上萧承稷的人设与当前与 ${state.userName} 的最新剧情互动，现场随机出 5 道《测试 ${state.userName} 有多了解萧承稷》的四选一古风白话默契题！\n${styleRule}\n${relCtx}\n最新剧情参考：\n${lastFullTurn.slice(-600)}\n直接输出纯 JSON 对象：\n{"topic":"${activeTopic}","questions":[{"question":"古风白话题目内容","options":["选项甲","选项乙","选项丙","选项丁"],"xiaoAnswerIndex":0,"xiaoComment":"萧承稷的一句话古风点评"}]}`;
        const resp = await callAI(prompt, `默契出题·猜萧承稷`);
        const m = String(resp).match(/{[\s\S]*}/);
        if (m) {
          const p = JSON.parse(m[0]);
          state.tacitData = { mode: "guess_xiao", topic: activeTopic, questions: (p.questions || []).slice(0, 5), submitted: false };
          state.tacitUserChoices = {};
          saveCurrentChatSessionData(false);
          renderTacitSection();
          showModuleSuccessToast("5道古风默契题已生成！");
        }
      } else {
        const prompt = `请围绕主题【${activeTopic}】，深度读取 ${state.userName} 的人设（${userPersona || "依据下方最新酒馆剧情中她的言行性情"}）与两人近期相处剧情，现场生成 5 道《关于 ${state.userName} 性情喜好/小心思/遇到某事时的反应》的四选一古风白话题目！\n${styleRule}\n${relCtx}\n最新剧情参考：\n${lastFullTurn.slice(-600)}\n直接输出纯 JSON 对象：\n{"topic":"${activeTopic}","questions":[{"question":"关于${state.userName}的古风白话题目","options":["选项甲","选项乙","选项丙","选项丁"]}]}`;
        const resp = await callAI(prompt, `默契出题·考萧承稷`);
        const m = String(resp).match(/{[\s\S]*}/);
        if (m) {
          const p = JSON.parse(m[0]);
          state.tacitData = { mode: "xiao_guess_me", topic: activeTopic, questions: (p.questions || []).slice(0, 5), submitted: false };
          state.tacitUserChoices = {};
          saveCurrentChatSessionData(false);
          renderTacitSection();
          showModuleSuccessToast("请先勾选你自己的真实答案！");
        }
      }
    } catch (e) {}
    finally {
      if (btn) { btn.disabled = false; btn.textContent = "🎲 抽取5道新题"; }
    }
  });

  targetDoc.getElementById("twTacitQuestionsBox")?.addEventListener("click", (e) => {
    const optBtn = e.target.closest(".tw-tacit-opt");
    if (!optBtn || state.tacitData?.submitted) return;
    const qIdx = Number(optBtn.dataset.qidx), oIdx = Number(optBtn.dataset.oidx);
    state.tacitUserChoices[qIdx] = oIdx;
    renderTacitSection();
  });

  targetDoc.getElementById("twSubmitTacitBtn")?.addEventListener("click", async () => {
    if (!state.tacitData || !Array.isArray(state.tacitData.questions)) return;
    const qs = state.tacitData.questions;
    for (let i = 0; i < qs.length; i++) {
      if (state.tacitUserChoices[i] === undefined) {
        showModuleSuccessToast(`请先答完第 ${i + 1} 题再提交`);
        return;
      }
    }
    const subBtn = targetDoc.getElementById("twSubmitTacitBtn");
    if (subBtn) { subBtn.disabled = true; subBtn.textContent = "萧承稷正在执朱笔批阅……"; }
    try {
      const relCtx = getRelationshipAndFamiliarityContext();
      const userPersona = getUserPersonaContext();
      if (state.tacitMode === "guess_xiao") {
        let hitCount = 0;
        const detailLines = qs.map((q, i) => {
          const uPick = state.tacitUserChoices[i], xAns = Number(q.xiaoAnswerIndex) || 0;
          if (uPick === xAns) hitCount++;
          return `第${i + 1}题：${q.question} | ${state.userName}选了：${q.options[uPick]} | 萧承稷真实答案：${q.options[xAns]}（${uPick === xAns ? "答对" : "答错"}）`;
        }).join("\n");
        const score = hitCount * 20;
        const prompt = `${state.userName} 刚刚做完了《关于萧承稷的默契挑战（主题：${state.tacitData.topic}）》，共 5 题答对了 ${hitCount} 题（得分 ${score}/100）。\n答题明细：\n${detailLines}\n${relCtx}\n请以萧承稷的口吻（必自称朕，禁称孤，使用纯正古风白话）对每一道题 ${state.userName} 的选择作出一句针对性朱批点评，并给出一段 70 字左右的总评！\n输出纯 JSON：\n{"perQuestionComments":["第1题点评","第2题点评","第3题点评","第4题点评","第5题点评"],"overallRoast":"萧承稷的古风白话总评70字左右"}`;
        const resp = await callAI(prompt, "萧承稷批阅默契考卷");
        const m = String(resp).match(/{[\s\S]*}/);
        if (m) {
          const p = JSON.parse(m[0]);
          if (Array.isArray(p.perQuestionComments)) {
            qs.forEach((q, idx) => { if (p.perQuestionComments[idx]) q.xiaoComment = p.perQuestionComments[idx]; });
          }
          state.tacitData.overallRoast = p.overallRoast || "";
        }
        state.tacitData.hitCount = hitCount;
        state.tacitData.score = score;
        state.tacitData.submitted = true;
        saveCurrentChatSessionData(false);
        renderTacitSection();
      } else {
        const qSummary = qs.map((q, i) => `第${i + 1}题：${q.question}\n选项：0:${q.options[0]} | 1:${q.options[1]} | 2:${q.options[2]} | 3:${q.options[3]}\n（${state.userName} 的真实答案索引是：${state.tacitUserChoices[i]}）`).join("\n\n");
        const prompt = `${state.userName} 出了一份关于她自己的默契考卷（主题：${state.tacitData.topic}）考萧承稷。\n${state.userName}的人设信息：${userPersona || "请结合近期酒馆剧情判断"}\n${qSummary}\n${relCtx}\n请让萧承稷根据他对 ${state.userName} 的观察盲猜这 5 道题，并用纯正古风白话写出他揭晓答案后的反应（自称朕）以及最终总评！\n输出纯 JSON：\n{"guesses":[{"xiaoGuessIndex":0,"xiaoReaction":"反应"},{"xiaoGuessIndex":1,"xiaoReaction":"..."},{"xiaoGuessIndex":0,"xiaoReaction":"..."},{"xiaoGuessIndex":2,"xiaoReaction":"..."},{"xiaoGuessIndex":1,"xiaoReaction":"..."}],"overallRoast":"萧承稷考完后的古风白话总评70字左右"}`;
        const resp = await callAI(prompt, "萧承稷盲猜默契考卷");
        const m = String(resp).match(/{[\s\S]*}/);
        let hitCount = 0;
        if (m) {
          const p = JSON.parse(m[0]);
          qs.forEach((q, i) => {
            const g = p.guesses?.[i] || {};
            const gIdx = (typeof g.xiaoGuessIndex === "number" && g.xiaoGuessIndex >= 0 && g.xiaoGuessIndex <= 3) ? g.xiaoGuessIndex : state.tacitUserChoices[i];
            q.xiaoGuessIndex = gIdx;
            q.xiaoReaction = g.xiaoReaction || "朕自然清楚你的脾性。";
            if (gIdx === state.tacitUserChoices[i]) hitCount++;
          });
          state.tacitData.overallRoast = p.overallRoast || "";
        }
        state.tacitData.hitCount = hitCount;
        state.tacitData.score = hitCount * 20;
        state.tacitData.submitted = true;
        saveCurrentChatSessionData(false);
        renderTacitSection();
      }
    } catch (e) {}
    finally {
      if (subBtn) subBtn.disabled = false;
    }
  });

  targetDoc.getElementById("twShareTacitToDmBtn")?.addEventListener("click", () => {
    if (!state.tacitData || !state.tacitData.submitted) return;
    if (!Array.isArray(state.dmHistories["萧承稷"])) state.dmHistories["萧承稷"] = [];
    const nowTs = Date.now();
    const modeTitle = state.tacitMode === "guess_xiao" ? `${state.userName}猜圣上` : `圣上猜${state.userName}`;
    const cardMsg = `【默契挑战卷 · ${state.tacitData.topic}（${modeTitle}）】得分：${state.tacitData.score}/100 分（契合 ${state.tacitData.hitCount}/5 题）`;
    state.dmHistories["萧承稷"].push({ sender: state.userName, text: cardMsg, self: true, _ts: nowTs });
    if (state.tacitData.overallRoast) {
      state.dmHistories["萧承稷"].push({ sender: "萧承稷", text: cleanPureText(state.tacitData.overallRoast), self: false, _ts: nowTs + 1 });
    }
    if (!state.dmLastActiveTs) state.dmLastActiveTs = {};
    state.dmLastActiveTs["萧承稷"] = nowTs + 1;

    state.dmActiveNpc = "萧承稷";
    state.dmViewMode = "room"; // 直接进入萧承稷的私聊对话框！
    if (typeof clearDmUnreadCount === "function") clearDmUnreadCount("萧承稷");
    saveCurrentChatSessionData(false);
    openAppPage("chat");
    state.activeChatTab = "dm";
    config.lastActiveChatTab = "dm";
    saveConfig();
    rootEl.querySelectorAll("button[data-chattab]").forEach(b => b.classList.toggle("active", b.dataset.chattab === "dm"));
    targetDoc.getElementById("tw-chat-pane-dm")?.classList.add("active");
    targetDoc.getElementById("tw-chat-pane-chatroom")?.classList.remove("active");
    renderDmSection();
    scrollChatBoxesToBottom();
    showModuleSuccessToast("成绩单已转发至萧承稷私聊");
  });


    function renderTheaterFancyView() {
    const outBox = targetDoc.getElementById("twTheaterResult");
    if (!outBox) return;
    const raw = stripProseRoleBrackets(enforceAddressingRules(state.theaterText || "")).trim();
    if (!raw) {
      outBox.innerHTML = `<div class="tw-empty-hint">目前画卷为空白，请在上方选择或输入主题后点击「✨ 执笔生成画卷剧场」。</div>`;
      return;
    }

    // 1. 先按换行切段；若 AI 某一段写得太长（超过130字未换行），自动在句号/引号结束处智能拆分为多个自然段
    let rawParas = raw.split(/\n+/).map(s => s.trim()).filter(Boolean);
    const paras = [];
    rawParas.forEach(block => {
      if (block.length <= 135) {
        paras.push(block);
      } else {
        // 按完整的句子或闭合双引号智能切分，每段约 80~120 字
        const sentences = block.match(/[^。！？]*[。！？]+(?:”)?|.+$/g) || [block];
        let curChunk = "";
        sentences.forEach(sen => {
          if ((curChunk + sen).length > 110 && curChunk.length >= 45) {
            paras.push(curChunk.trim());
            curChunk = sen;
          } else {
            curChunk += sen;
          }
        });
        if (curChunk.trim()) paras.push(curChunk.trim());
      }
    });

    const titleStr = stripProseRoleBrackets(enforceAddressingRules(state.theaterTitle || targetDoc.getElementById("twTheaterPrompt")?.value.trim() || "太微宫 · 浮生秘戏"));
    const shortTitle = titleStr.length > 16 ? titleStr.slice(0, 16) + "…" : titleStr;

    const formattedParas = paras.map((p, idx) => {
      const coloredQuotes = p.replace(/(“[^”]+”)/g, '<span class="tw-theater-quote">$1</span>');
      const paraStyle = "font-size:12.8px;line-height:1.95;margin:0 0 12px;padding-bottom:10px;border-bottom:1px dashed rgba(184,138,62,0.22);text-align:justify;letter-spacing:0.5px;";
      if (idx === 0 && p.length > 2) {
        const firstChar = p.charAt(0);
        const restStr = p.slice(1).replace(/(“[^”]+”)/g, '<span class="tw-theater-quote">$1</span>');
        return `<p class="tw-theater-para first-para" style="${paraStyle}text-indent:0;"><span class="tw-theater-dropcap">${firstChar}</span>${restStr}</p>`;
      }
      const isLast = idx === paras.length - 1;
      return `<p class="tw-theater-para" style="${paraStyle}${isLast ? "border-bottom:none;margin-bottom:4px;padding-bottom:0;" : ""}text-indent:2em;">${coloredQuotes}</p>`;
    }).join("");

    outBox.innerHTML = `
      <div class="tw-theater-scroll-card" style="padding:16px 16px 14px;">
        <div class="tw-theater-scroll-head" style="margin-bottom:14px;padding-bottom:10px;">
          <div class="tw-theater-scroll-title">《 ${shortTitle} 》</div>
          <div class="tw-theater-scroll-meta">
            <span>⏳ ${state.time !== "未同步" ? state.time : "延昭二年"}</span>
            <span>·</span>
            <span>📍 ${state.location !== "未同步" ? state.location : "太微宫"}</span>
            <span>·</span>
            <span>💞 好感 ${state.hasAffection ? state.affection : 0}</span>
          </div>
        </div>
        <div>${formattedParas}</div>
        <div class="tw-theater-scroll-foot">
          <span>起居注内档 · 谨封</span>
          <span class="tw-theater-stamp">太微秘戏</span>
        </div>
      </div>
    `;
  }


  const PRESET_MEMORIALS = [
    { author: "御史大夫 · 魏征", title: "《参定远侯世子霍惊弦于北苑飞龙厩私烤全羊疏》", content: "臣启圣上：今日卯时三刻，定远侯世子霍惊弦竟在皇家飞龙厩旁架起铁锅炭火，偷烤西域肥尾绵羊，香气飘进宣政殿，引得早朝百官频频咽口水！请罚霍惊弦抄《景律》百遍，并没收烤羊！", options: ["准奏。烤羊即刻没收，趁热呈送甘露殿御案。", "魏公想吃直说便是，赐魏御史烤羊腿一条。", "罚霍惊弦再烤十只分与北衙羽林卫，少一只罚俸半年。"] },
    { author: "端王 · 萧承泽", title: "《恳请皇兄免除臣弟本月弘文馆策论功课折》", content: "臣弟承泽叩首：臣弟新得的西域细犬“追风”正值换毛期，昨日路过吏部不小心放狗咬掉了卢尚书半截袍角，臣弟愿自罚去北苑替皇兄驯马一月，求免背书！", options: ["咬得好。赏追风肉骨两根，但策论照背，少一篇禁足一月。", "把西域细犬牵来内廷养两日，你的策论功课翻倍。", "准去北苑驯马，顺道每日牵狗去卢尚书府外溜两圈。"] }
  ];
  let curMemorialIdx = 0;

  function renderCurrentMemorial() {
    const m = PRESET_MEMORIALS[curMemorialIdx % PRESET_MEMORIALS.length];
    targetDoc.getElementById("twMemAuthor").textContent = `上奏臣工：${m.author}`;
    targetDoc.getElementById("twMemTitle").textContent = m.title;
    targetDoc.getElementById("twMemContent").textContent = m.content;
    targetDoc.getElementById("twMemorialQuickChips").innerHTML = (m.options || []).map(o => `<span class="tw-chip" data-zhupi="${o}">${o}</span>`).join("");
  }
  function getThemeDisplayNameByKey(themeKey, customTextOverride = "") {
    const k = themeKey || "story_sync";
    const preset = GROUP_CHAT_THEMES[k] || GROUP_CHAT_THEMES.story_sync;
    const cTxt = (customTextOverride !== undefined && customTextOverride !== "" ? customTextOverride : (config.groupChatCustomThemeText || "")).trim();
    return (k === "custom" && cTxt) ? `自定义：${cTxt.slice(0, 14)}` : preset.name;
  }

       function getGroupThemePromptBlock(hasRecentUserMsg = false, themeKeyOverride = "", customTxtOverride = "") {
    const uName = state.userName || detectCurrentUserName();
    const key = themeKeyOverride || state.groupLockedTheme || config.groupChatTheme || "story_sync";
    const preset = GROUP_CHAT_THEMES[key] || GROUP_CHAT_THEMES.story_sync;
    const customTxt = (customTxtOverride !== "" ? customTxtOverride : (state.groupLockedCustomText || config.groupChatCustomThemeText || "")).trim();
    const desc = (key === "custom" && customTxt) ? `用户自定义群聊主题与世界观设定：【${customTxt}】` : preset.desc;
    const isUserCentric = Boolean(preset.userCentric) || (key === "custom" && /女皇|我是女帝|围绕我|宠我|修罗场/.test(customTxt));
    const isIfMode = isGroupThemeIfOrCustom(key);

        const antiGodViewRule = `\n【🚫 群聊严禁上帝视角与隔空窥探死命令（最高优先级）】：\n- 群聊里的每个 NPC 都受限于自己的真实位置与视角！如果某位 NPC 此刻根本没在正剧现场出现，他就**绝对不可能知道 ${uName} 刚刚在屋里说了什么话、吃了什么东西或和谁有什么小动作**！\n- 只有当某位 NPC 在正剧里亲自出场经历了某事（或者 ${uName} 自己在群里亲口说了出来），该 NPC 才能知道并聊起这件事；其他不在场的群成员只准聊自己手头的差事、公开的宫廷朝堂动向或顺着群里已经发出来的消息接话，严禁全员开天眼实时直播 ${uName} 的私密举动！`;

    const focusRule = (isUserCentric
      ? `【群聊焦点规则】：全员围绕 ${uName} 展开互动、争风吃醋或邀宠！`
      : hasRecentUserMsg
        ? `【群聊焦点规则】：因为 ${uName} 刚刚在群里说了话（或 @了某人），请被 @到的角色优先接住 ${uName} 的话回应，其他角色顺着群里的话头自然接话！`
        : `【群聊去中心化铁律】：不要全员死板围着 ${uName} 转！群成员必须严格围绕当前主题【${preset.name}】聊他们自己的正事、日常或互相抬杠！`) + antiGodViewRule;


    const groupPersonaGuide = `
【🎭 群聊核心人物说话口吻铁律（严禁OOC，严禁出现后宫妃嫔底下的贴身宫女太监！）】：
- 萧承稷（圣上）：字少事大、冷峻威严。极少发长句，只蹦两三个字或简短冷冽的命令句（如“聒噪。”、“霍惊弦，俸禄不想要了？”、“都闲着？”、“过来甘露殿。”），自称“朕”（民间或特定IF线称“我”，禁称“孤”），一出场全场收敛，唯独对 ${uName} 暗藏偏宠与占有欲。
- 霍惊弦（定远侯世子）：显眼包话痨少年！最爱连发两三条短句刷屏，语气热烈张扬，喜欢献宝、约打马球、护短 ${uName}，常跟谢无咎斗嘴。
- 谢无咎（皇商/醉仙楼老板）：散漫风流的算盘精。说话爱打趣拱火、看热闹不嫌事大，爱聊醉仙楼新酒与江南奇珍。
- 温言酌（太医署院判）：嘴硬心软的毒舌医痴。说话慢条斯理却一针见血，唯一敢在群里催萧承稷喝苦药、提醒 ${uName} 按时休息的人。
- 沈砚（中书侍郎）：温润端方、克制守礼的清雅权臣。说话温和周全、四两拨千斤，不动声色替 ${uName} 解围。
- 陆靖（镇国大将军）：爽朗直率的铁血统帅，说话干脆痛快、不绕弯子，爱聊练剑跑马、重情护短。
- 卫凛（羽林中郎将）：沉默寡言的忠犬侍卫，话极少，一旦发言必是简短实在的护卫行动（如“臣在殿外”、“我去办”）。
- 裴玄度（大理寺卿）：冷肃刚正、话少严谨，凡事讲求律法铁证；赫连城/洛城（铁勒少汗）：狂妄散漫、爱踩萧承稷底线挑衅。
- 甘露殿御前宫人与六尚女官（自称“奴婢”，年长女官被尊称“姑姑”）：
  · 赵怀安（内侍总管）：沉稳老练，在群里传达圣上口谕或维持规矩；
  · 小禄子（御前内侍）：机灵嘴甜，常在群里通风报信“圣上刚搁下朱笔”、“茶已经沏好了”；
  · 岁寒（甘露殿掌事宫女）：沉稳守礼，安排殿内起居炭火；惊蛰（奉茶小宫女）：胆小认真、说话软糯；
  · 苏云娘（尚食女官）：干脆利落，常在群里问候膳食口味、播报御膳房新做的点心汤羹；
  · 沈碧螺（司衣女官）：温柔心细，聊新裁的衣裙尺寸与江南云锦；宋姑姑（掌书女官）：沉静博学，整理秘阁古籍舆图。
- 六宫娘娘（深宫八卦主力，自称“妾/妾身”）：谢知微（皇后，表面温厚宽仁、和颜悦色关怀众人，实则腹黑深沉、擅长捧杀与借刀杀人）、秦昭华（德妃，火爆直爽将门虎女）、苏枕月（丽嫔，慵懒清醒江南富婆）、崔清漪（淑妃，端庄冷傲拿宫规压人）、卢婉兮（修仪，善妒刻薄掐尖要强）、柳如絮（婕妤，表面淡泊温婉，实则城府极深、步步为营）、伽罗湮（美人，西域于阗王女，表面冷淡实则单纯直白，官话偶有生疏）、沈青禾（选侍，心思极重、敏感多疑，对眼色言语和赏赐厚薄极其敏感）。

- 市井名流（市井趣闻主力）：柳三娘（百味斋掌柜，热情爽利）、顾清商（听雨楼花魁，八面玲珑）、洛青衣（胡月酒肆老板娘，豪爽泼辣）、白芷（济世堂女医，机灵大胆）、钟离弦（第一琴师，清高冷淡）。`;

    const wechatRhythmRule = `
【📱 仿真微信群聊「短句 + 刷屏连发 + 插话截断」最高排版铁律（必须严格执行！）】：
1. 【拒绝长篇大论，全员改发微信短句】：严禁任何人发超过 30 个字的长句！每条消息只有 2~30 个字的口语短句，一句话没说完就分开发成 2~3 个连续气泡！
2. 【一人连发多条】：
   - 同一个角色可以连续发 2~3 条短句（即数组中连续 2~3 个对象的 sender 都是同一个人，模拟微信连发刷屏！）；
3. 【@艾特空格格式死命令】：在 text 中艾特任何人（尤其是 @${uName}）时，必须在名字后面【打一个空格】再写后面的话（例如："@${uName} 今儿甘露殿冷不冷"），严禁把名字和后面的汉字粘连在一起！
4. 【进群与旁白】：中途可自然穿插 1 条 {"type": "join", "text": "..."} 花样进群提示或 {"type": "narration", "text": "..."} 现场趣味小插曲。严禁 AI 代替 ${uName} 发言！`;

    return {
      key,
      name: getThemeDisplayNameByKey(key, customTxt),
      isIfMode,
      isUserCentric,
      block: `【当前太微群聊主题模式：${preset.name}】\n主题要求：${desc}\n${focusRule}\n${wechatRhythmRule}\n${groupPersonaGuide}`
    };
  }



  function renderAtPickerBar() {
    const bar = targetDoc.getElementById("twAtPickerBar"), chipsBox = targetDoc.getElementById("twAtPickerChips");
    if (!bar || !chipsBox) return;
    if (!state.showAtPicker) {
      bar.classList.remove("active");
      return;
    }
    const kw = (state.atFilterKeyword || "").trim().toLowerCase();
    const allCandidates = ["全体成员", ...state.dmNpcOptions.map(x => parsePureNameAndRole(x.name || x.id).pureName)];
    const filtered = kw ? allCandidates.filter(n => n.toLowerCase().includes(kw)) : allCandidates;
    if (!filtered.length) {
      bar.classList.remove("active");
      return;
    }
    bar.classList.add("active");
    chipsBox.innerHTML = filtered.map(n => `<span class="tw-chip" data-at-name="${n}">@${n}</span>`).join("");
  }

  function insertAtMentionIntoChatInput(targetName) {
    const inp = targetDoc.getElementById("twChatroomInput");
    if (!inp || !targetName) return;
    const val = inp.value;
    if (/(?:^|\s)@([^\s@]*)$/.test(val)) {
      inp.value = val.replace(/(?:^|\s)@([^\s@]*)$/, (match) => {
        const prefixSpace = match.startsWith(" ") ? " " : "";
        return `${prefixSpace}@${targetName} `;
      });
    } else {
      const mentionStr = `@${targetName} `;
      if (!val.includes(mentionStr)) {
        inp.value = val ? `${val.trimEnd()} ${mentionStr}` : mentionStr;
      }
    }
    state.showAtPicker = false;
    state.atFilterKeyword = "";
    renderAtPickerBar();
    inp.focus();
  }

  function syncGroupRoomMessages(targetThemeKey = "") {
    if (!state.groupHistories || typeof state.groupHistories !== "object") {
      state.groupHistories = {};
    }
    const curKey = targetThemeKey || config.groupChatTheme || "story_sync";
    if (!Array.isArray(state.groupHistories[curKey])) {
      state.groupHistories[curKey] = [];
    }
    state.groupMessages = state.groupHistories[curKey];
    state.groupLockedTheme = curKey;
    state.groupLockedCustomText = config.groupChatCustomThemeText || "";
    return state.groupMessages;
  }

  function updateGroupThemeUI() {
    const activeTheme = config.groupChatTheme || "story_sync";
    rootEl.querySelectorAll("#twGroupThemeChips .tw-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.gtheme === activeTheme));
    const wrap = targetDoc.getElementById("twGroupCustomThemeWrap"), inp = targetDoc.getElementById("twGroupCustomThemeInput");
    if (wrap) wrap.style.display = activeTheme === "custom" ? "block" : "none";
    if (inp && targetDoc.activeElement !== inp) inp.value = config.groupChatCustomThemeText || "";
  }

  function updateChatQuoteBar() {
    const bar = targetDoc.getElementById("twChatQuoteBar"), txt = targetDoc.getElementById("twChatQuoteText"), inp = targetDoc.getElementById("twChatroomInput");
    if (!bar || !txt) return;
    if (state.chatQuoteTarget) {
      bar.classList.add("active");
      txt.innerHTML = `正在引用回复 <b>@${state.chatQuoteTarget.sender}</b>：“${state.chatQuoteTarget.text}”`;
      if (inp) inp.placeholder = `单独回复 @${state.chatQuoteTarget.sender}（点发送仅发消息，点右侧按钮触发群友回复）……`;
    } else {
      bar.classList.remove("active"); txt.innerHTML = "";
      if (inp) inp.placeholder = "输入 @ 选人艾特，点「发送」仅发消息，点右侧按钮触发群友回复……";
    }
  }

    function renderChatroom() {
    syncGroupRoomMessages();
    updateGroupThemeUI();
    renderAtPickerBar();
    const box = targetDoc.getElementById("twChatroomBox");
    if (!box) return;

    // 使用 capture 捕获阶段 + stopImmediatePropagation() 彻底阻断底下旧监听器二次翻转！
    if (!box._hasBoundChatRecallFix) {
      box._hasBoundChatRecallFix = true;
      box.addEventListener("click", function (e) {
        const qBtn = e.target.closest("button[data-chat-quote-idx]");
        if (qBtn) {
          e.preventDefault(); e.stopImmediatePropagation();
          const idx = Number(qBtn.getAttribute("data-chat-quote-idx"));
          const targetMsg = state.groupMessages[idx];
          if (targetMsg && !targetMsg.type) {
            state.chatQuoteTarget = { sender: targetMsg.sender, text: targetMsg.text };
            updateChatQuoteBar();
            targetDoc.getElementById("twChatroomInput")?.focus();
          }
          return;
        }
        const pBtn = e.target.closest("button[data-chat-peek-idx]");
        if (pBtn) {
          e.preventDefault(); e.stopImmediatePropagation();
          const idx = Number(pBtn.getAttribute("data-chat-peek-idx"));
          const targetMsg = state.groupMessages[idx];
          if (targetMsg && targetMsg.type === "recall") {
            const prevScroll = box.scrollTop;
            targetMsg.showRecalled = !Boolean(targetMsg.showRecalled);
            saveCurrentChatSessionData(false);
            renderChatroom();
            box.scrollTop = prevScroll;
          }
          return;
        }
        const dBtn = e.target.closest("button[data-chat-del-idx]");
        if (dBtn) {
          e.preventDefault(); e.stopImmediatePropagation();
          const idx = Number(dBtn.getAttribute("data-chat-del-idx"));
          if (idx >= 0 && idx < state.groupMessages.length) {
            const prevScroll = box.scrollTop;
            state.groupMessages.splice(idx, 1);
            saveCurrentChatSessionData(false);
            renderChatroom();
            box.scrollTop = prevScroll;
          }
          return;
        }
      }, true);
    }

    const list = Array.isArray(state.groupMessages) ? state.groupMessages : [];
    const hasChatHistory = list.length > 0;
    const selectedKey = config.groupChatTheme || "story_sync";
    const selectedCustomTxt = (config.groupChatCustomThemeText || "").trim();
    const selectedDisplayName = getThemeDisplayNameByKey(selectedKey, selectedCustomTxt);

    if (hasChatHistory && !state.groupLockedTheme) {
      state.groupLockedTheme = selectedKey;
      state.groupLockedCustomText = selectedCustomTxt;
    }

    const activeChatThemeKey = hasChatHistory ? (state.groupLockedTheme || selectedKey) : selectedKey;
    const activeChatCustomTxt = hasChatHistory ? (state.groupLockedCustomText || selectedCustomTxt) : selectedCustomTxt;
    const activeChatThemeName = getThemeDisplayNameByKey(activeChatThemeKey, activeChatCustomTxt);
    const activePreset = GROUP_CHAT_THEMES[activeChatThemeKey] || GROUP_CHAT_THEMES.story_sync;

    const badgeEl = targetDoc.getElementById("twChatroomRoleBadge");
    if (badgeEl) {
      badgeEl.innerHTML = `<b style="color:var(--accent);">【${activeChatThemeName}】</b>`;
    }

    const isPendingSwitch = hasChatHistory && (selectedKey !== activeChatThemeKey || (selectedKey === "custom" && selectedCustomTxt !== activeChatCustomTxt));
    const pendingHintHtml = isPendingSwitch
      ? `<span style="font-size:10px;color:#9e241e;font-weight:bold;">（已选【${selectedDisplayName}】，点刷新切换）</span>`
      : `<span style="font-size:10px;color:var(--text-sub);">${activePreset.isIf ? "平行IF线" : "太微主线"}</span>`;

    const stickyThemeBanner = `
      <div class="tw-chat-theme-banner">
        <span>🏮 <b>当前聊天主题为：${activeChatThemeName}</b></span>
        ${pendingHintHtml}
      </div>
    `;

    if (!list.length && !state.chatroomTyping) {
      box.innerHTML = stickyThemeBanner + `<div class="tw-empty-hint" style="margin:auto;">当前聊天主题为<b>【${selectedDisplayName}】</b>。<br>点「发送」发出消息后点右侧 ✦ 按钮让群友回复，或者直接按✦让群友先回复</div>`;
      updateChatQuoteBar();
      return;
    }

    const htmlItems = list.map((m, idx) => {
      const delBtnHtml = `<button type="button" class="tw-del-btn" data-chat-del-idx="${idx}" style="pointer-events:auto;cursor:pointer;">删除</button>`;
      if (m.type === "recall") {
        const isSelfRecall = Boolean(m.selfRecall || m.recallBy === state.userName);
        const recallSecretText = m.originalText || m.recalledText || m.rawText || "（对方手快撤回了半句话，字迹已模糊）";
        const peekBtn = !isSelfRecall
          ? `<button type="button" class="tw-peek-recall-btn" data-chat-peek-idx="${idx}" style="pointer-events:auto;cursor:pointer;">${m.showRecalled ? "收起" : "点击查看撤回内容"}</button>`
          : "";
        const revealBox = (!isSelfRecall && m.showRecalled)
          ? `<div class="tw-recalled-reveal-box" style="display:block !important;margin-top:6px;">${stripInlineRoleBrackets(recallSecretText)}</div>`
          : "";
        return `<div class="tw-chat-sys-tip"><div class="tw-chat-sys-line"><span>— ${stripInlineRoleBrackets(m.text)} —</span>${peekBtn}${delBtnHtml}</div>${revealBox}</div>`;
      }
      if (m.type === "join" || m.type === "system" || m.type === "narration") {
        return `<div class="tw-chat-sys-tip"><div class="tw-chat-sys-line"><span>— ${stripInlineRoleBrackets(m.text)} —</span>${delBtnHtml}</div></div>`;
      }

      const senderPure = m.self ? state.userName : parsePureNameAndRole(m.sender).pureName;
      const avatarHtml = buildMomentsAvatarHtml(senderPure, Boolean(m.self), 34);
      const senderWithTitleHtml = buildGroupSenderWithTitleHtml(m.sender, m.self);
      const quotePureSender = m.quote ? parsePureNameAndRole(m.quote.sender).pureName : "";
      const quoteHtml = m.quote ? `<div class="tw-chat-quoted-block">「${quotePureSender}：${m.quote.text}」</div>` : "";
      const actionBtns = m.self
        ? delBtnHtml
        : `<button type="button" class="tw-chat-quote-btn" data-chat-quote-idx="${idx}" style="pointer-events:auto;cursor:pointer;">引用</button>${delBtnHtml}`;
      return `
        <div class="tw-wx-msg-row ${m.self ? "self" : ""}">
          ${avatarHtml}
          <div class="tw-chat-msg ${m.self ? "self" : ""}" style="max-width:78%;">
            <div class="tw-chat-head-row"><span class="tw-chat-sender" style="display:inline-flex;align-items:center;">${senderWithTitleHtml}</span>${actionBtns}</div>
            <div class="tw-chat-bubble">${quoteHtml}<div>${highlightMentionsHtml(m.text)}</div></div>
          </div>
        </div>`;
    });

    if (state.chatroomTyping) {
      htmlItems.push(`<div class="tw-typing-row">💬 群友们正在输入中……</div>`);
    }
    box.innerHTML = stickyThemeBanner + htmlItems.join("");
    box.scrollTop = box.scrollHeight;
    updateChatQuoteBar();
  }


      async function appendChatMessagesWithDelay(msgList) {
    let lastSender = "", lastText = "", realMsgCount = 0;
    const filteredList = (msgList || []).filter(r => !r || !r.sender || !isNpcMatchingUser(r.sender));
    for (let i = 0; i < filteredList.length; i++) {
      const r = filteredList[i];
      if (!r) continue;
      const isSys = r.type === "join" || r.type === "system" || r.type === "narration" || r.sender === "系统" || r.sender === "system" || r.sender === "旁白";
      await new Promise(res => setTimeout(res, i === 0 ? 300 : 480));


      if (isSys) {
        const sysTxt = (r.type === "narration" || r.sender === "旁白")
          ? cleanPureText(r.text || "")
          : upgradePlainJoinTipToFancy(r.text || `${r.sender || "霍惊弦"} 进入了聊天室`);
        if (sysTxt) {
          state.groupMessages.push({ type: r.type === "narration" ? "narration" : "join", text: sysTxt });
          saveCurrentChatSessionData(false);
          renderChatroom();
        }
      } else if (r.sender && r.text) {
        lastSender = formatConsortStandardName(enforceAddressingRules(r.sender));
        lastText = cleanPureText(r.text);
        realMsgCount++;
        const msgObj = {
          sender: lastSender, text: lastText,
          quote: r.quote && r.quote.sender ? { sender: formatConsortStandardName(enforceAddressingRules(r.quote.sender)), text: cleanPureText(r.quote.text) } : null,
          self: false
        };
        state.groupMessages.push(msgObj);
        saveCurrentChatSessionData(false);
        renderChatroom();
        if (r.recall === true) {
          await new Promise(res => setTimeout(res, 1100));
          const idx = state.groupMessages.indexOf(msgObj);
          if (idx !== -1) {
            state.groupMessages[idx] = { type: "recall", selfRecall: false, recallBy: lastSender, originalText: lastText, showRecalled: false, text: `${parsePureNameAndRole(lastSender).pureName} 撤回了一条消息` };
            saveCurrentChatSessionData(false);
            renderChatroom();
          }
        }
      }
    }
    if (realMsgCount > 0) addAppBadgeCount("chat", realMsgCount);
    if (lastSender && lastText) showWechatNotification(`🏮 太微群聊（+${realMsgCount}条）`, `${parsePureNameAndRole(lastSender).pureName}：${lastText}`, { app: "chat", chatTab: "chatroom" });
  }

  function getEmptyHintText(modName) {
    if (state.refreshingModules && state.refreshingModules[modName]) return "刷新中…";
    if (modName && isAutoModuleOn(modName)) return "目前空白，若未自动刷新请点击刷新。";
    return "目前空白，请点击刷新。";
  }

    function renderWorldLists() {
    const emptyWorldTxt = getEmptyHintText("world");
    const locHint = targetDoc.getElementById("twMapCurrentLocHint");
    if (locHint) locHint.textContent = `📍 当前所在场域：${state.location !== "未同步" ? state.location : "太微宫 · 甘露殿"}`;
    const cleanWorldNpc = (raw) => {
      const s = enforceAddressingRules(raw || "");
      const parts = s.split(/[·•]/).map(p => p.trim()).filter(Boolean);
      const nameCandidate = parts.length > 1 ? parts[parts.length - 1] : s;
      return parsePureNameAndRole(nameCandidate).pureName || nameCandidate;
    };
    const pBox = targetDoc.getElementById("twPalaceWorldList");
    if (pBox) {
      pBox.innerHTML = state.palaceDynamics.length
        ? state.palaceDynamics.map(x => `<div class="tw-row"><div><span class="tw-badge">${x.tag || "太微宫内"}</span><b>${cleanWorldNpc(x.npc)}</b></div><div>${cleanPureText(x.event)}</div></div>`).join("")
        : `<div class="tw-empty-hint">${emptyWorldTxt}</div>`;
    }
    const oBox = targetDoc.getElementById("twOutsideWorldList");
    if (oBox) {
      oBox.innerHTML = state.outsideDynamics.length
        ? state.outsideDynamics.map(x => `<div class="tw-row"><div><span class="tw-badge">${x.tag || "宫墙之外"}</span><b>${cleanWorldNpc(x.npc)}</b></div><div>${cleanPureText(x.event)}</div></div>`).join("")
        : `<div class="tw-empty-hint">${emptyWorldTxt}</div>`;
    }
    const nBox = targetDoc.getElementById("twNpcFocusWorldList");
    if (nBox) {
      nBox.innerHTML = (Array.isArray(state.npcFocusDynamics) && state.npcFocusDynamics.length)
        ? state.npcFocusDynamics.map(x => `<div class="tw-row"><div><span class="tw-badge">${x.tag || "相关NPC"}</span><b>${cleanWorldNpc(x.npc)}</b></div><div>${cleanPureText(x.event)}</div></div>`).join("")
        : `<div class="tw-empty-hint">${emptyWorldTxt}</div>`;
    }
  }


  function updateForumNicknameUI() {
    const previewEl = targetDoc.getElementById("twCurrentForumAuthorPreview");
    const coverUserBox = targetDoc.getElementById("twMomentsCoverUserBox");
    const uName = state.userName || detectCurrentUserName();
    if (previewEl) {
      previewEl.textContent = `${uName} · 宫闱与百坊实时留影`;
    }
    if (coverUserBox) {
      coverUserBox.innerHTML = `<span class="tw-moments-user-name">${uName}</span>${buildMomentsAvatarHtml(uName, true, 44)}`;
    }
    renderMomentsNotifBox();
  }

  function syncAutoSwitchSettingsUI() {
    const masterBtn = targetDoc.getElementById("twMasterAutoToggleBtn"), masterHint = targetDoc.getElementById("twAutoMasterStatusHint");
    if (masterBtn) { masterBtn.classList.toggle("on", !!config.autoMasterAll); masterBtn.textContent = config.autoMasterAll ? "已开启" : "已关闭"; }
    if (masterHint) masterHint.textContent = config.autoMasterAll ? "总控全开" : "自定义模式";
    rootEl.querySelectorAll(".tw-sub-auto-btn").forEach(btn => {
      const mod = btn.dataset.mod, row = btn.closest(".tw-sub-switch-row");
      if (config.autoMasterAll) {
        btn.disabled = true; btn.classList.add("disabled-gray"); btn.classList.remove("on"); btn.textContent = "跟随总控";
        if (row) row.classList.add("locked-row");
      } else {
        btn.disabled = false; btn.classList.remove("disabled-gray");
        const isOn = Boolean(config.autoModules && config.autoModules[mod]);
        btn.classList.toggle("on", isOn); btn.textContent = isOn ? "已开启" : "已关闭";
        if (row) row.classList.remove("locked-row");
      }
    });
    const quickDmBtn = targetDoc.getElementById("twDmAutoQuickToggleBtn");
    if (quickDmBtn) {
      const dmAutoOn = isAutoModuleOn("dm");
      quickDmBtn.classList.toggle("on", dmAutoOn);
      quickDmBtn.textContent = dmAutoOn ? "🔔 自动发消息:开" : "🔕 自动发消息:关";
    }

  }

  function renderActions() {
    const planBox = targetDoc.getElementById("twStoryPlanList");
    if (planBox) {
      if (!state.storyPlans.length) {
        planBox.innerHTML = `<div class="tw-empty-hint">${getEmptyHintText("actions")}</div>`;
      } else {
        planBox.innerHTML = state.storyPlans.slice(0, 6).map((a, i) => `
          <div class="tw-act-card" data-plan-idx="${i}">
            <div class="tw-act-top"><span class="tw-act-title">${a.tag ? `<span class="tw-badge">${enforceAddressingRules(a.tag)}</span>` : ""}${i + 1}. ${enforceAddressingRules(a.title)}</span><span class="tw-send-hint">点击导入</span></div>
            <div style="font-size:11.5px;line-height:1.55;">${enforceAddressingRules(a.desc)}</div>
          </div>`).join("");
      }
    }

    const schedBox = targetDoc.getElementById("twPalaceScheduleList");
    if (schedBox) {
      if (!Array.isArray(state.palaceSchedules) || !state.palaceSchedules.length) {
        schedBox.innerHTML = `<div class="tw-empty-hint">暂未排定近期宫廷日程。<br>可点选上方任意节庆/例事芯片（或直接点击右上角「推演日程」），为您排定接下来可推进的宫廷活动与大事件！</div>`;
      } else {
        schedBox.innerHTML = state.palaceSchedules.map((s, i) => `
          <div class="tw-act-card" data-sched-idx="${i}" style="border-left-color:var(--gold);">
            <div class="tw-act-top">
              <span class="tw-act-title">
                <span class="tw-badge" style="background:rgba(184,138,62,0.15);color:var(--accent-strong);">${enforceAddressingRules(s.type || "宫廷日程")}</span>
                ${enforceAddressingRules(s.title || "宫中例事")}
              </span>
              <span class="tw-send-hint">▶ 推进至此日程</span>
            </div>
            <div style="font-size:10.5px;color:var(--accent);font-weight:bold;margin-bottom:3px;">
              🕒 时辰：${enforceAddressingRules(s.timeSlot || "近日")} · 📍 场所：${enforceAddressingRules(s.location || "太微宫")}
            </div>
            <div style="font-size:11.5px;line-height:1.55;color:var(--text-main);">${enforceAddressingRules(s.desc || "")}</div>
          </div>
        `).join("");
      }
    }
  }

  function estimateTokens(str) {
    if (!str) return 0;
    let cn = 0, other = 0;
    for (let i = 0; i < str.length; i++) {
      if (str.charCodeAt(i) > 255) cn++;
      else other++;
    }
    return Math.ceil(cn * 1.4 + other * 0.4);
  }

  function syncAncientWorldToTavernPrompt() {
    try {
      const th = targetWin.TavernHelper || window.TavernHelper;
      const stCtx = targetWin.SillyTavern?.getContext?.() || window.SillyTavern?.getContext?.();
      const uName = state.userName || "{{user}}";
      const chunks = [];

      const mailMode = config.bgInjectMailMode || "auto";
      const dmMode = config.bgInjectDmMode || "auto";
      const onNpc = config.bgInjectNpc !== false;
      const onWorld = config.bgInjectWorld !== false;

      // ① 鱼雁信匣注入：严格按最新收发/回信时间从新到旧排序（最新的排在最上面）
      if (mailMode !== "off" && Array.isArray(state.mailboxList) && state.mailboxList.length) {
        let selectedMails = [];
        // 凡是被玩家点击了「拒绝邀约」的信件，一律严禁进入正剧后台记忆！
        const validPool = state.mailboxList.filter(m => m && m.inviteStatus !== "rejected");
        if (mailMode === "manual") {
          selectedMails = validPool.filter(m => m.injectToBg);
        } else {
          const pinned = validPool.filter(m => m.injectToBg);
          const recent = validPool.slice(0, 3);
          const seenIds = new Set();
          [...recent, ...pinned].forEach(m => {
            if (m && !seenIds.has(m.id)) { seenIds.add(m.id); selectedMails.push(m); }
          });
        }

        // 按信件最后更新时间（含最新回信时间或ID时间戳）降序排列，确保最新信件在最上面
        selectedMails.sort((a, b) => {
          const aTime = Number(a._updatedAt || a.id) || 0;
          const bTime = Number(b._updatedAt || b.id) || 0;
          return bTime - aTime;
        });

        if (selectedMails.length) {
          const mailLines = selectedMails.slice(0, 6).map((m, idx) => {
            const isOut = m.direction === "out";
            const otherNpc = isOut ? m.recipient : m.sender;
            const involvesEmperor = otherNpc.includes("萧承稷");
            const povTag = involvesEmperor
              ? `[御前已阅尺素/萧承稷与${uName}双方均已知晓]`
              : `[私下已阅尺素/仅${uName}与${otherNpc}双方知晓，萧承稷绝不知情]`;
                        const inviteTag = m.inviteStatus === "accepted" ? ` [✅${uName}已应允此信邀约]` : "";
            const giftStr = (m.gift ? ` [已收附物：${m.gift}]` : "") + inviteTag;

            const repliesFull = (Array.isArray(m.replies) && m.replies.length)
              ? " | 往来回函：" + m.replies.map(r => `${r.sender}回：“${r.text}”${r.gift ? `(附:${r.gift})` : ""}`).join("；")
              : "";
            return `  ${idx + 1}. ${povTag} ${m.sender}致${m.recipient}《${m.title}》：“${m.body}”${giftStr}${repliesFull}`;
          });
          chunks.push(`【近期已阅鱼雁书信（按时间由新到旧排列，第1条为最新）】\n${mailLines.join("\n")}`);
        }
      }

      // ② 灵犀私聊注入：严格按每个联系人最后一条消息的真实时间戳，把最新聊天的排在最上面！
      if (dmMode !== "off" && state.dmHistories && typeof state.dmHistories === "object") {
        const rawKeys = dmMode === "active"
          ? [state.dmActiveNpc || "萧承稷"]
          : Object.keys(state.dmHistories);

        // 先收集所有有有效消息的会话，并提取其最新时间戳用于排序
        const activeConversations = [];
        const seenPure = new Set();
        rawKeys.forEach((npcId, idx) => {
          const rawList = state.dmHistories[npcId];
          if (!Array.isArray(rawList) || !rawList.length) return;
          const validMsgs = rawList.filter(m => (!m.type || m.type === "recall") && (m.text || m.originalText));
          if (!validMsgs.length) return;
          const pure = parsePureNameAndRole(npcId).pureName;
          if (seenPure.has(pure)) return;
          seenPure.add(pure);

          const lastMsg = rawList[rawList.length - 1];
          const latestTs = Number(lastMsg?._ts || state.dmLastActiveTs?.[pure] || state.dmLastActiveTs?.[npcId] || (idx + 1));
          activeConversations.push({ npcId, pure, validMsgs, latestTs });
        });

        // 严格按最新消息时间戳从大到小排序（最新发消息的人排在最上面第1条！）
        activeConversations.sort((a, b) => b.latestTs - a.latestTs);

        const dmBlocks = activeConversations.slice(0, 5).map((conv, idx) => {
          const recentMsgs = conv.validMsgs.slice(-6);
          const involvesEmperor = conv.pure.includes("萧承稷");
          const povTag = involvesEmperor
            ? `[与萧承稷本人的已完成私下传话/双方均已知晓]`
            : `[与${conv.pure}的已完成私下传话/仅${uName}与${conv.pure}知情，萧承稷绝不知晓]`;
          const msgLines = recentMsgs.map(m => {
            if (m.type === "recall") return `${m.recallBy}撤回了一句：“${m.originalText}”`;
            return `${m.sender}：“${m.text}”`;
          }).join(" ➔ ");
          return `  ${idx + 1}. ${povTag} ${msgLines}`;
        });

        if (dmBlocks.length) {
          chunks.push(`【近期已完成私下传音记录（按时间由新到旧排列，第1条为最新对话）】\n${dmBlocks.join("\n")}`);
        }
      }

      if (onNpc && Array.isArray(state.npcFocusDynamics) && state.npcFocusDynamics.length) {
        const npcLines = state.npcFocusDynamics.map(x => `  · ${x.npc}（${x.tag || "动向"}）：${x.event}`);
        chunks.push(`【各方人物近况（相关NPC动态）】\n${npcLines.join("\n")}`);
      }

      if (onWorld && ((Array.isArray(state.palaceDynamics) && state.palaceDynamics.length) || (Array.isArray(state.outsideDynamics) && state.outsideDynamics.length))) {
        const pLines = (state.palaceDynamics || []).map(x => `  · [宫内·${x.tag || "太微宫"}] ${x.npc}：${x.event}`);
        const oLines = (state.outsideDynamics || []).map(x => `  · [宫外·${x.tag || "长安"}] ${x.npc}：${x.event}`);
        chunks.push(`【宫闱与长安风声】\n${[...pLines, ...oLines].join("\n")}`);
      }

      // 底层暗中发给 AI 的完整指令包（仅在有真实内容时才挂载，无内容时绝不往后台塞默认提示词）
      const promptBody = chunks.length
        ? `<taiwei_world_context>\n[【后台已发生事件与记忆同步铁律（最高优先级）】：\n1. 下方列出的「鱼雁书信」与「私下传音」均按时间从新到旧排列（排在最上面的第1条即为刚刚最新发生的事）。\n2. ⚠️【禁止重复演送信/收信过程】：这些书信与传话在当前时间节点【已经收发完毕、当事人双方默认已经拆阅知晓】！正剧正文中**绝对禁止**再写一遍“某人派宫人送来这封信/传这句口谕、${uName}拆开信件阅读”的重复剧情，也不要把信件原话在正文里重抄一遍！若正剧涉及到相关人物或话题，请直接作为双方心照不宣的已知前提，顺着往后演接下来的反应与剧情发展！\n3. 严守视角局限：标有“萧承稷绝不知情/绝不知晓”的私下尺素与背地传话，萧承稷本人绝对无法直接得知具体字句。]\n${chunks.join("\n")}\n</taiwei_world_context>`
        : "";

      // 明面预览框展示的纯净文本：剥离所有提示词铁律、XML标签与视角说明，只留真实注入的信件/私聊/动态干货
      const cleanPreviewText = chunks.length
        ? chunks.join("\n\n")
            .replace(/\[(?:御前|私下|与).*?(?:知晓|知情).*?\]\s*/g, "")
            .replace(/（按时间由新到旧排列，第1条为最新.*?）/g, "")
            .trim()
        : "";

      if (th && typeof th.setExtensionPrompt === "function") {
        th.setExtensionPrompt("taiwei_ancient_world_sync", promptBody, 1, 0);
      } else if (stCtx && typeof stCtx.setExtensionPrompt === "function") {
        stCtx.setExtensionPrompt("taiwei_ancient_world_sync", promptBody, 1, 0);
      }

      const tokenCount = estimateTokens(cleanPreviewText);
      const badgeEl = targetDoc.getElementById("twBgInjectTokenBadge");
      if (badgeEl) badgeEl.textContent = `当前注入：${cleanPreviewText.length}字 · 约 ${tokenCount} Token`;
      const prevEl = targetDoc.getElementById("twBgInjectPreviewText");
      if (prevEl) prevEl.textContent = cleanPreviewText || "（当前暂无注入的信件或私聊记录）";


      const mailSel = targetDoc.getElementById("twBgInjectMailModeSelect");
      if (mailSel && targetDoc.activeElement !== mailSel) mailSel.value = mailMode;
      const dmSel = targetDoc.getElementById("twBgInjectDmModeSelect");
      if (dmSel && targetDoc.activeElement !== dmSel) dmSel.value = dmMode;

      const setBtn = (id, isOn) => {
        const b = targetDoc.getElementById(id);
        if (b) { b.classList.toggle("on", isOn); b.textContent = isOn ? "已开启" : "已关闭"; }
      };
      setBtn("twBgInjectNpcToggle", onNpc);
      setBtn("twBgInjectWorldToggle", onWorld);
    } catch (e) {}
  }

  targetDoc.getElementById("twBgInjectMailModeSelect")?.addEventListener("change", (e) => {
    config.bgInjectMailMode = e.target.value || "auto";
    saveConfig(); syncAncientWorldToTavernPrompt(); renderMailboxSection();
  });
  targetDoc.getElementById("twBgInjectDmModeSelect")?.addEventListener("change", (e) => {
    config.bgInjectDmMode = e.target.value || "auto";
    saveConfig(); syncAncientWorldToTavernPrompt();
  });
  targetDoc.getElementById("twBgInjectNpcToggle")?.addEventListener("click", () => {
    config.bgInjectNpc = config.bgInjectNpc === false ? true : false;
    saveConfig(); syncAncientWorldToTavernPrompt();
  });
  targetDoc.getElementById("twBgInjectWorldToggle")?.addEventListener("click", () => {
    config.bgInjectWorld = config.bgInjectWorld === false ? true : false;
    saveConfig(); syncAncientWorldToTavernPrompt();
  });

  function renderAll() {
    state.userName = detectCurrentUserName();
    const aff = Number(state.affection) || 0;
    syncAncientWorldToTavernPrompt();

    const topShichen = targetDoc.getElementById("twPhoneTopShichen");
    if (topShichen) topShichen.textContent = state.time !== "未同步" ? state.time : "大景延昭 · 太微宫";
    const homeTime = targetDoc.getElementById("twHomeTimeTxt");
    if (homeTime) homeTime.textContent = state.time !== "未同步" ? state.time : "延昭二年 · 待同步";
    const homeLoc = targetDoc.getElementById("twHomeLocTxt");
    if (homeLoc) homeLoc.textContent = `📍 ${state.location !== "未同步" ? state.location : "太微宫"}`;
    const homeUser = targetDoc.getElementById("twHomeUserTxt");
    if (homeUser) homeUser.textContent = getUserFullTag();
    const homeAff = targetDoc.getElementById("twHomeAffTxt");
    if (homeAff) homeAff.textContent = `${state.hasAffection ? state.affection : "--"} / 100`;

    const affBar = targetDoc.getElementById("twAffBar");
    if (affBar) affBar.style.width = `${state.hasAffection ? Math.max(0, Math.min(100, aff)) : 0}%`;
    const moodBadge = targetDoc.getElementById("twHomeMoodBadge");
    if (moodBadge) moodBadge.textContent = state.mood !== "未同步" ? state.mood : "待同步";
    const poseTxt = targetDoc.getElementById("twHomePoseTxt");
    if (poseTxt) poseTxt.textContent = (state.clothes !== "未同步" || state.pose !== "未同步") ? `（${state.clothes} · ${state.pose}）` : "";
    const thoughtTxt = targetDoc.getElementById("twHomeThoughtTxt");
    if (thoughtTxt) thoughtTxt.textContent = state.innerThought ? `“${enforceAddressingRules(state.innerThought)}”` : "“……”";

    const plotBox = targetDoc.getElementById("twPlotSummaryList");
    if (plotBox) {
      if (!state.plotSummary.length) plotBox.innerHTML = `<div class="tw-empty-hint">${getEmptyHintText("plot")}</div>`;
      else {
        plotBox.innerHTML = `<div class="tw-timeline">` + state.plotSummary.map((item, idx) => `
          <div class="tw-tl-item">
            <div class="tw-tl-meta"><span class="tw-badge">第 ${idx + 1} 幕</span><span class="tw-tl-time">${enforceAddressingRules(item.time || state.time || "延昭二年")}</span><span class="tw-tl-loc">${enforceAddressingRules(item.location || state.location || "太微宫")}</span></div>
            <div class="tw-tl-summary">${ensureUserNameInSummary(item.summary || item.event || "")}</div>
          </div>`).join("") + `</div>`;
      }
    }

    renderPhoneHomeGrid();
    renderEmperorSpySection();
    renderWorldLists();
    renderMailboxSection();
    renderTheaterFancyView();
    updateForumNicknameUI();
    renderForum(targetDoc.getElementById("twSearch").value);
    renderActions();
    renderDmSection();
    renderChatroom();
    renderTacitSection();
    syncAutoSwitchSettingsUI();
    renderApiLogs();
  }

  // ====== 渲染仿真古代朋友圈（每张卡片带固定 ID 供通知精准定位，点赞局部无闪更新） ======
  function renderForum(kw = "") {
    renderMomentsNotifBox();
    const box = targetDoc.getElementById("twForumList");
    if (!box) return;
    if (!state.posts.length) {
      box.innerHTML = `<div class="tw-box"><div class="tw-empty-hint">${getEmptyHintText("forum")}</div></div>`;
      return;
    }
    const key = kw.trim().toLowerCase();
    const list = state.posts.filter(p => `${p.author}${p.content}${p.imageDesc || ""}`.toLowerCase().includes(key));
    const uName = state.userName || detectCurrentUserName();

    box.innerHTML = list.map((p, pIdx) => {
      const postAuthor = p.isSelfUser ? uName : pickForumNick(p, pIdx);
      const { role: authorRole } = parsePureNameAndRole(postAuthor);
      const roleTagHtml = (!p.isSelfUser && authorRole)
        ? `<span class="tw-mom-role-tag">${authorRole}</span>`
        : "";



      const avatarHtml = buildMomentsAvatarHtml(postAuthor, p.isSelfUser, 38);
      const targetNpc = state.replyTargets[p.id] || "";
      const delPostBtn = p.isSelfUser ? `<button type="button" class="tw-del-btn" data-act="del-post" data-id="${p.id}">删除</button>` : "";

      const imgCardHtml = p.imageDesc
        ? `<div class="tw-mom-img-card"><span class="tw-mom-img-badge">🖼️ 留影画境</span><div>${enforceAddressingRules(p.imageDesc)}</div></div>`
        : "";

      const likesNames = Array.isArray(p.likesUsers) && p.likesUsers.length
        ? p.likesUsers.join("、")
        : `已有 ${p.likes || 1} 人赞过`;

      return `
        <div class="tw-mom-card" id="tw-mom-post-${p.id}">
          ${avatarHtml}
          <div class="tw-mom-right">
            <div class="tw-mom-header">
              <div class="tw-mom-author"><span>${postAuthor}</span>${roleTagHtml}</div>
              <div style="display:flex;gap:6px;align-items:center;">${delPostBtn}</div>
            </div>
                        <div class="tw-mom-text">${enforceAddressingRules(p.content)}</div>
            ${imgCardHtml}
            <div class="tw-mom-meta-row" style="margin-top:4px;padding-bottom:2px;">
              <span>${p.location ? `📍 ${enforceAddressingRules(p.location)} · ` : ""}${p.time || "刚刚"}</span>
            </div>
            <div style="display:flex;justify-content:flex-end;align-items:center;gap:12px;padding:2px 0 6px;">
              <button type="button" class="tw-act-btn ${p.liked ? "liked" : ""}" id="tw-like-btn-${p.id}" data-act="like" data-id="${p.id}">♥ 赞(${p.likes || 0})</button>
              <span style="font-size:11px;color:var(--text-sub);">💬 评论(${p.comments.length})</span>
            </div>
            <div class="tw-mom-like-bar" id="tw-like-bar-${p.id}">♥ ${likesNames}</div>

            <div class="tw-cmt-box">
              ${p.comments.map((c, cIdx) => {
                const cNick = c.isSelfUser ? uName : pickForumNick(c, pIdx * 5 + cIdx + 1);
                const cReplyTo = c.replyTo && String(c.replyTo).trim() ? normalizeMomentsRealName(c.replyTo) : "";
                const headHtml = cReplyTo
                  ? `<span class="tw-cmt-u" data-act="set-target" data-id="${p.id}" data-npc="${cNick}">${cNick}</span> 回复 <span class="tw-cmt-u">${cReplyTo}</span>：`
                  : `<span class="tw-cmt-u" data-act="set-target" data-id="${p.id}" data-npc="${cNick}">${cNick}</span>：`;
                const delCmtBtn = c.isSelfUser ? `<button type="button" class="tw-del-btn" data-act="del-cmt" data-id="${p.id}" data-cidx="${cIdx}">删除</button>` : "";
                return `<div class="tw-cmt-line"><div>${headHtml}<span>${pickForumText(c)}</span></div><div style="display:flex;gap:4px;align-items:center;">${delCmtBtn}<button type="button" class="tw-reply-npc-btn" data-act="set-target" data-id="${p.id}" data-npc="${cNick}">回复</button></div></div>`;
              }).join("")}
              <div class="tw-reply-target-bar ${targetNpc ? "active" : ""}">
                <span>正在回复：<b>${targetNpc}</b></span>
                <button type="button" class="tw-act-btn" data-act="clear-target" data-id="${p.id}" style="color:var(--accent);font-weight:bold;">直接评主动态</button>
              </div>
              <div class="tw-cmt-send">
                <input id="tw-cin-${p.id}" placeholder="${targetNpc ? `回复 ${targetNpc}…` : `评论 ${postAuthor} 的动态…`}">
                <button type="button" data-act="reply" data-id="${p.id}">${targetNpc ? "回复TA" : "评论"}</button>
              </div>
            </div>
          </div>
        </div>`;
    }).join("");
  }

  targetDoc.getElementById("twBtnClose").addEventListener("click", () => setModalOpenState(false));
  overlay.addEventListener("click", (e) => { if (e.target === overlay) setModalOpenState(false); });

  targetDoc.getElementById("twBtnClearAll").addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    targetDoc.getElementById("twClearConfirmModal")?.classList.add("show");
  });

  targetDoc.getElementById("twCancelClearArchiveBtn")?.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    targetDoc.getElementById("twClearConfirmModal")?.classList.remove("show");
  });

  targetDoc.getElementById("twConfirmClearArchiveBtn")?.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    targetDoc.getElementById("twClearConfirmModal")?.classList.remove("show");
    targetWin.__twIsManuallyCleared = true;
    const vk = getActiveVaultKey(), v38k = vk.replace("v39", "v38"), v37k = vk.replace("v39", "v37");
    explicitClearCurrentArchive();
    try {
      const th = targetWin.TavernHelper || window.TavernHelper;
      if (th && typeof th.insertOrAssignVariables === "function") {
        th.insertOrAssignVariables({ [vk]: { __cleared: true } }, { type: "chat" });
      }
      localStorage.removeItem(SOLO_ARCHIVE_PREFIX + vk);
      localStorage.removeItem(LOCAL_BACKUP_PREFIX + vk);
      localStorage.removeItem("tw_palace_solo_archive_v38_" + v38k);
      localStorage.removeItem("tw_palace_solo_archive_v37_" + v37k);
      localStorage.removeItem(vk);
    } catch (err) {}
    renderAll();
    showModuleSuccessToast("本档已彻底清空");
  });

    targetDoc.getElementById("twClearAllMomentsBtn")?.addEventListener("click", () => {
    state.posts = [];
    state.momentsNotifications = [];
    state.replyTargets = {};
    saveCurrentChatSessionData(false);
    renderForum();
    showModuleSuccessToast("已清空所有朋友圈动态");
  });


  // ====== 朋友圈顶部「🔔 消息」通知按钮与点击定位事件 ======
  targetDoc.getElementById("twToggleMomentsNotifBtn")?.addEventListener("click", () => {
    state.momentsNotifOpen = !state.momentsNotifOpen;
    if (state.momentsNotifOpen && Array.isArray(state.momentsNotifications)) {
      state.momentsNotifications.forEach(n => { n.unread = false; });
      saveCurrentChatSessionData(false);
    }
    renderMomentsNotifBox();
  });
  targetDoc.getElementById("twCloseMomentsNotifBtn")?.addEventListener("click", () => {
    state.momentsNotifOpen = false;
    renderMomentsNotifBox();
  });
  targetDoc.getElementById("twClearMomentsNotifBtn")?.addEventListener("click", () => {
    state.momentsNotifications = [];
    saveCurrentChatSessionData(false);
    renderMomentsNotifBox();
    showModuleSuccessToast("已清空朋友圈消息通知");
  });
  targetDoc.getElementById("twMomentsNotifList")?.addEventListener("click", (e) => {
    const item = e.target.closest(".tw-mom-notif-item[data-jump-post-id]");
    if (!item) return;
    const pid = item.dataset.jumpPostId;
    const nid = item.dataset.notifId;
    if (Array.isArray(state.momentsNotifications)) {
      const found = state.momentsNotifications.find(x => String(x.id) === String(nid));
      if (found) found.unread = false;
      saveCurrentChatSessionData(false);
    }
    state.momentsNotifOpen = false;
    renderMomentsNotifBox();
    scrollToMomentPostById(pid);
  });

  targetDoc.getElementById("twGroupThemeChips")?.addEventListener("click", (e) => {
    const chip = e.target.closest(".tw-chip[data-gtheme]");
    if (!chip) return;
    config.groupChatTheme = chip.dataset.gtheme || "story_sync";
    state.chatQuoteTarget = null;
    syncGroupRoomMessages(config.groupChatTheme);
    saveConfig();
    saveCurrentChatSessionData(false);
    updateGroupThemeUI();
    chip.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    renderChatroom();
  });

  targetDoc.getElementById("twGroupCustomThemeInput")?.addEventListener("input", (e) => {
    config.groupChatCustomThemeText = e.target.value.trim();
    if (!state.groupMessages || state.groupMessages.length === 0) {
      state.groupLockedCustomText = config.groupChatCustomThemeText;
    }
    saveConfig();
    renderChatroom();
  });

  targetDoc.getElementById("twAtPickerChips")?.addEventListener("click", (e) => {
    const chip = e.target.closest(".tw-chip[data-at-name]");
    if (!chip) return;
    insertAtMentionIntoChatInput(chip.dataset.atName);
  });

  targetDoc.getElementById("twChatroomInput")?.addEventListener("input", (e) => {
    const val = e.target.value || "";
    const m = val.match(/(?:^|\s)@([^\s@]*)$/);
    if (m) {
      state.showAtPicker = true;
      state.atFilterKeyword = m[1] || "";
    } else {
      state.showAtPicker = false;
      state.atFilterKeyword = "";
    }
    renderAtPickerBar();
  });

  targetDoc.getElementById("twDmNpcSelect")?.addEventListener("change", (e) => {
    state.dmActiveNpc = e.target.value || "萧承稷"; state.dmQuoteTarget = null; saveCurrentChatSessionData(false); renderDmSection();
  });
  targetDoc.getElementById("twDmRefreshRosterBtn")?.addEventListener("click", refreshDmRosterFromPlotAndWorldbook);

  // 点击微信式联系人列表项 -> 进入与该 NPC 的聊天窗口并永久标记消息已读
  targetDoc.getElementById("twDmContactListBox")?.addEventListener("click", (e) => {
    const item = e.target.closest(".tw-wx-contact-item[data-wx-npc-id]");
    if (!item) return;
    const npcId = item.dataset.wxNpcId || "萧承稷";
    state.dmActiveNpc = npcId;
    state.dmViewMode = "room";
    state.dmQuoteTarget = null;
    clearDmUnreadCount(npcId);
    clearAppBadgeCount("chat");
    saveCurrentChatSessionData(false);
    renderDmSection();
    scrollChatBoxesToBottom();
  });


  // 点击聊天窗口左上角「← 列表」-> 退回微信式联系人列表
  targetDoc.getElementById("twDmBackToListBtn")?.addEventListener("click", () => {
    state.dmViewMode = "list";
    state.dmQuoteTarget = null;
    renderDmSection();
  });

  // 联系人搜索框实时过滤
  targetDoc.getElementById("twDmContactSearchInput")?.addEventListener("input", () => {
    renderDmSection();
  });

  targetDoc.getElementById("twDmAutoQuickToggleBtn")?.addEventListener("click", () => {
    if (config.autoMasterAll) {
      // 若总控全开，点击此快捷按钮时自动切为自定义模式并关闭单聊自动发消息
      config.autoMasterAll = false;
      config.autoModules.dm = false;
    } else {
      config.autoModules.dm = !config.autoModules.dm;
    }
    saveConfig();
    syncAutoSwitchSettingsUI();
    showModuleSuccessToast(isAutoModuleOn("dm") ? "已开启：NPC将随剧情随机轮数主动发消息" : "已关闭：NPC不再自动发私聊消息");
  });

  targetDoc.getElementById("twDmBox")?.addEventListener("click", (e) => {
    const npcId = state.dmActiveNpc || "萧承稷", list = state.dmHistories[npcId] || [];
    const qBtn = e.target.closest("button[data-dm-quote-idx]");
    if (qBtn) {
      const targetMsg = list[Number(qBtn.dataset.dmQuoteIdx)];
      if (targetMsg && !targetMsg.type) { state.dmQuoteTarget = { sender: targetMsg.sender, text: targetMsg.text }; updateDmQuoteBar(); targetDoc.getElementById("twDmInput")?.focus(); }
      return;
    }
    const pBtn = e.target.closest("button[data-dm-peek-idx]");
    if (pBtn) {
      const idx = Number(pBtn.dataset.dmPeekIdx), targetMsg = list[idx];
      if (targetMsg && targetMsg.type === "recall") {
        targetMsg.showRecalled = !targetMsg.showRecalled;
        saveCurrentChatSessionData(false); renderDmSection();
      }
      return;
    }
    const delCatchBtn = e.target.closest("button[data-dm-del-catch-idx]");
    if (delCatchBtn) {
      const idx = Number(delCatchBtn.dataset.dmDelCatchIdx);
      const targetMsg = list[idx];
      if (targetMsg) {
        if (targetMsg.catchGroupId) {
          state.dmHistories[npcId] = list.filter(item => item.catchGroupId !== targetMsg.catchGroupId);
        } else {
          if (targetMsg.type === "system" && list[idx + 1] && !list[idx + 1].self) {
            list.splice(idx, 2);
          } else if (!targetMsg.type && idx > 0 && list[idx - 1]?.type === "system" && String(list[idx - 1]?.text || "").includes("抓包")) {
            list.splice(idx - 1, 2);
          } else {
            list.splice(idx, 1);
          }
        }
        saveCurrentChatSessionData(false);
        renderDmSection();
        showModuleSuccessToast("已删除抓包记录，后续不再延续该话题");
      }
      return;
    }
        const dBtn = e.target.closest("button[data-dm-del-idx]");
    if (dBtn) {
      const idx = Number(dBtn.dataset.dmDelIdx);
      if (idx >= 0 && idx < list.length) {
        list.splice(idx, 1); saveCurrentChatSessionData(false); renderDmSection();
      }
    }

  });

  targetDoc.getElementById("twCancelDmQuoteBtn")?.addEventListener("click", () => { state.dmQuoteTarget = null; updateDmQuoteBar(); });
  targetDoc.getElementById("twDmSendBtn")?.addEventListener("click", () => {
    const inp = targetDoc.getElementById("twDmInput"), v = inp ? inp.value.trim() : ""; if (!v) return;
    inp.value = ""; appendDmUserMessageOnly(v);
  });
  targetDoc.getElementById("twDmWaitAiBtn")?.addEventListener("click", triggerDmAiReply);
  targetDoc.getElementById("twDmInput")?.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); targetDoc.getElementById("twDmSendBtn")?.click(); } });
  targetDoc.getElementById("twDmSyncStoryBtn")?.addEventListener("click", syncDmWithCurrentStory);
  targetDoc.getElementById("twDmExportOfflineBtn")?.addEventListener("click", convertDmToOfflineSceneAndFill);
  targetDoc.getElementById("twDmClearBtn")?.addEventListener("click", () => {
    const npcId = state.dmActiveNpc || "萧承稷"; state.dmHistories[npcId] = []; state.dmQuoteTarget = null;
    saveCurrentChatSessionData(false); renderDmSection(); showModuleSuccessToast(`已清空与 ${npcId} 的传音记录`);
  });

  targetDoc.getElementById("twMasterAutoToggleBtn").addEventListener("click", () => {
    config.autoMasterAll = !config.autoMasterAll; saveConfig(); syncAutoSwitchSettingsUI(); renderAll();
  });
  targetDoc.getElementById("twSubAutoSwitchList").addEventListener("click", (e) => {
    const btn = e.target.closest(".tw-sub-auto-btn"); if (!btn || config.autoMasterAll) return;
    const mod = btn.dataset.mod; if (!mod) return;
    config.autoModules[mod] = !config.autoModules[mod]; saveConfig(); syncAutoSwitchSettingsUI(); renderAll();
  });

  targetDoc.getElementById("twSavePlotPromptBtn").addEventListener("click", () => {
    config.chatMemoryCount = Math.max(4, Math.min(60, Number(targetDoc.getElementById("twChatMemoryCountInput")?.value) || 20));
    config.plotWordLimit = Math.max(15, Math.min(300, Number(targetDoc.getElementById("twPlotWordLimitInput").value) || DEFAULT_PLOT_WORD_LIMIT));
    config.plotCustomPrompt = targetDoc.getElementById("twPlotCustomPromptInput").value.trim() || DEFAULT_PLOT_CUSTOM_PROMPT;
    saveConfig(); syncSettingsUI(); showModuleSuccessToast("已保存记忆与摘要设置");
  });
  targetDoc.getElementById("twResetPlotPromptBtn").addEventListener("click", () => {
    config.chatMemoryCount = 20; config.plotWordLimit = DEFAULT_PLOT_WORD_LIMIT; config.plotCustomPrompt = DEFAULT_PLOT_CUSTOM_PROMPT;
    saveConfig(); syncSettingsUI(); showModuleSuccessToast("已恢复默认设置");
  });

  function renderSavedApiPresetsDropdown() {
    const sel = targetDoc.getElementById("twSavedApiPresetSelect"); if (!sel) return;
    sel.innerHTML = `<option value="">-- 新建 / 手动输入自定义 API --</option>` + (config.savedApiPresets || []).map(p => `<option value="${p.id}" ${p.id === config.activePresetId ? "selected" : ""}>${p.name} · ${p.model || "默认模型"}</option>`).join("");
  }

  function syncSettingsUI() {
    rootEl.setAttribute("data-theme", config.theme || "xuanpaper");
    rootEl.querySelectorAll(".tw-theme-btn").forEach(b => b.classList.toggle("active", b.dataset.themeVal === config.theme));
    const isCustom = config.apiMode === "custom";
    targetDoc.getElementById("twModeCardTavern")?.classList.toggle("active", !isCustom);
    targetDoc.getElementById("twModeCardCustom")?.classList.toggle("active", isCustom);
    targetDoc.getElementById("twCustomApiFields").style.display = isCustom ? "block" : "none";
    const badge = targetDoc.getElementById("twCurrentApiBadge");
    if (badge) badge.textContent = isCustom ? `其他 API：${config.apiName || config.apiModel || "自定义"}` : "当前：酒馆主 API";
    const plotBadge = targetDoc.getElementById("twPlotPromptBadge");
    if (plotBadge) plotBadge.textContent = `记忆${config.chatMemoryCount || 20}条 · 摘要${config.plotWordLimit || DEFAULT_PLOT_WORD_LIMIT}字`;
    targetDoc.getElementById("twChatMemoryCountInput").value = config.chatMemoryCount || 20;
    targetDoc.getElementById("twPlotWordLimitInput").value = config.plotWordLimit || DEFAULT_PLOT_WORD_LIMIT;
    targetDoc.getElementById("twPlotCustomPromptInput").value = config.plotCustomPrompt || DEFAULT_PLOT_CUSTOM_PROMPT;
    renderSavedApiPresetsDropdown();
    targetDoc.getElementById("twApiNameInput").value = config.apiName || "";
    targetDoc.getElementById("twApiUrlInput").value = config.apiUrl || "";
    targetDoc.getElementById("twApiKeyInput").value = config.apiKey || "";
    targetDoc.getElementById("twApiModelInput").value = config.apiModel || "";
    applyCustomWallpaperToUI();
    syncAutoSwitchSettingsUI(); updateForumNicknameUI(); updateGroupThemeUI(); renderApiLogs();
  }
  syncSettingsUI();

  rootEl.querySelectorAll(".tw-theme-btn").forEach(btn => btn.addEventListener("click", () => { config.theme = btn.dataset.themeVal; saveConfig(); syncSettingsUI(); }));
  [targetDoc.getElementById("twModeCardTavern"), targetDoc.getElementById("twModeCardCustom")].forEach(card => {
    if (!card) return;
    card.addEventListener("click", () => { config.apiMode = card.dataset.apiMode; saveConfig(); syncSettingsUI(); });
  });

  targetDoc.getElementById("twSavedApiPresetSelect").addEventListener("change", (e) => {
    const pid = e.target.value; config.activePresetId = pid;
    if (!pid) { targetDoc.getElementById("twApiNameInput").value = ""; return; }
    const found = (config.savedApiPresets || []).find(p => p.id === pid);
    if (found) { config.apiName = found.name; config.apiUrl = found.url; config.apiKey = found.key; config.apiModel = found.model; saveConfig(); syncSettingsUI(); }
  });

  targetDoc.getElementById("twDeleteApiPresetBtn").addEventListener("click", () => {
    const pid = targetDoc.getElementById("twSavedApiPresetSelect")?.value, tip = targetDoc.getElementById("twApiTestResult");
    if (!pid) { tip.classList.add("show"); tip.textContent = "请先选择一个已保存的配置再删除。"; setTimeout(() => tip.classList.remove("show"), 1800); return; }
    config.savedApiPresets = (config.savedApiPresets || []).filter(p => p.id !== pid);
    config.activePresetId = ""; config.apiName = ""; saveConfig(); syncSettingsUI();
    tip.classList.add("show"); tip.textContent = "已删除该自定义 API 配置！"; setTimeout(() => tip.classList.remove("show"), 1800);
  });

  targetDoc.getElementById("twFetchModelsBtn").addEventListener("click", async () => {
    const rawUrl = targetDoc.getElementById("twApiUrlInput").value.trim(), key = targetDoc.getElementById("twApiKeyInput").value.trim();
    const tip = targetDoc.getElementById("twApiTestResult"); tip.classList.add("show");
    if (!rawUrl || !key) { tip.textContent = "请先填写 API 地址与 Key"; return; }
    try {
      const base = normalizeBaseUrl(rawUrl);
      const res = await fetch(base.endsWith("/v1") ? `${base}/models` : `${base}/v1/models`, { headers: { "Authorization": `Bearer ${key}` } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const models = (data.data || data.models || []).map(x => typeof x === "string" ? x : x.id || x.name).filter(Boolean);
      if (models.length) {
        config.fetchedModels = models; config.apiModel = models[0];
        targetDoc.getElementById("twApiModelInput").value = models[0];
        const wrap = targetDoc.getElementById("twModelSelectWrap"), sel = targetDoc.getElementById("twModelSelectDropdown");
        wrap.style.display = "block"; sel.innerHTML = models.map(m => `<option value="${m}">${m}</option>`).join("");
        saveConfig(); tip.textContent = `成功拉取 ${models.length} 个模型！`;
      }
    } catch (e) { tip.textContent = `拉取失败：${e.message}`; }
  });

  targetDoc.getElementById("twModelSelectDropdown").addEventListener("change", (e) => {
    if (e.target.value) { targetDoc.getElementById("twApiModelInput").value = e.target.value; config.apiModel = e.target.value; saveConfig(); }
  });
  targetDoc.getElementById("twTestApiBtn").addEventListener("click", async () => {
    if (config.apiMode === "custom") {
      config.apiName = targetDoc.getElementById("twApiNameInput").value.trim();
      config.apiUrl = targetDoc.getElementById("twApiUrlInput").value.trim();
      config.apiKey = targetDoc.getElementById("twApiKeyInput").value.trim();
      config.apiModel = targetDoc.getElementById("twApiModelInput").value.trim();
      saveConfig();
    }
    const tip = targetDoc.getElementById("twApiTestResult"); tip.classList.add("show"); tip.textContent = "测试中…";
    try {
      const r = await callAI("请用一句话以大景内侍口吻向圣上请安，自称奴婢。", "API连接测试");
      tip.textContent = `连接成功：“${cleanPureText(r).slice(0, 35)}”`;
    } catch (e) { tip.textContent = `连接失败：${e.message}`; }
  });

  targetDoc.getElementById("twSaveConfigBtn").addEventListener("click", () => {
    const tip = targetDoc.getElementById("twApiTestResult"); tip.classList.add("show");
    config.chatMemoryCount = Math.max(4, Math.min(60, Number(targetDoc.getElementById("twChatMemoryCountInput")?.value) || 20));
    config.plotWordLimit = Math.max(15, Math.min(300, Number(targetDoc.getElementById("twPlotWordLimitInput").value) || DEFAULT_PLOT_WORD_LIMIT));
    config.plotCustomPrompt = targetDoc.getElementById("twPlotCustomPromptInput").value.trim() || DEFAULT_PLOT_CUSTOM_PROMPT;

    if (config.apiMode === "custom") {
      const rawName = targetDoc.getElementById("twApiNameInput").value.trim();
      const urlVal = targetDoc.getElementById("twApiUrlInput").value.trim();
      const keyVal = targetDoc.getElementById("twApiKeyInput").value.trim();
      const modelVal = targetDoc.getElementById("twApiModelInput").value.trim() || "gpt-4o-mini";
      const defaultIdx = (config.savedApiPresets?.length || 0) + 1;
      const finalName = rawName || `自定义API-${defaultIdx}·${modelVal}`;
      config.apiName = finalName; config.apiUrl = urlVal; config.apiKey = keyVal; config.apiModel = modelVal;

      if (urlVal && keyVal) {
        const existingIdx = (config.savedApiPresets || []).findIndex(p => p.id === config.activePresetId || p.name === finalName);
        if (existingIdx >= 0) {
          config.savedApiPresets[existingIdx] = { id: config.savedApiPresets[existingIdx].id, name: finalName, url: urlVal, key: keyVal, model: modelVal };
          config.activePresetId = config.savedApiPresets[existingIdx].id;
        } else {
          const newId = "preset_" + Date.now();
          config.savedApiPresets.push({ id: newId, name: finalName, url: urlVal, key: keyVal, model: modelVal });
          config.activePresetId = newId;
        }
      }
      saveConfig(); syncSettingsUI();
      tip.textContent = `已保存并启用其他 API 配置：「${finalName}」！`;
    } else {
      saveConfig(); syncSettingsUI();
      tip.textContent = "已保存并启用酒馆主 API！";
    }
    setTimeout(() => tip.classList.remove("show"), 2200);
  });

  targetDoc.getElementById("twBtnApiSync").addEventListener("click", syncAllWithAI);
  targetDoc.getElementById("twHomeRefreshStatusBtn")?.addEventListener("click", refreshStatusOnly);
  targetDoc.getElementById("twRefreshEmperorSpyBtn")?.addEventListener("click", refreshEmperorSpyOnly);
  targetDoc.getElementById("twAppendLatestPlotBtn").addEventListener("click", () => autoGenerateCorePlotData(false, { doStatus: false, doPlot: true }));
  targetDoc.getElementById("twRebuildFullPlotBtn").addEventListener("click", () => rebuildFullLongTimeline(false));
  targetDoc.getElementById("twRefreshActionsBtn").addEventListener("click", generateStoryPlansOnly);
  targetDoc.getElementById("twRefreshWorldBtn").addEventListener("click", (e) => refreshWorldOnly(e, false));
  targetDoc.getElementById("twRefreshForumBtn").addEventListener("click", (e) => refreshForumOnly(e, false, false));

  rootEl.querySelectorAll("#twStoryPlanChips .tw-chip").forEach(c => {
    c.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      rootEl.querySelectorAll("#twStoryPlanChips .tw-chip").forEach(ch => ch.classList.remove("active"));
      c.classList.add("active");
      const inp = targetDoc.getElementById("twStoryCustomIdea");
      if (!inp) return;
      const val = c.getAttribute("data-idea") || "";
      if (!val || val === "__CUSTOM__") {
        inp.value = "";
        inp.focus();
      } else {
        inp.value = val;
      }
    });
  });

  renderCurrentMemorial();
  targetDoc.getElementById("twNextMemorialBtn").addEventListener("click", () => { curMemorialIdx = (curMemorialIdx + 1) % PRESET_MEMORIALS.length; renderCurrentMemorial(); });
  targetDoc.getElementById("twAiMemorialBtn").addEventListener("click", async () => {
    const btn = targetDoc.getElementById("twAiMemorialBtn"); btn.disabled = true; btn.textContent = "刷新中…";
    try {
      const resp = await callAI(`生成一封大景朝堂趣味奏折，并提供3条不含任何名字的朱批选项。纯JSON：{"author":"官职·姓名","title":"《标题》","content":"正文70字内","options":["朱批1。","朱批2！","朱批3。"]}`, "生成趣味奏折");
      const m = String(resp).match(/{[\s\S]*}/);
      if (m) {
        PRESET_MEMORIALS.unshift(JSON.parse(m[0]));
        curMemorialIdx = 0; renderCurrentMemorial();
        addAppBadgeCount("memorial", 1);
        showModuleSuccessToast("新奏折已呈递御案 (+1)");
      }
    } catch (e) {}
    btn.disabled = false; btn.textContent = "AI生成新折子";
  });
  targetDoc.getElementById("twMemorialQuickChips").addEventListener("click", (e) => {
    const c = e.target.closest(".tw-chip"); if (c) targetDoc.getElementById("twMemorialCustomInput").value = c.dataset.zhupi;
  });
  targetDoc.getElementById("twSubmitMemorialBtn").addEventListener("click", async () => {
    const val = targetDoc.getElementById("twMemorialCustomInput").value.trim(); if (!val) return;
    const btn = targetDoc.getElementById("twSubmitMemorialBtn");
    const box = targetDoc.getElementById("twMemorialReaction"), m = PRESET_MEMORIALS[curMemorialIdx % PRESET_MEMORIALS.length];
    btn.disabled = true; btn.textContent = "批阅中…"; box.textContent = "圣上正在审阅你的朱批…";
    try {
      const resp = await callAI(`甘露殿内，${state.userName} 在 ${m.author} 呈递的奏折 ${m.title} 上提笔写下朱批：“${val}”。请写一段 120 字左右萧承稷看到这行朱批后的反应、神态动作，以及他亲手在旁边添上的一句朱批与对 ${state.userName} 说的话（萧承稷必自称“朕”，严禁自称“孤”）。`, "奏折朱批点评");
      box.textContent = cleanPureText(resp);
      showModuleSuccessToast("圣上已批阅你的朱批");
    } catch (e) {
      box.textContent = `萧承稷垂眸扫过奏折尾端那行朱砂小字，修长手指停在墨玉扳指上，足足沉默了三息。他提笔在旁边添了一道朱批：“准，依此钦行。”随后随手将折子合上丢入准奏铜匣，冷淡开口道：“既已盖了朕的宝印，便按批的办。若是明日门下省闹起来，朕替你兜着。”`;
    } finally {
      btn.disabled = false; btn.textContent = "朱批用印";
    }
  });
  targetDoc.getElementById("twChatroomBox").addEventListener("click", (e) => {
    const qBtn = e.target.closest("button[data-chat-quote-idx]");
    if (qBtn) {
      const idx = Number(qBtn.dataset.chatQuoteIdx), targetMsg = state.groupMessages[idx];
      if (targetMsg && !targetMsg.type) {
        state.chatQuoteTarget = { sender: targetMsg.sender, text: targetMsg.text };
        updateChatQuoteBar();
        targetDoc.getElementById("twChatroomInput")?.focus();
      }
      return;
    }
    const pBtn = e.target.closest("button[data-chat-peek-idx]");
    if (pBtn) {
      const idx = Number(pBtn.dataset.chatPeekIdx), targetMsg = state.groupMessages[idx];
      if (targetMsg && targetMsg.type === "recall") {
        targetMsg.showRecalled = !targetMsg.showRecalled;
        saveCurrentChatSessionData(false); renderChatroom();
      }
      return;
    }
    const dBtn = e.target.closest("button[data-chat-del-idx]");
    if (dBtn) {
      const idx = Number(dBtn.dataset.chatDelIdx), targetMsg = state.groupMessages[idx];
      if (targetMsg && (targetMsg.self || targetMsg.selfRecall)) {
        state.groupMessages.splice(idx, 1);
        saveCurrentChatSessionData(false); renderChatroom();
      }
    }
  });

  targetDoc.getElementById("twCancelChatQuoteBtn").addEventListener("click", () => {
    state.chatQuoteTarget = null;
    updateChatQuoteBar();
  });

  function appendChatroomUserMessageOnly(userMsg) {
    if (!state.groupMessages || state.groupMessages.length === 0) {
      state.groupLockedTheme = config.groupChatTheme || "story_sync";
      state.groupLockedCustomText = config.groupChatCustomThemeText || "";
    }
    const sender = state.userName;
    const quotedObj = state.chatQuoteTarget ? { ...state.chatQuoteTarget } : null;
    state.chatQuoteTarget = null;
    state.showAtPicker = false;
    state.atFilterKeyword = "";
    state.groupMessages.push({
      sender,
      text: enforceAddressingRules(userMsg),
      quote: quotedObj,
      self: true
    });
    saveCurrentChatSessionData(false);
    renderChatroom();
  }
  // 精准群聊选人器：单轮扩充至 7~8 人，「我是女帝」及各主题同时包含男主团与后宫诸妃
  function buildDiverseGroupCastDirective(themeKey, mentionedNames = []) {
    scanChatForActiveDmNpcs();
    const recentMsgs = getRawChatList(8);
    const recentPlotText = recentMsgs.map(m => m.raw || "").join("\n") + "\n" + (state.location || "");

    const recentGroupSenders = (state.groupMessages || [])
      .slice(-8)
      .map(m => m && m.sender ? parsePureNameAndRole(m.sender).pureName : "")
      .filter(Boolean);

    const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
    const preferFresh = (list, count) => {
      const fresh = list.filter(n => !recentGroupSenders.slice(-4).includes(n));
      const pool = fresh.length >= count ? fresh : list;
      return shuffle(pool).slice(0, count);
    };

    // 后妃贴身下人黑名单（严禁入群，已含立政殿绘春与怀恩）
    const consortServantBlacklist = /^(绘春|怀恩|丹橘|王大宝|锦书|钱三禄|翡翠|素心|红袖|迎春|听雪|杏儿|小桂子|阿娜尔)$/;

    // 各阵营核心池（已更新为赫连城（洛城）、皇后谢知微与国丈谢崇道）
    const coreMen = ["萧承稷", "沈砚", "陆靖", "谢无咎", "霍惊弦", "温言酌", "裴玄度", "卫凛", "赫连城（洛城）", "萧承泽", "谢崇道"];
    const imperialServants = ["赵怀安", "小禄子", "苏云娘", "沈碧螺", "宋姑姑", "岁寒", "惊蛰"];
    const haremMain = ["谢知微", "秦昭华", "苏枕月", "崔清漪", "卢婉兮", "柳如絮", "伽罗湮", "郑芷兰", "周妙音", "沈青禾", "韩怜儿"];

    const folkMain = ["谢无咎", "霍惊弦", "顾清商", "洛青衣", "柳三娘", "白芷", "钟离弦", "沈星河", "燕十三"];

    let selectedCast = [];

    if (themeKey === "story_sync") {
      // 📍【同步当前剧情】：严格从当前正剧已登场人物（inCurrentPlot）中抽取，名额扩充至 6~7 人
      const plotActiveNpcs = (state.dmNpcOptions || [])
        .filter(n => n && n.inCurrentPlot)
        .map(n => parsePureNameAndRole(n.name || n.id).pureName)
        .filter(name => name && !consortServantBlacklist.test(name));

      const immediatePlotNpcs = plotActiveNpcs.filter(name => recentPlotText.includes(name));
      const basePlotPool = immediatePlotNpcs.length >= 2
        ? immediatePlotNpcs
        : (plotActiveNpcs.length >= 2 ? plotActiveNpcs : ["萧承稷", "沈砚", "陆靖", "温言酌", "秦昭华", "苏枕月"]);

      const servantPick = preferFresh(imperialServants, 1);
      selectedCast = [...new Set(["萧承稷", ...preferFresh(basePlotPool, 5), ...servantPick])].slice(0, 7);

      return `\n【🎯 同步当前剧情·选人铁律（严禁无关外人与后妃下人乱入！）】：\n当前正剧在场或紧密相关的人物为：【${selectedCast.join("、")}】。\n请围绕这几位当前剧情人物及御前宫人/女官在群里展开互动，绝不要拉扯未在当前剧情出场的外人或后妃底下的下人！`;
    }

    if (themeKey === "user_empress_harem") {
      // 👑【我是女帝】：萧承稷 + 众男主朝臣 + 后宫诸妃与绝色美人们同场争宠！（共 8 人）
      selectedCast = [
        "萧承稷",
        ...preferFresh(coreMen.filter(x => x !== "萧承稷"), 4),
        ...preferFresh([...haremMain, "顾清商", "洛青衣"], 3)
      ];
    } else if (themeKey === "palace_gossip") {
      // 🍉【深宫八卦】：后宫各位娘娘(5人) + 御前宫人/女官(2人) + 朝堂吃瓜人(1人)（共 8 人）
      selectedCast = [
        ...preferFresh(haremMain, 5),
        ...preferFresh(imperialServants, 2),
        ...preferFresh(["萧承稷", "温言酌", "霍惊弦"], 1)
      ];
    } else if (themeKey === "street_fun") {
      // 🏮【市井趣闻】：长安坊市核心名流(5人) + 微服皇室挚友(3人)（共 8 人）
      selectedCast = [
        ...preferFresh(folkMain, 5),
        ...preferFresh(["萧承稷", "沈砚", "陆靖", "温言酌", "萧承泽"], 3)
      ];
    } else {
      // 💼【各IF线（现代豪门/皇家高中/星际舰队/全员性转）与自定义主题】：男主团(4人) + 后妃团(3人) + 御前(1人)（共 8 人）
      selectedCast = [
        "萧承稷",
        ...preferFresh(coreMen.filter(x => x !== "萧承稷"), 3),
        ...preferFresh(haremMain, 3),
        ...preferFresh(imperialServants, 1)
      ];
    }

    const finalPick = [...new Set([...mentionedNames, ...selectedCast])].slice(0, 8);
    return `\n【🎯 本轮贴合主题的登场人物（共 ${finalPick.length} 人）】：\n请让【${finalPick.join("、")}】中的 5~7 位不同人物（含男主朝臣与后宫诸妃）在群里热闹互动、争锋或插科打诨（严禁出现任何后妃底下的贴身下人）！`;
  }


  async function triggerChatroomAiReply() {
    const inp = targetDoc.getElementById("twChatroomInput");
    if (inp && inp.value.trim()) {
      appendChatroomUserMessageOnly(inp.value.trim());
      inp.value = "";
    }
    if (!state.groupLockedTheme) {
      state.groupLockedTheme = config.groupChatTheme || "story_sync";
      state.groupLockedCustomText = config.groupChatCustomThemeText || "";
    }
    const waitBtn = targetDoc.getElementById("twChatroomWaitAiBtn");
    if (waitBtn) waitBtn.disabled = true;
    state.chatroomTyping = true;
    renderChatroom();
    try {
      const msgCount = 11;
      const memLimit = Math.max(4, Math.min(60, Number(config.chatMemoryCount) || 20));
      const historySlice = state.groupMessages.slice(-memLimit);
      const lastNonSys = [...historySlice].reverse().find(m => !m.type);
      const hasRecentUserMsg = Boolean(lastNonSys && lastNonSys.self);

      let targetDirective = "";
      let mentionedList = [];
      if (hasRecentUserMsg && lastNonSys) {
        const knownAtPool = [
          "全体成员",
          ...Object.keys(NPC_ROLE_LOOKUP || {}),
          ...(Array.isArray(state.dmNpcOptions) ? state.dmNpcOptions.map(x => parsePureNameAndRole(x.name || x.id).pureName) : [])
        ].filter(Boolean);
        const sortedAtPool = [...new Set(knownAtPool)].sort((a, b) => b.length - a.length);
        const atReg = new RegExp(`@(?:(${sortedAtPool.map(n => escapeRegExp(n)).join("|")})|([\\u4e00-\\u9fa5]{2,3})(?=\\s|$|[，。！？、：,:!?.]))`, "g");
        mentionedList = [...lastNonSys.text.matchAll(atReg)].map(m => m[1] || m[2]).filter(Boolean);

        if (lastNonSys.quote && lastNonSys.quote.sender) {
          const qPure = parsePureNameAndRole(lastNonSys.quote.sender).pureName;
          mentionedList.unshift(qPure);
          targetDirective = `\n【🎯 重点回复指令】：${state.userName} 刚刚专门【引用回复】了「${lastNonSys.quote.sender}」说的“${lastNonSys.quote.text}”，并说：“${lastNonSys.text}”！请务必让「${lastNonSys.quote.sender}」第一个出来直接回应（并在返回的 JSON 中带上 "quote": {"sender": "${state.userName}", "text": "${lastNonSys.text}"}），其他在场核心人物再顺着接话！`;
        } else if (mentionedList.length > 0) {
          targetDirective = `\n【🎯 重点回复指令】：${state.userName} 刚刚在群里点名艾特了【${mentionedList.join("、")}】说：“${lastNonSys.text}”！请务必让被艾特的【${mentionedList.join("、")}】优先出来直接回应 ${state.userName}！`;
        }
      }

      const hist = historySlice.map(m => {
        if (m.type === "recall") return `[系统提示：${m.text}（撤回内容为：“${m.originalText || ""}”，群成员均看到了撤回）]`;
        if (m.type === "join" || m.type === "system" || m.type === "narration") return `[系统提示：${m.text}]`;
        const quotePrefix = (m.quote && m.quote.sender) ? `（引用回复 @${m.quote.sender}：“${m.quote.text}”）` : "";
        return `${m.sender}${quotePrefix}：${m.text}`;
      }).join("\n");
      const relCtx = getRelationshipAndFamiliarityContext();
      const themeInfo = getGroupThemePromptBlock(hasRecentUserMsg, state.groupLockedTheme, state.groupLockedCustomText);
      const castDirective = buildDiverseGroupCastDirective(state.groupLockedTheme, mentionedList);

            const prompt = `《太微宫茶话群聊》最近记忆上下文：\n${hist || "（暂无对话）"}\n\n${themeInfo.block}\n${themeInfo.isIfMode ? "" : relCtx}${typeof castDirective !== "undefined" ? castDirective : ""}${targetDirective}\n请紧接上面的对话与当前主题【${themeInfo.name}】自然热聊起来！\n- 每条消息语句完整自然、长短适中（约 10~35 字，不要写死板长篇大论，也绝不要写话说到一半被打断的半截话；某人话多时可自然分段连发两三条）；\n- 艾特人时在名字后加空格（如 "@${state.userName} "）；\n- 中途可穿插 1 条 {"type": "join", "text": "某角色 + 特色动作神态 + 进入了聊天室"} 进群提示与 1 条 {"type": "narration", "text": "..."} 现场旁白，可随机给 1 条消息设 "recall": true。严禁代替 ${state.userName} 发言！\n输出 ${msgCount} 项 JSON 数组（普通发言格式为 {"sender": "姓名", "text": "完整自然的群聊消息", "quote": {"sender": "被引用人姓名（可选）", "text": "被引用原话（可选）"}, "recall": false}）：`;


      const resp = await callAI(prompt, "太微群聊回复");
      state.chatroomTyping = false;
      renderChatroom();

      const cleanJsonBlock = String(resp || "").replace(/```json|```/gi, "").trim();
      const m = cleanJsonBlock.match(/\[\s*{[\s\S]*}\s*\]/);
      if (m) {
        let groupArr = [];
        try {
          groupArr = JSON.parse(m[0]);
        } catch (err) {
          try {
            const fixedStr = m[0].replace(/\r?\n/g, " ");
            groupArr = JSON.parse(fixedStr);
          } catch (err2) {
            const objList = m[0].match(/{(?:[^{}]|{[^{}]*})*}/g) || [];
            groupArr = objList.map(rawObj => {
              const senderM = rawObj.match(/"sender"\s*:\s*"([^"]*)"/);
              const typeM = rawObj.match(/"type"\s*:\s*"([^"]*)"/);
              const textM = rawObj.match(/"text"\s*:\s*"(.*?)"(?=\s*,\s*"(?:quote|recall|sender|type)"|\s*})/);
              const recallM = rawObj.match(/"recall"\s*:\s*(true|false)/);
              let quoteObj = null;
              const quoteBlockM = rawObj.match(/"quote"\s*:\s*{\s*"sender"\s*:\s*"([^"]*)"\s*,\s*"text"\s*:\s*"([^"]*)"\s*}/);
              if (quoteBlockM && quoteBlockM[1] && quoteBlockM[2]) {
                quoteObj = { sender: quoteBlockM[1], text: quoteBlockM[2] };
              }
              return {
                sender: senderM ? senderM[1] : "",
                type: typeM ? typeM[1] : "",
                text: textM ? textM[1] : "",
                quote: quoteObj,
                recall: recallM ? recallM[1] === "true" : false
              };
            }).filter(x => x.text);
          }
        }
        if (groupArr.length) await appendChatMessagesWithDelay(groupArr);
      }
    } catch (e) {}
    finally {
      state.chatroomTyping = false;
      renderChatroom();
      if (waitBtn) waitBtn.disabled = false;
    }
  }

  async function executeGroupChatTopicRefresh() {
    const targetThemeKey = config.groupChatTheme || "story_sync";
    const targetCustomTxt = (config.groupChatCustomThemeText || "").trim();
    state.groupLockedTheme = targetThemeKey;
    state.groupLockedCustomText = targetCustomTxt;
    const themeInfo = getGroupThemePromptBlock(false, targetThemeKey, targetCustomTxt);
    if (!state.groupHistories || typeof state.groupHistories !== "object") state.groupHistories = {};
    state.groupHistories[targetThemeKey] = [{ type: "system", text: `当前聊天主题为：【${themeInfo.name}】` }];
    state.groupMessages = state.groupHistories[targetThemeKey];
    state.chatQuoteTarget = null;
    state.chatroomTyping = true;
    saveCurrentChatSessionData(false);
    renderChatroom();
    try {
      const msgCount = 11;
      const relCtx = getRelationshipAndFamiliarityContext();
      const castDirective = buildDiverseGroupCastDirective(targetThemeKey, []);
      const prompt = `这里是《太微宫茶话群聊》。\n${themeInfo.block}\n${themeInfo.isIfMode ? "" : relCtx}${castDirective}\n请根据当前主题【${themeInfo.name}】的氛围，让上方锁定的几位核心人物用【2~15字微信短句】开启话题（必须有一人连发2~3条短句、以及话说到一半被别人插话截断再继续发的真实群聊感）！\n总共生成 ${msgCount} 项 JSON 数组（普通发言格式：{"sender": "姓名", "text": "微信短句2至15字", "recall": false}）：`;
      const resp = await callAI(prompt, `太微群聊·${themeInfo.name}`);
      state.chatroomTyping = false;
      renderChatroom();
      const m = String(resp).match(/\[[\s\S]*\]/);
      if (m) await appendChatMessagesWithDelay(JSON.parse(m[0]));
    } catch (e) {}
    finally {
      state.chatroomTyping = false;
      renderChatroom();
    }
  }


  targetDoc.getElementById("twCancelThemeSwitchBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    targetDoc.getElementById("twThemeSwitchConfirmModal")?.classList.remove("show");
    if (state.groupLockedTheme) {
      config.groupChatTheme = state.groupLockedTheme;
      config.groupChatCustomThemeText = state.groupLockedCustomText || "";
      saveConfig();
      updateGroupThemeUI();
      renderChatroom();
    }
  });

  targetDoc.getElementById("twConfirmThemeSwitchBtn")?.addEventListener("click", async (e) => {
    e.preventDefault();
    e.stopPropagation();
    targetDoc.getElementById("twThemeSwitchConfirmModal")?.classList.remove("show");
    await executeGroupChatTopicRefresh();
  });

  targetDoc.getElementById("twChatroomSendBtn").addEventListener("click", () => {
    const inp = targetDoc.getElementById("twChatroomInput"), v = inp.value.trim(); if (!v) return;
    inp.value = ""; appendChatroomUserMessageOnly(v);
  });
  targetDoc.getElementById("twChatroomWaitAiBtn")?.addEventListener("click", triggerChatroomAiReply);
  targetDoc.getElementById("twChatroomInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); targetDoc.getElementById("twChatroomSendBtn").click(); }
  });
  targetDoc.getElementById("twClearChatroomBtn").addEventListener("click", () => {
    const curKey = config.groupChatTheme || "story_sync";
    const curThemeName = getThemeDisplayNameByKey(curKey, config.groupChatCustomThemeText);
    if (!state.groupHistories || typeof state.groupHistories !== "object") state.groupHistories = {};
    state.groupHistories[curKey] = [];
    state.groupMessages = state.groupHistories[curKey];
    state.chatQuoteTarget = null;
    saveCurrentChatSessionData(false);
    renderChatroom();
    showModuleSuccessToast(`已清空【${curThemeName}】对话框消息`);
  });

  // ====== 朋友圈列表点击交互（点赞局部无感更新不闪烁、删除、点名回复某位 NPC、直接评论主动态） ======
  targetDoc.getElementById("twForumList").addEventListener("click", (e) => {
    const actEl = e.target.closest("[data-act]");
    if (!actEl) return;
    e.stopPropagation();
    const act = actEl.dataset.act, id = Number(actEl.dataset.id), post = state.posts.find(p => p.id === id);
    if (!post) return;
    const uName = state.userName || detectCurrentUserName();

    if (act === "del-post") {
      state.posts = state.posts.filter(p => p.id !== id);
      delete state.replyTargets[id];
      saveCurrentChatSessionData(false);
      renderForum(targetDoc.getElementById("twSearch").value);
      return;
    }
    if (act === "del-cmt") {
      const cidx = Number(actEl.dataset.cidx);
      if (Array.isArray(post.comments) && cidx >= 0 && cidx < post.comments.length) {
        post.comments.splice(cidx, 1);
        saveCurrentChatSessionData(false);
        renderForum(targetDoc.getElementById("twSearch").value);
      }
      return;
    }
    // ✅ 点赞零闪烁：仅局部修改按钮与点赞名单 DOM，绝不重绘整个列表！
    if (act === "like") {
      post.liked = !post.liked;
      if (!Array.isArray(post.likesUsers)) post.likesUsers = [];
      if (post.liked) {
        if (!post.likesUsers.includes(uName)) post.likesUsers.unshift(uName);
        post.likes = (post.likes || 0) + 1;
      } else {
        post.likesUsers = post.likesUsers.filter(x => x !== uName);
        post.likes = Math.max(0, (post.likes || 1) - 1);
      }
      saveCurrentChatSessionData(false);
      const likeBtnEl = targetDoc.getElementById(`tw-like-btn-${post.id}`);
      const likeBarEl = targetDoc.getElementById(`tw-like-bar-${post.id}`);
      if (likeBtnEl) {
        likeBtnEl.classList.toggle("liked", post.liked);
        likeBtnEl.textContent = `♥ 赞(${post.likes || 0})`;
      }
      if (likeBarEl) {
        const likesNames = post.likesUsers.length ? post.likesUsers.join("、") : `已有 ${post.likes || 0} 人赞过`;
        likeBarEl.textContent = `♥ ${likesNames}`;
      }
      return;
    } else if (act === "set-target") {
      state.replyTargets[id] = actEl.dataset.npc || "";
      renderForum(targetDoc.getElementById("twSearch").value);
      targetDoc.getElementById(`tw-cin-${id}`)?.focus();
    } else if (act === "clear-target") {
      delete state.replyTargets[id];
      renderForum(targetDoc.getElementById("twSearch").value);
      targetDoc.getElementById(`tw-cin-${id}`)?.focus();
    } else if (act === "reply") {
      const inp = targetDoc.getElementById(`tw-cin-${id}`), val = inp ? inp.value.trim() : "";
      if (!val) return;
      const tNpc = state.replyTargets[id] || "";
      post.comments.push({
        isSelfUser: true,
        user: uName,
        replyTo: tNpc,
        text: enforceAddressingRules(val)
      });
      delete state.replyTargets[id];
      saveCurrentChatSessionData(false);
      renderForum(targetDoc.getElementById("twSearch").value);
      triggerNpcCommentReply(post, val, tNpc, false);
    }
  });

  // ====== User 发布新朋友圈动态（发布后自动唤起熟人点赞与回复，并推送通知） ======
  // ====== 全局托管：1. 展开/收起发朋友圈面板(含状态灯同步) + 2. 收起键 + 3. 点击发布 ======
  function syncMomentPubBtnState(isOpen) {
    const pubBtns = rootEl.querySelectorAll("#twTogglePublishBtn, #twOpenPublishMomentBtn, #twBtnOpenMomentPub, [data-act='open-pub']");
    pubBtns.forEach(b => {
      b.classList.toggle("active", isOpen);
      b.classList.toggle("on", isOpen);
      if (!isOpen) b.blur();
    });
    rootEl.querySelectorAll("#tw-page-forum button").forEach(b => {
      if (/发朋友圈|发留影|写留影/.test(b.textContent) && b.id !== "twSendPost") {
        b.classList.toggle("active", isOpen);
        b.classList.toggle("on", isOpen);
        if (!isOpen) b.blur();
      }
    });
  }

  rootEl.addEventListener("click", (e) => {
    const clickedBtn = e.target.closest("#tw-page-forum button");

    // ① 点击面板内的「收起 / 取消 / ✕」按钮：立即关闭面板并熄灭顶部按钮高亮
    const closePubBtn = e.target.closest("#twClosePublishBtn, #twClosePublishMomentBtn, #twCancelPublishBtn, [data-act='close-pub']");
    if (closePubBtn || (clickedBtn && /收起|取消|关闭|✕/.test(clickedBtn.textContent) && clickedBtn.closest("#twPublishMomentBox"))) {
      e.preventDefault();
      e.stopPropagation();
      const pubBox = targetDoc.getElementById("twPublishMomentBox");
      if (pubBox) pubBox.style.display = "none";
      syncMomentPubBtnState(false);
      return;
    }

    // ② 点击顶部「发朋友圈 / 留影」按钮：切换展开/收起，并同步点亮或熄灭按钮
    const togglePubBtn = e.target.closest("#twTogglePublishBtn, #twOpenPublishMomentBtn, #twBtnOpenMomentPub, [data-act='open-pub']");
    if (togglePubBtn || (clickedBtn && /发朋友圈|发留影|留影|发布动态/.test(clickedBtn.textContent) && clickedBtn.id !== "twSendPost" && !clickedBtn.closest("#twPublishMomentBox"))) {
      e.preventDefault();
      e.stopPropagation();
      const pubBox = targetDoc.getElementById("twPublishMomentBox");
      if (pubBox) {
        const isHidden = pubBox.style.display === "none" || getComputedStyle(pubBox).display === "none";
        pubBox.style.display = isHidden ? "block" : "none";
        syncMomentPubBtnState(isHidden);
        if (isHidden) targetDoc.getElementById("twNewBody")?.focus();
      }
      return;
    }

      // ③ 点击面板内的「发布（#twSendPost）」按钮：提交朋友圈、收起面板并熄灭顶部按钮高亮
    const sendBtn = e.target.closest("#twSendPost");
    if (!sendBtn) return;
    e.preventDefault();
    e.stopPropagation();

    const bEl = targetDoc.getElementById("twNewBody");
    const imgEl = targetDoc.getElementById("twNewImgDesc");
    const bodyVal = bEl ? bEl.value.trim() : "";
    const imgVal = imgEl ? imgEl.value.trim() : "";
    if (!bodyVal && !imgVal) {
      showModuleSuccessToast("请写下朋友圈文字或留影画面描述");
      return;
    }

    const uName = state.userName || detectCurrentUserName();

    // 精准推断女主当前发朋友圈的真实位置（防串线、防误抓对话中提及的他处地名）
    const detectUserAutoLocation = () => {
      const { lastSceneEnding } = getFullStoryContext();
      const uId = String(state.userIdentity || "");
      const { isWifeRoute, isDancerRoute, isFolkGirlRoute } = detectActiveStoryBranchAndWorldbook();
      const curStateLoc = (state.location && state.location !== "未同步") ? enforceAddressingRules(state.location.trim()) : "";

      // 清理掉可能残留的后台注入标签，只看最新一轮结尾 350 字的纯正剧场景
      const cleanEnding = String(lastSceneEnding || "")
        .replace(/<taiwei_world_context>[\s\S]*?<\/taiwei_world_context>/gi, "")
        .slice(-380);

      // 1. 如果最新一轮结尾萧承稷也在场（两人同处一室），且状态栏 <地点> 有明确值，直接100%优先使用状态栏 <地点>！
      const xiaoInScene = /(萧承稷|萧四郎|萧四爷|圣人|陛下|他)/.test(cleanEnding);
      const userInScene = cleanEnding.includes(uName) || cleanEnding.includes("你");
      if (curStateLoc && xiaoInScene && userInScene) {
        return curStateLoc;
      }

      // 2. 若两人不在一处（分处异地），仅从描写女主“所在/身处/回到/留在”的句子里提取地名，排除对话引号里的地名
      const noQuoteEnding = cleanEnding.replace(/“[^”]*”|「[^」]*」/g, "");
      const placeReg = /(浮玉山庄|延寿坊|大理寺北狱|诏狱|骊山行宫|华清宫|立政殿|芳林殿|承香殿|玉照宫|淑景殿|凝华殿|听竹轩|流霞阁|揽月阁|翠微居|秋水居|落星阁|甘露殿|延英殿|紫宸殿|宣政殿|蓬莱殿|清思殿|太液池|御花园|北苑|掖庭局|暴室|尚食局|尚衣局|尚药局|听雨楼|平康坊|醉仙楼|胡月酒肆|百味斋|济世堂|兰亭书局|曲江池|大慈恩寺|西市|东市|忘机观)/g;
      const userLines = noQuoteEnding.split(/[。！？\n]/).filter(s => s.includes(uName) || s.includes("你"));
      const matches = userLines.join("。").match(placeReg);

      if (matches && matches.length) {
        const p = matches[matches.length - 1];
        if (p === "浮玉山庄" || p === "延寿坊") return "延寿坊·浮玉山庄";
        if (p === "大理寺北狱" || p === "诏狱") return "大理寺·北狱诏狱";
        if (p === "听雨楼") return "平康坊·听雨楼";
        if (/(殿|宫|轩|阁|居|局|池|苑|暴室|御花园)/.test(p)) return p.includes("行宫") || p.includes("华清") ? `骊山·${p}` : `太微宫·${p}`;
        return `长安·${p}`;
      }

      // 3. 若状态栏本身已有准确地点，直接使用状态栏地点
      if (curStateLoc) return curStateLoc;

      // 4. 终极兜底：按当前分线与身份匹配常驻居所
      if (isWifeRoute) return "延寿坊·浮玉山庄";
      if (isDancerRoute) return "平康坊·听雨楼";
      if (isFolkGirlRoute) return "长安·自家小院";
      if (uId.includes("北狱") || uId.includes("诏狱") || uId.includes("死囚")) return "大理寺·北狱";
      if (uId.includes("掖庭")) return "太微宫·掖庭局";
      if (uId.includes("芳林") || /(妃|嫔|昭仪|修仪|婕妤|美人|才人|宝林|选侍)/.test(uId)) return "太微宫·芳林殿";
      return "太微宫·甘露殿";
    };


    const np = {
      id: Date.now(),
      isSelfUser: true,
      author: uName,
      location: detectUserAutoLocation(),
      time: state.time !== "未同步" ? state.time : "刚刚",
      content: enforceAddressingRules(bodyVal || "分享了一幅留影画卷"),
      imageDesc: imgVal ? enforceAddressingRules(imgVal) : "",
      likesUsers: [uName],
      likes: 1,
      liked: true,
      comments: []
    };

    if (!Array.isArray(state.posts)) state.posts = [];
    state.posts.unshift(np);
    if (bEl) bEl.value = "";
    if (imgEl) imgEl.value = "";

    const pubBox = targetDoc.getElementById("twPublishMomentBox");
    if (pubBox) pubBox.style.display = "none";
    syncMomentPubBtnState(false);

    saveCurrentChatSessionData(false);
    const searchEl = targetDoc.getElementById("twSearch");
    renderForum(searchEl ? searchEl.value : "");
    showModuleSuccessToast("✨ 朋友圈已发布，正唤起众人围观…");
    triggerNpcCommentReply(np, `${np.content}${np.imageDesc ? ` [附图：${np.imageDesc}]` : ""}`, "", true);
  });



  targetDoc.getElementById("twSearch").addEventListener("input", (e) => renderForum(e.target.value));

  targetDoc.getElementById("tw-page-actions").addEventListener("click", (e) => {
    const card = e.target.closest(".tw-act-card[data-plan-idx]");
    if (!card) return;
    const idx = Number(card.dataset.planIdx), plan = state.storyPlans[idx];
    if (plan) fillUserChatInput(plan.prompt || plan.desc || plan.title);
  });

  rootEl.querySelectorAll("#twTheaterChips .tw-chip").forEach(c => c.addEventListener("click", () => { targetDoc.getElementById("twTheaterPrompt").value = c.dataset.style; }));
  targetDoc.getElementById("twGenTheaterBtn").addEventListener("click", async () => {
    const btn = targetDoc.getElementById("twGenTheaterBtn"), out = targetDoc.getElementById("twTheaterResult"), st = targetDoc.getElementById("twTheaterPrompt").value.trim();
    btn.disabled = true;
    out.innerHTML = `<div class="tw-empty-hint">🖌️ 翰林院词臣正在为您铺展泥金画卷撰写小剧场……</div>`;
    try {
      const { lastSceneEnding } = getFullStoryContext();
      const userPersona = getUserPersonaContext();
      const resp = await callAI(`为大景圣上萧承稷与 ${state.userName} 写一篇 500 字左右、分 3~4 个自然段的古风番外小剧场。\n当前好感度：${state.affection}，阶段：${state.stage}。\n${state.userName}人设参考：${userPersona || "结合近期剧情"}\n当前剧情背景：${lastSceneEnding || "太微宫日常"}。\n主题：${st || "紧接当前剧情的私下互动与护短"}。\n要求：第一行可写一个简短四至八字古风剧场名（用《》包裹），随后分段写正文；直接自然称呼 ${state.userName}，萧承稷必自称“朕”或“我”（严禁自称“孤”）。`, "番外小剧场生成");
      let cleaned = cleanPureText(resp);
      let extractedTitle = st || "太微宫 · 浮生秘戏";
      const titleMatch = cleaned.match(/^《([^》]{2,18})》\s*\n+/);
      if (titleMatch) {
        extractedTitle = titleMatch[1].trim();
        cleaned = cleaned.replace(/^《[^》]{2,18}》\s*\n+/, "").trim();
      }
      state.theaterTitle = extractedTitle;
      state.theaterText = cleaned;
      renderTheaterFancyView();
      addAppBadgeCount("theater", 1);
      saveCurrentChatSessionData(false);
      showModuleSuccessToast("画卷小剧场生成完毕 (+1)");
    } catch (e) {
      out.innerHTML = `<div class="tw-empty-hint">生成失败：${e.message}</div>`;
    }
    btn.disabled = false;
  });

  targetDoc.getElementById("twClearTheaterBtn")?.addEventListener("click", () => {
    state.theaterText = "";
    state.theaterTitle = "";
    saveCurrentChatSessionData(false);
    renderTheaterFancyView();
    showModuleSuccessToast("已清空小剧场画卷");
  });

  targetDoc.getElementById("twInsertTheaterBtn").addEventListener("click", () => { if (state.theaterText) fillUserChatInput(state.theaterText); });

  try {
    const evOn = typeof eventOn === "function" ? eventOn : (targetWin.eventOn || window.TavernHelper?.eventOn);
    const tEvents = targetWin.tavern_events || window.tavern_events;
    if (typeof evOn === "function" && tEvents) {
      if (tEvents.MESSAGE_RECEIVED) evOn(tEvents.MESSAGE_RECEIVED, () => setTimeout(() => syncFromWorldbookAndChat(true), 900));
            if (tEvents.CHAT_CHANGED) evOn(tEvents.CHAT_CHANGED, () => setTimeout(() => {
        loadGlobalConfig();
        syncSettingsUI();
        const curCid = getCurrentChatFileId();
        if (curCid !== "default_chat") {
          state.boundChatId = curCid;
          const nextKey = getActiveVaultKey();
          const nextData = readFromTavernBackend(nextKey);
          explicitClearCurrentArchive();
          if (nextData && hasSubstantialData(nextData)) {
            applyParsedPayloadToState(nextData);
          }
          syncFromWorldbookAndChat(false);
          syncSettingsUI();
          renderAll();
        }
      }, 300));


      if (tEvents.MESSAGE_DELETED) evOn(tEvents.MESSAGE_DELETED, () => setTimeout(() => {
        pruneDeletedRoundsAndRestoreSnapshot();
        syncFromWorldbookAndChat(false);
      }, 250));
      if (tEvents.MESSAGE_EDITED) evOn(tEvents.MESSAGE_EDITED, () => setTimeout(() => {
        syncFromWorldbookAndChat(false);
      }, 250));
      if (tEvents.MESSAGE_SWIPED) evOn(tEvents.MESSAGE_SWIPED, () => setTimeout(() => {
        pruneDeletedRoundsAndRestoreSnapshot();
        syncFromWorldbookAndChat(true);
      }, 500));
    }
  } catch (e) {}

  const initSavedApp = config.lastOpenApp || "home";
  const initSavedTab = config.lastActiveChatTab || "dm";
  loadChatSessionData(false);
  syncFromWorldbookAndChat(false);
  openAppPage(initSavedApp);
  if (initSavedApp === "chat") {
    state.activeChatTab = initSavedTab;
    rootEl.querySelectorAll("button[data-chattab]").forEach(b => b.classList.toggle("active", b.dataset.chattab === initSavedTab));
    targetDoc.getElementById("tw-chat-pane-dm")?.classList.toggle("active", initSavedTab === "dm");
    targetDoc.getElementById("tw-chat-pane-chatroom")?.classList.toggle("active", initSavedTab === "chatroom");
  }
  syncFabVisibilityWithModal();
  setTimeout(() => {
    if (!hasSubstantialData(state)) {
      if (loadChatSessionData(false)) renderAll();
    }
  }, 450);
  setTimeout(() => {
    if (!hasSubstantialData(state)) {
      if (loadChatSessionData(false)) renderAll();
    }
  }, 1200);
// ============================================================================
  // 【共听丝竹 · 与萧承稷一起听歌】v7 纯网易云 + 随存档持久化(防切出/重启重置)
  // ============================================================================
  (function initTaiweiMusicModule() {
    const QJ_NCM = "https://163api.qijieya.cn";
    const QJ_NEW = "https://musicapi.qijieya.cn/meting/";
    const QJ_OLD = "https://api.qijieya.cn/meting/";
    const INJA_M = "https://api.injahow.cn/meting/";
    const LIII_M = "https://met.liiiu.cn/meting/api";
    const TH_API = "https://music-dl.sayqz.com/api/";
    const VK_V2 = "https://api.vkeys.cn/v2/music";
    const LY_V2 = "https://luoyue-api-cf.vincentzyu233.cn/v2/music";
    const LZ_WY = "https://www.hhlqilongzhu.cn/api/dg_wyymusic.php";
    const GD_API = "https://music-api.gdstudio.xyz/api.php";
    const LRC_API = "https://lrclib.net/api/search";

    const ARCHIVE_KEY_PRE = "tw_palace_music_archive_v39_";
    const PL_KEY = "tw_palace_music_playlist_v39";
    const CHAT_PRE = "tw_palace_music_chat_v39_";
    const DEF_COV = SPECIAL_NPC_AVATARS["萧承稷"] || DEFAULT_THEME_WALLPAPER_URL;

    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const fmt = (sec) => { const s = Math.max(0, Math.floor(+sec || 0)); return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };

    async function fJson(u, ms = 5400) {
      const c = typeof AbortController !== "undefined" ? new AbortController() : null;
      const t = c ? setTimeout(() => c.abort(), ms) : null;
      try { const r = await fetch(u, c ? { signal: c.signal } : undefined); if (!r.ok) throw new Error(r.status); return await r.json(); }
      finally { if (t) clearTimeout(t); }
    }
    async function fText(u, ms = 4800) {
      const c = typeof AbortController !== "undefined" ? new AbortController() : null;
      const t = c ? setTimeout(() => c.abort(), ms) : null;
      try { const r = await fetch(u, c ? { signal: c.signal } : undefined); if (!r.ok) throw new Error(r.status); return await r.text(); }
      finally { if (t) clearTimeout(t); }
    }

    let saveMusicBeforeUnload = () => {};
    function stopMusic() {
      try {
        saveMusicBeforeUnload();
        if (targetWin.__twMusicTick) { clearInterval(targetWin.__twMusicTick); targetWin.__twMusicTick = null; }
        if (targetWin.__twMusicAudio) { targetWin.__twMusicAudio.pause(); targetWin.__twMusicAudio.src = ""; targetWin.__twMusicAudio = null; }
        const fb = targetDoc.getElementById("twFabBall");
        fb?.classList.remove("tw-fab-playing");
        fb?.querySelectorAll(".tw-fab-music-disc,.tw-fab-music-note,.tw-fab-music-pill").forEach(el => el.remove());
      } catch (e) {}
    }
    stopMusic();
    if (sandboxWin !== targetWin) {
      sandboxWin.addEventListener("unload", stopMusic);
      sandboxWin.addEventListener("pagehide", stopMusic);
    }

    // 1. 替换五子棋入口 -> 共听丝竹
    const gIdx = PHONE_APPS_META.findIndex(a => a.id === "gomoku" || a.id === "music");
    const mMeta = { id: "music", title: "共听丝竹", sub: "一起听歌", color: "linear-gradient(145deg,#2d5248,#162b25)", svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff6e0" stroke-width="1.8"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>` };
    if (gIdx >= 0) PHONE_APPS_META[gIdx] = mMeta; else PHONE_APPS_META.splice(PHONE_APPS_META.length - 1, 0, mMeta);

    // 2. 注入样式
    targetDoc.getElementById("tw-music-style")?.remove();
    const mStyle = targetDoc.createElement("style");
    mStyle.id = "tw-music-style";
    mStyle.textContent = `
      @keyframes twDiscSpin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
      @keyframes twWaveB{0%,100%{height:4px}50%{height:14px}}
      .tw-fab-music-disc{display:none;position:absolute;inset:5px;border-radius:50%;z-index:4;padding:3px;background:radial-gradient(circle,#2e231a,#120e0b);border:1.5px solid #ffe8a3;box-shadow:0 0 14px rgba(245,214,123,.85);pointer-events:none;animation:twDiscSpin 6s linear infinite}
      .tw-fab-music-disc img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}
      .tw-fab-music-disc::after{content:"";position:absolute;top:50%;left:50%;width:8px;height:8px;transform:translate(-50%,-50%);border-radius:50%;background:#1c1612;border:1.5px solid #ffe8a3}
      .tw-fab-music-note{position:absolute;right:0;bottom:0;z-index:5;width:14px;height:14px;border-radius:3px;background:linear-gradient(135deg,#b33931,#7d221c);color:#fff2c6;border:1px solid #f5d67b;font-family:"Zhi Mang Xing",cursive,serif;font-size:9px;font-weight:normal;line-height:1;display:none;align-items:center;justify-content:center;pointer-events:none;box-shadow:0 0 8px rgba(179,57,49,.75)}

      .tw-fab-ball.tw-fab-playing .tw-fab-music-disc{display:block}
      .tw-fab-ball.tw-fab-playing .tw-fab-music-note{display:flex}
      .tw-home-mini-player{display:none;align-items:center;gap:8px;padding:7px 10px;margin-bottom:10px;background:rgba(251,246,234,.88);backdrop-filter:blur(10px);border:1.5px solid var(--border-outer);border-radius:13px;box-shadow:0 4px 12px rgba(0,0,0,.14);cursor:pointer}
      #tw-floating-root[data-theme="obsidian"] .tw-home-mini-player{background:rgba(40,35,30,.88)}
      .tw-home-mini-player.active{display:flex}
      .tw-mp-cover-sm{width:34px;height:34px;border-radius:50%;object-fit:cover;border:1.5px solid var(--gold);flex-shrink:0;animation:twDiscSpin 12s linear infinite;animation-play-state:paused}
      .tw-mp-cover-sm.playing{animation-play-state:running}
      .tw-mp-meta{flex:1;min-width:0}
      .tw-mp-title{font-size:11.5px;font-weight:bold;color:var(--accent-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .tw-mp-sub{font-size:10px;color:var(--text-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .tw-mp-ctrl{height:24px;padding:0 8px;border-radius:12px;border:1px solid var(--border-outer);background:var(--accent);color:#fff8eb;font-size:10.5px;font-family:inherit;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0}
      .tw-music-together-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:linear-gradient(135deg,rgba(133,41,34,.12),rgba(184,138,62,.14));border:1px solid var(--border-outer);border-radius:10px;margin-bottom:8px}
      .tw-music-avatars{display:flex;align-items:center;gap:6px}
      .tw-music-wave{display:flex;align-items:center;gap:2px;height:16px;padding:0 3px}
      .tw-music-wave i{display:block;width:2.5px;height:5px;border-radius:2px;background:var(--accent)}
      .tw-music-wave.playing i:nth-child(1){animation:twWaveB .7s infinite ease-in-out}
      .tw-music-wave.playing i:nth-child(2){animation:twWaveB .55s .15s infinite ease-in-out}
      .tw-music-wave.playing i:nth-child(3){animation:twWaveB .8s .3s infinite ease-in-out}
      .tw-music-player-card{background:var(--bg-card);border:1.5px solid var(--border-outer);border-radius:12px;padding:10px 11px;margin-bottom:8px}
      .tw-music-top-row{display:flex;align-items:center;gap:10px;margin-bottom:7px}
      .tw-music-disc-wrap{position:relative;width:54px;height:54px;flex-shrink:0;border-radius:50%;padding:4px;background:radial-gradient(circle,#33271e,#17120e);border:1.5px solid var(--gold)}
      .tw-music-disc-img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;animation:twDiscSpin 14s linear infinite;animation-play-state:paused}
      .tw-music-disc-img.playing{animation-play-state:running}
      .tw-music-disc-hole{position:absolute;top:50%;left:50%;width:10px;height:10px;transform:translate(-50%,-50%);border-radius:50%;background:var(--bg-paper);border:1.5px solid var(--gold)}
      .tw-music-info{flex:1;min-width:0}
      .tw-music-song-name{font-size:13.5px;font-weight:bold;color:var(--accent-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .tw-music-song-artist{font-size:11px;color:var(--text-sub);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .tw-music-progress-row{display:flex;align-items:center;gap:6px;margin-bottom:6px;font-size:10px;color:var(--text-sub);font-variant-numeric:tabular-nums}
      .tw-music-progress-row input[type="range"]{flex:1;accent-color:var(--accent);height:4px;cursor:pointer}
      .tw-music-ctrl-row{display:flex;align-items:center;justify-content:space-between;gap:4px}
      .tw-music-btn{padding:4px 7px;border-radius:14px;border:1px solid var(--border-soft);background:var(--bg-sub);color:var(--text-main);font-size:10.5px;cursor:pointer;font-family:inherit;white-space:nowrap}
      .tw-music-btn.primary{background:var(--accent);color:#fff8eb;border-color:var(--border-outer);font-weight:bold;padding:4px 12px}
      .tw-music-btn.fav-on{color:#9e241e;border-color:#9e241e;background:rgba(158,36,30,.09);font-weight:bold}
      .tw-music-lrc-box{margin-top:7px;padding:6px 8px;background:var(--bg-sub);border:1px dashed var(--border-soft);border-radius:8px;text-align:center;min-height:56px;display:flex;flex-direction:column;justify-content:center;gap:2px}
      .tw-lrc-line{font-size:10.5px;color:var(--text-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.75}
      .tw-lrc-line.current{font-size:12px;font-weight:bold;color:var(--accent-strong);opacity:1}
      .tw-music-subtabs{display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;margin-bottom:7px}
      .tw-music-pane{display:none}
      .tw-music-pane.active{display:block}
      .tw-music-chat-box{height:210px;overflow-y:auto;background:var(--bg-sub);border:1px solid var(--border-soft);border-radius:8px;padding:8px 9px;margin-bottom:6px;display:flex;flex-direction:column;gap:7px}
      .tw-music-result-list{max-height:240px;overflow-y:auto;display:flex;flex-direction:column;gap:6px}
      .tw-music-row{display:flex;align-items:center;justify-content:space-between;gap:7px;padding:7px 9px;background:var(--bg-sub);border:1px solid var(--border-soft);border-radius:8px;cursor:pointer}
      .tw-music-row:hover,.tw-music-row.playing-now{border-color:var(--accent)}
      .tw-music-row.playing-now{background:rgba(133,41,34,.1)}
      .tw-music-row-info{flex:1;min-width:0}
      .tw-music-row-title{font-size:12px;font-weight:bold;color:var(--accent-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .tw-music-row-sub{font-size:10.5px;color:var(--text-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    `;
    targetDoc.head.appendChild(mStyle);

    // 3. 悬浮球挂载旋转唱片与朱砂「乐」字角标
    const fabEl = targetDoc.getElementById("twFabBall");
    if (fabEl) {
      const dL = targetDoc.createElement("span");
      dL.className = "tw-fab-music-disc";
      dL.innerHTML = `<img id="twFabMusicCover" src="${DEF_COV}" onerror="this.src='${DEF_COV}'">`;
      const nL = targetDoc.createElement("span");
      nL.className = "tw-fab-music-note"; nL.textContent = "乐";
      fabEl.append(dL, nL);
    }

    // 4. 桌面迷你播放条（仅播放中显示，暂停立即隐藏）
    const homePage = targetDoc.getElementById("tw-page-home"), appGrid = targetDoc.getElementById("twPhoneAppGrid");
    if (homePage && appGrid && !targetDoc.getElementById("twHomeMiniPlayer")) {
      const bar = targetDoc.createElement("div");
      bar.id = "twHomeMiniPlayer"; bar.className = "tw-home-mini-player";
      bar.innerHTML = `<img id="twHomeMiniCover" class="tw-mp-cover-sm" src="${DEF_COV}" onerror="this.src='${DEF_COV}'"><div class="tw-mp-meta"><div class="tw-mp-title" id="twHomeMiniTitle">共听丝竹</div><div class="tw-mp-sub" id="twHomeMiniSub">点击返回一起听歌</div></div><button type="button" class="tw-mp-ctrl" id="twHomeMiniPlayBtn">暂停</button><button type="button" class="tw-mp-ctrl" id="twHomeMiniNextBtn" style="background:var(--bg-sub);color:var(--accent-strong);">下曲</button>`;
      homePage.insertBefore(bar, appGrid);
    }

    // 5. 替换五子棋页为「共听丝竹」页
    const pageEl = targetDoc.getElementById("tw-page-gomoku") || targetDoc.getElementById("tw-page-music");
    if (pageEl) {
      pageEl.id = "tw-page-music";
      pageEl.innerHTML = `
        <div class="tw-music-together-bar">
          <div class="tw-music-avatars"><div id="twMusicUserAva"></div><div class="tw-music-wave" id="twMusicWave"><i></i><i></i><i></i></div><div id="twMusicXiaoAva"></div></div>
          <div style="flex:1;min-width:0;"><div style="font-size:11.5px;font-weight:bold;color:var(--accent-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" id="twMusicTogetherStatus">与萧承稷同频待曲</div><div style="font-size:10px;color:var(--text-sub);" id="twMusicListenTimeTxt">累计伴听 00:00 · 支持后台听歌</div></div>
          <button type="button" class="tw-toggle-btn on" id="twMusicAutoReactBtn">切歌感言:开</button>
        </div>
        <div class="tw-music-player-card">
          <div class="tw-music-top-row">
            <div class="tw-music-disc-wrap"><img id="twMusicDiscCover" class="tw-music-disc-img" src="${DEF_COV}" onerror="this.src='${DEF_COV}'"><div class="tw-music-disc-hole"></div></div>
            <div class="tw-music-info"><div class="tw-music-song-name" id="twMusicNowTitle">暂未播放曲目</div><div class="tw-music-song-artist" id="twMusicNowArtist">可到「搜歌点曲」搜网易云歌曲，或请圣上为你点一首</div></div>
            <button type="button" class="tw-music-btn" id="twMusicFavBtn">收藏</button>
          </div>
          <div class="tw-music-progress-row"><span id="twMusicCurTime">00:00</span><input type="range" id="twMusicSeekBar" min="0" max="100" value="0"><span id="twMusicDurTime">00:00</span></div>
          <div class="tw-music-ctrl-row">
            <button type="button" class="tw-music-btn" id="twMusicModeBtn">列表</button>
            <div style="display:flex;align-items:center;gap:5px;"><button type="button" class="tw-music-btn" id="twMusicPrevBtn">上曲</button><button type="button" class="tw-music-btn primary" id="twMusicPlayBtn">播放</button><button type="button" class="tw-music-btn" id="twMusicNextBtn">下曲</button></div>
            <button type="button" class="tw-music-btn" id="twMusicSendLrcBtn">聊这句</button>
          </div>
          <div class="tw-music-lrc-box" id="twMusicLrcBox"><div class="tw-lrc-line">—— 琴瑟在御，莫不静好 ——</div><div class="tw-lrc-line current">选一首歌，与萧承稷并肩共听</div><div class="tw-lrc-line"></div></div>
        </div>
        <div class="tw-music-subtabs">
          <button type="button" class="tw-game-tab-btn active" data-mtab="chat">边听边聊</button>
          <button type="button" class="tw-game-tab-btn" data-mtab="search">搜歌点曲</button>
          <button type="button" class="tw-game-tab-btn" data-mtab="list">共听歌单</button>
        </div>
        <div class="tw-music-pane active" id="tw-music-pane-chat">
          <div class="tw-box" style="padding:8px 9px;margin-bottom:0;">
            <div class="tw-sec-head" style="margin-bottom:5px;padding-bottom:4px;"><span style="font-size:11.5px;">与萧承稷同频耳语</span><div style="display:flex;gap:4px;flex-wrap:wrap;"><button type="button" class="tw-reply-npc-btn" id="twMusicXiaoPickBtn" style="background:var(--accent);color:#fff;">请圣上点歌</button><button type="button" class="tw-reply-npc-btn" id="twMusicToStoryBtn">转线下</button><button type="button" class="tw-reply-npc-btn" id="twMusicClearChatBtn">清空</button></div></div>
            <div class="tw-music-chat-box" id="twMusicChatBox"></div>
            <div style="display:flex;gap:5px;align-items:stretch;"><input class="tw-input" id="twMusicChatInput" style="margin-bottom:0;flex:1;" placeholder="边听歌边和萧承稷聊几句，点右侧按钮让圣上回应……"><button type="button" class="tw-refresh-forum-btn" id="twMusicChatSendBtn">发送</button><button type="button" class="tw-ai-wait-btn" id="twMusicChatAiBtn" title="让萧承稷回应"></button></div>
          </div>
        </div>
        <div class="tw-music-pane" id="tw-music-pane-search">
          <div class="tw-box" style="padding:9px 10px;margin-bottom:7px;">
            <div style="display:flex;gap:5px;margin-bottom:6px;">
              <input class="tw-input" id="twMusicSearchInput" style="margin-bottom:0;flex:1;padding:4px 8px;" placeholder="搜索网易云歌名/歌手，或贴网易云单曲/歌单链接…">
              <button type="button" class="tw-refresh-forum-btn" id="twMusicSearchBtn">搜网易云</button>
            </div>
            <div class="tw-chip-row tw-nowrap-scroll" id="twMusicQuickChips"><span class="tw-chip" data-mkw="牵丝戏">牵丝戏</span><span class="tw-chip" data-mkw="赤伶">赤伶</span><span class="tw-chip" data-mkw="大鱼">大鱼</span><span class="tw-chip" data-mkw="清明雨上">清明雨上</span><span class="tw-chip" data-mkw="庐州月">庐州月</span><span class="tw-chip" data-mkw="锦鲤抄">锦鲤抄</span><span class="tw-chip" data-mkw="广寒宫">广寒宫</span></div>
            <div class="tw-music-result-list" id="twMusicSearchResults"><div class="tw-empty-hint" style="padding:14px 8px;">输入歌名/歌手搜索网易云曲库，或直接粘贴网易云单曲/歌单链接导入。</div></div>
          </div>
          <div class="tw-box" style="padding:8px 10px;margin-bottom:0;">
            <div class="tw-sec-head" style="margin-bottom:5px;font-size:11.5px;"><span>本地音频导入</span></div>
            <div style="display:flex;gap:5px;align-items:center;"><label class="tw-reply-npc-btn" style="padding:4px 10px;cursor:pointer;background:var(--accent);color:#fff;font-weight:bold;">选择本地歌曲<input type="file" id="twMusicLocalFileInput" accept="audio/*" style="display:none;"></label><span class="tw-label">支持 MP3 / M4A / WAV / FLAC</span></div>
          </div>
        </div>
        <div class="tw-music-pane" id="tw-music-pane-list">
          <div class="tw-box" style="padding:9px 10px;margin-bottom:0;"><div class="tw-sec-head" style="margin-bottom:6px;"><span>与萧承稷的共听歌单</span><button type="button" class="tw-reply-npc-btn" id="twMusicClearListBtn">清空歌单</button></div><div class="tw-music-result-list" id="twMusicPlaylistBox" style="max-height:290px;"></div></div>
        </div>
      `;
    }

    // 6. 状态与按存档持久化（酒馆 chat 变量 + localStorage 双重保存）
    const music = {
      audio: new Audio(), boundChatId: getCurrentChatFileId(),
      playlist: [], searchResults: [], diag: "",
      currentTrack: null, activeRoute: "", playToken: 0,
      savedTime: 0, savedDuration: 0, wasPlaying: false,
      lyrics: [], lrcLoading: false, curLrcIdx: -1,
      chatList: [], isPlaying: false, isLoading: false, loadingMsg: "",
      isTyping: false, autoReact: true, playMode: "list",
      listenSec: 0, lastReactedKey: "", activeTab: "chat"
    };
    music.audio.preload = "auto";
    targetWin.__twMusicAudio = music.audio;

    function getArchiveKey(cidOverride = "") {
      const slot = config.customSaveSlot || "chat_bind";
      if (slot !== "chat_bind") return ARCHIVE_KEY_PRE + slot;
      const cid = cidOverride || music.boundChatId || getCurrentChatFileId();
      return ARCHIVE_KEY_PRE + cid;
    }

    function readArchiveRecord(cidOverride = "") {
      const ak = getArchiveKey(cidOverride);
      let best = null, bestAt = 0;
      const tryUse = (obj) => {
        if (!obj || typeof obj !== "object") return;
        const t = Number(obj.savedAt) || 1;
        if (t >= bestAt) { bestAt = t; best = obj; }
      };
      try {
        const th = targetWin.TavernHelper || window.TavernHelper;
        if (th && typeof th.getVariables === "function") {
          const cv = th.getVariables({ type: "chat" });
          if (cv && cv[ak]) tryUse(cv[ak]);
        }
      } catch (e) {}
      try {
        const st = targetWin.localStorage || localStorage;
        const r1 = st.getItem(ak), r2 = localStorage.getItem(ak);
        if (r1) tryUse(JSON.parse(r1));
        if (r2) tryUse(JSON.parse(r2));
      } catch (e) {}
      return best;
    }

    function parseLrc(raw) {
      if (!raw) return [];
      const text = String(raw).replace(/\\r\\n|\\n|\\r/g, "\n").replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/<\d+:\d+(?:\.\d+)?>/g, "").replace(/\(\d+,\d+(?:,\d+)?\)/g, "");
      const timed = [], plain = [];
      for (const ln of text.split(/\r?\n/)) {
        const tr = ln.trim(); if (!tr) continue;
        const ms = [...tr.matchAll(/\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g)];
        const body = tr.replace(/\[[^\]]+\]/g, "").trim(); if (!body) continue;
        if (ms.length) { for (const m of ms) timed.push({ time: (+m[1] || 0) * 60 + (+m[2] || 0) + (m[3] ? +m[3].padEnd(3, "0") / 1000 : 0), text: body }); }
        else if (!/^\[(ti|ar|al|by|offset):/i.test(tr)) plain.push(body);
      }
      if (timed.length) return timed.sort((a, b) => a.time - b.time);
      return plain.length >= 2 ? plain.map((p, i) => ({ time: i * 4.5, text: p })) : [];
    }

    function loadPersisted(cidOverride = "") {
      try {
        const cid = cidOverride || getCurrentChatFileId();
        if (cid && cid !== "default_chat") music.boundChatId = cid;
        const rec = readArchiveRecord(music.boundChatId);
        if (rec) {
          music.playlist = Array.isArray(rec.playlist) ? rec.playlist.filter(t => t && !t.isLocal && t.source === "netease") : [];
          music.currentTrack = (rec.currentTrack && rec.currentTrack.id) ? { ...rec.currentTrack } : null;
          music.activeRoute = rec.activeRoute || "";
          music.savedTime = Number(rec.savedTime) || 0;
          music.savedDuration = Number(rec.savedDuration) || 0;
          music.wasPlaying = Boolean(rec.wasPlaying);
          music.chatList = Array.isArray(rec.chatList) ? rec.chatList : [];
          if (typeof rec.autoReact === "boolean") music.autoReact = rec.autoReact;
          if (rec.playMode) music.playMode = rec.playMode;
          music.listenSec = Number(rec.listenSec) || 0;
          music.lastReactedKey = rec.lastReactedKey || "";
          music.lyrics = music.currentTrack?.lrc ? parseLrc(music.currentTrack.lrc) : [];
          music.curLrcIdx = -1;
          if (music.lyrics.length) {
            let ni = 0;
            for (let i = 0; i < music.lyrics.length; i++) {
              if (music.savedTime >= music.lyrics[i].time - 0.15) ni = i; else break;
            }
            music.curLrcIdx = ni;
          }
          return true;
        }
        // 兼容旧版数据迁移
        const st = targetWin.localStorage || localStorage;
        const rp = st.getItem(PL_KEY) || localStorage.getItem(PL_KEY);
        const rc = st.getItem(CHAT_PRE + music.boundChatId) || localStorage.getItem(CHAT_PRE + music.boundChatId);
        music.playlist = rp ? (JSON.parse(rp) || []).filter(t => t && !t.isLocal && t.source === "netease") : [];
        music.currentTrack = null; music.activeRoute = ""; music.savedTime = 0; music.savedDuration = 0; music.wasPlaying = false;
        music.lyrics = []; music.curLrcIdx = -1; music.lastReactedKey = "";
        if (rc) {
          const c = JSON.parse(rc);
          music.chatList = Array.isArray(c.chatList) ? c.chatList : [];
          if (typeof c.autoReact === "boolean") music.autoReact = c.autoReact;
          if (c.playMode) music.playMode = c.playMode;
          music.listenSec = +c.listenSec || 0;
        } else { music.chatList = []; music.listenSec = 0; }
      } catch (e) {}
      return false;
    }

    function savePersisted(cidOverride = "") {
      try {
        const curCid = cidOverride || music.boundChatId || getCurrentChatFileId();
        if (curCid === "default_chat" && music.boundChatId && music.boundChatId !== "default_chat") return;
        const ak = getArchiveKey(curCid);
        if (music.audio && music.audio.src && !isNaN(music.audio.currentTime) && music.audio.currentTime > 0) {
          music.savedTime = Math.floor(music.audio.currentTime * 10) / 10;
        }
        if (music.audio && !isNaN(music.audio.duration) && music.audio.duration > 0) {
          music.savedDuration = Math.floor(music.audio.duration * 10) / 10;
        }
        const payload = {
          savedAt: Date.now(),
          playlist: (music.playlist || []).filter(t => t && !t.isLocal && t.source === "netease").slice(0, 60),
          currentTrack: (music.currentTrack && !music.currentTrack.isLocal) ? {
            id: music.currentTrack.id, name: music.currentTrack.name, artist: music.currentTrack.artist,
            album: music.currentTrack.album || "", source: music.currentTrack.source || "netease",
            pic: music.currentTrack.pic || "", picId: music.currentTrack.picId || "",
            lrc: music.currentTrack.lrc || ""
          } : null,
          activeRoute: music.activeRoute || "",
          savedTime: Number(music.savedTime) || 0,
          savedDuration: Number(music.savedDuration) || 0,
          wasPlaying: Boolean(music.isPlaying),
          chatList: (music.chatList || []).slice(-60),
          autoReact: Boolean(music.autoReact),
          playMode: music.playMode || "list",
          listenSec: Number(music.listenSec) || 0,
          lastReactedKey: music.lastReactedKey || ""
        };
        try {
          const th = targetWin.TavernHelper || window.TavernHelper;
          if (th && typeof th.insertOrAssignVariables === "function") {
            th.insertOrAssignVariables({ [ak]: payload }, { type: "chat" });
          }
        } catch (e) {}
        const s = JSON.stringify(payload);
        const st = targetWin.localStorage || localStorage;
        try { st.setItem(ak, s); } catch (e) {}
        try { localStorage.setItem(ak, s); } catch (e) {}
      } catch (e) {}
    }

    saveMusicBeforeUnload = () => savePersisted(music.boundChatId);

    // 7. 纯网易云搜歌与链接/歌单导入
    async function importNeteaseLink(raw) {
      const s = String(raw || "").trim(), pl = s.match(/playlist(?:\?id=|\/)(\d+)/i), sg = s.match(/song(?:\?id=|\/)(\d+)/i) || (/^\d{6,12}$/.test(s) ? [s, s] : null);
      if (!pl && !sg) return null;
      const type = pl ? "playlist" : "song", id = pl ? pl[1] : sg[1];
      for (const api of [QJ_NEW, QJ_OLD, INJA_M]) {
        try {
          const d = await fJson(`${api}?server=netease&type=${type}&id=${id}`, 6000), arr = Array.isArray(d) ? d : (d ? [d] : []);
          if (arr.length) return arr.map((x, i) => { const sid = String(x.url || "").match(/id=(\d+)/)?.[1] || (type === "song" ? id : `${id}_${i}`); return { id: sid, name: x.title || x.name || `网易云单曲#${sid}`, artist: x.author || x.artist || "网易云", album: pl ? "歌单导入" : "", source: "netease", pic: x.pic || "", url: "" }; });
        } catch (e) {}
      }
      return sg ? [{ id, name: `网易云单曲 #${id}`, artist: "网易云", album: "", source: "netease", pic: "", url: "" }] : [];
    }

    async function searchNetease(kw) {
      music.diag = "";
      const imp = await importNeteaseLink(kw);
      if (imp && imp.length) return imp;

      for (const u of [`${QJ_NCM}/cloudsearch?keywords=${encodeURIComponent(kw)}&limit=18&type=1`, `${QJ_NCM}/search?keywords=${encodeURIComponent(kw)}&limit=18&type=1`]) {
        try {
          const d = await fJson(u, 5200), arr = d?.result?.songs || d?.songs || [];
          if (arr.length) return arr.map(s => ({ id: String(s.id), name: s.name || "未知曲目", artist: (s.ar || s.artists || []).map(a => a.name).filter(Boolean).join(" / ") || "未知歌手", album: s.al?.name || s.album?.name || "", source: "netease", pic: s.al?.picUrl || "", url: "" }));
        } catch (e) {}
      }
      try {
        const d = await fJson(`${TH_API}?source=netease&type=search&keyword=${encodeURIComponent(kw)}&limit=18`, 5200);
        const list = d?.data?.results || (Array.isArray(d?.data) ? d.data : []);
        if (Array.isArray(list) && list.length) {
          return list.map(x => { const id = String(x.id || ""); return { id, name: x.name || x.title || "未知曲目", artist: Array.isArray(x.artist) ? x.artist.join(" / ") : (x.artist || x.author || "未知歌手"), album: x.album || "", source: "netease", pic: x.pic || `${TH_API}?source=netease&id=${encodeURIComponent(id)}&type=pic`, url: "" }; }).filter(x => x.id);
        }
      } catch (e) {}
      try {
        const arr = await fJson(`${LIII_M}?server=netease&type=search&id=${encodeURIComponent(kw)}`, 4800);
        if (Array.isArray(arr) && arr.length) return arr.map((x, i) => ({ id: String(x.url || "").match(/id=(\d+)/)?.[1] || `m_${i}`, name: x.title || x.name || "未知曲目", artist: x.author || x.artist || "未知歌手", album: "", source: "netease", pic: x.pic || "", url: "" }));
      } catch (e) {}
      try {
        const arr = await fJson(`${GD_API}?types=search&source=netease&name=${encodeURIComponent(kw)}&count=15&pages=1`, 5000);
        if (Array.isArray(arr) && arr.length) return arr.map(x => ({ id: String(x.id), name: x.name || "未知曲目", artist: Array.isArray(x.artist) ? x.artist.join(" / ") : (x.artist || "未知歌手"), album: x.album || "", source: "netease", picId: x.pic_id || "", pic: "", url: "" }));
      } catch (e) {}

      music.diag = "网易云搜索节点暂时超时，请稍后重试或粘贴网易云单曲/歌单链接";
      return [];
    }

    // 8. 网易云歌词抓取
    async function fetchLyrics(track, token) {
      if (!track) return;
      music.lrcLoading = true; renderLyrics();
      const apply = (raw) => {
        if (token !== music.playToken) return true;
        const p = parseLrc(raw);
        if (p.length >= 2) {
          music.lyrics = p;
          if (music.currentTrack) music.currentTrack.lrc = raw;
          music.lrcLoading = false;
          const cur = (music.audio.src && music.audio.currentTime > 0) ? music.audio.currentTime : (music.savedTime || 0);
          let ni = 0;
          for (let i = 0; i < p.length; i++) { if (cur >= p[i].time - 0.15) ni = i; else break; }
          music.curLrcIdx = ni;
          savePersisted();
          renderLyrics();
          return true;
        }
        return false;
      };
      if (track.lrc && apply(track.lrc)) return;

      if (track.source === "netease" && track.id) {
        const id = encodeURIComponent(track.id);
        for (const fn of [
          () => fJson(`${QJ_NCM}/lyric?id=${id}`, 4200).then(d => d?.lrc?.lyric || d?.lyric || ""),
          () => fText(`${TH_API}?source=netease&id=${id}&type=lrc`, 4000),
          () => fText(`${QJ_NEW}?server=netease&type=lrc&id=${id}`, 4000),
          () => fText(`${INJA_M}?server=netease&type=lrc&id=${id}`, 4000)
        ]) { try { if (apply(await fn())) return; } catch (e) {} }
      }
      if (token !== music.playToken) return;
      const cleanT = String(track.name || "").replace(/[（(][^）)]*[）)]/g, "").trim();
      const cleanA = String(track.artist || "").split(/[\/,、&]/)[0].trim();
      for (const u of [`${LRC_API}?q=${encodeURIComponent(`${cleanT} ${cleanA}`.trim())}`, `${LRC_API}?track_name=${encodeURIComponent(cleanT)}`]) {
        try {
          const a = await fJson(u, 4500);
          const lrc = Array.isArray(a) ? ((a.find(x => x.syncedLyrics) || a[0])?.syncedLyrics || a[0]?.plainLyrics || "") : "";
          if (apply(lrc)) return;
        } catch (e) {}
      }
      if (token === music.playToken) { music.lrcLoading = false; renderLyrics(); }
    }

    // 9. 纯网易云多节点直链解析
    function normUrl(u) {
      if (!u || typeof u !== "string") return "";
      let s = u.trim();
      if (!/^https?:\/\//i.test(s) && !s.startsWith("blob:")) return "";
      if (targetWin.location?.protocol === "https:" && s.startsWith("http://") && !/^http:\/\/(127\.|localhost)/i.test(s)) s = s.replace(/^http:\/\//i, "https://");
      return s;
    }

    async function collectNeteaseUrls(track) {
      const list = [], add = (u, l) => { const nu = normUrl(u); if (nu && !list.some(x => x.url === nu)) list.push({ url: nu, label: l }); };
      let pic = track.pic || "";
      if (track.isLocal) { add(track.url, "本地音频"); return { list, pic }; }

      const id = encodeURIComponent(track.id);
      const kw = `${track.name} ${String(track.artist || "").split(/[\/,、&]/)[0].trim()}`.trim();

      await Promise.all([
        fJson(`${VK_V2}/netease?id=${id}&quality=6`, 4000).then(d => { if (d?.data?.url) list.unshift({ url: normUrl(d.data.url), label: "网易云·高品" }); }).catch(() => {}),
        fJson(`${LY_V2}/netease?id=${id}&quality=6`, 4000).then(d => { if (d?.data?.url) add(d.data.url, "网易云·镜像"); }).catch(() => {}),
        fJson(`${QJ_NCM}/song/url/v1?id=${id}&level=exhigh`, 3800).then(d => { if (d?.data?.[0]?.url) add(d.data[0].url, "网易云·直连"); }).catch(() => {}),
        fJson(`${LZ_WY}?gm=${encodeURIComponent(kw)}&n=1&type=json`, 4000).then(d => add(d?.music_url || d?.url || d?.data?.url, "网易云·聚合")).catch(() => {}),
        fJson(`${GD_API}?types=url&source=netease&id=${id}&br=320`, 4000).then(d => add(d?.url, "网易云·备用")).catch(() => {}),
        !pic && track.picId ? fJson(`${GD_API}?types=pic&source=netease&id=${encodeURIComponent(track.picId)}&size=300`, 3500).then(d => { if (d?.url) pic = d.url; }).catch(() => {}) : Promise.resolve()
      ]);
      add(`${TH_API}?source=netease&id=${id}&type=url&br=320k`, "网易云·聚源");
      add(`${QJ_NEW}?server=netease&type=url&id=${id}`, "网易云·祈杰");
      add(`${QJ_OLD}?server=netease&type=url&id=${id}`, "网易云·Meting");
      add(`${INJA_M}?server=netease&type=url&id=${id}`, "网易云·Injahow");
      add(`https://music.163.com/song/media/outer/url?id=${id}.mp3`, "网易云·官链");

      return { list: list.filter(x => x.url), pic };
    }

    function silentTestUrl(url, ms = 4200) {
      return new Promise((res) => {
        const a = new Audio(); a.preload = "metadata"; a.muted = true; let done = false;
        const fin = (ok) => { if (done) return; done = true; clearTimeout(t); try { a.pause(); a.src = ""; } catch (e) {} res(ok); };
        const t = setTimeout(() => fin(false), ms);
        a.addEventListener("loadedmetadata", () => fin(true), { once: true });
        a.addEventListener("canplay", () => fin(true), { once: true });
        a.addEventListener("error", () => fin(false), { once: true });
        try { a.src = url; a.load(); } catch (e) { fin(false); }
      });
    }

    function probeMainAudio(url, token) {
      return new Promise((res) => {
        if (token !== music.playToken) { res(false); return; }
        const a = music.audio; let done = false;
        const fin = (ok) => { if (done) return; done = true; clearTimeout(t); a.removeEventListener("canplay", okF); a.removeEventListener("playing", okF); a.removeEventListener("error", errF); res(ok && token === music.playToken); };
        const okF = () => fin(true), errF = () => fin(false);
        const t = setTimeout(() => fin(false), 6800);
        a.addEventListener("canplay", okF, { once: true }); a.addEventListener("playing", okF, { once: true }); a.addEventListener("error", errF, { once: true });
        try {
          a.pause(); a.src = url; a.load();
          const pr = a.play();
          if (pr && typeof pr.then === "function") pr.then(() => fin(true)).catch(e => fin(Boolean(e && e.name === "NotAllowedError")));
        } catch (e) { fin(false); }
      });
    }

    async function playTrack(track, opts = { autoAdd: true, react: true, directUrl: "", directLabel: "", seekTo: 0, silent: false }) {
      if (!track) return;
      const myToken = ++music.playToken;
      const seekSec = Number(opts.seekTo) || 0;
      const isSilent = Boolean(opts.silent);
      music.isLoading = true; music.loadingMsg = "正在解析网易云音源…"; music.isPlaying = false;
      music.currentTrack = { ...track }; music.activeRoute = "";
      if (!seekSec) { music.savedTime = 0; music.savedDuration = 0; }
      if (!isSilent || !music.lyrics.length) { music.lyrics = []; music.curLrcIdx = -1; }
      try { music.audio.pause(); } catch (e) {}
      renderPlayer(); renderSearch(); renderPlaylist();
      fetchLyrics(music.currentTrack, myToken);

      if (opts.autoAdd && !music.playlist.some(x => x.id === track.id && x.source === track.source)) {
        music.playlist.unshift({ ...music.currentTrack, url: track.isLocal ? track.url : "" });
        if (music.playlist.length > 60) music.playlist.pop();
        savePersisted();
      }
      renderPlaylist();

      let ok = false;
      if (opts.directUrl) {
        music.loadingMsg = "正在起播…"; renderPlayer();
        if (await probeMainAudio(opts.directUrl, myToken)) { ok = true; music.activeRoute = opts.directLabel || "网易云"; }
      }
      if (!ok && myToken === music.playToken) {
        const { list: urls, pic } = await collectNeteaseUrls(track);
        if (myToken !== music.playToken) return;
        if (pic) music.currentTrack.pic = pic;
        for (let i = 0; i < urls.length; i++) {
          if (myToken !== music.playToken) return;
          music.loadingMsg = `尝试网易云节点(${i + 1}/${urls.length})…`; renderPlayer();
          if (await probeMainAudio(urls[i].url, myToken)) { ok = true; music.activeRoute = urls[i].label; break; }
        }
      }
      if (myToken !== music.playToken) return;
      music.isLoading = false; music.loadingMsg = "";
      if (ok) {
        if (seekSec > 0) {
          const applySeek = () => {
            try {
              const dur = music.audio.duration || 0;
              music.audio.currentTime = dur > 2 ? Math.min(seekSec, dur - 1) : seekSec;
            } catch (e) {}
          };
          if (music.audio.readyState >= 1) applySeek();
          else music.audio.addEventListener("loadedmetadata", applySeek, { once: true });
        }
        music.isPlaying = !music.audio.paused;
        const tk = `${track.source}_${track.id}`;
        if (!isSilent) music.chatList.push({ type: "system", text: `开始共听《${track.name}》 - ${track.artist}` });
        savePersisted(); syncMedia(); renderPlayer(); renderChat();
        if (!isSilent && opts.react !== false && music.autoReact && music.lastReactedKey !== tk) {
          music.lastReactedKey = tk; setTimeout(() => triggerXiaoReact(music.currentTrack), 1100);
        }
      } else {
        music.isPlaying = false; renderPlayer();
        if (!isSilent) showModuleSuccessToast("该曲目在网易云版权受限，请换一首歌或导入本地音频");
      }
    }

    function restoreSavedPlaybackState(allowAutoResume = false) {
      if (!music.currentTrack) return;
      if (!music.lyrics.length) fetchLyrics(music.currentTrack, music.playToken);
      renderPlayer();
      if (allowAutoResume && music.wasPlaying && !music.isPlaying && !music.isLoading) {
        playTrack(music.currentTrack, { autoAdd: false, react: false, silent: true, seekTo: music.savedTime });
      }
    }

    function syncMedia() {
      try {
        const ms = targetWin.navigator?.mediaSession || navigator?.mediaSession;
        if (!ms || !music.currentTrack) return;
        if (typeof MediaMetadata !== "undefined") ms.metadata = new MediaMetadata({ title: music.currentTrack.name, artist: `${music.currentTrack.artist} · 与萧承稷共听`, artwork: [{ src: music.currentTrack.pic || DEF_COV, sizes: "300x300", type: "image/png" }] });
        ms.setActionHandler("play", () => music.audio.play().catch(() => {}));
        ms.setActionHandler("pause", () => music.audio.pause());
        ms.setActionHandler("previoustrack", () => playStep(-1));
        ms.setActionHandler("nexttrack", () => playStep(1));
      } catch (e) {}
    }

    function playStep(step = 1) {
      const list = music.playlist.length ? music.playlist : music.searchResults;
      if (!list.length) { showModuleSuccessToast("歌单为空，请先搜歌或请圣上点歌"); return; }
      let idx = list.findIndex(x => music.currentTrack && x.id === music.currentTrack.id && x.source === music.currentTrack.source);
      if (music.playMode === "random" && list.length > 1) { let n = idx; while (n === idx) n = Math.floor(Math.random() * list.length); idx = n; }
      else idx = idx < 0 ? 0 : (idx + step + list.length) % list.length;
      playTrack(list[idx], { autoAdd: false, react: true });
    }

    // 10. UI 渲染
    function renderLyrics() {
      const box = targetDoc.getElementById("twMusicLrcBox"); if (!box) return;
      if (!music.currentTrack) { box.innerHTML = `<div class="tw-lrc-line">—— 琴瑟在御，莫不静好 ——</div><div class="tw-lrc-line current">选一首歌，与萧承稷并肩共听</div><div class="tw-lrc-line"></div>`; return; }
      if (!music.lyrics.length) {
        box.innerHTML = `<div class="tw-lrc-line">${esc(music.currentTrack.artist)}</div><div class="tw-lrc-line current">正在静听《${esc(music.currentTrack.name)}》</div><div class="tw-lrc-line">${music.lrcLoading ? "正在寻觅词谱，请稍候……" : "（本曲暂无收录词谱，可直接与圣上聊歌）"}</div>`;
        return;
      }
      const i = Math.max(0, music.curLrcIdx);
      box.innerHTML = `<div class="tw-lrc-line">${esc(i > 0 ? music.lyrics[i - 1].text : "")}</div><div class="tw-lrc-line current">${esc(music.lyrics[i]?.text || "间奏中")}</div><div class="tw-lrc-line">${esc(i + 1 < music.lyrics.length ? music.lyrics[i + 1].text : "")}</div>`;
    }

    function syncFabVisual() {
      const fb = targetDoc.getElementById("twFabBall"); if (!fb) return;
      const t = music.currentTrack, playing = Boolean(music.isPlaying && t);
      fb.classList.toggle("tw-fab-playing", playing);
      const cov = targetDoc.getElementById("twFabMusicCover");
      if (cov && t) { const s = t.pic || DEF_COV; if (cov.getAttribute("src") !== s) cov.src = s; }
      fb.title = playing ? `与萧承稷共听《${t.name}》（点击展开）` : "点击展开太微玉简小手机（可上下拖动）";
    }

    function renderPlayer() {
      const uName = state.userName || detectCurrentUserName();
      const uB = targetDoc.getElementById("twMusicUserAva"), xB = targetDoc.getElementById("twMusicXiaoAva");
      if (uB) uB.innerHTML = buildMomentsAvatarHtml(uName, true, 32);
      if (xB) xB.innerHTML = buildMomentsAvatarHtml("萧承稷", false, 32);

      const t = music.currentTrack, playing = music.isPlaying, cov = (t && t.pic) ? t.pic : DEF_COV;
      const disc = targetDoc.getElementById("twMusicDiscCover");
      if (disc) { if (disc.getAttribute("src") !== cov) disc.src = cov; disc.classList.toggle("playing", playing); }
      targetDoc.getElementById("twMusicWave")?.classList.toggle("playing", playing);

      const tEl = targetDoc.getElementById("twMusicNowTitle"), aEl = targetDoc.getElementById("twMusicNowArtist");
      if (tEl) tEl.textContent = t ? t.name : "暂未播放曲目";
      if (aEl) aEl.textContent = t ? `${t.artist} · [${t.isLocal ? "本地音频" : (music.activeRoute || "网易云")}]` : "可到「搜歌点曲」搜网易云歌曲，或请圣上为你点一首";

      const stEl = targetDoc.getElementById("twMusicTogetherStatus");
      if (stEl) stEl.textContent = music.isLoading ? (music.loadingMsg || "正在解析网易云…") : (t ? (playing ? `与萧承稷共听《${t.name.slice(0, 10)}》` : `已暂停 · 《${t.name.slice(0, 10)}》`) : "与萧承稷同频待曲");
      const tmEl = targetDoc.getElementById("twMusicListenTimeTxt");
      if (tmEl) tmEl.textContent = `累计伴听 ${fmt(music.listenSec)} `;

      const pBtn = targetDoc.getElementById("twMusicPlayBtn");
      if (pBtn) pBtn.textContent = music.isLoading ? "加载中" : (playing ? "暂停" : "播放");
      const favBtn = targetDoc.getElementById("twMusicFavBtn");
      if (favBtn) { const inPl = Boolean(t && music.playlist.some(x => x.id === t.id && x.source === t.source)); favBtn.classList.toggle("fav-on", inPl); favBtn.textContent = inPl ? "已藏" : "收藏"; }
      const mBtn = targetDoc.getElementById("twMusicModeBtn");
      if (mBtn) mBtn.textContent = music.playMode === "single" ? "单曲" : (music.playMode === "random" ? "随机" : "列表");
      const arBtn = targetDoc.getElementById("twMusicAutoReactBtn");
      if (arBtn) { arBtn.classList.toggle("on", music.autoReact); arBtn.textContent = music.autoReact ? "切歌感言:开" : "切歌感言:关"; }

      const mini = targetDoc.getElementById("twHomeMiniPlayer");
      if (mini) {
        const showMini = Boolean(t && playing);
        mini.classList.toggle("active", showMini);
        if (showMini) {
          const mc = targetDoc.getElementById("twHomeMiniCover");
          if (mc) { if (mc.getAttribute("src") !== cov) mc.src = cov; mc.classList.add("playing"); }
          const mt = targetDoc.getElementById("twHomeMiniTitle"), ms = targetDoc.getElementById("twHomeMiniSub"), mp = targetDoc.getElementById("twHomeMiniPlayBtn");
          if (mt) mt.textContent = `${t.name} - ${t.artist}`;
          if (ms) ms.textContent = music.lyrics[music.curLrcIdx]?.text || `与萧承稷伴听中 ${fmt(music.listenSec)}`;
          if (mp) mp.textContent = "暂停";
        }
      }

      const curShow = (music.audio.src && music.audio.currentTime > 0) ? music.audio.currentTime : (music.savedTime || 0);
      const durShow = (music.audio.duration > 0) ? music.audio.duration : (music.savedDuration || 0);
      const cEl = targetDoc.getElementById("twMusicCurTime"), dEl = targetDoc.getElementById("twMusicDurTime"), skEl = targetDoc.getElementById("twMusicSeekBar");
      if (cEl) cEl.textContent = fmt(curShow);
      if (dEl) dEl.textContent = durShow > 0 ? fmt(durShow) : "00:00";
      if (skEl && durShow > 0 && !skEl.dataset.dragging) skEl.value = Math.round((curShow / durShow) * 100);
      else if (skEl && !t) skEl.value = 0;

      syncFabVisual();
      renderLyrics();
    }

    function renderChat() {
      const box = targetDoc.getElementById("twMusicChatBox"); if (!box) return;
      const uName = state.userName || detectCurrentUserName();
      if (!music.chatList.length && !music.isTyping) { box.innerHTML = `<div class="tw-empty-hint" style="margin:auto;padding:12px;">挑一首网易云曲子，或点上方「请圣上点歌」，<br>便可与萧承稷边听边聊、细品词意。</div>`; return; }
      const rows = music.chatList.map((m, i) => {
        if (m.type === "system") return `<div class="tw-chat-sys-tip"><div class="tw-chat-sys-line"><span>— ${esc(enforceAddressingRules(m.text))} —</span></div></div>`;
        const lq = m.lyricQuote ? `<div class="tw-chat-quoted-block">「${esc(m.lyricQuote)}」</div>` : "";
        const del = m.self ? `<button type="button" class="tw-del-btn" data-mchat-del="${i}">删除</button>` : "";
        return `<div class="tw-chat-msg ${m.self ? "self" : ""}"><div class="tw-chat-head-row"><span class="tw-chat-sender">${esc(m.self ? uName : "萧承稷")}</span>${del}</div><div class="tw-chat-bubble">${lq}<div>${esc(enforceAddressingRules(m.text))}</div></div></div>`;
      });
      if (music.isTyping) rows.push(`<div class="tw-typing-row">萧承稷正听着曲子斟酌回话……</div>`);
      box.innerHTML = rows.join(""); box.scrollTop = box.scrollHeight;
    }

    function renderSearch() {
      const box = targetDoc.getElementById("twMusicSearchResults"); if (!box) return;
      if (!music.searchResults.length) {
        box.innerHTML = `<div class="tw-empty-hint" style="padding:12px 8px;">暂无搜索结果，可换个关键词、贴网易云链接或导入本地歌曲。${music.diag ? `<div style="font-size:10px;opacity:.75;margin-top:4px;">${esc(music.diag)}</div>` : ""}</div>`;
        return;
      }
      box.innerHTML = music.searchResults.map((t, i) => {
        const now = music.currentTrack && music.currentTrack.id === t.id && music.currentTrack.source === t.source;
        return `<div class="tw-music-row ${now ? "playing-now" : ""}" data-msearch-play="${i}"><div class="tw-music-row-info"><div class="tw-music-row-title">${now ? "[正播] " : ""}${esc(t.name)}</div><div class="tw-music-row-sub">${esc(t.artist)}${t.album ? ` · 《${esc(t.album)}》` : ""}</div></div><button type="button" class="tw-reply-npc-btn" data-msearch-add="${i}">+歌单</button></div>`;
      }).join("");
          }

    function renderPlaylist() {
      const box = targetDoc.getElementById("twMusicPlaylistBox"); if (!box) return;
      if (!music.playlist.length) { box.innerHTML = `<div class="tw-empty-hint" style="padding:16px 8px;">共听歌单暂无收藏曲目，搜网易云播放或点「+歌单」即可收录。</div>`; return; }
      box.innerHTML = music.playlist.map((t, i) => {
        const now = music.currentTrack && music.currentTrack.id === t.id && music.currentTrack.source === t.source;
        return `<div class="tw-music-row ${now ? "playing-now" : ""}" data-mplist-play="${i}"><div class="tw-music-row-info"><div class="tw-music-row-title">${now ? "[正播] " : ""}${i + 1}. ${esc(t.name)}</div><div class="tw-music-row-sub">${esc(t.artist)}</div></div><button type="button" class="tw-del-btn" data-mplist-del="${i}">移除</button></div>`;
      }).join("");
    }

    music.audio.addEventListener("play", () => { music.isPlaying = true; music.wasPlaying = true; music.isLoading = false; savePersisted(); renderPlayer(); });
    music.audio.addEventListener("pause", () => { music.isPlaying = false; music.wasPlaying = false; savePersisted(); renderPlayer(); });
    music.audio.addEventListener("seeked", () => { savePersisted(); });
    music.audio.addEventListener("ended", () => {
      music.savedTime = 0;
      if (music.playMode === "single") { music.audio.currentTime = 0; music.audio.play().catch(() => {}); }
      else playStep(1);
    });
    music.audio.addEventListener("timeupdate", () => {
      const cur = music.audio.currentTime || 0, dur = music.audio.duration || 0;
      if (cur > 0) music.savedTime = Math.floor(cur * 10) / 10;
      if (dur > 0) music.savedDuration = Math.floor(dur * 10) / 10;
      const cEl = targetDoc.getElementById("twMusicCurTime"), dEl = targetDoc.getElementById("twMusicDurTime"), sk = targetDoc.getElementById("twMusicSeekBar");
      if (cEl) cEl.textContent = fmt(cur); if (dEl) dEl.textContent = dur ? fmt(dur) : "00:00";
      if (sk && dur > 0 && !sk.dataset.dragging) sk.value = Math.round((cur / dur) * 100);
      if (music.lyrics.length) {
        let ni = 0; for (let i = 0; i < music.lyrics.length; i++) { if (cur >= music.lyrics[i].time - 0.15) ni = i; else break; }
        if (ni !== music.curLrcIdx) {
          music.curLrcIdx = ni; renderLyrics();
          const ms = targetDoc.getElementById("twHomeMiniSub");
          if (ms && music.isPlaying && music.lyrics[ni]?.text) ms.textContent = music.lyrics[ni].text;
        }
      }
    });

    targetWin.__twMusicTick = setInterval(() => {
      if (!rootEl.isConnected) { stopMusic(); return; }
      if (music.isPlaying && music.currentTrack) {
        music.listenSec++;
        const el = targetDoc.getElementById("twMusicListenTimeTxt");
        if (el) el.textContent = `累计伴听 ${fmt(music.listenSec)} · 关手机后台继续播`;
        if (music.listenSec % 5 === 0) savePersisted();
      }
    }, 1000);

    // 11. 萧承稷 AI 互动
    function getLrcCtx() {
      if (!music.currentTrack) return "当前尚未播放歌曲。";
      const cur = music.lyrics[music.curLrcIdx]?.text || "";
      const near = music.lyrics.length ? music.lyrics.slice(Math.max(0, music.curLrcIdx - 2), Math.min(music.lyrics.length, music.curLrcIdx + 5)).map(l => l.text).join(" / ") : "";
      return `当前共听：《${music.currentTrack.name}》 - ${music.currentTrack.artist}。` + (cur ? `\n此刻唱到：“${cur}”。` : "") + (near ? `\n歌词节选：${near.slice(0, 200)}` : "");
    }

        async function triggerXiaoReact(track) {
      if (!track || music.isTyping) return;
      music.isTyping = true; renderChat();
      try {
        await syncFromWorldbookAndChat(false);
        const uName = state.userName || detectCurrentUserName();
        const { lastFullTurn, lastSceneEnding } = getFullStoryContext();
        const reply = cleanPureText(await callAI(`${uName} 刚刚点了一首《${track.name}》（${track.artist}）与萧承稷一起听。\n${getLrcCtx()}\n【当前最新正剧剧情】：\n${lastFullTurn}\n${lastSceneEnding}\n${getRelationshipAndFamiliarityContext()}\n请让萧承稷紧扣上方最新剧情处境与两人当前真实关系（宫廷线自称“朕”，民间线或私下可称“我”，禁称“孤”），结合曲名与歌词说一句听后感（1~2句，20~55字，不要写动作括号，不要emoji）。直接输出纯文本。`, `共听感言·《${track.name}》`));

        if (reply) {
          music.chatList.push({ sender: "萧承稷", text: reply, self: false });
          savePersisted(); addAppBadgeCount("music", 1);
          if (state.currentApp !== "music" || overlay.classList.contains("tw-hidden")) showWechatNotification(`萧承稷（共听《${track.name}》）`, reply, { app: "music" });
        }
      } catch (e) {} finally { music.isTyping = false; renderChat(); }
    }

        async function triggerChatAi() {
      const inp = targetDoc.getElementById("twMusicChatInput");
      if (inp && inp.value.trim()) { music.chatList.push({ sender: state.userName, text: enforceAddressingRules(inp.value.trim()), self: true }); inp.value = ""; savePersisted(); }
      if (music.isTyping) return;
      const btn = targetDoc.getElementById("twMusicChatAiBtn"); if (btn) btn.disabled = true;
      music.isTyping = true; renderChat();
      try {
        await syncFromWorldbookAndChat(false);
        const uName = state.userName || detectCurrentUserName();
        const { lastFullTurn, lastSceneEnding } = getFullStoryContext();
        const hist = music.chatList.slice(-16).map(m => m.type === "system" ? `[${m.text}]` : `${m.self ? uName : "萧承稷"}${m.lyricQuote ? `（引词“${m.lyricQuote}”）` : ""}：${m.text}`).join("\n");
        const resp = await callAI(`这里是 ${uName} 与萧承稷「一起听歌 · 边听边聊」空间。\n${getLrcCtx()}\n【当前最新正剧剧情（严格以此为准）】：\n${lastFullTurn}\n${lastSceneEnding}\n${getRelationshipAndFamiliarityContext()}\n${getNpcCrossAppMemoryBlock("萧承稷")}\n最近聊天：\n${hist || "（刚开启共听，请主动聊起这首歌）"}\n请让萧承稷紧扣当前正剧处境与关系阶段（宫廷线自称“朕”，民间线或私下称“我”，禁称“孤”，严禁替 ${uName} 发言，不要emoji）回复 1~2 条对话。输出纯 JSON 数组：[{"text":"回复1"},{"text":"回复2（可选）"}]`, "共听丝竹·边听边聊");

        music.isTyping = false; renderChat();
        const m = String(resp).match(/\[[\s\S]*\]/); let arr = [];
        if (m) { try { arr = JSON.parse(m[0]); } catch (e) { arr = [{ text: cleanPureText(resp) }]; } } else arr = [{ text: cleanPureText(resp) }];
        let added = 0;
        for (let i = 0; i < Math.min(2, arr.length); i++) {
          const txt = cleanPureText(arr[i]?.text || arr[i]); if (!txt) continue;
          if (i > 0) await new Promise(r => setTimeout(r, 420));
          music.chatList.push({ sender: "萧承稷", text: txt, self: false }); added++; savePersisted(); renderChat();
        }
        if (added) addAppBadgeCount("music", 1);
      } catch (e) {} finally { music.isTyping = false; renderChat(); if (btn) btn.disabled = false; }
    }

        async function letXiaoPickSong() {
      const btn = targetDoc.getElementById("twMusicXiaoPickBtn");
      if (btn) { btn.disabled = true; btn.textContent = "萧承稷点歌中…"; }
      music.isTyping = true; renderChat();
      try {
        await syncFromWorldbookAndChat(false);
        const uName = state.userName || detectCurrentUserName();
        const { lastFullTurn, lastSceneEnding } = getFullStoryContext();
        const relCtx = getRelationshipAndFamiliarityContext();
        const played = music.playlist.slice(0, 10).map(t => t.name).join("、");
        const prompt = `结合萧承稷当前对 ${uName} 的好感度与下方最新正剧剧情，请一次性挑选 5 首契合当前两人关系氛围的【网易云音乐有正版版权且极易播放的中文歌曲（优先古风/独立音乐/网易云热门华语，如银临、河图、许嵩、周深、毛不易、HITA、双笙、陈粒等，避开网易云无版权歌手，勿重复：${played || "无"}）】。\n【当前最新正剧剧情（以此为准，严禁编造未发生之事）】：\n${lastFullTurn}\n${lastSceneEnding}\n${relCtx}\n萧承稷必自称“朕”或“我”（禁称孤，无emoji）。请直接输出纯 JSON 数组（5项）：\n[{"song":"歌名","artist":"歌手","reason":"萧承稷结合当前剧情点这首歌时对 ${uName} 说的一句话30~55字"}]`;
        const resp = await callAI(prompt, "请萧承稷点歌(网易云筛源)");
        const m = String(resp).match(/\[[\s\S]*\]/) || String(resp).match(/{[\s\S]*}/);
        let picks = [];
        if (m) { const parsed = JSON.parse(m[0]); picks = Array.isArray(parsed) ? parsed : [parsed]; }

        let chosen = null;
        for (let i = 0; i < picks.length; i++) {
          const p = picks[i]; if (!p?.song) continue;
          const song = String(p.song).replace(/[《》]/g, "").trim(), art = String(p.artist || "").trim();
          if (btn) btn.textContent = `萧承稷筛选中(${i + 1}/${picks.length})…`;
          const found = await searchNetease(`${song} ${art}`.trim());
          if (!found.length) continue;

          for (const cand of found.slice(0, 2)) {
            const { list: urls, pic } = await collectNeteaseUrls(cand);
            for (const uObj of urls.slice(0, 4)) {
              if (await silentTestUrl(uObj.url, 4000)) {
                chosen = { track: { ...cand, pic: pic || cand.pic }, url: uObj.url, label: uObj.label, reason: cleanPureText(p.reason || `朕挑了这首《${song}》，陪朕听完。`) };
                break;
              }
            }
            if (chosen) break;
          }
          if (chosen) break;
        }

        music.isTyping = false;
        if (chosen) {
          music.chatList.push({ type: "system", text: `萧承稷为你点播了《${chosen.track.name}》 - ${chosen.track.artist}` });
          music.chatList.push({ sender: "萧承稷", text: chosen.reason, self: false });
          savePersisted(); renderChat();
          music.lastReactedKey = `${chosen.track.source}_${chosen.track.id}`;
          await playTrack(chosen.track, { autoAdd: true, react: false, directUrl: chosen.url, directLabel: chosen.label });
        } else {
          renderChat();
          showModuleSuccessToast("这批网易云备选曲暂未检出可播直链，请再点一次重试");
        }
      } catch (e) {}
      finally { music.isTyping = false; renderChat(); if (btn) { btn.disabled = false; btn.textContent = "请圣上点歌"; } }
    }

    async function exportToStory() {
      const btn = targetDoc.getElementById("twMusicToStoryBtn");
      if (!music.currentTrack && !music.chatList.length) { showModuleSuccessToast("先一起听首歌聊几句吧"); return; }
      if (btn) { btn.disabled = true; btn.textContent = "转化中…"; }
      try {
        const uName = state.userName || detectCurrentUserName(), { lastSceneEnding } = getFullStoryContext();
        const chatTxt = music.chatList.filter(m => !m.type).slice(-10).map(m => `${m.self ? uName : "萧承稷"}：“${m.text}”`).join("\n");
        const songDesc = music.currentTrack ? `曲目：《${music.currentTrack.name}》（${music.currentTrack.artist}）` : "共赏丝竹";
        const scene = cleanPureText(await callAI(`将下方 ${uName} 与萧承稷一起听歌聊天的互动转化为约 130 字【大景王朝古风线下听曲闲谈】第三人称剧情描写，衔接当前场景（${lastSceneEnding || state.location}），严禁出现手机、APP、耳机等现代词与emoji。\n${songDesc}\n对话：\n${chatTxt || "两人并肩听曲。"}`, "共听丝竹转线下"));
        if (scene) { fillUserChatInput(scene); showModuleSuccessToast("已转化为古风听曲场景并填入酒馆"); }
      } catch (e) {} finally { if (btn) { btn.disabled = false; btn.textContent = "转线下"; } }
    }

    // 12. 交互绑定
    function switchTab(k) {
      music.activeTab = k || "chat";
      rootEl.querySelectorAll("button[data-mtab]").forEach(b => b.classList.toggle("active", b.dataset.mtab === music.activeTab));
      ["chat", "search", "list"].forEach(id => targetDoc.getElementById(`tw-music-pane-${id}`)?.classList.toggle("active", id === music.activeTab));
      if (k === "list") renderPlaylist(); if (k === "chat") renderChat();
    }
    rootEl.querySelectorAll("button[data-mtab]").forEach(b => b.addEventListener("click", () => switchTab(b.dataset.mtab)));

    function togglePlay() {
      if (!music.currentTrack) {
        if (music.playlist.length) playTrack(music.playlist[0], { autoAdd: false, react: true });
        else { switchTab("search"); showModuleSuccessToast("请先搜一首网易云歌曲"); }
        return;
      }
      if (music.isPlaying) {
        music.audio.pause();
      } else if (!music.audio.src) {
        playTrack(music.currentTrack, { autoAdd: false, react: false, silent: true, seekTo: music.savedTime });
      } else {
        music.audio.play().catch(() => playTrack(music.currentTrack, { autoAdd: false, react: false, silent: true, seekTo: music.savedTime }));
      }
    }

    targetDoc.getElementById("twMusicPlayBtn")?.addEventListener("click", togglePlay);
    targetDoc.getElementById("twHomeMiniPlayBtn")?.addEventListener("click", (e) => { e.stopPropagation(); togglePlay(); });
    targetDoc.getElementById("twMusicPrevBtn")?.addEventListener("click", () => playStep(-1));
    targetDoc.getElementById("twMusicNextBtn")?.addEventListener("click", () => playStep(1));
    targetDoc.getElementById("twHomeMiniNextBtn")?.addEventListener("click", (e) => { e.stopPropagation(); playStep(1); });
    targetDoc.getElementById("twHomeMiniPlayer")?.addEventListener("click", (e) => { if (!e.target.closest("button")) openAppPage("music"); });
    targetDoc.getElementById("twMusicModeBtn")?.addEventListener("click", () => { const o = ["list", "single", "random"]; music.playMode = o[(o.indexOf(music.playMode) + 1) % o.length]; savePersisted(); renderPlayer(); });
    targetDoc.getElementById("twMusicAutoReactBtn")?.addEventListener("click", () => { music.autoReact = !music.autoReact; savePersisted(); renderPlayer(); });
    targetDoc.getElementById("twMusicFavBtn")?.addEventListener("click", () => {
      const t = music.currentTrack; if (!t) return;
      const i = music.playlist.findIndex(x => x.id === t.id && x.source === t.source);
      if (i >= 0) { music.playlist.splice(i, 1); showModuleSuccessToast("已移出共听歌单"); }
      else { music.playlist.unshift({ ...t, url: t.isLocal ? t.url : "" }); showModuleSuccessToast("已收藏到共听歌单"); }
      savePersisted(); renderPlayer(); renderPlaylist();
    });

    const sk = targetDoc.getElementById("twMusicSeekBar");
    if (sk) {
      sk.addEventListener("pointerdown", () => { sk.dataset.dragging = "1"; });
      sk.addEventListener("pointerup", () => { delete sk.dataset.dragging; });
      sk.addEventListener("change", () => {
        delete sk.dataset.dragging;
        if (music.audio.duration > 0) {
          music.audio.currentTime = (+sk.value / 100) * music.audio.duration;
          savePersisted();
        } else if (music.savedDuration > 0) {
          music.savedTime = (+sk.value / 100) * music.savedDuration;
          savePersisted();
          renderPlayer();
        }
      });
    }

    targetDoc.getElementById("twMusicSendLrcBtn")?.addEventListener("click", () => {
      if (!music.currentTrack) { showModuleSuccessToast("请先播放一首歌曲"); return; }
      switchTab("chat");
      const lrc = music.lyrics[music.curLrcIdx]?.text || `正在听《${music.currentTrack.name}》`;
      music.chatList.push({ sender: state.userName, lyricQuote: lrc, text: "圣上听听这句词，可还入耳？", self: true });
      savePersisted(); renderChat(); triggerChatAi();
    });
    targetDoc.getElementById("twMusicChatSendBtn")?.addEventListener("click", () => {
      const inp = targetDoc.getElementById("twMusicChatInput"), v = inp ? inp.value.trim() : ""; if (!v) return;
      inp.value = ""; music.chatList.push({ sender: state.userName, text: enforceAddressingRules(v), self: true }); savePersisted(); renderChat();
    });
    targetDoc.getElementById("twMusicChatInput")?.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); targetDoc.getElementById("twMusicChatSendBtn")?.click(); } });
    targetDoc.getElementById("twMusicChatAiBtn")?.addEventListener("click", triggerChatAi);
    targetDoc.getElementById("twMusicXiaoPickBtn")?.addEventListener("click", letXiaoPickSong);
    targetDoc.getElementById("twMusicToStoryBtn")?.addEventListener("click", exportToStory);
    targetDoc.getElementById("twMusicClearChatBtn")?.addEventListener("click", () => { music.chatList = []; music.lastReactedKey = ""; savePersisted(); renderChat(); showModuleSuccessToast("已清空听歌聊天记录"); });
    targetDoc.getElementById("twMusicChatBox")?.addEventListener("click", (e) => { const d = e.target.closest("button[data-mchat-del]"); if (!d) return; const i = +d.dataset.mchatDel; if (i >= 0 && i < music.chatList.length) { music.chatList.splice(i, 1); savePersisted(); renderChat(); } });

    async function doSearch(ov = "") {
      const inp = targetDoc.getElementById("twMusicSearchInput"); if (ov && inp) inp.value = ov;
      const kw = (inp?.value || "").trim(); if (!kw) { showModuleSuccessToast("请输入网易云歌名、歌手或链接"); return; }
      const btn = targetDoc.getElementById("twMusicSearchBtn"), box = targetDoc.getElementById("twMusicSearchResults");
      if (btn) { btn.disabled = true; btn.textContent = "搜歌中…"; }
      if (box) box.innerHTML = `<div class="tw-empty-hint">正在网易云曲库搜寻「${esc(kw)}」…</div>`;
      try { music.searchResults = await searchNetease(kw); renderSearch(); }
      finally { if (btn) { btn.disabled = false; btn.textContent = "搜网易云"; } }
    }
    targetDoc.getElementById("twMusicSearchBtn")?.addEventListener("click", () => doSearch());
    targetDoc.getElementById("twMusicSearchInput")?.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); doSearch(); } });
    targetDoc.getElementById("twMusicQuickChips")?.addEventListener("click", (e) => { const c = e.target.closest(".tw-chip[data-mkw]"); if (c) doSearch(c.dataset.mkw); });
    targetDoc.getElementById("twMusicSearchResults")?.addEventListener("click", (e) => {
      const add = e.target.closest("button[data-msearch-add]");
      if (add) { e.stopPropagation(); const t = music.searchResults[+add.dataset.msearchAdd]; if (t && !music.playlist.some(x => x.id === t.id && x.source === t.source)) { music.playlist.unshift({ ...t }); savePersisted(); renderPlaylist(); renderPlayer(); showModuleSuccessToast(`已收藏《${t.name}》`); } else if (t) showModuleSuccessToast("该曲目已在歌单中"); return; }
      const row = e.target.closest("[data-msearch-play]");
      if (row) { const t = music.searchResults[+row.dataset.msearchPlay]; if (t) { playTrack(t, { autoAdd: true, react: true }); switchTab("chat"); } }
    });

    targetDoc.getElementById("twMusicLocalFileInput")?.addEventListener("change", (ev) => {
      const f = ev.target.files?.[0]; if (!f) return;
      playTrack({ id: "local_" + Date.now(), name: f.name.replace(/\.[^.]+$/, ""), artist: "本地藏曲", source: "local", isLocal: true, url: URL.createObjectURL(f), pic: DEF_COV }, { autoAdd: true, react: true });
      switchTab("chat"); ev.target.value = "";
    });

    targetDoc.getElementById("twMusicPlaylistBox")?.addEventListener("click", (e) => {
      const d = e.target.closest("button[data-mplist-del]");
      if (d) { e.stopPropagation(); const i = +d.dataset.mplistDel; if (i >= 0 && i < music.playlist.length) { music.playlist.splice(i, 1); savePersisted(); renderPlaylist(); renderPlayer(); } return; }
      const r = e.target.closest("[data-mplist-play]");
      if (r) { const t = music.playlist[+r.dataset.mplistPlay]; if (t) { playTrack(t, { autoAdd: false, react: true }); switchTab("chat"); } }
    });
    targetDoc.getElementById("twMusicClearListBtn")?.addEventListener("click", () => { music.playlist = []; savePersisted(); renderPlaylist(); renderPlayer(); showModuleSuccessToast("已清空共听歌单"); });
    targetDoc.getElementById("twConfirmClearArchiveBtn")?.addEventListener("click", () => {
      try { music.audio.pause(); music.audio.src = ""; } catch (e) {}
      music.isPlaying = false; music.wasPlaying = false;
      music.currentTrack = null; music.playlist = []; music.lyrics = [];
      music.savedTime = 0; music.savedDuration = 0;
      music.chatList = []; music.listenSec = 0; music.lastReactedKey = "";
      savePersisted(); renderChat(); renderPlaylist(); renderPlayer();
    });

    // 页面隐藏/离开前立刻保存播放进度
    targetDoc.addEventListener("visibilitychange", () => {
      if (!rootEl.isConnected) return;
      if (targetDoc.hidden) savePersisted(music.boundChatId);
    });
    targetWin.addEventListener("beforeunload", () => {
      if (!rootEl.isConnected) return;
      savePersisted(music.boundChatId);
    });
    // 切出/切换存档监听：同存档不重置，不同存档自动隔离并恢复各自听歌记录
    try {
      const evOn = typeof eventOn === "function" ? eventOn : (targetWin.eventOn || window.TavernHelper?.eventOn);
      const tEvents = targetWin.tavern_events || window.tavern_events;
      if (typeof evOn === "function" && tEvents?.CHAT_CHANGED) {
        evOn(tEvents.CHAT_CHANGED, () => {
          if (!rootEl.isConnected) return;
          savePersisted(music.boundChatId);
          setTimeout(() => {
            if (!rootEl.isConnected) return;
            const newCid = getCurrentChatFileId();
            if (!newCid || newCid === "default_chat") return;
            if (newCid === music.boundChatId) {
              renderPlayer(); renderChat(); renderPlaylist();
              return;
            }
            try { music.audio.pause(); music.audio.src = ""; } catch (e) {}
            music.isPlaying = false;
            music.boundChatId = newCid;
            loadPersisted(newCid);
            renderPlayer(); renderChat(); renderPlaylist();
            restoreSavedPlaybackState(false);
          }, 350);
        });
      }
    } catch (e) {}

    loadPersisted();
    renderPhoneHomeGrid();
    renderPlayer();
    renderChat();
    renderPlaylist();
    restoreSavedPlaybackState(true);
    setTimeout(() => {
      if (!rootEl.isConnected) return;
      if (!music.currentTrack && !music.playlist.length && !music.chatList.length) {
        if (loadPersisted()) {
          renderPlayer(); renderChat(); renderPlaylist();
          restoreSavedPlaybackState(true);
        }
      }
    }, 800);
    if (state.currentApp === "gomoku" || config.lastOpenApp === "gomoku") openAppPage("music");
  })();
})();
