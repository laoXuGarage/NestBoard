/* 默认书签：未登录访客看到的公共站点导航（从线上数据导出，登录后走真实接口） */
export interface DefaultGroup {
  id: number
  title: string
  icon: string
  sort: number
  isPrivate: boolean
  items: Record<string, any>[]
}

export const DEFAULT_BOOKMARKS: DefaultGroup[] = [
  {
    "id": 29,
    "title": "人工智慧",
    "icon": "",
    "sort": 1,
    "isPrivate": false,
    "items": [
      {
        "id": 490,
        "title": "OpenDoor",
        "url": "https://ai.opendoor.cn",
        "lanUrl": "https://ai.opensdoor.cc",
        "icon": {
          "itemType": 2,
          "src": "/uploads/igoutu/u1/igoutu-30099.png",
          "text": "",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [
          {
            "title": "内网链接",
            "url": "https://ai.opensdoor.cc"
          }
        ],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 1,
        "itemIconGroupId": 29
      },
      {
        "id": 460,
        "title": "Gemini",
        "url": "https://gemini.google.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--thesvg-color--gemini.svg",
          "text": "",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "谷歌的 AI Chat ",
        "openMethod": 2,
        "pinned": false,
        "sort": 2,
        "itemIconGroupId": 29
      },
      {
        "id": 463,
        "title": "ChatGPT",
        "url": "https://chat.openai.com/",
        "lanUrl": "https://openai.com/zh-Hans-CN/api/",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--selfhst--chatgpt.svg",
          "text": "",
          "backgroundColor": "#2a2a2a6b",
          "scale": -4
        },
        "extraLinks": [
          {
            "title": "内网链接",
            "url": "https://openai.com/zh-Hans-CN/api/"
          }
        ],
        "description": "OpenAI 的 ChatGPT",
        "openMethod": 2,
        "pinned": false,
        "sort": 3,
        "itemIconGroupId": 29
      },
      {
        "id": 467,
        "title": "Claude",
        "url": "https://claude.ai",
        "lanUrl": "https://claude.ai",
        "icon": {
          "itemType": 2,
          "src": "/uploads/igoutu/u1/igoutu-zQjzFjPpT2Ek.png",
          "text": "logos:claude-icon",
          "backgroundColor": "#00000000"
        },
        "extraLinks": [
          {
            "title": "内网链接",
            "url": "https://claude.ai"
          }
        ],
        "description": "国际三大AI模型之一",
        "openMethod": 2,
        "pinned": false,
        "sort": 4,
        "itemIconGroupId": 29
      },
      {
        "id": 465,
        "title": "Copilot",
        "url": "https://copilot.microsoft.com",
        "lanUrl": "https://www.bing.com/chat?q=Microsoft+Copilot&FORM=hpcodx",
        "icon": {
          "itemType": 2,
          "src": "/uploads/igoutu/u1/igoutu-PxQoyT1s0uFh.png",
          "text": "mingcute:copilot-fill",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [
          {
            "title": "内网链接",
            "url": "https://www.bing.com/chat?q=Microsoft+Copilot&FORM=hpcodx"
          }
        ],
        "description": "微软的人工智能：Copilot",
        "openMethod": 2,
        "pinned": false,
        "sort": 5,
        "itemIconGroupId": 29
      },
      {
        "id": 464,
        "title": "Perplexity",
        "url": "https://www.perplexity.ai/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--logos--perplexity-icon.svg",
          "text": "logos:perplexity-icon",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 6,
        "itemIconGroupId": 29
      },
      {
        "id": 459,
        "title": "NotebookLM",
        "url": "https://notebooklm.google.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/site-icon/u1/site--notebooklm.google.com--45341e43944c7af7.svg",
          "text": "simple-icons:notebooklm",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 7,
        "itemIconGroupId": 29
      },
      {
        "id": 482,
        "title": "HuggingFace",
        "url": "https://huggingface.co/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--devicon--huggingface.svg",
          "text": "simple-icons:huggingface",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 8,
        "itemIconGroupId": 29
      },
      {
        "id": 462,
        "title": "SkyWork",
        "url": "https://skywork.ai/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--thesvg-color--skywork.svg",
          "text": "si:ai-fill",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 9,
        "itemIconGroupId": 29
      },
      {
        "id": 461,
        "title": "即梦AI",
        "url": "https://jimeng.jianying.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify-mono--thesvg--jimeng.svg",
          "text": "mingcute:ai-fill",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 10,
        "itemIconGroupId": 29
      },
      {
        "id": 468,
        "title": "Manus",
        "url": "https://manus.im/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--thesvg-color--manus-light.svg",
          "text": "",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 11,
        "itemIconGroupId": 29
      },
      {
        "id": 470,
        "title": "MiniMax",
        "url": "https://www.minimaxi.com/",
        "lanUrl": "https://www.minimax.io/",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--logos--minimax-icon.svg",
          "text": "lineicons:opera-mini",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [
          {
            "title": "内网链接",
            "url": "https://www.minimax.io/"
          }
        ],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 12,
        "itemIconGroupId": 29
      },
      {
        "id": 471,
        "title": "Meta AI",
        "url": "https://www.meta.ai",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "logos:meta-icon",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 13,
        "itemIconGroupId": 29
      },
      {
        "id": 472,
        "title": "Grok",
        "url": "https://grok.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/site-icon/u1/site--grok.com--3a5a21fd88a848ad.ico",
          "text": "mingcute:grok-fill",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 14,
        "itemIconGroupId": 29
      },
      {
        "id": 473,
        "title": "Groq",
        "url": "https://groq.com",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--thesvg-color--groq.svg",
          "text": "ph:goodreads-logo-fill",
          "backgroundColor": "#2a2a2a6b",
          "scale": -8
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 15,
        "itemIconGroupId": 29
      },
      {
        "id": 474,
        "title": "Qwen",
        "url": "https://chat.qwen.ai/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/site-icon/u1/site--chat.qwen.ai--e7b825056304655f.png",
          "text": "ix:ai",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 16,
        "itemIconGroupId": 29
      },
      {
        "id": 475,
        "title": "DeepSeek",
        "url": "https://chat.deepseek.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/igoutu/u1/igoutu-YWOidjGxCpFW.png",
          "text": "twemoji:dolphin",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 17,
        "itemIconGroupId": 29
      },
      {
        "id": 477,
        "title": "智谱清言",
        "url": "https://chatglm.cn/main/alltoolsdetail",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--thesvg-color--zhipu.svg",
          "text": "cryptocurrency-color:aion",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "国内顶尖的AI模型",
        "openMethod": 2,
        "pinned": false,
        "sort": 18,
        "itemIconGroupId": 29
      },
      {
        "id": 478,
        "title": "豆包",
        "url": "https://www.doubao.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--thesvg-color--doubao.svg",
          "text": "streamline-emojis:panda-face",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "全面的AI模型",
        "openMethod": 2,
        "pinned": false,
        "sort": 19,
        "itemIconGroupId": 29
      },
      {
        "id": 479,
        "title": "KiMi",
        "url": "https://kimi.moonshot.cn",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify-mono--codicon--kimi.svg",
          "text": "devicon:kotlin",
          "backgroundColor": "#2a2a2a6b",
          "scale": -4
        },
        "extraLinks": [],
        "description": "强大的文档处理模型",
        "openMethod": 2,
        "pinned": false,
        "sort": 20,
        "itemIconGroupId": 29
      },
      {
        "id": 481,
        "title": "Ollama",
        "url": "https://ollama.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--selfhst--ollama.svg",
          "text": "simple-icons:ollama",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 21,
        "itemIconGroupId": 29
      }
    ]
  },
  {
    "id": 33,
    "title": "视频资讯",
    "icon": "",
    "sort": 2,
    "isPrivate": false,
    "items": [
      {
        "id": 515,
        "title": "Google",
        "url": "https://www.google.com/ncr",
        "lanUrl": "https://www.google.com",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "devicon:google",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [
          {
            "title": "内网链接",
            "url": "https://www.google.com"
          }
        ],
        "description": "谷歌搜索引擎",
        "openMethod": 2,
        "pinned": false,
        "sort": 1,
        "itemIconGroupId": 33
      },
      {
        "id": 516,
        "title": "Bing",
        "url": "https://www.bing.com/?cc=us",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "logos:bing",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 2,
        "itemIconGroupId": 33
      },
      {
        "id": 514,
        "title": "Reddit",
        "url": "https://www.reddit.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "logos:reddit-icon",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 3,
        "itemIconGroupId": 33
      },
      {
        "id": 517,
        "title": "维基百科",
        "url": "https://zh.wikipedia.org/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/igoutu/u1/igoutu-Z7mV9DOTOTRC.png",
          "text": "fontisto:wikipedia",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 4,
        "itemIconGroupId": 33
      },
      {
        "id": 518,
        "title": "Youtube",
        "url": "https://www.youtube.com/",
        "lanUrl": "https://www.youtube.com/",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "logos:youtube-icon",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [
          {
            "title": "内网链接",
            "url": "https://www.youtube.com/"
          }
        ],
        "description": "传说的油管",
        "openMethod": 2,
        "pinned": false,
        "sort": 5,
        "itemIconGroupId": 33
      },
      {
        "id": 519,
        "title": "Netflix",
        "url": "https://www.netflix.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/igoutu/u1/igoutu-um5dCVVoxl11.png",
          "text": "",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "拼命的 Netflix",
        "openMethod": 2,
        "pinned": false,
        "sort": 6,
        "itemIconGroupId": 33
      },
      {
        "id": 520,
        "title": "Disney+",
        "url": "https://www.disneyplus.com",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/site-icon/u1/site--disneyplus.com--2fddcac259b63b87.ico",
          "text": "cbi:disney-plus-alt",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "很难访问的 Disney+",
        "openMethod": 2,
        "pinned": false,
        "sort": 7,
        "itemIconGroupId": 33
      },
      {
        "id": 521,
        "title": "HBO Max",
        "url": "https://www.max.com",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "cbi:hbo",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 8,
        "itemIconGroupId": 33
      },
      {
        "id": 522,
        "title": "TikTok",
        "url": "https://www.tiktok.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "logos:tiktok-icon",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 9,
        "itemIconGroupId": 33
      },
      {
        "id": 523,
        "title": "Spotify",
        "url": "https://open.spotify.com",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "logos:spotify-icon",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "音乐的所有信息",
        "openMethod": 2,
        "pinned": false,
        "sort": 10,
        "itemIconGroupId": 33
      },
      {
        "id": 527,
        "title": "BBC中文",
        "url": "https://www.bbc.com/zhongwen/simp",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--thesvg-color--bbc-news.svg",
          "text": "cbi:bbc",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 11,
        "itemIconGroupId": 33
      },
      {
        "id": 528,
        "title": "DW中文",
        "url": "https://www.dw.com/zh",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify-mono--arcticons--dw.svg",
          "text": "",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 12,
        "itemIconGroupId": 33
      },
      {
        "id": 529,
        "title": "纽约时报",
        "url": "https://cn.nytimes.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify-mono--tabler--brand-nytimes.svg",
          "text": "tabler:brand-nytimes",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 13,
        "itemIconGroupId": 33
      },
      {
        "id": 531,
        "title": "Baidu",
        "url": "https://www.baidu.com",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--thesvg-color--baidu.svg",
          "text": "ant-design:baidu-outlined",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 14,
        "itemIconGroupId": 33
      },
      {
        "id": 532,
        "title": "微博",
        "url": "https://m.weibo.cn/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/igoutu/u1/igoutu-HKOyzGIpYhPA.png",
          "text": "simple-icons:sinaweibo",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 15,
        "itemIconGroupId": 33
      },
      {
        "id": 533,
        "title": "今日头条",
        "url": "https://www.toutiao.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/site-icon/u1/site--toutiao.com--0127c1750b9cf97c.ico",
          "text": "icon-park-outline:jinritoutiao",
          "backgroundColor": "#2a2a2a6b",
          "scale": -4
        },
        "extraLinks": [],
        "description": "国内中老年人最爱",
        "openMethod": 2,
        "pinned": false,
        "sort": 16,
        "itemIconGroupId": 33
      },
      {
        "id": 534,
        "title": "知乎",
        "url": "https://www.zhihu.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/site-icon/u1/site--zhihu.com--a39f7870e67dee40.png",
          "text": "simple-icons:zhihu",
          "backgroundColor": "#2a2a2a6b",
          "scale": -4
        },
        "extraLinks": [],
        "description": "人在美国，刚下飞机",
        "openMethod": 2,
        "pinned": false,
        "sort": 17,
        "itemIconGroupId": 33
      },
      {
        "id": 535,
        "title": "抖音",
        "url": "https://www.douyin.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "/uploads/2025/6/10/652b4bb42f183163f912c0563c204760.ico",
          "text": "logos:tiktok-icon",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 18,
        "itemIconGroupId": 33
      },
      {
        "id": 537,
        "title": "Bilibili",
        "url": "https://www.bilibili.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/igoutu/u1/igoutu-l87yXVtzuGWB.png",
          "text": "mingcute:bilibili-fill",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "异次元人群集聚地",
        "openMethod": 2,
        "pinned": false,
        "sort": 20,
        "itemIconGroupId": 33
      },
      {
        "id": 538,
        "title": "小红书",
        "url": "https://www.xiaohongshu.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--thesvg-color--xiaohongshu.svg",
          "text": "simple-icons:xiaohongshu",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 21,
        "itemIconGroupId": 33
      },
      {
        "id": 539,
        "title": "豆瓣",
        "url": "https://www.douban.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--thesvg-color--douban.svg",
          "text": "ri:douban-fill",
          "backgroundColor": "#2a2a2a6b",
          "scale": -4
        },
        "extraLinks": [],
        "description": "电影、电视剧集结",
        "openMethod": 2,
        "pinned": false,
        "sort": 22,
        "itemIconGroupId": 33
      },
      {
        "id": 540,
        "title": "懂车帝",
        "url": "https://www.dongchedi.com",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "icon-park-outline:dongchedi",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "最懂车，买车前必看参考",
        "openMethod": 2,
        "pinned": false,
        "sort": 23,
        "itemIconGroupId": 33
      },
      {
        "id": 541,
        "title": "CSDN",
        "url": "https://blog.csdn.net/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "noto-v1:file-cabinet",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 24,
        "itemIconGroupId": 33
      }
    ]
  },
  {
    "id": 28,
    "title": "服务应用",
    "icon": "",
    "sort": 3,
    "isPrivate": false,
    "items": [
      {
        "id": 615,
        "title": "常用服务",
        "url": "https://blog.nestboard.local/market",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/site-icon/u1/site--blog.nestboard.local--683f8ed6e85d30a8.svg",
          "text": "",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 1,
        "itemIconGroupId": 28
      },
      {
        "id": 619,
        "title": "Topip",
        "url": "https://topip.sbs",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/site-icon/u1/site--topip.sbs--021b75e03508ac5d.svg",
          "text": "",
          "backgroundColor": "#00000000"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 2,
        "itemIconGroupId": 28
      },
      {
        "id": 620,
        "title": "Downman",
        "url": "https://downman.sbs",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/site-icon/u1/site--downman.sbs--7dcf907e311986e8.svg",
          "text": "",
          "backgroundColor": "#00000000"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 3,
        "itemIconGroupId": 28
      },
      {
        "id": 618,
        "title": "Canva",
        "url": "https://www.canva.com",
        "lanUrl": "https://www.canva.cn",
        "icon": {
          "itemType": 2,
          "src": "/uploads/site-icon/u1/site--canva.com--eec657055fc52a80.ico",
          "text": "",
          "backgroundColor": "#00000000",
          "scale": -2
        },
        "extraLinks": [
          {
            "title": "国内特供版",
            "url": "https://www.canva.cn"
          }
        ],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 4,
        "itemIconGroupId": 28
      },
      {
        "id": 444,
        "title": "Github",
        "url": "https://github.com",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "mdi:github",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 5,
        "itemIconGroupId": 28
      },
      {
        "id": 445,
        "title": "Aliyun",
        "url": "https://cn.aliyun.com",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "fluent-color:cloud-16",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 6,
        "itemIconGroupId": 28
      },
      {
        "id": 446,
        "title": "NameSilo",
        "url": "https://www.namesilo.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/iconify/u1/iconify--thesvg-color--namesilo.svg",
          "text": "mdi:dns",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 7,
        "itemIconGroupId": 28
      },
      {
        "id": 447,
        "title": "CloudFlare",
        "url": "https://www.cloudflare.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "devicon:cloudflare",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 8,
        "itemIconGroupId": 28
      },
      {
        "id": 448,
        "title": "谷歌云盘",
        "url": "https://drive.google.com/drive/home?dmr=1&ec=wgc-drive-globalnav-goto",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "logos:google-drive",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 9,
        "itemIconGroupId": 28
      },
      {
        "id": 449,
        "title": "谷歌翻译",
        "url": "https://translate.google.com",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "marketeq:translate",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 10,
        "itemIconGroupId": 28
      },
      {
        "id": 452,
        "title": "娃娃工具",
        "url": "https://www.iamwawa.cn/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "noto:toolbox",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 13,
        "itemIconGroupId": 28
      },
      {
        "id": 453,
        "title": "Tool.lu",
        "url": "https://tool.lu",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "fluent-emoji:toolbox",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 14,
        "itemIconGroupId": 28
      },
      {
        "id": 454,
        "title": "微软激活",
        "url": "https://massgrave.dev/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/igoutu/u1/igoutu-22989.png",
          "text": "logos:microsoft-windows-icon",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 15,
        "itemIconGroupId": 28
      }
    ]
  },
  {
    "id": 34,
    "title": "资源下载",
    "icon": "",
    "sort": 4,
    "isPrivate": false,
    "items": [
      {
        "id": 544,
        "title": "Iconify",
        "url": "https://icon-sets.iconify.design/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0ODAiIGhlaWdodD0iNDgwIiB2aWV3Qm94PSIwIDAgMjQgMjQiPgoJPG1hc2sgaWQ9ImxpbmVNZEljb25pZnkyU3RhdGljVHdvdG9uZTAiPgoJCTxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzgwODA4MCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjIiPgoJCQk8cGF0aCBzdHJva2U9IiMzMzMzMzMiIHN0cm9rZS13aWR0aD0iMS41IiBkPSJNMy4yNSAyMi4yNWgxNy41IiAvPgoJCQk8cGF0aCBzdHJva2U9IiMzMzMzMzMiIGQ9Ik03IDN2MyIgLz4KCQkJPHBhdGggZD0iTTUgOHYxMWgxNHYtMTEiIC8+CgkJCTxwYXRoIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSI0IiBkPSJNMTIgMTZ2NC41TTEyIDNsOC41IDUuNSIgLz4KCQkJPHBhdGggZD0iTTEyIDNsOC41IDUuNSIgLz4KCQkJPHBhdGggc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjQiIGQ9Ik0xMiAzbC04LjUgNS41IiAvPgoJCQk8cGF0aCBkPSJNMTIgM2wtOC41IDUuNSIgLz4KCQkJPHBhdGggc3Ryb2tlPSIjZmZmIiBkPSJNMTIgMTEuNXY5IiAvPgoJCTwvZz4KCQk8Y2lyY2xlIGN4PSIxMiIgY3k9IjExLjUiIHI9IjMuNSIgLz4KCQk8Y2lyY2xlIGN4PSIxMiIgY3k9IjExLjUiIHI9IjEuNSIgZmlsbD0iI2ZmZiIgLz4KCTwvbWFzaz4KCTxyZWN0IHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgZmlsbD0iIzAwM2ZiMyIgbWFzaz0idXJsKCNsaW5lTWRJY29uaWZ5MlN0YXRpY1R3b3RvbmUwKSIgLz4KPC9zdmc+",
          "text": "line-md:iconify2-static-twotone",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 1,
        "itemIconGroupId": 34
      },
      {
        "id": 546,
        "title": "Fandom",
        "url": "https://logos.fandom.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "fluent-color:design-ideas-48",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 3,
        "itemIconGroupId": 34
      },
      {
        "id": 547,
        "title": "SeekLogo",
        "url": "https://seeklogo.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "tdesign:logo-cnb-filled",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 4,
        "itemIconGroupId": 34
      },
      {
        "id": 549,
        "title": "Z-Library",
        "url": "https://zh.1lib.sk/?signAll=1&ts=1850",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "vscode-icons:folder-type-library",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "全球最牛批的电子书",
        "openMethod": 2,
        "pinned": false,
        "sort": 7,
        "itemIconGroupId": 34
      },
      {
        "id": 554,
        "title": "Kwrt",
        "url": "https://openwrt.ai",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "simple-icons:openwrt",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 18,
        "itemIconGroupId": 34
      },
      {
        "id": 561,
        "title": "Gamer520",
        "url": "https://www.gamer520.com/",
        "lanUrl": "https://www.gamer520.blog/",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "twemoji:video-game",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [
          {
            "title": "内网链接",
            "url": "https://www.gamer520.blog/"
          }
        ],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 25,
        "itemIconGroupId": 34
      },
      {
        "id": 563,
        "title": "MSDN,ITY",
        "url": "https://next.itellyou.cn",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "logos:appveyor",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "微软最全的下载",
        "openMethod": 2,
        "pinned": false,
        "sort": 29,
        "itemIconGroupId": 34
      },
      {
        "id": 564,
        "title": "Are-U-OK",
        "url": "https://github.com/AUK9527/Are-u-ok",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "tabler:brand-github-filled",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 30,
        "itemIconGroupId": 34
      },
      {
        "id": 566,
        "title": "ApkPure",
        "url": "https://apkpure.com",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "devicon:android",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "APK下载（广告天堂）",
        "openMethod": 2,
        "pinned": false,
        "sort": 32,
        "itemIconGroupId": 34
      },
      {
        "id": 567,
        "title": "OpenWRT",
        "url": "https://x86.cooluc.com",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "icon-park:router",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 33,
        "itemIconGroupId": 34
      },
      {
        "id": 568,
        "title": "工具帮",
        "url": "https://cn.piliapp.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "bi:tools",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 34,
        "itemIconGroupId": 34
      }
    ]
  },
  {
    "id": 30,
    "title": "金融经济",
    "icon": "",
    "sort": 5,
    "isPrivate": false,
    "items": [
      {
        "id": 491,
        "title": "TradingView",
        "url": "https://cn.tradingview.com/chart/zy5cY6H2/?symbol=SSE%3A000001",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "flat-color-icons:neutral-trading",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "最好的交易图形",
        "openMethod": 2,
        "pinned": false,
        "sort": 3,
        "itemIconGroupId": 30
      },
      {
        "id": 492,
        "title": "PayPal",
        "url": "https://www.paypal.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "logos:paypal",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 7,
        "itemIconGroupId": 30
      },
      {
        "id": 493,
        "title": "OKX",
        "url": "https://www.okx.com",
        "lanUrl": "https://www.okx.com/zh-hans/trade-swap-strategy/ordi-usdt-swap",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "token:okx",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [
          {
            "title": "内网链接",
            "url": "https://www.okx.com/zh-hans/trade-swap-strategy/ordi-usdt-swap"
          }
        ],
        "description": "区块链骗子聚众地",
        "openMethod": 2,
        "pinned": false,
        "sort": 8,
        "itemIconGroupId": 30
      },
      {
        "id": 494,
        "title": "Binance",
        "url": "https://binance.com",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "token-branded:binance",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 9,
        "itemIconGroupId": 30
      },
      {
        "id": 495,
        "title": "Gate",
        "url": "https://www.gate.com/zh",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "token-branded:gate-io",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 10,
        "itemIconGroupId": 30
      },
      {
        "id": 496,
        "title": "雪球",
        "url": "https://xueqiu.com",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "noto-v1:snowflake",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 11,
        "itemIconGroupId": 30
      },
      {
        "id": 497,
        "title": "问财",
        "url": "https://www.iwencai.com/unifiedwap/home/index",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "emojione-v1:money-bag",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 12,
        "itemIconGroupId": 30
      },
      {
        "id": 503,
        "title": "FastBull",
        "url": "https://www.fastbull.com/cn",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "icon-park:finance",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 20,
        "itemIconGroupId": 30
      }
    ]
  },
  {
    "id": 35,
    "title": "网络工具",
    "icon": "",
    "sort": 6,
    "isPrivate": false,
    "items": [
      {
        "id": 574,
        "title": "CloudFlare 测速",
        "url": "https://speed.cloudflare.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/site-icon/u1/site--speed.cloudflare.com--f8cba0ecad834b9c.png",
          "text": "line-md:speed-twotone-loop",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 1,
        "itemIconGroupId": 35
      },
      {
        "id": 575,
        "title": "Fast 测速",
        "url": "https://fast.com/zh/cn",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/site-icon/u1/site--fast.com--ef93d28f169353bb.png",
          "text": "line-md:speed-twotone-loop",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "网飞的网络测速",
        "openMethod": 2,
        "pinned": false,
        "sort": 2,
        "itemIconGroupId": 35
      },
      {
        "id": 576,
        "title": "SpeedCheck",
        "url": "https://www.speedcheck.org/",
        "lanUrl": "",
        "icon": {
          "itemType": 2,
          "src": "/uploads/site-icon/u1/site--speedcheck.org--639d718a953428cb.png",
          "text": "line-md:speed-twotone-loop",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 3,
        "itemIconGroupId": 35
      },
      {
        "id": 577,
        "title": "SpeedTest.net",
        "url": "https://www.speedtest.net/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "line-md:speed-twotone-loop",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 4,
        "itemIconGroupId": 35
      },
      {
        "id": 578,
        "title": "SpeedTest.cn",
        "url": "https://www.speedtest.cn",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "line-md:speed-twotone-loop",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 5,
        "itemIconGroupId": 35
      },
      {
        "id": 579,
        "title": "中科大测速",
        "url": "https://test.ustc.edu.cn",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "line-md:speed-twotone-loop",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 6,
        "itemIconGroupId": 35
      },
      {
        "id": 580,
        "title": "IP纯净度",
        "url": "https://scamalytics.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "arcticons:scam-shield",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 7,
        "itemIconGroupId": 35
      },
      {
        "id": 581,
        "title": "DNS检测",
        "url": "https://www.boce.com/dns",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "eos-icons:dns",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 8,
        "itemIconGroupId": 35
      },
      {
        "id": 582,
        "title": "DNS查询",
        "url": "https://whatsmydns.me/zh",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "eos-icons:dns",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 9,
        "itemIconGroupId": 35
      },
      {
        "id": 584,
        "title": "DNS Check",
        "url": "https://www.dnscheck.tools/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "iconoir:voice-scan",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 11,
        "itemIconGroupId": 35
      },
      {
        "id": 586,
        "title": "Whoer",
        "url": "https://whoer.net/zh/dns-leak-test",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "flat-color-icons:org-unit",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "DNS 泄露检测",
        "openMethod": 2,
        "pinned": false,
        "sort": 14,
        "itemIconGroupId": 35
      },
      {
        "id": 587,
        "title": "DNS Leaktest",
        "url": "https://dnsleaktest.org/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "marketeq:scan-alt",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 15,
        "itemIconGroupId": 35
      },
      {
        "id": 588,
        "title": "BrowserLeaks",
        "url": "https://browserleaks.com/dns",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "flat-color-icons:org-unit",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "DNS 泄露检测",
        "openMethod": 2,
        "pinned": false,
        "sort": 16,
        "itemIconGroupId": 35
      },
      {
        "id": 590,
        "title": "DNSLeakTest",
        "url": "https://www.dnsleaktest.com",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "flat-color-icons:org-unit",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "DNS 泄露检测",
        "openMethod": 2,
        "pinned": false,
        "sort": 19,
        "itemIconGroupId": 35
      },
      {
        "id": 591,
        "title": "BrowserScan",
        "url": "https://www.browserscan.net/zh/dns-leak",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "iconoir:voice-scan",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 20,
        "itemIconGroupId": 35
      },
      {
        "id": 592,
        "title": "IPLeak",
        "url": "https://ipleak.net",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "flat-color-icons:org-unit",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "DNS 泄露检测",
        "openMethod": 2,
        "pinned": false,
        "sort": 21,
        "itemIconGroupId": 35
      },
      {
        "id": 594,
        "title": "IP-Score",
        "url": "https://ip-score.com/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "flat-color-icons:org-unit",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "网络全方位检查",
        "openMethod": 2,
        "pinned": false,
        "sort": 23,
        "itemIconGroupId": 35
      },
      {
        "id": 595,
        "title": "Ping0",
        "url": "https://ping0.cc",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "cib:pingup",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 24,
        "itemIconGroupId": 35
      },
      {
        "id": 596,
        "title": "IPinfo",
        "url": "https://ipinfo.io/what-is-my-ip",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "token-branded:lava-network",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 25,
        "itemIconGroupId": 35
      },
      {
        "id": 599,
        "title": "IP125",
        "url": "https://ip125.com",
        "lanUrl": "https://ip125.com",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "emojione-v1:three-networked-computers",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [
          {
            "title": "内网链接",
            "url": "https://ip125.com"
          }
        ],
        "description": "ip125 的内外IP检测",
        "openMethod": 2,
        "pinned": false,
        "sort": 30,
        "itemIconGroupId": 35
      },
      {
        "id": 600,
        "title": "SKK",
        "url": "https://ip.skk.moe",
        "lanUrl": "https://ip.skk.moe",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "emojione-v1:three-networked-computers",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [
          {
            "title": "内网链接",
            "url": "https://ip.skk.moe"
          }
        ],
        "description": "skk 的内外IP检测",
        "openMethod": 2,
        "pinned": false,
        "sort": 31,
        "itemIconGroupId": 35
      },
      {
        "id": 601,
        "title": "IP111",
        "url": "http://ip111.cn",
        "lanUrl": "http://ip111.cn",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "emojione-v1:three-networked-computers",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [
          {
            "title": "内网链接",
            "url": "http://ip111.cn"
          }
        ],
        "description": "ip111 的内外IP检测",
        "openMethod": 2,
        "pinned": false,
        "sort": 32,
        "itemIconGroupId": 35
      },
      {
        "id": 604,
        "title": "IPW.cn",
        "url": "https://ipw.cn/",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "mdi:ip-network",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 35,
        "itemIconGroupId": 35
      },
      {
        "id": 605,
        "title": "Test-IPV6",
        "url": "https://test-ipv6.com",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "icon-park:network-tree",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 36,
        "itemIconGroupId": 35
      },
      {
        "id": 606,
        "title": "IPv6.Google",
        "url": "https://ipv6test.google.com",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "oui:ip",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 37,
        "itemIconGroupId": 35
      },
      {
        "id": 607,
        "title": "Vultr",
        "url": "https://nj-us-ipv6.vultr.com",
        "lanUrl": "",
        "icon": {
          "itemType": 3,
          "src": "",
          "text": "oui:ip",
          "backgroundColor": "#2a2a2a6b"
        },
        "extraLinks": [],
        "description": "",
        "openMethod": 2,
        "pinned": false,
        "sort": 38,
        "itemIconGroupId": 35
      }
    ]
  }
]
