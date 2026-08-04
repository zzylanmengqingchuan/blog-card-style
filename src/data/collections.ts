/* Shape overrides for how an item hangs inside a folder. Sizes are % of the
   folder's width; `top` is how far down it's pushed. */
export type Shape = { w?: number; ratio?: string; top?: number };

/* `href`/`linkLabel` turn a card into a link (internal article page or an
   outbound site); `caption`/`desc` annotate photos; `fit` keeps square app
   icons from being cropped on logo cards; `date`/`accent` dress up notes. */
type Link = { href?: string; linkLabel?: string };

export type CollectionItem =
  | string
  | ({ src: string; caption?: string; desc?: string } & Shape & Link)
  | ({
      logo: string;
      label?: string;
      desc?: string;
      fit?: "cover" | "contain";
    } & Shape &
      Link)
  | ({ note: string; body?: string[]; date?: string; accent?: string } & Shape &
      Link);

export interface Collection {
  slug: string;
  title: string;
  meta: string;
  items: CollectionItem[];
}

/* One accent colour per article category, shared by the miniature note cards
   and the full article pages. */
const ACCENTS = {
  "AI Agent": "#6366f1",
  "AI 实践案例": "#10b981",
  读书笔记: "#f59e0b",
  其他: "#f43f5e",
} as const;

/* Articles are read on this site: full text lives in src/content/articles and
   is rendered at /writing/<slug>. */
const article = (slug: string, date: string, category: keyof typeof ACCENTS) => ({
  href: `/writing/${slug}`,
  linkLabel: "阅读全文",
  date,
  accent: ACCENTS[category],
});

export const collections: Collection[] = [
  {
    slug: "projects",
    title: "项目",
    meta: "5 个开源项目",
    items: [
      {
        logo: "/covers/26.png",
        label: "计算机组成原理可视化 Skill",
        desc: "把 Claude 的可视化能力提炼成独立 Skill，辅助理解计组知识点。",
        href: "https://github.com/zzylanmengqingchuan/claude-computer-organization-visualize",
        linkLabel: "GitHub",
      },
      {
        logo: "/covers/28.png",
        label: "计算机网络可视化 Skill",
        desc: "生成计算机网络相关知识点的交互式可视化内容。",
        href: "https://github.com/zzylanmengqingchuan/claude-netphase-visualize",
        linkLabel: "GitHub",
      },
      {
        logo: "/covers/29.png",
        label: "操作系统可视化 Skill",
        desc: "把操作系统相关概念转化成更容易理解的可视化页面。",
        href: "https://github.com/zzylanmengqingchuan/claude-os-visualize",
        linkLabel: "GitHub",
      },
      {
        logo: "/covers/30.png",
        label: "ModelScope Z-Image-Turbo Skill",
        desc: "使用魔搭社区免费 API 生图的 Skill。",
        href: "https://github.com/zzylanmengqingchuan/modelscope-Z-Image-Turbo-skill",
        linkLabel: "GitHub",
      },
      {
        logo: "/covers/31.png",
        label: "X 文章发布插件",
        desc: "用于发布推特文章的插件，解决图片无法自动上传的问题。",
        href: "https://github.com/zzylanmengqingchuan/x-article-publish",
        linkLabel: "GitHub",
      },
    ],
  },
  {
    slug: "writing",
    title: "文章",
    meta: "18 篇，持续更新",
    items: [
      {
        note: "SuperGrok 订阅升值了：Hermes Agent 接入 xAI，一次订阅解锁全能 AI 工作站",
        body: [
          "Hermes Agent 实际上是一款非常强大的 Agent 工具，并且是开源的。",
          "5 月 15 日 xAI 官方宣布合作后：同一个 SuperGrok 订阅可以直接接入 Hermes Agent，瞬间把 Grok 变成一个 24 小时待命、持久记忆、能控制电脑、接 Telegram/微信/Discord、自主学习、自改进的超级 Agent（Jarvis），而且不用额外花一分钱买 API Key。",
          "Grok 和 Hermes 合作之后，现在 Grok 的搜索、生图、TTS 全部配齐，支出可控。而且对于事实性、时效性的信息和搜索，Grok 应该是最强的，没有之一。",
        ],
        ...article("hermes-agent", "2026-05-17", "AI Agent"),
      },
      {
        note: "一个面向 2030 年的 AI 操作系统是什么样子的",
        body: [
          "最近深度试用了一款 Agent 工具，它的名字叫做 cola。它的定位是面向 2030 年的首个“有灵魂的 AI 操作系统”。",
          "该工具在 2026 年 4 月 2 日开启了首轮内测。早期主要支持 macOS，最近 5 月底已经开放 Windows 下载链接，我从 4 月 8 日开始使用，也见证了它从最开始的 0.2 版本到现在的 0.7.4 版本的逐步更新迭代。",
          "相较于 Claude、ChatGPT 这样的类似工具，Cola 选择的是按量付费，即：你用的多，付的钱就多；你用的少，付的钱就少。",
          "没办法，纵使它有太多的好处，但是对于像我这样的学生而言，我最直观的感觉还是一个字：贵。",
        ],
        ...article("cola-agent", "2026-05-01", "AI Agent"),
      },
      {
        note: "从插件到命令行：第一次上手 Codex CLI，和 Claude Code 有什么不同？",
        body: [
          "其实我之前在 VS Code 里面安装了 Codex 的插件，但是因为昨天我已经体验了 Claude Code 的命令行，我现在想试一下 Codex 的命令行，看看两者有什么不同。",
          "Codex 的命令行工具（CLI）在处理大段内容时表现非常出色，这甚至可以算是一个“世界级”的亮点。",
          "所以整体上来说，Claude Code 和 Codex 在使用方式上没有太大的区别。但在一些细节上面，例如是否可以直接粘贴多行对话，以及 Skill 的加载方式上，还存在细微的差别。",
        ],
        ...article("codex-cli", "2026-04-28", "AI 实践案例"),
      },
      {
        note: "Figma 股价暴跌 7%，Claude Design 再次改写设计行业格局",
        body: [
          "Anthropic 又上线了一个叫做 Claude Design 的东西。发布之后，Figma 应声暴跌了 7.6%。",
          "Claude Design 几乎囊括了所有的设计流，涵盖了从产品原型设计到演示文稿 PPT，再到官方宣传网页搭建以及产品设计等，几乎所有和 Design 相关的内容。",
          "Claude Design 目前的目标或定位，就是把从 0 到可以讨论的原型之间的距离和时间缩短。",
        ],
        ...article("claude-design", "2026-04-22", "AI Agent"),
      },
      {
        note: "Star 数不多，效果惊艳：专为 AI 配图设计的开源绘图 Skill 推荐",
        body: [
          "其实之前我也试过一些画图的 Skill，比如 Obsidian CEO做的这个Excalidraw 绘图以及 Canvas 画布绘图，但我觉得效果都不是很好。",
          "这个仓库虽然也是画图的，但它支持 Draw.io 的架构图、流程图和系统设计图，而且支持导出 PNG 和 PDF 这样的文件格式，这是我很看重的一点。",
          "这就是一个典型的例子：它只有四个 Star，用的人也比较少，开发者本身可能也没什么流量，但是人家这个 skill 用起来确实很不错。所以我推荐大家也去尝试使用一下。",
        ],
        ...article("png-skill", "2026-04-18", "AI 实践案例"),
      },
      {
        note: "Claude Code CLI 多行粘贴问题彻底解决了，这个方案很优雅",
        body: [
          "最近，随着 Agent 逐渐出圈，CLI 又重新回到了舞台的正中央。",
          "一个非常烦人的问题，也是我最近这几天频繁遇到的一个问题，就是我复制了一大段内容，没有办法很好地在终端里面展示出来。",
          "比如说我复制了十行内容，想要作为指令粘贴到终端发给 Claude Code，让大模型去理解和执行。但是粘贴的时候，它只能显示其中的几行，显示不完全，这个现象困扰了我很久。",
        ],
        ...article("cli-paste", "2026-04-15", "AI 实践案例"),
      },
      {
        note: "在 Obsidian 里直接跑终端：Terminal 插件深度使用心得",
        body: [
          "虽然 AI 的热度一直很高，所以现在很多主流的工具都开始支持 CLI，也就是命令行的形式。",
          "但是，我们普通用户其实更加熟悉的是 GUI，也就是图形化界面的形式。究其原因，主要是因为很多用户可能都不是开发者或者技术人员，他们更喜欢在页面上点点点，这种图形化界面的形式可能更适合大部分人。",
          "我之前在公众号“苍何”的文章里面看到了，他是如何使用 CLI 去进行内容创作的工作流，也就是直接把终端嵌入到 Obsidian 里面去。",
        ],
        ...article("obsidian-terminal", "2026-04-10", "AI 实践案例"),
      },
      {
        note: "Typeless 1.0 正式上线：全新特性详解与实际用法介绍",
        body: [
          "今天这篇文章来介绍一下 Typeless 在 Windows 系统正式亮相的 1.0 版本。",
          "其实这个版本在几天之前就已经发布了，我也用了大概一周的时间。我觉得体验还是非常不错的，所以在真正体验了正式的 1.0 版本之后，才向大家介绍这个新版本的一些新功能。",
          "我也是真真切切地感受到了它的好处。它也已经和我相伴了三个月，成为我日常学习创作的得力助手，以及不可或缺的一部分。",
        ],
        ...article("typeless-v2", "2026-03-28", "AI 实践案例"),
      },
      {
        note: "跨设备剪贴板同步，这个开源项目 Syncnboard 真的很推荐",
        body: [
          "今天我想分享一下昨天发现的一个非常有用的小工具。这个工具对我有用，可能对于一些喜欢创作的小伙伴来说也有用。",
          "你需要在不同的软件、不同的工具之间来回切换，进行复制粘贴。但是电脑默认的剪贴板，它可能只支持最近的一些选项，导致你需要复制粘贴之前的内容时，效果就不是很好。",
          "其实跨设备这个功能我并用不到，但是剪贴板工具本身我觉得还是可以去试试的。本来我是想自己 vibe coding 的，但由于我技术能力有限，并不一定能做出这么完整的产品。",
        ],
        ...article("clipboard-syncnboard", "2026-03-25", "AI 实践案例"),
      },
      {
        note: "Claude Code 还是 Codex？半年用户的 Vibe Coding 工作流选择",
        body: [
          "这篇文章来聊一聊我自己 vibe Coding 对于两款工具的选择。这两款工具也是目前市面上用得最多的两款工具：Claude Code 和 CodeX。",
          "我使用 Claude Code 已经半年的时间了，但使用 CodeX 还不到一个月，所以我会对 Claude Code 更加熟悉一些。",
          "从我个人的体感上来说，其实 Claude Code 加上智谱模型这种方式，它的体验会更好一些。这里说的体验主要是指速度和响应上会更快。",
        ],
        ...article("cc-vs-codex", "2026-03-22", "AI Agent"),
      },
      {
        note: "Google Stitch：AI 设计工具的新标杆，效果比想象中还要惊艳",
        body: [
          "Google 推出了一款设计类的工具，叫做 Stitch，最近被不少的播主转发和推荐。",
          "然后就出现很多说这个 Figma 已死，设计已死的这种论调，我非常不喜欢。",
          "这肯定要比从零到一去写的效果好很多，而且自己写出来的肯定达不到这样一种设计的美感。所以我觉得谷歌的这个 Stitch 还是非常 nice 的。",
        ],
        ...article("google-stitch", "2026-03-20", "AI Agent"),
      },
      {
        note: "给个人博客添加 RSS 订阅，并通过 Obsidian 插件自动推送更新",
        body: [
          "这篇文章是关于 RSS 订阅的相关内容，主要记录了我为自己的博客网站添加 RSS 订阅方式的过程。",
          "RSS 这个事情怎么理解呢？如果你不清楚的话，我可以举一个比方：这实际上就是“主动去报亭买报纸”和“订报员送报上门”的区别。",
          "在如今算法推荐大行其道的时代（比如抖音、小红书、今日头条），RSS 显得有些复古，但它拥有一批极其忠诚的用户，甚至被誉为“古典互联网的最后一道防线”。",
          "你选择了个人博客，选择了 RSS 订阅，你就选择了资产沉淀，选择了复利系统，而不是短期流量。",
        ],
        ...article("rss-blog", "2026-03-18", "AI 实践案例"),
      },
      {
        note: "聊聊我和 AI 的这一年",
        body: [
          "第一次参加 少数派 的年度征文活动,2025 年 8 月，我加入了少数派，作为一名内容创作者，我开始发布了自己的一些文章。",
          "作为一名“小镇做题家”，在没上大学之前，我更多的是沉溺在书山题海中，对于外面的世界并不了解。",
          "从2025年1月份 DeepSeek 横空出世，就打响了中国 AI 赶超的第一枪，给了西方国家当头一棒。",
          "在 AI 的时代，大模型的出现好像为这个世界的发展按下了加速键。",
        ],
        ...article("ai-year-review", "2026-03-16", "AI Agent"),
      },
      {
        note: "如何把语雀知识库的笔记全部下载到本地？一个实用的开源项目推荐",
        body: [
          "众所周知，语雀是阿里的一款知识库产品，在 2021 年左右基本上就已经推出了。它主要是一款知识库工具，可以写文档，也有一些自己的特色。",
          "但我一直觉得它的 AI 功能非常烂。相比于其他知识库（比如 ima），同样作为知识库产品，语雀的 AI 功能痛点在于：你只能针对当前文档去问一些问题，不能根据整个知识库进行搜索和提问。",
          "之前我一直觉得，像这种云端存储的内容，如果要能下载到本地，感觉是不太可能的。我使用自己的一个知识库去尝试了一下，发现它现在确实可以下载下来。",
        ],
        ...article("yuque-export", "2026-03-16", "AI 实践案例"),
      },
      {
        note: "关于 Typeless 的一点思考",
        body: [
          "就在 X（原 Twitter）上面看到不少人在推荐 Typeless 语音输入法。确实有一些新用户第一次使用的时候会感觉非常震撼，我现在已经使用三个月了，觉得用起来还是比较顺畅的。",
          "这种处理后的结构化能力，能提高和 AI 交流的效率，而且可以想到哪儿说到哪儿。",
          "但是和人聊天的时候，因为它会去掉一些你的语气和个人的语言风格，所以可能让人感觉不太舒服。其次就是在写作的时候，感觉有些时候它处理得过于结构化了，文字读起来像是 AI 写的，而不像是人写的。",
        ],
        ...article("typeless-reflection", "2026-03-11", "AI 实践案例"),
      },
      {
        note: "Claude Code 老用户初次体验 Codex：功能差异、上手感受与使用建议",
        body: [
          "今天通过一个偶然的机会，订阅了一个月的 chatgpt Plus 会员。",
          "我今天下午使用 CodeX 做了一款 Chrome 浏览器插件，只消耗了 5 小时限额 的 10% 额度，感觉还是非常 nice 的。",
          "Codex 核心定位是 Agent 指挥中心，而不是代码编辑器，它主要是在独立的沙盒环境里运行。",
        ],
        ...article("codex-first-use", "2026-03-08", "AI Agent"),
      },
      {
        note: "05年，20岁，还是没能脱下孔乙己的长衫",
        body: [
          "曾经年少的我，觉得20岁是一个非常遥远的年纪，时至今日，虽然我还是一位学生，但是早已被打上了“成年人”的标签；",
          "2005年，我出生在河南的一个小县城下面的普通小镇，人生的前18年都是在小县城度过的；",
          "没有社团，没有学生会学生组织，我更专注于自我提升，最正确的决定，就是2024年的1月16号，写下了自己的第一篇博客；",
          "20岁仅仅是一个阶段，前方又是一个新的征程，在AI浪潮的冲击下，或许前方充满了不确定性，但是我们都要大胆的走下去；",
        ],
        ...article("age-20-growth", "2025-06-30", "其他"),
      },
      {
        note: "工具从来不是终点，而是起点",
        body: [
          "其实我的公众号的文章断更了好几天，不是没有写，是懒得发，因为这个发文章的过程真的是太痛苦了。",
          "昨天本来想着发一下的，结果昨天使用一个排版编辑器的时候，他直接崩掉了，我真的服了啊。",
          "读万卷书不如行万里路，行万里路不如阅人无数，阅人无数不如名师指路。身边如果有一位懂这个相关的技术的大佬，能够给你答疑，解决你的困惑，可以起到事半功倍的效果。",
          "在这种事情上面，要么花时间，要么花钱，相比之下，我的选择是购买插件，因为我认为效率更重要。",
        ],
        ...article("typora-to-obsidian", "2025-06-12", "AI 实践案例"),
      },
    ],
  },
  {
    slug: "journey",
    title: "足迹",
    meta: "从河南小镇到天津",
    items: [
      {
        src: "/covers/20.png",
        caption: "朱庄镇第一中心小学",
        desc: "2011–2016 · 河南",
      },
      { src: "/covers/21.png", caption: "城关镇实验小学", desc: "2016–2017 · 河南" },
      {
        src: "/covers/22.png",
        caption: "桐柏县方树群中学",
        desc: "2017–2020 · 河南桐柏",
      },
      {
        src: "/covers/23.png",
        caption: "桐柏县第一高级中学",
        desc: "2020–2023 · 河南桐柏",
      },
      {
        src: "/covers/24.png",
        caption: "天津中德应用技术大学",
        desc: "2023–至今 · 天津 · 软件工程",
      },
      { src: "/covers/16.png", caption: "写下第一篇博客", desc: "2024 年 1 月 · 写作" },
      {
        src: "/covers/17.png",
        caption: "从技术博客到内容创作",
        desc: "2025 · 创作",
      },
      {
        src: "/covers/18.png",
        caption: "成为 AI Agent 的深度用户",
        desc: "2025–至今 · AI",
      },
      {
        src: "/covers/19.png",
        caption: "建立自己的写作工作流",
        desc: "2025.6–至今 · 学习",
      },
    ],
  },
  {
    slug: "tools",
    title: "推荐",
    meta: "6 个趁手的工具",
    items: [
      {
        logo: "/tools/cola.png",
        fit: "contain",
        label: "Cola",
        desc: "面向 2030 年的「有灵魂的 AI 操作系统」。我的邀请码：KOL-TMN3KD83。",
        href: "https://colaos.ai",
        linkLabel: "官网",
      },
      {
        logo: "/tools/typeless.png",
        fit: "contain",
        label: "Typeless",
        desc: "AI 语音输入法，想到哪儿说到哪儿，写作和沟通效率翻倍。",
        href: "https://www.typeless.com/refer?code=QZODE3F",
        linkLabel: "官网（推荐链接）",
      },
      {
        logo: "/tools/obsidian.svg",
        fit: "contain",
        label: "Obsidian",
        desc: "我的知识管理和公众号写作工作流核心。",
        href: "https://obsidian.md",
        linkLabel: "官网",
      },
      {
        logo: "/tools/typora.png",
        fit: "contain",
        label: "Typora",
        desc: "陪伴我最久的 Markdown 编辑器，写作进阶的起点。",
        href: "https://typora.io",
        linkLabel: "官网",
      },
      {
        logo: "/tools/readwise.png",
        fit: "contain",
        label: "Readwise Reader",
        desc: "信息聚合阅读器，所有稍后读内容的统一入口。",
        href: "https://readwise.io",
        linkLabel: "官网",
      },
      {
        logo: "/tools/note2mp.svg",
        fit: "contain",
        label: "NoteToMP",
        desc: "Obsidian 插件，一键把笔记发布到微信公众号，样式完整保留。",
        href: "https://github.com/sunbooshi/note-to-mp",
        linkLabel: "GitHub",
      },
    ],
  },
];

/* A stack of identically-shaped cards reads as a template. Cycling shapes and
   hanging them at different heights makes a folder look like real things stuffed
   into it. Photos vary the most; logos want to stay square and paper stays
   portrait, so those cycles only vary width and how far they're pushed in. */
const SHAPES = {
  photo: [
    { w: 34, ratio: "4/5", top: 5 },
    { w: 44, ratio: "4/3", top: 9 },
    { w: 37, ratio: "1/1", top: 4 },
    { w: 42, ratio: "3/2", top: 10 },
    { w: 32, ratio: "3/4", top: 6 },
  ],
  logo: [
    { w: 36, ratio: "1/1", top: 6 },
    { w: 40, ratio: "1/1", top: 10 },
    { w: 34, ratio: "1/1", top: 4 },
    { w: 38, ratio: "1/1", top: 12 },
  ],
  /* Pages, not cards: same-ish widths but genuinely different heights, like a
     sheaf of manuscripts rather than a template. */
  note: [
    { w: 33, ratio: "3/4.6", top: 3 },
    { w: 36, ratio: "3/3.8", top: 10 },
    { w: 32, ratio: "3/5", top: 1 },
    { w: 35, ratio: "3/4.2", top: 12 },
  ],
};

export type Card = ReturnType<typeof normalise>[number];

/** Resolves the loose authoring format into a kind plus a concrete shape. */
export function normalise(items: CollectionItem[]) {
  return items.map((item, i) => {
    const value = typeof item === "string" ? { src: item } : item;
    const kind = "logo" in value ? "logo" : "note" in value ? "note" : "photo";
    const cycle = SHAPES[kind];
    return { kind, ...cycle[i % cycle.length], ...value } as {
      kind: "photo" | "logo" | "note";
      w: number;
      ratio: string;
      top: number;
      src?: string;
      caption?: string;
      desc?: string;
      logo?: string;
      label?: string;
      fit?: "cover" | "contain";
      note?: string;
      body?: string[];
      date?: string;
      accent?: string;
      href?: string;
      linkLabel?: string;
    };
  });
}

export const findCollection = (slug: string) =>
  collections.find((c) => c.slug === slug);
