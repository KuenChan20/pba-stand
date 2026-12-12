"use strict";
window.PBA_THEME = {
  "race3d": true,
  "platform": {
    "gameName": "PHYSICS BIZARRE ADVENTURE",
    "gameNameZh": "物理の奇妙冒險",
    "tagline": "Defeat the Stand Users. Master the Universe.",
    "taglineEn": "Let's battle with Scientist Stand Users — Turn knowledge into your Stand.",
    "taglineZh": "以物理知識，擊破科學家替身使者。",
    "taglineDesc": "在限時對決、競速與複習任務中，練熟九大物理領域。",
    "evidenceLine": "9 大領域｜30 位科學家替身｜戰鬥、競速與重點筆記",
    "startBtn": "以學校 Google 帳號登入",
    "startBtnSub": "僅限學校帳號（@lstyoungkhl.edu.hk）方可進入",
    "windowTitle": "Physics Bizarre Adventure"
  },
  "supabase": {
    "url": "https://rfmzuojgofcmjbestzfn.supabase.co",
    "anonKey": "sb_publishable_tCcDx4x2Dhl98GXb_o4iZg_LyvHi8Es",
    "allowedDomain": "@lstyoungkhl.edu.hk",
    "teachers": ["tkchan@lstyoungkhl.edu.hk"],
    "ballRunOnline": true
  },
  "sheets": {
    "sheetId": "1xAeTNrN10WW8yKIIcy-Lv7PEHvBwYRyQtD75jaRtw2w",
    "authUrl": "https://script.google.com/a/macros/lstyoungkhl.edu.hk/s/AKfycbwFQN-yM1phg8jjpN2FAJ7eO6pC4y3UdsmCkWiYsP2yOXQig5VmAynBgJoW5adIpwd5cQ/exec",
    "storeUrl": "https://script.google.com/macros/s/AKfycbyKNhFOUd95gCpR9ufCAlj4VtrzJ8X6ClwTi1LTAWUB08aRw8PMm16XzOMxp4W1QvY3/exec"
  },
  "zones": [
    {
      "id": "1",
      "zh": "熱和氣體",
      "en": "Heat and Gases",
      "color": "#e74c3c",
      "topic": "img/topic_1_heat_gases.webp",
      "descZh": "從溫度、傳熱到理想氣體，建立熱學基礎。"
    },
    {
      "id": "2",
      "zh": "力和運動",
      "en": "Force and Motion",
      "color": "#2980b9",
      "topic": "img/topic_2_force_motion.webp",
      "descZh": "掌握運動描述、牛頓定律與能量轉換。"
    },
    {
      "id": "3",
      "zh": "波動",
      "en": "Wave Motion",
      "color": "#27ae60",
      "topic": "img/topic_3_wave.webp",
      "descZh": "理解波的傳播、疊加與駐波現象。"
    },
    {
      "id": "4",
      "zh": "電和磁",
      "en": "Electricity and Magnetism",
      "color": "#f1c40f",
      "topic": "img/topic_4_electricity_magnetism.webp",
      "descZh": "從靜電到電磁感應，貫通電磁核心概念。"
    },
    {
      "id": "5",
      "zh": "放射現象和核能",
      "en": "Radioactivity and Nuclear Energy",
      "color": "#8e44ad",
      "topic": "img/topic_5_radioactivity_nuclear.webp",
      "descZh": "認識衰變、半衰期與核能應用。"
    },
    {
      "id": "E1",
      "zh": "天文學和航天科學",
      "en": "Astronomy and Space Science",
      "color": "#3a3a7e",
      "topic": "img/topic_E1_astronomy.webp",
      "descZh": "探索天體運動與宇宙尺度的物理。"
    },
    {
      "id": "E2",
      "zh": "原子世界",
      "en": "Atomic World",
      "color": "#3949ab",
      "topic": "img/topic_E2_atomic.webp",
      "descZh": "深入原子結構與量子現象。"
    },
    {
      "id": "E3",
      "zh": "能量及能源",
      "en": "Energy and Use of Energy",
      "color": "#e67e22",
      "topic": "img/topic_E3_energy_source.webp",
      "descZh": "剖析能量轉換與能源的現實應用。"
    },
    {
      "id": "E4",
      "zh": "醫學物理學",
      "en": "Medical Physics",
      "color": "#b39ddb",
      "topic": "img/topic_E4_medical.webp",
      "descZh": "看物理如何支撐醫學影像與治療。"
    }
  ],
  "zonePath": [
    "1",
    "2",
    "3",
    "4",
    "5",
    "E1",
    "E2",
    "E3",
    "E4"
  ],
  "skills": [
    {
      "id": "tw",
      "name": "The World",
      "nameZh": "世界",
      "stand": "THE WORLD",
      "sfx": "tw",
      "color": "#f1c40f",
      "img": "img/skills/skill_the world.webp",
      "desc": "停止計時 6 秒",
      "hintZh": "適合用在：需要多一點思考時間的題目。",
      "svg": "<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><rect x=\"9\" y=\"8\" width=\"2.5\" height=\"8\"/><rect x=\"12.5\" y=\"8\" width=\"2.5\" height=\"8\"/></svg>"
    },
    {
      "id": "th",
      "name": "The Hand",
      "nameZh": "轟炸空間",
      "stand": "THE HAND",
      "sfx": "th",
      "color": "#3498db",
      "img": "img/skills/skill_the hand.webp",
      "desc": "消除兩個錯誤選項，剩 2 選 1",
      "hintZh": "適合用在：毫無頭緒時縮小範圍。",
      "svg": "<svg viewBox=\"0 0 24 24\"><path d=\"M20 5H9L2 12l7 7h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z\"/><line x1=\"18\" y1=\"9\" x2=\"12\" y2=\"15\"/><line x1=\"12\" y1=\"9\" x2=\"18\" y2=\"15\"/></svg>"
    },
    {
      "id": "btd",
      "name": "Bite the Dust",
      "nameZh": "敗者食塵",
      "stand": "BITES THE DUST",
      "sfx": "btd",
      "color": "#9b59b6",
      "img": "img/skills/skill_bite the dust.webp",
      "desc": "本題重新計時 30 秒",
      "hintZh": "適合用在：時間快不夠時爭取機會。",
      "svg": "<svg viewBox=\"0 0 24 24\"><polyline points=\"1 4 1 10 7 10\"/><path d=\"M3.51 15a9 9 0 1 0 2.13-9.36L1 10\"/></svg>"
    },
    {
      "id": "kc",
      "name": "King Crimson",
      "nameZh": "緋紅之王",
      "stand": "KING CRIMSON",
      "sfx": "kc",
      "color": "#e74c3c",
      "img": "img/skills/skill_king crimson.webp",
      "desc": "時間刪除：計時減 8 秒，答對攻擊力 ×1.5",
      "hintZh": "適合用在：想提速並打出高傷害時。",
      "svg": "<svg viewBox=\"0 0 24 24\"><polygon points=\"13 19 22 12 13 5 13 19\"/><polygon points=\"2 19 11 12 2 5 2 19\"/></svg>"
    },
    {
      "id": "mih",
      "name": "Made in Heaven",
      "nameZh": "天堂製造",
      "stand": "MADE IN HEAVEN",
      "sfx": "mih",
      "color": "#00ffff",
      "img": "img/skills/skill_made in heaven.webp",
      "desc": "時間加速：計時加速 ×2，攻擊 ×1.5，答錯反擊 ×1.5",
      "hintZh": "適合用在：有把握時加速通關。",
      "svg": "<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><polygon points=\"12,4 15.5,12 11.5,10 8.5,12\"/><line x1=\"12\" y1=\"15\" x2=\"12\" y2=\"19\"/></svg>"
    },
    {
      "id": "d4c",
      "name": "D4C",
      "nameZh": "惡行易施",
      "stand": "D4C",
      "sfx": "d4c",
      "color": "#ffffff",
      "img": "img/skills/skill_D4C.webp",
      "desc": "替換本題為題池中的另一題",
      "hintZh": "適合用在：遇到完全不會的題目時。",
      "svg": "<svg viewBox=\"0 0 24 24\"><circle cx=\"8\" cy=\"12\" r=\"5\"/><circle cx=\"16\" cy=\"12\" r=\"5\" stroke-dasharray=\"3 2\"/></svg>"
    }
  ],
  "achievements": [
    {
      "id": "first_win",
      "icon": "swords",
      "name": "FIRST BLOOD",
      "zh": "首勝",
      "desc": "首勝：擊破第一位科學家替身，完成你的第一個物理任務。 Defeat your first Stand User"
    },
    {
      "id": "first_s",
      "icon": "shield",
      "name": "FLAWLESS",
      "zh": "完美無瑕",
      "desc": "以 S 評價獲勝 Win a battle with Rank S"
    },
    {
      "id": "combo5",
      "icon": "burst",
      "name": "BARRAGE MASTER",
      "zh": "連打大師",
      "desc": "達成 5 連打 Reach a 5-hit combo"
    },
    {
      "id": "clear_1",
      "icon": "flame",
      "name": "HEAT CONQUEROR",
      "zh": "熱量征服",
      "desc": "征服熱學領域 Clear the Heat & Gases domain"
    },
    {
      "id": "clear_2",
      "icon": "force",
      "name": "MOTION CONQUEROR",
      "zh": "力學征服",
      "desc": "征服力學領域 Clear the Force & Motion domain"
    },
    {
      "id": "clear_3",
      "icon": "wave",
      "name": "WAVE CONQUEROR",
      "zh": "波動征服",
      "desc": "征服波動領域 Clear the Wave domain"
    },
    {
      "id": "clear_4",
      "icon": "bolt",
      "name": "SURGE PROTECTOR",
      "zh": "電磁征服",
      "desc": "征服電磁領域 Clear the E&M domain"
    },
    {
      "id": "clear_5",
      "icon": "atom",
      "name": "CRITICAL MASS",
      "zh": "核能征服",
      "desc": "征服放射領域 Clear the Radioactivity domain"
    },
    {
      "id": "clear_adv",
      "icon": "crown",
      "name": "BEYOND THE SYLLABUS",
      "zh": "超越課綱",
      "desc": "征服全部進階領域 Clear all advanced domains"
    },
    {
      "id": "half_dex",
      "icon": "trophy",
      "name": "HALFWAY LEGEND",
      "zh": "半途傳說",
      "desc": "擊破 15 位替身使者 Defeat 15 Stand Users"
    },
    {
      "id": "full_dex",
      "icon": "skull",
      "name": "BIZARRE MASTER",
      "zh": "奇妙大師",
      "desc": "擊破全部替身使者 Defeat all Stand Users"
    },
    {
      "id": "level_5",
      "icon": "star",
      "name": "RISING STAND",
      "zh": "新星替身",
      "desc": "達到等級 5 Reach Level 5"
    },
    {
      "id": "level_10",
      "icon": "diamond",
      "name": "GOLDEN EXPERIENCE",
      "zh": "黃金體驗",
      "desc": "達到等級 10 Reach Level 10"
    },
    {
      "id": "run_first",
      "icon": "target",
      "name": "STEEL RUNNER",
      "zh": "鋼鐵起跑",
      "desc": "完成第一場鋼鐵球競速 Finish your first Ball Run"
    },
    {
      "id": "run_win",
      "icon": "medal",
      "name": "GOLD SPINNER",
      "zh": "黃金大獎",
      "desc": "在鋼鐵球競速中奪冠 Win a Ball Run race in 1st place"
    },
    {
      "id": "run_podium",
      "icon": "user",
      "name": "PODIUM STAND",
      "zh": "頂尖賽手",
      "desc": "鋼鐵球競速中以第 1-3 名完賽 Finish a Ball Run in the top 3"
    },
    {
      "id": "run_spin",
      "icon": "spiral",
      "name": "GOLDEN SPIN",
      "zh": "黃金迴旋",
      "desc": "鋼鐵球競速中觸發黃金迴旋加成 Get the Golden Spin bonus in a Ball Run"
    },
    {
      "id": "run_combo10",
      "icon": "lock",
      "name": "TUSK ACTIVE",
      "zh": "爪痕覺醒",
      "desc": "鋼鐵球競速中達成 10 連打 Reach a 10-hit combo in Ball Run"
    },
    {
      "id": "run_clear",
      "icon": "check",
      "name": "FINISH LINE",
      "zh": "衝線",
      "desc": "於鋼鐵球競速中跨越終點 Finish a Ball Run route"
    },
    {
      "id": "run_perfect",
      "icon": "flag",
      "name": "PERFECT COURSE",
      "zh": "無誤路線",
      "desc": "零失誤跨越鋼鐵球競速終點 Finish a Ball Run route with no wrong answers"
    },
    {
      "id": "run_overtake5",
      "icon": "force",
      "name": "OVERTAKE ACE",
      "zh": "連環超車",
      "desc": "單場鋼鐵球競速累計超車 5 次 Overtake 5 times in a single Ball Run"
    },
    {
      "id": "run_nowrong",
      "icon": "shield",
      "name": "CLEAN RIDE",
      "zh": "滴水不漏",
      "desc": "單場鋼鐵球競速答題至少 3 題且零失誤 Answer 3+ questions with 0 mistakes in a Ball Run"
    },
    {
      "id": "run_sub90",
      "icon": "bolt",
      "name": "LIGHTNING GALLOP",
      "zh": "疾風奔馳",
      "desc": "90 秒內衝過鋼鐵球競速終點 Cross the Ball Run finish line within 90 seconds"
    }
  ],
  "titles": [
    {
      "zh": "物理帝王",
      "en": "PHYSICS SOVEREIGN",
      "check": function (s, c) { return c.filter(function (x) { var d = s.defeated[x.id]; return d && (!d.topics || d.cleared === true); }).length >= c.length; }
    },
    {
      "zh": "領域征服者",
      "en": "DOMAIN CONQUEROR",
      "check": function (s, c) { return c.filter(function (x) { var d = s.defeated[x.id]; return d && (!d.topics || d.cleared === true); }).length >= 20; }
    },
    {
      "zh": "死鬥生存者",
      "en": "DEATHMATCH SURVIVOR",
      "check": function (s) { var d = s.defeated || {}; return d["5D"] || d["5C"]; }
    },
    {
      "zh": "替身獵人",
      "en": "STAND HUNTER",
      "check": function (s, c) { return c.filter(function (x) { var d = s.defeated[x.id]; return d && (!d.topics || d.cleared === true); }).length >= 10; }
    },
    {
      "zh": "領域挑戰者",
      "en": "DOMAIN CHALLENGER",
      "check": function (s) { var d = s.defeated || {}; return d["1D"] || d["1C"]; }
    },
    {
      "zh": "完美使者",
      "en": "FLAWLESS USER",
      "check": function (s) { return s.achv && s.achv.includes("first_s"); }
    },
    {
      "zh": "覺醒者",
      "en": "THE AWAKENED",
      "check": function (s) { return s.achv && s.achv.includes("first_win"); }
    },
    {
      "zh": "見習替身使者",
      "en": "ROOKIE STAND USER",
      "check": function () { return true; }
    }
  ],
  "taunts": [
    "你的物理，只有這種程度嗎？",
    "讓我見識你的替身吧！",
    "無駄無駄無駄無駄！",
    "在我的領域，你就是個外行。",
    "物理的法則，由我守護。",
    "準備好被擊敗了嗎？",
    "この世界の真理を見せてやる。",
    "你以為你能理解我的力量？",
    "你的答案，就像量度誤差一樣粗糙。",
    "這就是你所有的物理知識嗎？",
    "我的替身早已看穿這道題的答案。",
    "在這個領域，我才是絕對權威。",
    "連量綱分析都不會嗎？",
    "零分 — 方程完全失衡！",
    "你的攻擊，完全沒有命中要害。",
    "帶住你的錯誤單位離開！"
  ],
  "equations": [
    "T(K)=T(°C)+273",
    "Q=mcΔT",
    "pV=nRT",
    "E_K=3/2 kT",
    "s=ut+½at²",
    "F=ma",
    "p=mv",
    "F=GMm/r²",
    "v=fλ",
    "n₁sinθ₁=n₂sinθ₂",
    "Δy=λD/a",
    "F=Q₁Q₂/4πε₀r²",
    "V=IR",
    "F=BILsinθ",
    "ε=−NΔΦ/Δt",
    "A=A₀e^(−kt)",
    "\\(E = \\Delta mc^2\\)",
    "½mv²ₘₐₓ=hf−φ",
    "\\(E_n = -13.6/n^2\\ \\text{eV}\\)",
    "\\(T^2 \\propto r^3\\)",
    "P=σAT⁴",
    "\\(\\Delta\\lambda/\\lambda_0 = v/c\\)",
    "P=½ρAv³",
    "L=10log₁₀(I/I₀)",
    "I=I₀e^(−μx)",
    "W=Fs cosθ",
    "p=F/A",
    "\\(E = hf\\)",
    "N=N₀e^(−kt)"
  ],
  "audio": {
    "bgm": [
      "https://pba-stand.pages.dev/audio/bgm/bgm1.mp3",
      "https://pba-stand.pages.dev/audio/bgm/bgm2.mp3",
      "https://pba-stand.pages.dev/audio/bgm/bgm3.mp3",
      "https://pba-stand.pages.dev/audio/bgm/bgm4.mp3",
      "https://pba-stand.pages.dev/audio/bgm/bgm5.mp3",
      "https://pba-stand.pages.dev/audio/bgm/bgm_ball%20run.mp3"
    ],
    "hamonBgm": "https://pba-stand.pages.dev/audio/bgm/bgm_hamon.mp3",
    "sfx": {
      "hit1": "audio/hit/hit 1_single-ora.mp3",
      "hit2": "audio/hit/hit 2_yes yes yes.mp3",
      "hit3": "audio/hit/hit 3_ora ora ora.mp3",
      "fail1": "audio/fail/fail 1_muda muda.mp3",
      "fail2": "audio/fail/fail 2_no no.mp3",
      "fail3": "audio/fail/fail 3_oh my god.mp3",
      "win": "audio/sfx/win_to be continued.mp3",
      "lose": "audio/sfx/lose_oh-no.mp3",
      "retreat": "audio/sfx/retreat.mp3",
      "d4c": "audio/skill/skill_D4C.mp3",
      "kc": "audio/skill/skill_king crimson.mp3",
      "th": "audio/skill/skill_the hand.mp3",
      "tw": "audio/skill/skill_the world.mp3",
      "btd": "audio/skill/skill_bite the dust.mp3",
      "mih": "audio/skill/skill_made in heaven.mp3",
      "ora_ora": "audio/hit/hit 3_ora ora ora.mp3",
      "yes_yes": "audio/hit/hit 2_yes yes yes.mp3",
      "single_ora": "audio/hit/hit 1_single-ora.mp3",
      "start_run": "audio/sfx/start_golden experience.mp3",
      "adventure": "audio/sfx/adventure_Jotaro.mp3",
      "ball_run_start": "audio/sfx/ball run_dojyaaa.mp3",
      "golden_spin": "audio/skill/skill_golden spin.mp3",
      "stand_attack": "audio/sfx/stand_attack.mp3"
    }
  },
  "characters": [
    {
      "id": "1A",
      "file": "img/scientists/1A_celsius.webp",
      "zone": "1",
      "chineseName": "攝氏",
      "englishName": "Anders Celsius",
      "standNameZh": "百分溫標",
      "standNameEn": "Centigrade Scale",
      "formula": "T(\\text{K}) = T(^\\circ \\text{C}) + 273",
      "life": "1701 – 1744",
      "stats": {
        "power": 40,
        "speed": 35,
        "range": 45,
        "intel": 78
      },
      "bio": {
        "zh": "『百分溫標』—— 以水的冰與沸為絕對刻度，攝氏將混亂的熱量化為精準的數字。他的替身能在絕對零度與無限高溫之間建立秩序，凡是溫度波動皆難逃他的度量。",
        "en": "『Centigrade Scale』— Celsius froze chaos into order. His Stand transforms thermal chaos into precise digits, measuring all heat between absolute zero and infinite flame."
      },
      "concepts": [
        {
          "name": {
            "zh": "攝氏溫標",
            "en": "Celsius Scale"
          },
          "desc": {
            "zh": "將水的冰點0°C與沸點100°C化作絕對邊界，一百等份的刻度精準切割溫度亂流。這是全球最強的量度領域，無人能逃脫它的度量。",
            "en": "Water's freezing and boiling become absolute boundaries. One hundred precise divisions slice through thermal chaos — the world's most powerful measurement domain."
          }
        },
        {
          "name": {
            "zh": "固定點校準",
            "en": "Fixed-Point Calibration"
          },
          "desc": {
            "zh": "以水的三態為錨點，任何溫度計皆須臣服於這永恆不變的參考。這些固定點是測量世界的基石，不容置疑的絕對標準。",
            "en": "Water's three phases serve as eternal anchors. All thermometers must bow to these unchanging references — the absolute foundation of measurement."
          }
        },
        {
          "name": {
            "zh": "百分溫標",
            "en": "Centigrade Scale"
          },
          "desc": {
            "zh": "冰點與沸點之間均分為一百等份，每一等份即為1°C。這套系統將自然界的溫度變化納入人類的數字秩序之中。",
            "en": "The interval between freezing and boiling divided into one hundred equal parts. Each degree brings nature's temperature into humanity's numerical order."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "What does temperature measure?",
            "zh": ""
          },
          "options": [
            {
              "en": "Heat flowing into a body, treated as if that heat stays stored as a property of the body.",
              "zh": ""
            },
            {
              "en": "potential energy between molecules",
              "zh": ""
            },
            {
              "en": "thermal energy stored in a body",
              "zh": ""
            },
            {
              "en": "average random kinetic energy of molecules",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1",
          "qid": "1A-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Heat and temperature are different quantities because heat is",
            "zh": ""
          },
          "options": [
            {
              "en": "a measure of the average random kinetic energy of molecules",
              "zh": ""
            },
            {
              "en": "always proportional to Celsius temperature alone",
              "zh": ""
            },
            {
              "en": "the same as the internal energy of a body",
              "zh": ""
            },
            {
              "en": "energy transferred because of a temperature difference",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1",
          "qid": "1A-q2"
        },
        {
          "title": "",
          "q": {
            "en": "A small cup of hot tea and a large swimming pool of cool water are compared. Which statement can be true?",
            "zh": ""
          },
          "options": [
            {
              "en": "The tea must have more internal energy because it is hotter, no matter how large the pool is.",
              "zh": ""
            },
            {
              "en": "The pool can have more internal energy than the tea, even though the pool is cooler.",
              "zh": ""
            },
            {
              "en": "Internal energy depends only on temperature, so the hotter body always stores more energy than a cooler one.",
              "zh": ""
            },
            {
              "en": "The pool cannot contain internal energy because water that is not boiling stores none.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-1",
          "qid": "1A-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Why can a thermocouple respond faster than a liquid-in-glass thermometer?",
            "zh": ""
          },
          "options": [
            {
              "en": "It measures absolute temperature directly without any sensing junction",
              "zh": ""
            },
            {
              "en": "Its sensing part has a large heat capacity, so temperature changes more slowly",
              "zh": ""
            },
            {
              "en": "It has a small heat capacity, so little energy is needed to change its temperature",
              "zh": ""
            },
            {
              "en": "It absorbs more heat from the object, so equilibrium is reached sooner",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-1",
          "qid": "1A-q5"
        },
        {
          "title": "",
          "q": {
            "en": "A spark at a very high temperature lands on a large block of metal that is only warm. Heat flows from the spark to the metal. This shows that the direction of heat flow is decided by",
            "zh": ""
          },
          "options": [
            {
              "en": "which body stores more internal energy",
              "zh": ""
            },
            {
              "en": "which body has the larger mass",
              "zh": ""
            },
            {
              "en": "which body has the larger heat capacity",
              "zh": ""
            },
            {
              "en": "which body is at the higher temperature",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1",
          "qid": "1A-q9"
        },
        {
          "title": "",
          "q": {
            "en": "Two objects are placed in contact and no heat flows between them. Which statement must be true?",
            "zh": ""
          },
          "options": [
            {
              "en": "They have the same mass",
              "zh": ""
            },
            {
              "en": "They have the same internal energy",
              "zh": ""
            },
            {
              "en": "They have the same heat capacity",
              "zh": ""
            },
            {
              "en": "They have the same temperature",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1",
          "qid": "1A-q11"
        },
        {
          "title": "",
          "q": {
            "en": "A thermometer is left in a liquid until its reading stops changing. This shows that the thermometer and the liquid",
            "zh": ""
          },
          "options": [
            {
              "en": "have the same volume as the liquid around it",
              "zh": ""
            },
            {
              "en": "have stopped losing heat, so the reading cannot change",
              "zh": ""
            },
            {
              "en": "have the same mass, so their readings must agree",
              "zh": ""
            },
            {
              "en": "have reached the same temperature",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1",
          "qid": "1A-q12"
        },
        {
          "title": "",
          "q": {
            "en": "Two objects are at the same temperature. They must also have the same",
            "zh": ""
          },
          "options": [
            {
              "en": "Two objects at the same temperature have the same average molecular kinetic energy.",
              "zh": ""
            },
            {
              "en": "Two objects at the same temperature must also have the same total mass.",
              "zh": ""
            },
            {
              "en": "Two objects at the same temperature must also have the same total internal energy.",
              "zh": ""
            },
            {
              "en": "Two objects at the same temperature must also have the same total heat content.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1A-1",
          "qid": "1A-q15"
        },
        {
          "title": "",
          "q": {
            "en": "On the Kelvin temperature scale, absolute zero is the temperature at which",
            "zh": ""
          },
          "options": [
            {
              "en": "Water freezes under standard pressure at absolute zero on the Kelvin scale.",
              "zh": ""
            },
            {
              "en": "The Celsius reading is always −100 at absolute zero.",
              "zh": ""
            },
            {
              "en": "All real gases liquefy exactly at absolute zero and nowhere else.",
              "zh": ""
            },
            {
              "en": "an ideal gas would have zero volume at constant pressure (extrapolated)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1",
          "qid": "1A-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Why is 0 °C not the lowest possible temperature?",
            "zh": ""
          },
          "options": [
            {
              "en": "Because water freezes at 0 °C, so colder temperatures cannot exist.",
              "zh": ""
            },
            {
              "en": "Because molecules still have random kinetic energy at 0 °C; absolute zero is about -273 °C.",
              "zh": ""
            },
            {
              "en": "Because the Celsius scale starts at absolute zero.",
              "zh": ""
            },
            {
              "en": "Because temperature cannot be measured below the ice point.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-1",
          "qid": "1A-q20"
        },
        {
          "title": "",
          "q": {
            "en": "Which surface is the best emitter of infrared radiation?",
            "zh": ""
          },
          "options": [
            {
              "en": "dull white",
              "zh": ""
            },
            {
              "en": "shiny silver",
              "zh": ""
            },
            {
              "en": "shiny black",
              "zh": ""
            },
            {
              "en": "dull black",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-2",
          "qid": "1A-q21"
        },
        {
          "title": "",
          "q": {
            "en": "Which surface is the best reflector of infrared radiation?",
            "zh": ""
          },
          "options": [
            {
              "en": "A shiny silver surface is the best reflector of infrared radiation.",
              "zh": ""
            },
            {
              "en": "A dull black surface is the best reflector of infrared radiation.",
              "zh": ""
            },
            {
              "en": "A shiny black surface is the best reflector of infrared radiation.",
              "zh": ""
            },
            {
              "en": "A dull white surface is the best reflector of infrared radiation.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1A-2",
          "qid": "1A-q22"
        },
        {
          "title": "",
          "q": {
            "en": "How does thermal energy from the Sun reach the Earth?",
            "zh": ""
          },
          "options": [
            {
              "en": "by both conduction and radiation",
              "zh": ""
            },
            {
              "en": "by conduction through space",
              "zh": ""
            },
            {
              "en": "by radiation only",
              "zh": ""
            },
            {
              "en": "by convection currents in space",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-2",
          "qid": "1A-q23"
        },
        {
          "title": "",
          "q": {
            "en": "Which method of heat transfer does NOT require a medium?",
            "zh": ""
          },
          "options": [
            {
              "en": "convection",
              "zh": ""
            },
            {
              "en": "conduction",
              "zh": ""
            },
            {
              "en": "evaporation",
              "zh": ""
            },
            {
              "en": "radiation",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-2",
          "qid": "1A-q24"
        },
        {
          "title": "",
          "q": {
            "en": "Which method of heat transfer occurs mainly in solids?",
            "zh": ""
          },
          "options": [
            {
              "en": "conduction",
              "zh": ""
            },
            {
              "en": "radiation",
              "zh": ""
            },
            {
              "en": "evaporation",
              "zh": ""
            },
            {
              "en": "convection",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1A-2",
          "qid": "1A-q25"
        },
        {
          "title": "",
          "q": {
            "en": "The heating element of an electric kettle is fitted at the bottom. This mainly helps to heat the water by",
            "zh": ""
          },
          "options": [
            {
              "en": "evaporation",
              "zh": ""
            },
            {
              "en": "radiation",
              "zh": ""
            },
            {
              "en": "conduction through the base",
              "zh": ""
            },
            {
              "en": "convection",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-2",
          "qid": "1A-q26"
        },
        {
          "title": "",
          "q": {
            "en": "The inner walls of a vacuum flask are silvered in order to",
            "zh": ""
          },
          "options": [
            {
              "en": "prevent convection currents in the gap, which the vacuum already removes",
              "zh": ""
            },
            {
              "en": "stop conduction through the glass walls of the flask",
              "zh": ""
            },
            {
              "en": "reflect infrared radiation back towards the contents",
              "zh": ""
            },
            {
              "en": "increase the heat capacity of the liquid stored inside",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-2",
          "qid": "1A-q27"
        },
        {
          "title": "",
          "q": {
            "en": "A metal spoon feels colder than a wooden spoon at the same room temperature because metal",
            "zh": ""
          },
          "options": [
            {
              "en": "conducts heat away from the hand faster",
              "zh": ""
            },
            {
              "en": "has a higher specific heat capacity",
              "zh": ""
            },
            {
              "en": "radiates less energy than the wood",
              "zh": ""
            },
            {
              "en": "is at a lower temperature than the wood",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1A-2",
          "qid": "1A-q28"
        },
        {
          "title": "",
          "q": {
            "en": "Wearing light-coloured clothes in summer keeps us cooler mainly because light colours are",
            "zh": ""
          },
          "options": [
            {
              "en": "better conductors of heat, so heat flows away from the body faster",
              "zh": ""
            },
            {
              "en": "good absorbers of radiation, so they take in the surrounding heat",
              "zh": ""
            },
            {
              "en": "better emitters of radiation, so they lose heat faster than dark cloth",
              "zh": ""
            },
            {
              "en": "good reflectors of thermal radiation, so less of the Sun's heat is absorbed",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-2",
          "qid": "1A-q29"
        },
        {
          "title": "",
          "q": {
            "en": "The vacuum between the double walls of a flask reduces heat transfer because it removes",
            "zh": ""
          },
          "options": [
            {
              "en": "evaporation of the liquid stored inside the flask",
              "zh": ""
            },
            {
              "en": "conduction and convection across the gap between the walls",
              "zh": ""
            },
            {
              "en": "radiation only, while conduction and convection can still cross the gap",
              "zh": ""
            },
            {
              "en": "convection only, while conduction through the walls can still occur",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-2",
          "qid": "1A-q30"
        },
        {
          "title": "",
          "q": {
            "en": "Land breezes blow at night because",
            "zh": ""
          },
          "options": [
            {
              "en": "land heats up faster than water at night",
              "zh": ""
            },
            {
              "en": "the Sun heats land and sea equally",
              "zh": ""
            },
            {
              "en": "the sea stays warmer so air rises over the sea",
              "zh": ""
            },
            {
              "en": "land has a higher specific heat capacity",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-2",
          "qid": "1A-q31"
        },
        {
          "title": "",
          "q": {
            "en": "In sunlight a dull black surface becomes hotter than a shiny silver surface because it",
            "zh": ""
          },
          "options": [
            {
              "en": "has a larger surface area",
              "zh": ""
            },
            {
              "en": "absorbs radiation better",
              "zh": ""
            },
            {
              "en": "has a lower initial temperature",
              "zh": ""
            },
            {
              "en": "reflects more light",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-2",
          "qid": "1A-q32"
        },
        {
          "title": "",
          "q": {
            "en": "Two layers of different materials are stacked between a hot face and a cold face. In the steady state,",
            "zh": ""
          },
          "options": [
            {
              "en": "the temperature drop across each layer must be equal",
              "zh": ""
            },
            {
              "en": "no heat flows through either layer",
              "zh": ""
            },
            {
              "en": "the better conductor always has the larger temperature drop",
              "zh": ""
            },
            {
              "en": "heat flows through each layer at the same rate",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-2",
          "qid": "1A-q33"
        },
        {
          "title": "",
          "q": {
            "en": "Two identical cans, one painted black and one painted white, are filled with hot water. The black can cools faster because",
            "zh": ""
          },
          "options": [
            {
              "en": "it has a smaller heat capacity than the white can",
              "zh": ""
            },
            {
              "en": "it conducts heat more slowly than the white can",
              "zh": ""
            },
            {
              "en": "it is a better emitter of radiation",
              "zh": ""
            },
            {
              "en": "it absorbs more radiation while it is cooling",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-2",
          "qid": "1A-q35"
        },
        {
          "title": "",
          "q": {
            "en": "In which method of heat transfer do the particles themselves move from place to place?",
            "zh": ""
          },
          "options": [
            {
              "en": "conduction",
              "zh": ""
            },
            {
              "en": "convection",
              "zh": ""
            },
            {
              "en": "radiation",
              "zh": ""
            },
            {
              "en": "evaporation",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-2",
          "qid": "1A-q36"
        },
        {
          "title": "",
          "q": {
            "en": "A good absorber of thermal radiation is also a good",
            "zh": ""
          },
          "options": [
            {
              "en": "emitter",
              "zh": ""
            },
            {
              "en": "reflector",
              "zh": ""
            },
            {
              "en": "insulator",
              "zh": ""
            },
            {
              "en": "conductor",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1A-2",
          "qid": "1A-q37"
        },
        {
          "title": "",
          "q": {
            "en": "Cooking pans are made of metal while their handles are made of plastic because",
            "zh": ""
          },
          "options": [
            {
              "en": "plastic melts more easily than metal, so it heats the food faster",
              "zh": ""
            },
            {
              "en": "metal conducts heat quickly to the food, while plastic conducts poorly so the hand is protected",
              "zh": ""
            },
            {
              "en": "metal cannot get hot, while plastic stores all the heat",
              "zh": ""
            },
            {
              "en": "both materials prevent conduction, convection and radiation equally well",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-2",
          "qid": "1A-q38"
        },
        {
          "title": "",
          "q": {
            "en": "Which change would increase the rate of heat loss from a hot object by radiation?",
            "zh": ""
          },
          "options": [
            {
              "en": "making its surface shiny and silver",
              "zh": ""
            },
            {
              "en": "surrounding it with a vacuum",
              "zh": ""
            },
            {
              "en": "making its surface black and dull",
              "zh": ""
            },
            {
              "en": "lowering its temperature",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-2",
          "qid": "1A-q39"
        },
        {
          "title": "",
          "q": {
            "en": "A shiny silver surface is a poor absorber of radiation. It is therefore also a poor",
            "zh": ""
          },
          "options": [
            {
              "en": "conductor",
              "zh": ""
            },
            {
              "en": "emitter",
              "zh": ""
            },
            {
              "en": "convector",
              "zh": ""
            },
            {
              "en": "insulator",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-2",
          "qid": "1A-q40"
        },
        {
          "title": "",
          "q": {
            "en": "When a cold thermometer is placed in a small volume of warm liquid, the final reading may be lower than the liquid's original temperature mainly because",
            "zh": ""
          },
          "options": [
            {
              "en": "The thermometer never reaches thermal equilibrium with the small volume of liquid.",
              "zh": ""
            },
            {
              "en": "Temperature always falls when any instrument is inserted, whatever the heat capacities are.",
              "zh": ""
            },
            {
              "en": "heat flows from the liquid into the thermometer until they share a lower common temperature",
              "zh": ""
            },
            {
              "en": "The cold thermometer radiates heat into the liquid, warming the reading upward.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-1",
          "qid": "1A-q41"
        },
        {
          "title": "",
          "q": {
            "en": "Why is a thermistor suitable for measuring rapidly changing temperatures?",
            "zh": ""
          },
          "options": [
            {
              "en": "Its resistance never changes with temperature, so the readings cannot drift.",
              "zh": ""
            },
            {
              "en": "It has a very large heat capacity, so it averages out rapid changes",
              "zh": ""
            },
            {
              "en": "It can measure temperature only when no current flows through the sensing element.",
              "zh": ""
            },
            {
              "en": "Its resistance changes quickly with temperature and it responds fast over a limited range",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1",
          "qid": "1A-q42"
        },
        {
          "title": "",
          "q": {
            "en": "A physical property can be used to measure temperature only if it",
            "zh": ""
          },
          "options": [
            {
              "en": "stays exactly the same when the temperature changes",
              "zh": ""
            },
            {
              "en": "depends only on the mass of the thermometer, rather than on temperature",
              "zh": ""
            },
            {
              "en": "is the same for every substance at every temperature",
              "zh": ""
            },
            {
              "en": "changes in a regular, repeatable way as the temperature changes",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1",
          "qid": "1A-q43"
        },
        {
          "title": "",
          "q": {
            "en": "Which statement correctly compares heat and internal energy?",
            "zh": ""
          },
          "options": [
            {
              "en": "Heat and internal energy are simply two names for the same stored quantity inside a body.",
              "zh": ""
            },
            {
              "en": "Heat is energy in transit due to a temperature difference; internal energy is stored in the body.",
              "zh": ""
            },
            {
              "en": "Internal energy can change only by heat flow; doing work on the system cannot change it.",
              "zh": ""
            },
            {
              "en": "A hotter body always stores more heat inside it, treating temperature as heat content.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-1",
          "qid": "1A-q44"
        },
        {
          "title": "",
          "q": {
            "en": "Fixed points such as the ice point and the steam point are used on a temperature scale because they",
            "zh": ""
          },
          "options": [
            {
              "en": "depend on the type of thermometer liquid chosen",
              "zh": ""
            },
            {
              "en": "are the only temperatures at which heat can flow",
              "zh": ""
            },
            {
              "en": "are reproducible temperatures under stated conditions",
              "zh": ""
            },
            {
              "en": "make every temperature scale identical for all substances",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-1",
          "qid": "1A-q45"
        },
        {
          "title": "",
          "q": {
            "en": "A liquid-in-glass thermometer assumes that the liquid expands uniformly with temperature. If that assumption is false,",
            "zh": ""
          },
          "options": [
            {
              "en": "the ice and steam points cannot be marked at all",
              "zh": ""
            },
            {
              "en": "the thermometer can only measure absolute zero",
              "zh": ""
            },
            {
              "en": "thermal equilibrium with the object becomes impossible",
              "zh": ""
            },
            {
              "en": "equal length intervals on the stem may not correspond to equal temperature intervals",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1",
          "qid": "1A-q46"
        },
        {
          "title": "",
          "q": {
            "en": "Two objects feel equally warm to the touch. Which conclusion is safest?",
            "zh": ""
          },
          "options": [
            {
              "en": "Objects that feel equally warm must have identical internal energies, whatever their masses.",
              "zh": ""
            },
            {
              "en": "Objects that feel equally warm must be made of exactly the same material throughout.",
              "zh": ""
            },
            {
              "en": "No heat can ever flow between either object and the skin if they feel equally warm.",
              "zh": ""
            },
            {
              "en": "They are likely near the same temperature, but feel also depends on how well heat conducts.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1",
          "qid": "1A-q47"
        },
        {
          "title": "",
          "q": {
            "en": "The Celsius temperature t and the Kelvin temperature T of the same state are related by T = t + 273. This means that",
            "zh": ""
          },
          "options": [
            {
              "en": "a body at 0 °C has zero molecular kinetic energy, because 0 °C is absolute zero",
              "zh": ""
            },
            {
              "en": "intervals of 1 °C and 1 K are the same size, but the zeros of the two scales differ",
              "zh": ""
            },
            {
              "en": "doubling a Celsius reading always doubles the absolute temperature",
              "zh": ""
            },
            {
              "en": "Kelvin temperatures cannot be used in gas laws, because those laws use the Celsius scale",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-1",
          "qid": "1A-q48"
        }
      ]
    },
    {
      "id": "1B",
      "file": "img/scientists/1B_joule.webp",
      "zone": "1",
      "chineseName": "焦耳",
      "englishName": "James Prescott Joule",
      "standNameZh": "熱功當量",
      "standNameEn": "Heat-Work Equivalent",
      "formula": "Q = mc\\Delta T",
      "life": "1818 – 1889",
      "stats": {
        "power": 60,
        "speed": 40,
        "range": 30,
        "intel": 85
      },
      "bio": {
        "zh": "『熱功當量』—— 焦耳以精密的槳輪實驗揭示了機械功與熱量的等價關係。他的替身能將動能轉化為熱能，在封閉系統中能量永不消滅，只會改變形式。",
        "en": "『Heat-Work Equivalent』— Joule's paddle-wheel proved energy never dies, only changes form. His Stand converts motion into heat and back, a perfect closed system."
      },
      "concepts": [
        {
          "name": {
            "zh": "能量守恆",
            "en": "Conservation of Energy"
          },
          "desc": {
            "zh": "能量永不消滅，只從一種形式轉變為另一種。焦耳的攪水實驗為這條宇宙鐵律提供了無可辯駁的證明，動能可化為熱能，反之亦然。",
            "en": "Energy is neither created nor destroyed, only transformed. Joule's paddle-wheel experiment proved this cosmic law — kinetic energy becomes heat and back again."
          }
        },
        {
          "name": {
            "zh": "焦耳定律",
            "en": "Joule's Law"
          },
          "desc": {
            "zh": "電流通過導體釋放的熱量與電流的平方、電阻及時間成正比：\\(Q = I^2Rt\\)。這是所有電熱武器的核心法則。",
            "en": "Heat from current equals current squared times resistance times time: \\(Q = I^2Rt\\). The core rule of all electric-heat weapons."
          }
        },
        {
          "name": {
            "zh": "熱功當量",
            "en": "Mechanical Equivalent of Heat"
          },
          "desc": {
            "zh": "4.184焦耳的機械功恰好等於1卡路里的熱量。熱不是神秘物質，而是能量的一種面貌。",
            "en": "4.184 joules of mechanical work equals exactly 1 calorie of heat. Heat is not a substance — it is energy in disguise."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "In physics, heat is",
            "zh": ""
          },
          "options": [
            {
              "en": "energy transferred due to a temperature difference",
              "zh": ""
            },
            {
              "en": "In physics, heat is the average kinetic energy of the molecules.",
              "zh": ""
            },
            {
              "en": "In physics, heat is the total internal energy of the body.",
              "zh": ""
            },
            {
              "en": "In physics, heat is the energy to raise the temperature by 1 °C.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-1",
          "qid": "1B-q1"
        },
        {
          "title": "",
          "q": {
            "en": "The internal energy of a body is made up of",
            "zh": ""
          },
          "options": [
            {
              "en": "molecular kinetic plus potential energy",
              "zh": ""
            },
            {
              "en": "the kinetic energy of the body as a whole",
              "zh": ""
            },
            {
              "en": "the molecular kinetic energy alone",
              "zh": ""
            },
            {
              "en": "the intermolecular potential energy alone",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-1",
          "qid": "1B-q2"
        },
        {
          "title": "",
          "q": {
            "en": "The specific heat capacity of a substance is defined as the energy needed to",
            "zh": ""
          },
          "options": [
            {
              "en": "raise its total internal energy by 1 J",
              "zh": ""
            },
            {
              "en": "melt 1 kg of it",
              "zh": ""
            },
            {
              "en": "raise 1 kg of it by 1 °C",
              "zh": ""
            },
            {
              "en": "change its state at constant temperature",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-1",
          "qid": "1B-q3"
        },
        {
          "title": "",
          "q": {
            "en": "In an electrical method for finding specific heat capacity, the energy supplied by the heater is found from",
            "zh": ""
          },
          "options": [
            {
              "en": "the temperature rise multiplied by the mass only",
              "zh": ""
            },
            {
              "en": "the specific heat capacity multiplied by the temperature rise only",
              "zh": ""
            },
            {
              "en": "the mass of the heater multiplied by its temperature",
              "zh": ""
            },
            {
              "en": "the power of the heater multiplied by the time it is switched on",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-1",
          "qid": "1B-q4"
        },
        {
          "title": "",
          "q": {
            "en": "The heat capacity of an object is defined as the energy needed to",
            "zh": ""
          },
          "options": [
            {
              "en": "vaporise it completely, which is latent heat of vaporisation",
              "zh": ""
            },
            {
              "en": "raise its temperature by 1 °C",
              "zh": ""
            },
            {
              "en": "raise 1 kg of it by 1 °C",
              "zh": ""
            },
            {
              "en": "melt it completely, which is latent heat of fusion",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-1",
          "qid": "1B-q5"
        },
        {
          "title": "",
          "q": {
            "en": "In a specific heat capacity experiment, some heat escapes to the surroundings. The calculated value of c is then",
            "zh": ""
          },
          "options": [
            {
              "en": "too small, because the measured temperature rise is larger than the true rise",
              "zh": ""
            },
            {
              "en": "too large, because the measured temperature rise is smaller than it would be with no loss",
              "zh": ""
            },
            {
              "en": "unchanged, because heat loss cancels in the formula",
              "zh": ""
            },
            {
              "en": "too large, because the mass used in the calculation becomes smaller",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-1",
          "qid": "1B-q6"
        },
        {
          "title": "",
          "q": {
            "en": "The equation Q = mcΔT applies to",
            "zh": ""
          },
          "options": [
            {
              "en": "any heating process, including melting and boiling at constant temperature",
              "zh": ""
            },
            {
              "en": "only electrical heating, never fuel heating",
              "zh": ""
            },
            {
              "en": "a temperature change of a single phase with no change of state",
              "zh": ""
            },
            {
              "en": "only gases, never solids or liquids",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-1",
          "qid": "1B-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Equal masses of hot water at 80 °C and cold water at 20 °C are mixed in an insulated cup. The final temperature is",
            "zh": ""
          },
          "options": [
            {
              "en": "The mixture is always exactly 50 °C for any two liquids, ignoring specific heat capacity.",
              "zh": ""
            },
            {
              "en": "The final temperature is always 80 °C because the hot water dominates.",
              "zh": ""
            },
            {
              "en": "The final temperature is always 20 °C because the cold water absorbs all the heat.",
              "zh": ""
            },
            {
              "en": "50 °C only if both samples are the same substance (here, water) with the same specific heat capacity c.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-1",
          "qid": "1B-q8"
        },
        {
          "title": "",
          "q": {
            "en": "In a heating experiment the liquid is stirred before each temperature reading. The main reason is to",
            "zh": ""
          },
          "options": [
            {
              "en": "keep the temperature uniform so that the reading represents the whole liquid",
              "zh": ""
            },
            {
              "en": "Stirring makes the liquid gain heat faster from the heater, not evening temperature.",
              "zh": ""
            },
            {
              "en": "Stirring reduces the specific heat capacity of the liquid being heated.",
              "zh": ""
            },
            {
              "en": "Stirring stops all heat loss from the liquid to the surroundings.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-1",
          "qid": "1B-q9"
        },
        {
          "title": "",
          "q": {
            "en": "When the internal energy of a body increases at constant volume with no change of state, the increase is associated with",
            "zh": ""
          },
          "options": [
            {
              "en": "a decrease in the average molecular kinetic energy only",
              "zh": ""
            },
            {
              "en": "an increase in the average molecular kinetic energy (and thus temperature)",
              "zh": ""
            },
            {
              "en": "heat leaving the body with no other effect, so the internal energy should fall",
              "zh": ""
            },
            {
              "en": "the body doing more work than the heat supplied, with temperature falling",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-1",
          "qid": "1B-q10"
        },
        {
          "title": "",
          "q": {
            "en": "The specific heat capacity of a substance is a property of the material, whereas the heat capacity of an object",
            "zh": ""
          },
          "options": [
            {
              "en": "is the same for every object made of that material",
              "zh": ""
            },
            {
              "en": "is always smaller than the specific heat capacity",
              "zh": ""
            },
            {
              "en": "depends on the object, including how much material it contains",
              "zh": ""
            },
            {
              "en": "does not affect how much energy is needed to warm the object",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-1",
          "qid": "1B-q11"
        },
        {
          "title": "",
          "q": {
            "en": "A hot metal block is dropped into cold water in a thin plastic cup. Ignoring heat loss to the air, energy conservation requires that",
            "zh": ""
          },
          "options": [
            {
              "en": "the temperature rise of the water equals the temperature fall of the metal",
              "zh": ""
            },
            {
              "en": "the metal and water must have the same specific heat capacity",
              "zh": ""
            },
            {
              "en": "no temperature change can occur in either substance",
              "zh": ""
            },
            {
              "en": "the heat lost by the metal equals the heat gained by the water (and cup if included)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-1",
          "qid": "1B-q12"
        },
        {
          "title": "",
          "q": {
            "en": "The heat capacity of a calorimeter is not negligible. If it is ignored when finding the specific heat capacity of a liquid heated in it, the calculated value is",
            "zh": ""
          },
          "options": [
            {
              "en": "too large, because some energy went into the calorimeter but was counted as if it heated only the liquid",
              "zh": ""
            },
            {
              "en": "too small, because the calorimeter supplies extra energy to the liquid",
              "zh": ""
            },
            {
              "en": "unchanged, because the calorimeter does not absorb energy",
              "zh": ""
            },
            {
              "en": "too small, because the liquid's temperature rise is larger than the true rise",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-1",
          "qid": "1B-q13"
        },
        {
          "title": "",
          "q": {
            "en": "Coastal areas have milder climates than inland areas mainly because water has a",
            "zh": ""
          },
          "options": [
            {
              "en": "Coastal climates are milder mainly because water has a high boiling point.",
              "zh": ""
            },
            {
              "en": "Coastal climates are milder mainly because water has a low density.",
              "zh": ""
            },
            {
              "en": "Coastal climates are milder mainly because water has a high specific heat capacity.",
              "zh": ""
            },
            {
              "en": "Coastal climates are milder mainly because water has a high latent heat only.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-1",
          "qid": "1B-q14"
        },
        {
          "title": "",
          "q": {
            "en": "When a hot metal block is placed in cold water, the final temperature depends on the",
            "zh": ""
          },
          "options": [
            {
              "en": "volume of the water only",
              "zh": ""
            },
            {
              "en": "shape of the container only",
              "zh": ""
            },
            {
              "en": "mass of the metal only",
              "zh": ""
            },
            {
              "en": "masses and specific heat capacities of both",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-1",
          "qid": "1B-q15"
        },
        {
          "title": "",
          "q": {
            "en": "The specific heat capacity of water is 4200 \\(\\text{J kg}^{-1}\\text{ °C}^{-1}\\). This means that",
            "zh": ""
          },
          "options": [
            {
              "en": "4200 kg of water needs 1 J to rise by 1 °C",
              "zh": ""
            },
            {
              "en": "1 kg of water needs 1 J to rise by 4200 °C",
              "zh": ""
            },
            {
              "en": "1 kg of water needs 4200 J to rise by 1 °C",
              "zh": ""
            },
            {
              "en": "1 g of water needs 4200 J to rise by 1 °C",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-1",
          "qid": "1B-q16"
        },
        {
          "title": "",
          "q": {
            "en": "After a sunny day, a concrete wall often feels warmer in the evening than the air. A main reason is that",
            "zh": ""
          },
          "options": [
            {
              "en": "concrete has a low specific heat capacity so it cannot store energy",
              "zh": ""
            },
            {
              "en": "concrete can store a large amount of thermal energy and cools slowly",
              "zh": ""
            },
            {
              "en": "air has an infinite specific heat capacity, so the air cannot change temperature",
              "zh": ""
            },
            {
              "en": "concrete does not exchange heat with the air, so it keeps the daytime energy",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-1",
          "qid": "1B-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Work is done on a gas by compressing it quickly in an insulated cylinder. The temperature of the gas rises because",
            "zh": ""
          },
          "options": [
            {
              "en": "heat must have flowed in from the surroundings",
              "zh": ""
            },
            {
              "en": "The gas heats because compression always lowers molecular speeds.",
              "zh": ""
            },
            {
              "en": "work done on the gas increases its internal energy",
              "zh": ""
            },
            {
              "en": "The gas heats because insulated walls create heat from nothing.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-1",
          "qid": "1B-q18"
        },
        {
          "title": "",
          "q": {
            "en": "Which change increases the internal energy of a fixed mass of ideal gas?",
            "zh": ""
          },
          "options": [
            {
              "en": "Moving the container at constant speed",
              "zh": ""
            },
            {
              "en": "Reducing its temperature at fixed volume",
              "zh": ""
            },
            {
              "en": "Placing it in a gravitational field only",
              "zh": ""
            },
            {
              "en": "Raising its temperature at any fixed volume",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-1",
          "qid": "1B-q19"
        },
        {
          "title": "",
          "q": {
            "en": "A heater of constant power warms a liquid. If heat losses to the room increase during the experiment, the liquid's temperature rise in a given time",
            "zh": ""
          },
          "options": [
            {
              "en": "becomes smaller than with no losses",
              "zh": ""
            },
            {
              "en": "becomes larger than with no losses",
              "zh": ""
            },
            {
              "en": "is unaffected because power is constant",
              "zh": ""
            },
            {
              "en": "must become zero immediately",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-1",
          "qid": "1B-q20"
        },
        {
          "title": "",
          "q": {
            "en": "During boiling at constant pressure the temperature of the liquid",
            "zh": ""
          },
          "options": [
            {
              "en": "decreases steadily",
              "zh": ""
            },
            {
              "en": "remains constant",
              "zh": ""
            },
            {
              "en": "fluctuates randomly",
              "zh": ""
            },
            {
              "en": "increases steadily",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-2",
          "qid": "1B-q21"
        },
        {
          "title": "",
          "q": {
            "en": "Latent heat is energy transferred",
            "zh": ""
          },
          "options": [
            {
              "en": "only during chemical reactions inside a body, not during melting or boiling",
              "zh": ""
            },
            {
              "en": "when a gas expands while its temperature stays constant",
              "zh": ""
            },
            {
              "en": "at constant temperature during a change of state",
              "zh": ""
            },
            {
              "en": "only when the temperature of a body changes, as in ordinary heating",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-2",
          "qid": "1B-q22"
        },
        {
          "title": "",
          "q": {
            "en": "During melting at a constant temperature the latent heat is used to",
            "zh": ""
          },
          "options": [
            {
              "en": "expand the substance against atmospheric pressure",
              "zh": ""
            },
            {
              "en": "break covalent bonds within molecules",
              "zh": ""
            },
            {
              "en": "overcome intermolecular forces",
              "zh": ""
            },
            {
              "en": "increase the molecular speeds",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-2",
          "qid": "1B-q23"
        },
        {
          "title": "",
          "q": {
            "en": "Which process absorbs energy from the surroundings?",
            "zh": ""
          },
          "options": [
            {
              "en": "solidification",
              "zh": ""
            },
            {
              "en": "evaporation",
              "zh": ""
            },
            {
              "en": "freezing",
              "zh": ""
            },
            {
              "en": "condensation",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-2",
          "qid": "1B-q24"
        },
        {
          "title": "",
          "q": {
            "en": "Pure ice at 0 °C and pure water at 0 °C are compared. The water has the greater internal energy because",
            "zh": ""
          },
          "options": [
            {
              "en": "the water molecules have greater potential energy, since energy was absorbed in melting without a temperature rise",
              "zh": ""
            },
            {
              "en": "Water molecules move faster on average than ice molecules at the same temperature of 0 °C.",
              "zh": ""
            },
            {
              "en": "Water is always hotter than ice, even when both are said to be at 0 °C.",
              "zh": ""
            },
            {
              "en": "Ice molecules have stopped moving completely, so their internal energy is lower than that of water.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-2",
          "qid": "1B-q25"
        },
        {
          "title": "",
          "q": {
            "en": "Evaporation differs from boiling because evaporation",
            "zh": ""
          },
          "options": [
            {
              "en": "occurs only at a fixed temperature throughout the liquid",
              "zh": ""
            },
            {
              "en": "can occur at any temperature from the surface, and cools the liquid",
              "zh": ""
            },
            {
              "en": "requires no energy transfer, because it happens below the boiling point",
              "zh": ""
            },
            {
              "en": "increases the liquid's temperature as molecules leave",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-2",
          "qid": "1B-q26"
        },
        {
          "title": "",
          "q": {
            "en": "When pure water freezes at 0 °C,",
            "zh": ""
          },
          "options": [
            {
              "en": "it absorbs latent heat from the surroundings and its temperature falls",
              "zh": ""
            },
            {
              "en": "it releases latent heat and its temperature rises",
              "zh": ""
            },
            {
              "en": "it releases latent heat to the surroundings while its temperature stays constant",
              "zh": ""
            },
            {
              "en": "no energy is transferred because the temperature does not change",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-2",
          "qid": "1B-q27"
        },
        {
          "title": "",
          "q": {
            "en": "The specific latent heat of vaporisation of water is much larger than its specific latent heat of fusion mainly because",
            "zh": ""
          },
          "options": [
            {
              "en": "boiling always happens at a higher temperature than melting, so more kinetic energy is needed",
              "zh": ""
            },
            {
              "en": "Vapour molecules have zero potential energy, which is why vaporisation needs more energy.",
              "zh": ""
            },
            {
              "en": "Fusion creates more molecules than vaporisation, so melting needs less energy.",
              "zh": ""
            },
            {
              "en": "separating molecules to form vapour requires much more work against intermolecular attractions than loosening a solid into a liquid",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-2",
          "qid": "1B-q28"
        },
        {
          "title": "",
          "q": {
            "en": "When a liquid evaporates, the remaining liquid becomes cooler because",
            "zh": ""
          },
          "options": [
            {
              "en": "faster molecules preferentially escape, lowering the average kinetic energy of those left",
              "zh": ""
            },
            {
              "en": "slower molecules preferentially escape, lowering the average kinetic energy of those left",
              "zh": ""
            },
            {
              "en": "evaporation adds energy to the liquid",
              "zh": ""
            },
            {
              "en": "air always blows heat into the liquid",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-2",
          "qid": "1B-q29"
        },
        {
          "title": "",
          "q": {
            "en": "Food cooks faster in a pressure cooker mainly because",
            "zh": ""
          },
          "options": [
            {
              "en": "the higher pressure lowers the boiling point, so water boils sooner",
              "zh": ""
            },
            {
              "en": "the higher pressure raises the boiling point of water, so the food is heated at a higher temperature",
              "zh": ""
            },
            {
              "en": "pressure supplies latent heat directly to the food",
              "zh": ""
            },
            {
              "en": "water cannot boil at all inside a pressure cooker, so the food is steamed dry",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-2",
          "qid": "1B-q30"
        },
        {
          "title": "",
          "q": {
            "en": "Condensation of steam on a cold surface releases energy. This energy comes from",
            "zh": ""
          },
          "options": [
            {
              "en": "Condensation energy comes from an increase in molecular kinetic energy as liquid forms.",
              "zh": ""
            },
            {
              "en": "The cold surface creates the energy released when steam condenses.",
              "zh": ""
            },
            {
              "en": "a decrease in molecular potential energy as molecules draw closer under attractive forces",
              "zh": ""
            },
            {
              "en": "Condensation energy comes from chemical reactions inside the steam.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-2",
          "qid": "1B-q31"
        },
        {
          "title": "",
          "q": {
            "en": "If the humidity of the air around a puddle rises, the rate of evaporation",
            "zh": ""
          },
          "options": [
            {
              "en": "decreases",
              "zh": ""
            },
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "increases",
              "zh": ""
            },
            {
              "en": "stops completely",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-2",
          "qid": "1B-q32"
        },
        {
          "title": "",
          "q": {
            "en": "Steam at 100 °C causes a worse burn than water at 100 °C because steam",
            "zh": ""
          },
          "options": [
            {
              "en": "releases latent heat when it condenses on skin",
              "zh": ""
            },
            {
              "en": "moves much faster than water molecules",
              "zh": ""
            },
            {
              "en": "is actually at a higher temperature",
              "zh": ""
            },
            {
              "en": "has a much higher specific heat capacity",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-2",
          "qid": "1B-q33"
        },
        {
          "title": "",
          "q": {
            "en": "Rubbing alcohol feels cool on the skin because it",
            "zh": ""
          },
          "options": [
            {
              "en": "destroys the temperature-sensing nerves in the skin",
              "zh": ""
            },
            {
              "en": "absorbs latent heat from the skin as it evaporates",
              "zh": ""
            },
            {
              "en": "condenses on the skin and releases latent heat",
              "zh": ""
            },
            {
              "en": "is stored at a temperature below that of the skin",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-2",
          "qid": "1B-q34"
        },
        {
          "title": "",
          "q": {
            "en": "Which factor does NOT increase the rate of evaporation?",
            "zh": ""
          },
          "options": [
            {
              "en": "a higher liquid temperature",
              "zh": ""
            },
            {
              "en": "a larger exposed surface area",
              "zh": ""
            },
            {
              "en": "a greater depth of liquid",
              "zh": ""
            },
            {
              "en": "airflow across the surface",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-2",
          "qid": "1B-q35"
        },
        {
          "title": "",
          "q": {
            "en": "The specific latent heat of fusion of ice is the energy needed to",
            "zh": ""
          },
          "options": [
            {
              "en": "raise 1 kg of ice by 1 °C",
              "zh": ""
            },
            {
              "en": "boil 1 kg of water at 100 °C",
              "zh": ""
            },
            {
              "en": "freeze 1 kg of water at 0 °C",
              "zh": ""
            },
            {
              "en": "melt 1 kg of ice at 0 °C",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-2",
          "qid": "1B-q36"
        },
        {
          "title": "",
          "q": {
            "en": "The specific latent heat of vaporisation of water is the energy needed to",
            "zh": ""
          },
          "options": [
            {
              "en": "raise 1 kg of water by 1 °C",
              "zh": ""
            },
            {
              "en": "condense 1 kg of steam at 100 °C",
              "zh": ""
            },
            {
              "en": "melt 1 kg of ice at 0 °C",
              "zh": ""
            },
            {
              "en": "vaporise 1 kg of water at 100 °C",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-2",
          "qid": "1B-q37"
        },
        {
          "title": "",
          "q": {
            "en": "During condensation, a substance",
            "zh": ""
          },
          "options": [
            {
              "en": "does not exchange energy",
              "zh": ""
            },
            {
              "en": "absorbs energy",
              "zh": ""
            },
            {
              "en": "releases energy",
              "zh": ""
            },
            {
              "en": "increases in temperature",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-2",
          "qid": "1B-q38"
        },
        {
          "title": "",
          "q": {
            "en": "Dry ice (solid carbon dioxide) cools its surroundings as it turns directly into gas, because",
            "zh": ""
          },
          "options": [
            {
              "en": "it releases latent heat to the surroundings",
              "zh": ""
            },
            {
              "en": "it is a good conductor of heat",
              "zh": ""
            },
            {
              "en": "its temperature rises above room temperature",
              "zh": ""
            },
            {
              "en": "it absorbs latent heat from the surroundings as it sublimes",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-2",
          "qid": "1B-q39"
        },
        {
          "title": "",
          "q": {
            "en": "A pure substance stays at a constant temperature during a change of state because the energy supplied is used to",
            "zh": ""
          },
          "options": [
            {
              "en": "increase the average kinetic energy of the molecules, which would raise the temperature",
              "zh": ""
            },
            {
              "en": "raise the temperature, even though the reading stays constant",
              "zh": ""
            },
            {
              "en": "change the potential energy of the molecules",
              "zh": ""
            },
            {
              "en": "reduce the mass of the substance as it changes state",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-2",
          "qid": "1B-q40"
        }
      ]
    },
    {
      "id": "1C",
      "file": "img/scientists/1C_boyle.webp",
      "zone": "1",
      "chineseName": "波義耳",
      "englishName": "Robert Boyle",
      "standNameZh": "理想氣體",
      "standNameEn": "Ideal Gas",
      "formula": "pV = nRT",
      "life": "1627 – 1691",
      "stats": {
        "power": 50,
        "speed": 30,
        "range": 40,
        "intel": 82
      },
      "bio": {
        "zh": "『理想氣體』—— 波義耳以J形管與水銀發現了壓力與體積的反比律。他的替身能控制密閉空間中氣體的膨脹與壓縮，在恆溫環境下立於不敗之地。",
        "en": "『Ideal Gas』— Boyle trapped mercury and air in a J-tube, discovering pressure yields to volume. His Stand controls expansion and compression of any confined gas."
      },
      "concepts": [
        {
          "name": {
            "zh": "波義耳定律",
            "en": "Boyle's Law"
          },
          "desc": {
            "zh": "恆溫下氣體壓力與體積的反比關係：P₁V₁=P₂V₂。這是氣體操控的基礎招式，壓縮與膨脹盡在掌握。",
            "en": "At constant temperature, pressure and volume are inversely related: P₁V₁=P₂V₂. The fundamental technique of gas manipulation."
          }
        },
        {
          "name": {
            "zh": "氣體壓力",
            "en": "Gas Pressure"
          },
          "desc": {
            "zh": "壓力源於分子對容器壁的無盡撞擊。波義耳以J形管和水銀精確測量了這看不見的衝擊力。",
            "en": "Pressure comes from molecules ceaselessly striking container walls. Boyle measured this invisible force with a J-tube and mercury."
          }
        },
        {
          "name": {
            "zh": "理想氣體",
            "en": "Ideal Gas"
          },
          "desc": {
            "zh": "忽略分子間作用力的簡化模型，在低壓高溫下完美描述真實氣體。理想氣體是波義耳留給世界的理論武器。",
            "en": "A simplified model ignoring intermolecular forces, accurately describing real gases at low pressure and high temperature. Boyle's theoretical weapon."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "A fixed mass of ideal gas is heated from 27 °C to 54 °C at constant pressure. Its volume",
            "zh": ""
          },
          "options": [
            {
              "en": "increases, but by less than a factor of two, because absolute temperature goes from 300 K to 327 K",
              "zh": ""
            },
            {
              "en": "The volume exactly doubles because the Celsius temperature doubles from 27 to 54.",
              "zh": ""
            },
            {
              "en": "The volume halves because the pressure of the gas is held constant.",
              "zh": ""
            },
            {
              "en": "The volume stays the same because only Kelvin temperatures affect gas volume.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1C-1",
          "qid": "1C-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Boyle's law can be explained with the kinetic model because, at constant temperature, reducing the volume",
            "zh": ""
          },
          "options": [
            {
              "en": "Reducing volume makes molecules move faster on average at the same temperature.",
              "zh": ""
            },
            {
              "en": "causes more frequent collisions with the walls, raising the pressure",
              "zh": ""
            },
            {
              "en": "Reducing volume stops all collisions between molecules and the container walls.",
              "zh": ""
            },
            {
              "en": "Reducing volume reduces the mass of the gas sealed in the container.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1C-1",
          "qid": "1C-q2"
        },
        {
          "title": "",
          "q": {
            "en": "A real gas behaves most like an ideal gas at",
            "zh": ""
          },
          "options": [
            {
              "en": "high pressure and high temperature",
              "zh": ""
            },
            {
              "en": "low pressure and high temperature",
              "zh": ""
            },
            {
              "en": "low pressure and low temperature",
              "zh": ""
            },
            {
              "en": "high pressure and low temperature",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1C-1",
          "qid": "1C-q3"
        },
        {
          "title": "",
          "q": {
            "en": "The universal gas constant R has the same value for",
            "zh": ""
          },
          "options": [
            {
              "en": "only monatomic ideal gases",
              "zh": ""
            },
            {
              "en": "real gases at high pressure only",
              "zh": ""
            },
            {
              "en": "all ideal gases",
              "zh": ""
            },
            {
              "en": "each gas after dividing by molar mass",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1C-1",
          "qid": "1C-q4"
        },
        {
          "title": "",
          "q": {
            "en": "The graph of pressure \\(p\\) against \\(1/V\\) for an ideal gas at constant temperature is",
            "zh": ""
          },
          "options": [
            {
              "en": "a curve",
              "zh": ""
            },
            {
              "en": "a straight line through the origin",
              "zh": ""
            },
            {
              "en": "a horizontal line",
              "zh": ""
            },
            {
              "en": "a straight line with negative slope",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1C-1",
          "qid": "1C-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Why must absolute temperature (in kelvin) be used in the ideal gas equation pV = nRT?",
            "zh": ""
          },
          "options": [
            {
              "en": "Celsius temperatures are always negative for gases, so they cannot be used in the gas equation.",
              "zh": ""
            },
            {
              "en": "Kelvin temperatures are always exactly twice the corresponding Celsius temperatures.",
              "zh": ""
            },
            {
              "en": "The gas constant R is defined only for water vapour and not for other gases.",
              "zh": ""
            },
            {
              "en": "p and V vary in proportion to temperature measured from absolute zero, not from the ice point.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1C-1",
          "qid": "1C-q6"
        },
        {
          "title": "",
          "q": {
            "en": "For a fixed mass of ideal gas at constant temperature, the graph of pressure p against volume V is",
            "zh": ""
          },
          "options": [
            {
              "en": "a curve for which the product pV stays constant",
              "zh": ""
            },
            {
              "en": "a straight line through the origin",
              "zh": ""
            },
            {
              "en": "a horizontal straight line",
              "zh": ""
            },
            {
              "en": "a straight line with positive slope",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1C-1",
          "qid": "1C-q7"
        },
        {
          "title": "",
          "q": {
            "en": "If an ideal gas in a rigid container could be cooled to absolute zero, its pressure would become zero because",
            "zh": ""
          },
          "options": [
            {
              "en": "the molecules would stick to the walls and stop colliding",
              "zh": ""
            },
            {
              "en": "the molecules would have no random motion, so they would no longer collide with the walls",
              "zh": ""
            },
            {
              "en": "the volume of the container would become zero, so there would be no space for collisions",
              "zh": ""
            },
            {
              "en": "the gas would turn into a solid that pushes outward more strongly",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1C-1",
          "qid": "1C-q8"
        },
        {
          "title": "",
          "q": {
            "en": "A graph of pressure against absolute temperature for a fixed mass of ideal gas at constant volume is",
            "zh": ""
          },
          "options": [
            {
              "en": "a straight line that cuts the pressure axis above the origin",
              "zh": ""
            },
            {
              "en": "a curve that becomes horizontal at high temperature",
              "zh": ""
            },
            {
              "en": "a straight line through the origin",
              "zh": ""
            },
            {
              "en": "a straight line through the origin only in °C",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1C-1",
          "qid": "1C-q9"
        },
        {
          "title": "",
          "q": {
            "en": "When an ideal gas expands at constant temperature, its internal energy",
            "zh": ""
          },
          "options": [
            {
              "en": "Internal energy increases because the gas volume has become larger.",
              "zh": ""
            },
            {
              "en": "Internal energy decreases because the gas pressure has fallen.",
              "zh": ""
            },
            {
              "en": "Internal energy becomes zero as soon as the pressure drops.",
              "zh": ""
            },
            {
              "en": "stays the same, because internal energy of an ideal gas depends only on temperature",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1C-1",
          "qid": "1C-q10"
        },
        {
          "title": "",
          "q": {
            "en": "A sealed rigid container holds ideal gas. If the amount of gas is increased at constant temperature, the pressure rises because",
            "zh": ""
          },
          "options": [
            {
              "en": "more molecules strike the walls per second",
              "zh": ""
            },
            {
              "en": "each molecule moves faster at the same temperature",
              "zh": ""
            },
            {
              "en": "the volume of the container increases",
              "zh": ""
            },
            {
              "en": "absolute zero has changed for this gas",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1C-1",
          "qid": "1C-q11"
        },
        {
          "title": "",
          "q": {
            "en": "Charles' law graphs of V against T (in °C) for a fixed pressure extrapolate to about −273 °C. This suggests that",
            "zh": ""
          },
          "options": [
            {
              "en": "Gases cannot exist below 0 °C, which is why Charles' law graphs stop there.",
              "zh": ""
            },
            {
              "en": "there is a lowest temperature where the extrapolated volume of an ideal gas would be zero",
              "zh": ""
            },
            {
              "en": "Volume is proportional to Celsius temperature through the origin for an ideal gas.",
              "zh": ""
            },
            {
              "en": "Pressure becomes infinite at −273 °C for every real gas in the laboratory.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1C-1",
          "qid": "1C-q12"
        },
        {
          "title": "",
          "q": {
            "en": "A piston traps gas and is free to move so that pressure stays equal to atmospheric pressure. Heating the gas",
            "zh": ""
          },
          "options": [
            {
              "en": "Raises the pressure with the volume held fixed by locking the piston.",
              "zh": ""
            },
            {
              "en": "Lowers the volume because molecules escape from the cylinder.",
              "zh": ""
            },
            {
              "en": "raises volume while pressure stays roughly constant",
              "zh": ""
            },
            {
              "en": "Keeps both volume and pressure fixed no matter how much heat is added.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1C-1",
          "qid": "1C-q13"
        },
        {
          "title": "",
          "q": {
            "en": "Boyle's law applies when the",
            "zh": ""
          },
          "options": [
            {
              "en": "temperature is constant",
              "zh": ""
            },
            {
              "en": "pressure is constant",
              "zh": ""
            },
            {
              "en": "volume is constant",
              "zh": ""
            },
            {
              "en": "mass of gas is changing, while temperature and volume stay fixed",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1C-1",
          "qid": "1C-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Charles' law applies when the",
            "zh": ""
          },
          "options": [
            {
              "en": "temperature is constant",
              "zh": ""
            },
            {
              "en": "volume is constant",
              "zh": ""
            },
            {
              "en": "pressure is constant",
              "zh": ""
            },
            {
              "en": "mass is changing",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1C-1",
          "qid": "1C-q15"
        },
        {
          "title": "",
          "q": {
            "en": "The pressure law applies when the",
            "zh": ""
          },
          "options": [
            {
              "en": "temperature is constant",
              "zh": ""
            },
            {
              "en": "volume is constant",
              "zh": ""
            },
            {
              "en": "pressure is constant",
              "zh": ""
            },
            {
              "en": "mass is changing",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1C-1",
          "qid": "1C-q16"
        },
        {
          "title": "",
          "q": {
            "en": "For a fixed mass of ideal gas, the value of pV/T is",
            "zh": ""
          },
          "options": [
            {
              "en": "proportional to the volume",
              "zh": ""
            },
            {
              "en": "constant",
              "zh": ""
            },
            {
              "en": "inversely proportional to n",
              "zh": ""
            },
            {
              "en": "equal to zero",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1C-1",
          "qid": "1C-q17"
        },
        {
          "title": "",
          "q": {
            "en": "The equation pV = nRT can be applied directly only when",
            "zh": ""
          },
          "options": [
            {
              "en": "the temperature is kept constant",
              "zh": ""
            },
            {
              "en": "the volume is kept constant",
              "zh": ""
            },
            {
              "en": "the gas is at high pressure so that molecular attractions are strong",
              "zh": ""
            },
            {
              "en": "the gas behaves as an ideal gas and T is the absolute temperature",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1C-1",
          "qid": "1C-q18"
        },
        {
          "title": "",
          "q": {
            "en": "A sealed rigid metal can containing air is heated. The pressure of the air increases mainly because",
            "zh": ""
          },
          "options": [
            {
              "en": "the molecules move faster, so they hit the walls more often and with greater momentum change per collision",
              "zh": ""
            },
            {
              "en": "The sealed can's volume expands on heating, giving the molecules more room.",
              "zh": ""
            },
            {
              "en": "Heating creates extra air molecules inside the sealed rigid metal can.",
              "zh": ""
            },
            {
              "en": "The mass of each air molecule increases when the sealed can is heated.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1C-1",
          "qid": "1C-q19"
        },
        {
          "title": "",
          "q": {
            "en": "The product pV has the same units as energy. For an ideal gas this is consistent with",
            "zh": ""
          },
          "options": [
            {
              "en": "Pressure is treated as a form of heat capacity, which is why pV matches energy units.",
              "zh": ""
            },
            {
              "en": "pV = nRT linking mechanical quantities to thermal energy scale through temperature",
              "zh": ""
            },
            {
              "en": "Volume is measured in joules for an ideal gas, matching the energy unit of pV.",
              "zh": ""
            },
            {
              "en": "Pressure equals temperature in kelvin, so their product naturally has energy units.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1C-1",
          "qid": "1C-q20"
        }
      ]
    },
    {
      "id": "1D",
      "file": "img/scientists/1D_boltzmann.webp",
      "zone": "1",
      "chineseName": "波茲曼",
      "englishName": "Ludwig Boltzmann",
      "standNameZh": "分子運動論",
      "standNameEn": "Kinetic Molecular Theory",
      "formula": "E_K = \\frac{3}{2} kT",
      "life": "1844 – 1906",
      "stats": {
        "power": 45,
        "speed": 35,
        "range": 50,
        "intel": 95
      },
      "bio": {
        "zh": "『分子運動論』—— 波茲曼以統計之力將微觀分子的混沌運動與宏觀熵值連結。他的替身S=k·lnW能洞察系統的無序程度，從混亂中預測必然的演化方向。",
        "en": "『Kinetic Molecular Theory』— Boltzmann saw entropy in the dance of molecules. His Stand S=k·lnW reads disorder itself, predicting chaos with mathematical certainty."
      },
      "concepts": [
        {
          "name": {
            "zh": "熵的統計解釋",
            "en": "Statistical Entropy"
          },
          "desc": {
            "zh": "熵是微觀狀態數的對數乘上波茲曼常數：S=k·lnW。混亂的程度可以被量化，無序的終點就是平衡。",
            "en": "Entropy is the logarithm of microscopic states times Boltzmann's constant: S=k·lnW. Chaos can be quantified, and disorder's end is equilibrium."
          }
        },
        {
          "name": {
            "zh": "波茲曼常數",
            "en": "Boltzmann Constant"
          },
          "desc": {
            "zh": "k≈1.38×10⁻²³ J/K，這微小的數字連接了微觀粒子的能量與宏觀世界的溫度，是統計物理的命門。",
            "en": "k≈1.38×10⁻²³ J/K — a tiny number that bridges microscopic particle energy and macroscopic temperature. The key to statistical physics."
          }
        },
        {
          "name": {
            "zh": "統計力學",
            "en": "Statistical Mechanics"
          },
          "desc": {
            "zh": "用大量粒子的集體行為解釋宏觀熱力學。個體無法預測，但群體的統計規律無可逃遁。",
            "en": "Explains macroscopic thermodynamics through the collective behavior of countless particles. Individuals are random; the crowd obeys inevitable laws."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "In the kinetic model, the collisions of gas molecules with the container walls are",
            "zh": ""
          },
          "options": [
            {
              "en": "perfectly elastic",
              "zh": ""
            },
            {
              "en": "perfectly inelastic",
              "zh": ""
            },
            {
              "en": "partially inelastic",
              "zh": ""
            },
            {
              "en": "completely random",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1D-1",
          "qid": "1D-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Kinetic theory explains gas pressure as being due to",
            "zh": ""
          },
          "options": [
            {
              "en": "molecules vibrating in place, rather than moving freely and hitting the walls",
              "zh": ""
            },
            {
              "en": "molecules attracting the walls",
              "zh": ""
            },
            {
              "en": "molecules colliding with the walls",
              "zh": ""
            },
            {
              "en": "the gas having a fixed volume",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1D-1",
          "qid": "1D-q2"
        },
        {
          "title": "",
          "q": {
            "en": "In the kinetic model the volume of the gas molecules themselves is assumed to be",
            "zh": ""
          },
          "options": [
            {
              "en": "negligible compared with the container volume",
              "zh": ""
            },
            {
              "en": "the same as the volume in a liquid",
              "zh": ""
            },
            {
              "en": "equal to the volume of the container",
              "zh": ""
            },
            {
              "en": "exactly half the volume of the container",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1D-1",
          "qid": "1D-q3"
        },
        {
          "title": "",
          "q": {
            "en": "In the kinetic model the intermolecular forces between gas molecules are assumed to be",
            "zh": ""
          },
          "options": [
            {
              "en": "negligible except during collisions",
              "zh": ""
            },
            {
              "en": "strongly attractive at all separations",
              "zh": ""
            },
            {
              "en": "strongly repulsive at all separations",
              "zh": ""
            },
            {
              "en": "always present between the molecules",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1D-1",
          "qid": "1D-q4"
        },
        {
          "title": "",
          "q": {
            "en": "The average kinetic energy of gas molecules depends only on the",
            "zh": ""
          },
          "options": [
            {
              "en": "temperature",
              "zh": ""
            },
            {
              "en": "volume",
              "zh": ""
            },
            {
              "en": "molecular mass",
              "zh": ""
            },
            {
              "en": "pressure",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1D-1",
          "qid": "1D-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the kinetic model assume that collisions of gas molecules with the walls are perfectly elastic?",
            "zh": ""
          },
          "options": [
            {
              "en": "So that the gas does not steadily lose microscopic kinetic energy to the walls and cool without cause",
              "zh": ""
            },
            {
              "en": "So that molecules gradually lose energy and the pressure falls to zero",
              "zh": ""
            },
            {
              "en": "Because real wall collisions create new molecules",
              "zh": ""
            },
            {
              "en": "Because elastic collisions are impossible in solids only",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1D-1",
          "qid": "1D-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the simple kinetic model neglect intermolecular forces except during collisions?",
            "zh": ""
          },
          "options": [
            {
              "en": "Intermolecular forces are always huge compared with wall impacts, so they dominate the pressure.",
              "zh": ""
            },
            {
              "en": "Between collisions, molecules travel in straight lines at constant speed if forces are negligible.",
              "zh": ""
            },
            {
              "en": "Molecules in a gas never collide with each other, so intermolecular forces can be ignored completely.",
              "zh": ""
            },
            {
              "en": "Gravity between molecules provides the gas pressure, so other intermolecular forces are unnecessary.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1D-1",
          "qid": "1D-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Gas pressure on a wall is greater when molecular speeds are greater mainly because",
            "zh": ""
          },
          "options": [
            {
              "en": "Faster molecules stick permanently to the wall, raising the measured pressure.",
              "zh": ""
            },
            {
              "en": "The wall area increases with molecular speed, which raises the pressure.",
              "zh": ""
            },
            {
              "en": "each collision delivers a larger momentum change and collisions happen more often",
              "zh": ""
            },
            {
              "en": "Temperature falls when molecular speed rises, which raises the pressure.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1D-1",
          "qid": "1D-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Brownian motion of smoke particles supports the kinetic theory because it suggests that",
            "zh": ""
          },
          "options": [
            {
              "en": "Air molecules stay at rest until the smoke arrives and then start to move.",
              "zh": ""
            },
            {
              "en": "Smoke particles heat the air by radiation only, causing the jittering motion.",
              "zh": ""
            },
            {
              "en": "Pressure is caused by gravity alone, unrelated to molecular collisions.",
              "zh": ""
            },
            {
              "en": "invisible air molecules continually bombard the visible particles from random directions",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1D-1",
          "qid": "1D-q9"
        },
        {
          "title": "",
          "q": {
            "en": "The molecules in a container of gas at rest move randomly. Which statement is correct?",
            "zh": ""
          },
          "options": [
            {
              "en": "The average velocity of all the molecules is zero, but the average speed is not zero.",
              "zh": ""
            },
            {
              "en": "Both the average velocity and the average speed of the gas molecules are zero.",
              "zh": ""
            },
            {
              "en": "The average speed is zero because half the molecules move backwards.",
              "zh": ""
            },
            {
              "en": "All molecules in a gas at rest move with exactly the same velocity.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1D-1",
          "qid": "1D-q10"
        },
        {
          "title": "",
          "q": {
            "en": "The rms speed of the molecules of a gas is doubled at fixed volume. The pressure",
            "zh": ""
          },
          "options": [
            {
              "en": "The pressure stays the same when volume is halved at constant temperature.",
              "zh": ""
            },
            {
              "en": "halves",
              "zh": ""
            },
            {
              "en": "doubles",
              "zh": ""
            },
            {
              "en": "becomes four times",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1D-1",
          "qid": "1D-q11"
        },
        {
          "title": "",
          "q": {
            "en": "The absolute temperature of a gas is quadrupled. The rms molecular speed",
            "zh": ""
          },
          "options": [
            {
              "en": "is unchanged",
              "zh": ""
            },
            {
              "en": "becomes four times",
              "zh": ""
            },
            {
              "en": "halves",
              "zh": ""
            },
            {
              "en": "doubles",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1D-1",
          "qid": "1D-q12"
        },
        {
          "title": "",
          "q": {
            "en": "At the same temperature, helium atoms move faster than oxygen molecules because helium atoms have",
            "zh": ""
          },
          "options": [
            {
              "en": "stronger bonds",
              "zh": ""
            },
            {
              "en": "more collisions",
              "zh": ""
            },
            {
              "en": "a smaller mass",
              "zh": ""
            },
            {
              "en": "a higher pressure",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1D-1",
          "qid": "1D-q13"
        },
        {
          "title": "",
          "q": {
            "en": "Two different gases are at the same temperature. Their molecules have the same average",
            "zh": ""
          },
          "options": [
            {
              "en": "speed, independent of the molecular mass",
              "zh": ""
            },
            {
              "en": "mass, independent of the molecular speed",
              "zh": ""
            },
            {
              "en": "momentum, rather than kinetic energy",
              "zh": ""
            },
            {
              "en": "kinetic energy",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1D-1",
          "qid": "1D-q14"
        },
        {
          "title": "",
          "q": {
            "en": "The pressure of a fixed volume of gas in a sealed rigid container can be increased by",
            "zh": ""
          },
          "options": [
            {
              "en": "raising the temperature",
              "zh": ""
            },
            {
              "en": "waiting for the gas to settle",
              "zh": ""
            },
            {
              "en": "lowering the temperature",
              "zh": ""
            },
            {
              "en": "removing some gas",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1D-1",
          "qid": "1D-q15"
        },
        {
          "title": "",
          "q": {
            "en": "At the same temperature, the rms speed of gas molecules is greater for a gas with a",
            "zh": ""
          },
          "options": [
            {
              "en": "larger volume, because the molecules have more space to speed up",
              "zh": ""
            },
            {
              "en": "larger molecular mass",
              "zh": ""
            },
            {
              "en": "smaller molecular mass",
              "zh": ""
            },
            {
              "en": "higher pressure, because pressure pushes the molecules faster",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1D-1",
          "qid": "1D-q16"
        },
        {
          "title": "",
          "q": {
            "en": "The pressure of a fixed volume of gas rises when its temperature rises because the molecules",
            "zh": ""
          },
          "options": [
            {
              "en": "hit the walls less often as temperature rises",
              "zh": ""
            },
            {
              "en": "hit the walls more often and harder",
              "zh": ""
            },
            {
              "en": "become heavier as the temperature rises",
              "zh": ""
            },
            {
              "en": "become larger as the temperature rises",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1D-1",
          "qid": "1D-q17"
        },
        {
          "title": "",
          "q": {
            "en": "If the volume of a container is reduced while molecular speeds stay the same, the pressure rises because",
            "zh": ""
          },
          "options": [
            {
              "en": "Reducing the volume while speeds stay the same must mean the temperature has increased.",
              "zh": ""
            },
            {
              "en": "molecules travel a shorter average distance between wall hits, so collision rate increases",
              "zh": ""
            },
            {
              "en": "Each molecule's mass increases when the container is compressed, raising the pressure.",
              "zh": ""
            },
            {
              "en": "Intermolecular attractions switch off completely when the volume is reduced.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1D-1",
          "qid": "1D-q18"
        },
        {
          "title": "",
          "q": {
            "en": "Absolute temperature of an ideal gas is proportional to the average kinetic energy per molecule. Therefore at absolute zero in this model,",
            "zh": ""
          },
          "options": [
            {
              "en": "pressure would be infinite",
              "zh": ""
            },
            {
              "en": "volume must be infinite",
              "zh": ""
            },
            {
              "en": "molecular random kinetic energy would be zero",
              "zh": ""
            },
            {
              "en": "molecules would move at the speed of light",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1D-1",
          "qid": "1D-q19"
        },
        {
          "title": "",
          "q": {
            "en": "A fixed mass of gas is heated at constant volume. The average speed of its molecules",
            "zh": ""
          },
          "options": [
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "decreases",
              "zh": ""
            },
            {
              "en": "increases",
              "zh": ""
            },
            {
              "en": "becomes zero",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1D-1",
          "qid": "1D-q20"
        }
      ]
    },
    {
      "id": "2A",
      "file": "img/scientists/2A_galileo.webp",
      "zone": "2",
      "chineseName": "伽利略",
      "englishName": "Galileo Galilei",
      "standNameZh": "自由落體",
      "standNameEn": "Free Fall",
      "formula": "s = ut + \\frac{1}{2} a t^2",
      "life": "1564 – 1642",
      "stats": {
        "power": 55,
        "speed": 65,
        "range": 40,
        "intel": 90
      },
      "bio": {
        "zh": "『自由落體』—— 伽利略從比薩斜塔擲下鐵球，以斜面實驗破解了時間與距離的奧秘。他的替身使所有物體在無空氣阻力下以相同加速度墜落，無一能逃脫重力制裁。",
        "en": "『Free Fall』— Galileo dropped iron from the Leaning Tower and measured time's grip. His Stand makes all objects fall as one, their mass meaningless against gravity."
      },
      "concepts": [
        {
          "name": {
            "zh": "自由落體",
            "en": "Free Fall"
          },
          "desc": {
            "zh": "所有物體在重力下以相同加速度下墜，距離與時間的平方成正比：\\(d = \\frac{1}{2}gt^2\\)。質量在這裡毫無意義。",
            "en": "All objects fall with the same acceleration under gravity. Distance is proportional to time squared: \\(d = \\frac{1}{2}gt^2\\). Mass means nothing here."
          }
        },
        {
          "name": {
            "zh": "單擺等時性",
            "en": "Pendulum Isochronism"
          },
          "desc": {
            "zh": "擺錘的週期僅取決於擺長，與質量和擺幅無關。這一致性是時間測量的完美基礎。",
            "en": "A pendulum's period depends only on its length, not on mass or amplitude. This regularity is the perfect foundation for timekeeping."
          }
        },
        {
          "name": {
            "zh": "科學方法",
            "en": "Scientific Method"
          },
          "desc": {
            "zh": "定量實驗、數學分析、理論推導三位一體。伽利略一手創立了現代科學的戰鬥方式。",
            "en": "Quantitative experiments, mathematical analysis, and theoretical deduction united as one. Galileo founded modern science's way of battle."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "Average speed is defined as",
            "zh": ""
          },
          "options": [
            {
              "en": "final velocity minus initial velocity",
              "zh": ""
            },
            {
              "en": "total displacement divided by total time",
              "zh": ""
            },
            {
              "en": "total distance divided by total time",
              "zh": ""
            },
            {
              "en": "change in velocity divided by time",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2A-1",
          "qid": "2A-q1"
        },
        {
          "title": "",
          "q": {
            "en": "A runner goes once around a circular track and stops at the starting point. Which statement is correct?",
            "zh": ""
          },
          "options": [
            {
              "en": "Displacement is zero but distance travelled is the circumference",
              "zh": ""
            },
            {
              "en": "Distance and displacement are both zero",
              "zh": ""
            },
            {
              "en": "Distance is zero but displacement equals the circumference",
              "zh": ""
            },
            {
              "en": "Distance and displacement both equal the circumference",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2A-1",
          "qid": "2A-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following is a scalar quantity?",
            "zh": ""
          },
          "options": [
            {
              "en": "displacement",
              "zh": ""
            },
            {
              "en": "distance",
              "zh": ""
            },
            {
              "en": "velocity",
              "zh": ""
            },
            {
              "en": "acceleration",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2A-1",
          "qid": "2A-q3"
        },
        {
          "title": "",
          "q": {
            "en": "The slope of a displacement-time graph gives the",
            "zh": ""
          },
          "options": [
            {
              "en": "velocity",
              "zh": ""
            },
            {
              "en": "force",
              "zh": ""
            },
            {
              "en": "acceleration",
              "zh": ""
            },
            {
              "en": "distance travelled",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2A-1",
          "qid": "2A-q4"
        },
        {
          "title": "",
          "q": {
            "en": "The area under a velocity-time graph gives the",
            "zh": ""
          },
          "options": [
            {
              "en": "force",
              "zh": ""
            },
            {
              "en": "acceleration",
              "zh": ""
            },
            {
              "en": "displacement",
              "zh": ""
            },
            {
              "en": "average speed",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2A-1",
          "qid": "2A-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Average speed is calculated from total distance divided by total time. In \\(v = s/t\\), the symbol \\(s\\) represents the",
            "zh": ""
          },
          "options": [
            {
              "en": "displacement only when direction is fixed",
              "zh": ""
            },
            {
              "en": "speed",
              "zh": ""
            },
            {
              "en": "path length (distance) travelled",
              "zh": ""
            },
            {
              "en": "acceleration",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2A-1",
          "qid": "2A-q6"
        },
        {
          "title": "",
          "q": {
            "en": "A ball is thrown vertically upward. At the highest point,",
            "zh": ""
          },
          "options": [
            {
              "en": "both velocity and acceleration are zero",
              "zh": ""
            },
            {
              "en": "velocity is zero but acceleration is g downward",
              "zh": ""
            },
            {
              "en": "acceleration is zero but velocity is maximum",
              "zh": ""
            },
            {
              "en": "velocity and acceleration are both maximum upward",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2A-1",
          "qid": "2A-q7"
        },
        {
          "title": "",
          "q": {
            "en": "A car is moving forwards but its acceleration is directed backwards. The car is",
            "zh": ""
          },
          "options": [
            {
              "en": "speeding up",
              "zh": ""
            },
            {
              "en": "moving backwards",
              "zh": ""
            },
            {
              "en": "slowing down",
              "zh": ""
            },
            {
              "en": "moving at constant velocity",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2A-1",
          "qid": "2A-q8"
        },
        {
          "title": "",
          "q": {
            "en": "A car travels from town A to town B at 20 m s⁻¹ and returns at 30 m s⁻¹ along the same road. Its average speed for the whole trip",
            "zh": ""
          },
          "options": [
            {
              "en": "The average speed equals the arithmetic mean of 20 and 30, which is exactly 25 m s⁻¹.",
              "zh": ""
            },
            {
              "en": "The average speed equals the average velocity, which is zero because the car returns to the start.",
              "zh": ""
            },
            {
              "en": "The average speed must be 30 m s⁻¹ because that was the larger of the two speeds used.",
              "zh": ""
            },
            {
              "en": "Average speed is total distance over total time, less than 25 m s⁻¹ because more time is on the slow leg.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2A-1",
          "qid": "2A-q9"
        },
        {
          "title": "",
          "q": {
            "en": "Free fall near Earth without air resistance means",
            "zh": ""
          },
          "options": [
            {
              "en": "the object accelerates downward at g regardless of its mass",
              "zh": ""
            },
            {
              "en": "the object has zero acceleration, because nothing is pushing it",
              "zh": ""
            },
            {
              "en": "heavier objects accelerate faster than lighter ones",
              "zh": ""
            },
            {
              "en": "the velocity is constant while falling, because the speed does not change",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2A-1",
          "qid": "2A-q10"
        },
        {
          "title": "",
          "q": {
            "en": "When air resistance on a falling object becomes equal in magnitude to its weight,",
            "zh": ""
          },
          "options": [
            {
              "en": "The object stops instantly when drag equals weight.",
              "zh": ""
            },
            {
              "en": "acceleration becomes zero and it continues at terminal speed",
              "zh": ""
            },
            {
              "en": "Acceleration becomes 2g downward when drag equals weight.",
              "zh": ""
            },
            {
              "en": "Weight becomes zero when air resistance matches its magnitude.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2A-1",
          "qid": "2A-q11"
        },
        {
          "title": "",
          "q": {
            "en": "From rest under constant acceleration, the time of travel is doubled. The displacement",
            "zh": ""
          },
          "options": [
            {
              "en": "becomes four times",
              "zh": ""
            },
            {
              "en": "halves",
              "zh": ""
            },
            {
              "en": "is unchanged",
              "zh": ""
            },
            {
              "en": "doubles",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2A-1",
          "qid": "2A-q12"
        },
        {
          "title": "",
          "q": {
            "en": "A car's speed doubles while its deceleration stays the same. Its braking distance",
            "zh": ""
          },
          "options": [
            {
              "en": "doubles",
              "zh": ""
            },
            {
              "en": "becomes four times",
              "zh": ""
            },
            {
              "en": "halves",
              "zh": ""
            },
            {
              "en": "is unchanged",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2A-1",
          "qid": "2A-q13"
        },
        {
          "title": "",
          "q": {
            "en": "A body moves with constant velocity. Which quantity is zero?",
            "zh": ""
          },
          "options": [
            {
              "en": "displacement",
              "zh": ""
            },
            {
              "en": "momentum",
              "zh": ""
            },
            {
              "en": "acceleration",
              "zh": ""
            },
            {
              "en": "speed",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2A-1",
          "qid": "2A-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Compared with the magnitude of its displacement, the distance travelled by a moving body is",
            "zh": ""
          },
          "options": [
            {
              "en": "Always equal to the displacement magnitude, even on a curved path.",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "Always smaller than the displacement magnitude for any real path.",
              "zh": ""
            },
            {
              "en": "always greater than or equal",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2A-1",
          "qid": "2A-q15"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following is a vector quantity?",
            "zh": ""
          },
          "options": [
            {
              "en": "displacement",
              "zh": ""
            },
            {
              "en": "distance",
              "zh": ""
            },
            {
              "en": "speed",
              "zh": ""
            },
            {
              "en": "mass",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2A-1",
          "qid": "2A-q16"
        },
        {
          "title": "",
          "q": {
            "en": "The gradient of a velocity-time graph gives the",
            "zh": ""
          },
          "options": [
            {
              "en": "displacement",
              "zh": ""
            },
            {
              "en": "force",
              "zh": ""
            },
            {
              "en": "distance travelled",
              "zh": ""
            },
            {
              "en": "acceleration",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2A-1",
          "qid": "2A-q17"
        },
        {
          "title": "",
          "q": {
            "en": "A body moves at constant speed but keeps changing direction. Its velocity",
            "zh": ""
          },
          "options": [
            {
              "en": "is constant",
              "zh": ""
            },
            {
              "en": "changes",
              "zh": ""
            },
            {
              "en": "is zero",
              "zh": ""
            },
            {
              "en": "is a scalar",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2A-1",
          "qid": "2A-q18"
        },
        {
          "title": "",
          "q": {
            "en": "Displacement can be negative, but distance travelled cannot. This is because",
            "zh": ""
          },
          "options": [
            {
              "en": "Distance and displacement are both vectors, so both can be negative.",
              "zh": ""
            },
            {
              "en": "Distance is always smaller than displacement for any path.",
              "zh": ""
            },
            {
              "en": "distance is a scalar, while displacement is a vector whose sign shows direction",
              "zh": ""
            },
            {
              "en": "A negative distance means the object has returned to its starting point.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2A-1",
          "qid": "2A-q19"
        },
        {
          "title": "",
          "q": {
            "en": "An object moves in a straight line at constant velocity. Which quantity is definitely zero?",
            "zh": ""
          },
          "options": [
            {
              "en": "acceleration",
              "zh": ""
            },
            {
              "en": "displacement",
              "zh": ""
            },
            {
              "en": "speed",
              "zh": ""
            },
            {
              "en": "momentum",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2A-1",
          "qid": "2A-q20"
        }
      ]
    },
    {
      "id": "2B",
      "file": "img/scientists/2B_newton_motion.webp",
      "zone": "2",
      "chineseName": "牛頓",
      "englishName": "Isaac Newton",
      "standNameZh": "力和運動",
      "standNameEn": "Force and Motion",
      "formula": "F = ma",
      "life": "1643 – 1727",
      "stats": {
        "power": 90,
        "speed": 50,
        "range": 75,
        "intel": 100
      },
      "bio": {
        "zh": "『力和運動』—— 牛頓的力量系最強的經典替身。三大運動定律為萬物運動的絕對法則，質量越大、慣性越強，F=ma是宇宙不變的鐵律。",
        "en": "『Force and Motion』— Newton's Stand is the ultimate power: three laws that bind all motion. F=ma is the universe's iron rule — inertia bows to none."
      },
      "concepts": [
        {
          "name": {
            "zh": "慣性定律",
            "en": "Law of Inertia"
          },
          "desc": {
            "zh": "物體保持靜止或勻速直線運動，除非外力迫使它改變。慣性是對抗改變的絕對意志。",
            "en": "Objects maintain rest or uniform motion unless acted upon by force. Inertia is the absolute will to resist change."
          }
        },
        {
          "name": {
            "zh": "F = ma",
            "en": "F = ma"
          },
          "desc": {
            "zh": "加速度與合外力成正比，與質量成反比。這是經典力學的皇冠技，力量、質量、加速度的永恆等式。",
            "en": "Acceleration is proportional to force and inversely proportional to mass. The crown technique of classical mechanics — the eternal equation of power."
          }
        },
        {
          "name": {
            "zh": "作用與反作用",
            "en": "Action-Reaction"
          },
          "desc": {
            "zh": "力永遠成對出現，大小相等、方向相反，作用在不同物體上。攻擊必伴隨同等反彈。",
            "en": "Forces always come in equal and opposite pairs, acting on different objects. Every attack carries an equal counterstrike."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "A body moves with constant velocity. The resultant force acting on it is",
            "zh": ""
          },
          "options": [
            {
              "en": "When a body moves with constant velocity, the resultant force is less than friction.",
              "zh": ""
            },
            {
              "en": "When a body moves with constant velocity, the resultant force acting on it is zero.",
              "zh": ""
            },
            {
              "en": "When a body moves with constant velocity, the resultant force is greater than friction.",
              "zh": ""
            },
            {
              "en": "When a body moves with constant velocity, the resultant force equals its weight.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-1",
          "qid": "2B-q1"
        },
        {
          "title": "",
          "q": {
            "en": "According to Newton's first law, a force is needed to",
            "zh": ""
          },
          "options": [
            {
              "en": "change the velocity of a body",
              "zh": ""
            },
            {
              "en": "keep a body moving at constant velocity",
              "zh": ""
            },
            {
              "en": "keep a body at rest when no other force acts",
              "zh": ""
            },
            {
              "en": "make mass equal to weight",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2B-1",
          "qid": "2B-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Newton's third law states that action and reaction forces are",
            "zh": ""
          },
          "options": [
            {
              "en": "zero in a closed system",
              "zh": ""
            },
            {
              "en": "equal in magnitude and opposite in direction",
              "zh": ""
            },
            {
              "en": "equal in magnitude and in the same direction",
              "zh": ""
            },
            {
              "en": "unequal and opposite",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-1",
          "qid": "2B-q3"
        },
        {
          "title": "",
          "q": {
            "en": "The inertia of a body depends on its",
            "zh": ""
          },
          "options": [
            {
              "en": "mass, and not on its speed or its weight",
              "zh": ""
            },
            {
              "en": "velocity, because a faster body is harder to stop",
              "zh": ""
            },
            {
              "en": "shape, because shape decides how it moves",
              "zh": ""
            },
            {
              "en": "weight, which changes with location",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2B-1",
          "qid": "2B-q4"
        },
        {
          "title": "",
          "q": {
            "en": "A passenger standing on a bus leans forward when the bus brakes suddenly. This happens because",
            "zh": ""
          },
          "options": [
            {
              "en": "A forward force acts on the passenger when the bus brakes suddenly.",
              "zh": ""
            },
            {
              "en": "the passenger's inertia tends to keep their body moving forward while the bus slows",
              "zh": ""
            },
            {
              "en": "Gravity momentarily reverses direction when the bus brakes.",
              "zh": ""
            },
            {
              "en": "Newton's third law stops acting during braking, so the passenger is thrown forward",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-1",
          "qid": "2B-q5"
        },
        {
          "title": "",
          "q": {
            "en": "In a lift accelerating upward, a passenger's apparent weight (reading on a scale) is",
            "zh": ""
          },
          "options": [
            {
              "en": "Apparent weight is less than the true weight while the lift accelerates upward.",
              "zh": ""
            },
            {
              "en": "Apparent weight is always equal to mg, whatever the lift's acceleration is.",
              "zh": ""
            },
            {
              "en": "Apparent weight is greater than the true weight because the scale must provide a larger upward force.",
              "zh": ""
            },
            {
              "en": "The scale reading is zero while the lift accelerates upward.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-1",
          "qid": "2B-q6"
        },
        {
          "title": "",
          "q": {
            "en": "A swimmer pushes backward on the water and moves forward. The force that makes the swimmer accelerate forward is",
            "zh": ""
          },
          "options": [
            {
              "en": "the force the swimmer exerts on the water",
              "zh": ""
            },
            {
              "en": "the swimmer's weight",
              "zh": ""
            },
            {
              "en": "a force that acts on the water in the forward direction",
              "zh": ""
            },
            {
              "en": "the force the water exerts on the swimmer",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-1",
          "qid": "2B-q7"
        },
        {
          "title": "",
          "q": {
            "en": "A box rests on a rough horizontal floor. A horizontal pull smaller than the maximum static friction is applied. The box",
            "zh": ""
          },
          "options": [
            {
              "en": "remains at rest because friction balances the pull so the resultant force is zero",
              "zh": ""
            },
            {
              "en": "Any applied force produces acceleration even when friction balances the pull.",
              "zh": ""
            },
            {
              "en": "The box must move at constant speed whenever a horizontal force is applied.",
              "zh": ""
            },
            {
              "en": "The box floats because the horizontal pull cancels its weight.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2B-1",
          "qid": "2B-q8"
        },
        {
          "title": "",
          "q": {
            "en": "A body is accelerating. The resultant force on it",
            "zh": ""
          },
          "options": [
            {
              "en": "is zero if the speed is constant",
              "zh": ""
            },
            {
              "en": "is in the same direction as the acceleration",
              "zh": ""
            },
            {
              "en": "is always in the same direction as the velocity",
              "zh": ""
            },
            {
              "en": "must be equal to the weight",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-1",
          "qid": "2B-q9"
        },
        {
          "title": "",
          "q": {
            "en": "A lift cable snaps and the lift falls freely. Inside, a passenger's apparent weight is",
            "zh": ""
          },
          "options": [
            {
              "en": "Apparent weight becomes larger than mg because the falling lift presses harder on the passenger.",
              "zh": ""
            },
            {
              "en": "Apparent weight stays equal to mg, just as when the passenger stands on the ground.",
              "zh": ""
            },
            {
              "en": "approximately zero because passenger and lift accelerate downward at g together",
              "zh": ""
            },
            {
              "en": "Apparent weight is directed upward while the lift is in free fall.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-1",
          "qid": "2B-q10"
        },
        {
          "title": "",
          "q": {
            "en": "Pushing a wall does not make you fall through the floor mainly because",
            "zh": ""
          },
          "options": [
            {
              "en": "The wall exerts no force back on you, so nothing can push you through the floor either.",
              "zh": ""
            },
            {
              "en": "Your mass becomes effectively infinite when you push, so you cannot accelerate into the floor.",
              "zh": ""
            },
            {
              "en": "Newton's second law does not apply to people, so pushing cannot produce any acceleration.",
              "zh": ""
            },
            {
              "en": "The wall pushes back (third law), and friction and normal forces from the floor can balance you.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-1",
          "qid": "2B-q11"
        },
        {
          "title": "",
          "q": {
            "en": "Two forces of equal magnitude act on the same body in opposite directions along the same line. The body's acceleration",
            "zh": ""
          },
          "options": [
            {
              "en": "is zero because the resultant force is zero",
              "zh": ""
            },
            {
              "en": "is twice what one force alone would produce",
              "zh": ""
            },
            {
              "en": "depends only on the larger-looking arrow in a diagram",
              "zh": ""
            },
            {
              "en": "is always g downward",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2B-1",
          "qid": "2B-q12"
        },
        {
          "title": "",
          "q": {
            "en": "A book rests on a table. The reaction to the weight of the book is the force",
            "zh": ""
          },
          "options": [
            {
              "en": "the book exerts on the Earth",
              "zh": ""
            },
            {
              "en": "the Earth exerts on the table",
              "zh": ""
            },
            {
              "en": "the table exerts on the book",
              "zh": ""
            },
            {
              "en": "the book exerts on the table",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2B-1",
          "qid": "2B-q13"
        },
        {
          "title": "",
          "q": {
            "en": "Mass and weight are different because weight",
            "zh": ""
          },
          "options": [
            {
              "en": "is measured in kilograms",
              "zh": ""
            },
            {
              "en": "is a scalar quantity",
              "zh": ""
            },
            {
              "en": "depends on the gravitational field strength",
              "zh": ""
            },
            {
              "en": "is the same everywhere in the universe",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-1",
          "qid": "2B-q14"
        },
        {
          "title": "",
          "q": {
            "en": "The mass of a body is a measure of its",
            "zh": ""
          },
          "options": [
            {
              "en": "weight",
              "zh": ""
            },
            {
              "en": "acceleration",
              "zh": ""
            },
            {
              "en": "inertia",
              "zh": ""
            },
            {
              "en": "force",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-1",
          "qid": "2B-q15"
        },
        {
          "title": "",
          "q": {
            "en": "For every action there is an equal and opposite reaction. These two forces act",
            "zh": ""
          },
          "options": [
            {
              "en": "on the same body",
              "zh": ""
            },
            {
              "en": "only when the body is at rest",
              "zh": ""
            },
            {
              "en": "in the same direction",
              "zh": ""
            },
            {
              "en": "on different bodies",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-1",
          "qid": "2B-q16"
        },
        {
          "title": "",
          "q": {
            "en": "In the equation \\(a=F/m\\), the symbol \\(F\\) stands for the",
            "zh": ""
          },
          "options": [
            {
              "en": "friction only",
              "zh": ""
            },
            {
              "en": "resultant force",
              "zh": ""
            },
            {
              "en": "weight only",
              "zh": ""
            },
            {
              "en": "mass, because acceleration depends on both force and mass",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-1",
          "qid": "2B-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Kinetic friction on a sliding block acts",
            "zh": ""
          },
          "options": [
            {
              "en": "in the direction of motion, so it helps the block keep sliding",
              "zh": ""
            },
            {
              "en": "opposite to the direction of the relative motion between the surfaces",
              "zh": ""
            },
            {
              "en": "always vertically upward, like the normal contact force",
              "zh": ""
            },
            {
              "en": "Kinetic friction acts only when the block is at rest on the surface.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-1",
          "qid": "2B-q18"
        },
        {
          "title": "",
          "q": {
            "en": "The weight of a body equals its mass multiplied by the",
            "zh": ""
          },
          "options": [
            {
              "en": "speed",
              "zh": ""
            },
            {
              "en": "U-value is the density of the insulating material used in the wall.",
              "zh": ""
            },
            {
              "en": "gravitational field strength",
              "zh": ""
            },
            {
              "en": "volume",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-1",
          "qid": "2B-q19"
        },
        {
          "title": "",
          "q": {
            "en": "A block is pulled by a string. If the string tension is T and friction is f opposite to motion, the acceleration has magnitude",
            "zh": ""
          },
          "options": [
            {
              "en": "T/m, ignoring the friction force",
              "zh": ""
            },
            {
              "en": "(T + f)/m, as if friction helped the pull",
              "zh": ""
            },
            {
              "en": "(T − f)/m, using the resultant force",
              "zh": ""
            },
            {
              "en": "f/T, a ratio of forces, not an acceleration",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-1",
          "qid": "2B-q20"
        },
        {
          "title": "",
          "q": {
            "en": "The moment of a force measures its",
            "zh": ""
          },
          "options": [
            {
              "en": "energy of motion, rather than a turning effect",
              "zh": ""
            },
            {
              "en": "rate of doing work, which is power",
              "zh": ""
            },
            {
              "en": "change of momentum, which is impulse",
              "zh": ""
            },
            {
              "en": "turning effect about a pivot",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-2",
          "qid": "2B-q21"
        },
        {
          "title": "",
          "q": {
            "en": "A longer spanner makes it easier to loosen a tight nut mainly because",
            "zh": ""
          },
          "options": [
            {
              "en": "A longer spanner increases the perpendicular distance from the nut's axis, raising the moment for the same force.",
              "zh": ""
            },
            {
              "en": "A longer spanner automatically makes the force you apply larger, even if you push with the same effort.",
              "zh": ""
            },
            {
              "en": "Friction inside the nut disappears completely when the spanner is made long enough.",
              "zh": ""
            },
            {
              "en": "The mass of the longer spanner cancels the moment of the frictional forces at the nut.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2B-2",
          "qid": "2B-q22"
        },
        {
          "title": "",
          "q": {
            "en": "The moment of a force about a pivot is calculated from the force and the",
            "zh": ""
          },
          "options": [
            {
              "en": "length of the whole object being turned",
              "zh": ""
            },
            {
              "en": "speed of the object as it turns",
              "zh": ""
            },
            {
              "en": "perpendicular distance from the pivot",
              "zh": ""
            },
            {
              "en": "mass of the object being turned",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-2",
          "qid": "2B-q23"
        },
        {
          "title": "",
          "q": {
            "en": "For a body in equilibrium, the sum of the clockwise moments about any pivot equals the",
            "zh": ""
          },
          "options": [
            {
              "en": "sum of the anticlockwise moments",
              "zh": ""
            },
            {
              "en": "net force on the body, because the forces balance",
              "zh": ""
            },
            {
              "en": "kinetic energy of the body in equilibrium",
              "zh": ""
            },
            {
              "en": "total weight of the body about that pivot",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2B-2",
          "qid": "2B-q24"
        },
        {
          "title": "",
          "q": {
            "en": "Two equal, opposite and parallel forces whose lines of action do not coincide form a couple. A couple",
            "zh": ""
          },
          "options": [
            {
              "en": "has a resultant force but no turning effect",
              "zh": ""
            },
            {
              "en": "has a turning effect but no resultant force",
              "zh": ""
            },
            {
              "en": "has neither a resultant force nor a turning effect",
              "zh": ""
            },
            {
              "en": "can be replaced by a single force acting at the centre",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-2",
          "qid": "2B-q25"
        },
        {
          "title": "",
          "q": {
            "en": "In the moment equation \\(M = Fd\\), the symbol \\(d\\) represents the",
            "zh": ""
          },
          "options": [
            {
              "en": "In M = Fd, d is the diameter of the object being turned about the pivot.",
              "zh": ""
            },
            {
              "en": "In M = Fd, d is the perpendicular distance from the pivot to the line of action of the force.",
              "zh": ""
            },
            {
              "en": "In M = Fd, d is the density of the material of the object.",
              "zh": ""
            },
            {
              "en": "In M = Fd, d is the displacement of the load from its starting point.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-2",
          "qid": "2B-q26"
        },
        {
          "title": "",
          "q": {
            "en": "A uniform beam is balanced on a pivot at its centre. If a child sits on one end, the other end",
            "zh": ""
          },
          "options": [
            {
              "en": "always stays balanced because the beam is uniform",
              "zh": ""
            },
            {
              "en": "falls because gravity switches off on that side",
              "zh": ""
            },
            {
              "en": "rises unless an equal moment is provided on the other side",
              "zh": ""
            },
            {
              "en": "cannot produce a moment about the centre",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-2",
          "qid": "2B-q27"
        },
        {
          "title": "",
          "q": {
            "en": "An object hangs in equilibrium from a string. Its centre of gravity lies",
            "zh": ""
          },
          "options": [
            {
              "en": "above the point of suspension",
              "zh": ""
            },
            {
              "en": "anywhere on the horizontal through the suspension point",
              "zh": ""
            },
            {
              "en": "outside the object always",
              "zh": ""
            },
            {
              "en": "vertically below the point of suspension",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-2",
          "qid": "2B-q28"
        },
        {
          "title": "",
          "q": {
            "en": "For a lever in equilibrium, \\(F_1 d_1 = F_2 d_2\\). The products \\(F d\\) each represent a",
            "zh": ""
          },
          "options": [
            {
              "en": "power, because force multiplied by a distance looks like a rate of working",
              "zh": ""
            },
            {
              "en": "pressure, because force is being linked with a distance",
              "zh": ""
            },
            {
              "en": "momentum, because force and motion are both involved",
              "zh": ""
            },
            {
              "en": "moment of a force, which is the turning effect",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-2",
          "qid": "2B-q29"
        },
        {
          "title": "",
          "q": {
            "en": "Standing with feet apart on a moving bus helps you stay stable mainly because",
            "zh": ""
          },
          "options": [
            {
              "en": "your base is wider, so a larger tilt is needed before the line of weight falls outside the base",
              "zh": ""
            },
            {
              "en": "Standing with feet apart decreases your weight on the bus floor.",
              "zh": ""
            },
            {
              "en": "Standing with feet apart makes friction between shoes and floor become zero.",
              "zh": ""
            },
            {
              "en": "your centre of gravity rises, which always increases stability",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2B-2",
          "qid": "2B-q30"
        },
        {
          "title": "",
          "q": {
            "en": "When taking moments for a uniform beam, the weight of the beam can be taken as acting at",
            "zh": ""
          },
          "options": [
            {
              "en": "the end farthest from the pivot",
              "zh": ""
            },
            {
              "en": "the centre of gravity of the beam",
              "zh": ""
            },
            {
              "en": "the pivot, where its moment is always largest",
              "zh": ""
            },
            {
              "en": "any point, because the weight has no moment",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-2",
          "qid": "2B-q31"
        },
        {
          "title": "",
          "q": {
            "en": "A body is in rotational equilibrium. The resultant moment on it is",
            "zh": ""
          },
          "options": [
            {
              "en": "In rotational equilibrium the resultant moment equals the body's weight.",
              "zh": ""
            },
            {
              "en": "In rotational equilibrium the resultant moment is clockwise only.",
              "zh": ""
            },
            {
              "en": "In rotational equilibrium the resultant moment is maximum.",
              "zh": ""
            },
            {
              "en": "In rotational equilibrium the resultant moment on the body is zero.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-2",
          "qid": "2B-q32"
        },
        {
          "title": "",
          "q": {
            "en": "The centre of gravity of an irregular flat sheet can be found by",
            "zh": ""
          },
          "options": [
            {
              "en": "Suspend the sheet from one point only and measure its mass on a balance.",
              "zh": ""
            },
            {
              "en": "Balance the sheet on its thickest edge and mark that contact as the centre.",
              "zh": ""
            },
            {
              "en": "suspending it from different points and finding where the vertical lines from the suspension points cross",
              "zh": ""
            },
            {
              "en": "Find the point that is farthest from every edge of the irregular sheet.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-2",
          "qid": "2B-q33"
        },
        {
          "title": "",
          "q": {
            "en": "The resultant force on a rigid body is zero, but the resultant moment is not zero. The body",
            "zh": ""
          },
          "options": [
            {
              "en": "must be in complete equilibrium already",
              "zh": ""
            },
            {
              "en": "will accelerate in a straight line but cannot rotate",
              "zh": ""
            },
            {
              "en": "must have no forces acting on it at all",
              "zh": ""
            },
            {
              "en": "has no translational acceleration, but it will start to rotate",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-2",
          "qid": "2B-q34"
        },
        {
          "title": "",
          "q": {
            "en": "A uniform metre rule is pivoted at its centre. A weight is hung at the 20 cm mark. To balance it, an equal weight must be hung at the",
            "zh": ""
          },
          "options": [
            {
              "en": "80 cm mark",
              "zh": ""
            },
            {
              "en": "50 cm mark",
              "zh": ""
            },
            {
              "en": "20 cm mark",
              "zh": ""
            },
            {
              "en": "100 cm mark",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2B-2",
          "qid": "2B-q35"
        },
        {
          "title": "",
          "q": {
            "en": "A body is in equilibrium when both the resultant force and the resultant moment are",
            "zh": ""
          },
          "options": [
            {
              "en": "maximum, because the forces and moments are then largest",
              "zh": ""
            },
            {
              "en": "equal to its weight, because weight is the force that balances the body",
              "zh": ""
            },
            {
              "en": "zero, so there is no resultant force and no resultant turning effect",
              "zh": ""
            },
            {
              "en": "in the same direction, so the forces and moments add together",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-2",
          "qid": "2B-q36"
        },
        {
          "title": "",
          "q": {
            "en": "A ladder leans against a smooth wall (no friction at the wall) and a rough floor. The wall's contact force is",
            "zh": ""
          },
          "options": [
            {
              "en": "horizontal, because a smooth surface can only exert a normal force",
              "zh": ""
            },
            {
              "en": "The wall force acts along the ladder, parallel to its length.",
              "zh": ""
            },
            {
              "en": "The wall force is vertical and supports the full weight of the ladder.",
              "zh": ""
            },
            {
              "en": "The wall force is zero because the wall is smooth and cannot push at all.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2B-2",
          "qid": "2B-q37"
        },
        {
          "title": "",
          "q": {
            "en": "When solving an equilibrium problem, taking moments about the pivot is useful because",
            "zh": ""
          },
          "options": [
            {
              "en": "Taking moments about the pivot is useful because the pivot reaction is always zero.",
              "zh": ""
            },
            {
              "en": "the reaction at the pivot has no moment about the pivot, so it does not appear in the moment equation",
              "zh": ""
            },
            {
              "en": "Moments about the pivot are always larger than the forces, which is why we use them.",
              "zh": ""
            },
            {
              "en": "Taking moments about the pivot means the weight of the object can be ignored.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-2",
          "qid": "2B-q38"
        },
        {
          "title": "",
          "q": {
            "en": "For a body in rotational equilibrium, the total clockwise moment is",
            "zh": ""
          },
          "options": [
            {
              "en": "greater than the total anticlockwise moment",
              "zh": ""
            },
            {
              "en": "equal to the total anticlockwise moment",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "equal to its weight",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-2",
          "qid": "2B-q39"
        },
        {
          "title": "",
          "q": {
            "en": "The moment of a force about a pivot is zero when",
            "zh": ""
          },
          "options": [
            {
              "en": "the force is perpendicular to the line joining its point of application to the pivot",
              "zh": ""
            },
            {
              "en": "the force is very large",
              "zh": ""
            },
            {
              "en": "the line of action of the force passes through the pivot",
              "zh": ""
            },
            {
              "en": "the pivot is at the centre of gravity",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-2",
          "qid": "2B-q40"
        }
      ]
    },
    {
      "id": "2C",
      "file": "img/scientists/2C_descartes.webp",
      "zone": "2",
      "chineseName": "笛卡兒",
      "englishName": "René Descartes",
      "standNameZh": "動量守恆",
      "standNameEn": "Momentum Conservation",
      "formula": "p = mv",
      "life": "1596 – 1650",
      "stats": {
        "power": 40,
        "speed": 45,
        "range": 50,
        "intel": 85
      },
      "bio": {
        "zh": "『動量守恆』—— 笛卡兒以坐標系定義了空間中的運動量。他的替身p=mv能計算並維持系統的總動量，在碰撞與爆炸中守恆不變，無外力能撼動。",
        "en": "『Momentum Conservation』— Descartes gave space its axes and motion its measure. His Stand p=mv conserves all momentum, unshaken by collision or explosion."
      },
      "concepts": [
        {
          "name": {
            "zh": "動量",
            "en": "Momentum"
          },
          "desc": {
            "zh": "動量是質量與速度的乘積 p=mv，描述物體運動的決意。笛卡兒最先識破了運動量守恆的秘密。",
            "en": "Momentum is mass times velocity: p=mv, describing a body's determination in motion. Descartes first saw the secret of momentum conservation."
          }
        },
        {
          "name": {
            "zh": "笛卡兒坐標系",
            "en": "Cartesian Coordinates"
          },
          "desc": {
            "zh": "以x、y、z三軸定位空間中的一切。幾何與代數的完美結合，現代科學的視野框架。",
            "en": "Three axes — x, y, z — locate everything in space. The perfect fusion of geometry and algebra, the framework of modern vision."
          }
        },
        {
          "name": {
            "zh": "動量守恆",
            "en": "Conservation of Momentum"
          },
          "desc": {
            "zh": "無外力系統中總動量永不改變。碰撞與爆炸之中，動量的總和始終如一。",
            "en": "In a system without external forces, total momentum never changes. Through collision and explosion, the sum remains constant."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "Work done is defined as the product of force and",
            "zh": ""
          },
          "options": [
            {
              "en": "the acceleration produced in the object by the force",
              "zh": ""
            },
            {
              "en": "the distance moved in the direction of the force",
              "zh": ""
            },
            {
              "en": "the velocity gained by the object during the push",
              "zh": ""
            },
            {
              "en": "the time for which the force acts on the object",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-1",
          "qid": "2C-q1"
        },
        {
          "title": "",
          "q": {
            "en": "You carry a heavy bag and walk horizontally at constant speed. The work done by the upward force you apply on the bag is",
            "zh": ""
          },
          "options": [
            {
              "en": "zero, because the displacement is horizontal while that force is vertical",
              "zh": ""
            },
            {
              "en": "The work done by the upward force is large simply because the bag is heavy.",
              "zh": ""
            },
            {
              "en": "The work equals the bag's weight times the horizontal distance walked.",
              "zh": ""
            },
            {
              "en": "The work equals only the kinetic energy of the bag while walking.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-1",
          "qid": "2C-q2"
        },
        {
          "title": "",
          "q": {
            "en": "In uniform circular motion, the centripetal force does no work on the object because",
            "zh": ""
          },
          "options": [
            {
              "en": "The centripetal force is zero in uniform circular motion, so it cannot do any work.",
              "zh": ""
            },
            {
              "en": "the force is always perpendicular to the velocity (and to the instantaneous displacement)",
              "zh": ""
            },
            {
              "en": "The speed is zero in uniform circular motion, so the force has nothing to act on.",
              "zh": ""
            },
            {
              "en": "Energy cannot exist for an object that moves on a circular path.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-1",
          "qid": "2C-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Power is defined as",
            "zh": ""
          },
          "options": [
            {
              "en": "the rate of change of momentum",
              "zh": ""
            },
            {
              "en": "energy stored in a body",
              "zh": ""
            },
            {
              "en": "work done per unit time",
              "zh": ""
            },
            {
              "en": "force multiplied by distance",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-1",
          "qid": "2C-q4"
        },
        {
          "title": "",
          "q": {
            "en": "A block slides down a rough incline and reaches the bottom with less kinetic energy than mgh would suggest. The 'missing' energy",
            "zh": ""
          },
          "options": [
            {
              "en": "The missing energy has been destroyed and no longer exists in any form.",
              "zh": ""
            },
            {
              "en": "The missing energy is stored forever as extra gravitational potential energy.",
              "zh": ""
            },
            {
              "en": "has mainly become internal energy (thermal) because of work done against friction",
              "zh": ""
            },
            {
              "en": "The missing energy must appear as sound only and can never appear as heat.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-1",
          "qid": "2C-q5"
        },
        {
          "title": "",
          "q": {
            "en": "The kilowatt-hour is a unit of",
            "zh": ""
          },
          "options": [
            {
              "en": "power, because it contains the word kilowatt",
              "zh": ""
            },
            {
              "en": "force, because it is used for electrical appliances",
              "zh": ""
            },
            {
              "en": "power multiplied by force",
              "zh": ""
            },
            {
              "en": "energy, because it is a power multiplied by a time",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-1",
          "qid": "2C-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Gravitational potential energy near Earth is often written mgh. The height h must be measured",
            "zh": ""
          },
          "options": [
            {
              "en": "from any chosen reference level; only changes in h matter for ΔU",
              "zh": ""
            },
            {
              "en": "Height h must be measured from the centre of the Earth only for mgh to be valid.",
              "zh": ""
            },
            {
              "en": "Height h must always be expressed in kilometres when using mgh near Earth.",
              "zh": ""
            },
            {
              "en": "The formula mgh applies only when the object is moving, not when it is at rest.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-1",
          "qid": "2C-q7"
        },
        {
          "title": "",
          "q": {
            "en": "A ball is thrown vertically upward and returns to the same height. Neglecting air resistance, the total work done by gravity over the whole trip is",
            "zh": ""
          },
          "options": [
            {
              "en": "Net work is positive because gravity speeds the ball up on the way down.",
              "zh": ""
            },
            {
              "en": "zero, because the work done by gravity on the way up is cancelled by the work done by gravity on the way down",
              "zh": ""
            },
            {
              "en": "Net work is negative because gravity always removes energy from the ball.",
              "zh": ""
            },
            {
              "en": "Net work over the trip equals the ball's initial kinetic energy at launch.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-1",
          "qid": "2C-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Two motors lift the same load through the same height. The one with greater power",
            "zh": ""
          },
          "options": [
            {
              "en": "does more total work",
              "zh": ""
            },
            {
              "en": "does less work but takes longer",
              "zh": ""
            },
            {
              "en": "does the same work but in less time",
              "zh": ""
            },
            {
              "en": "must use a smaller force",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-1",
          "qid": "2C-q9"
        },
        {
          "title": "",
          "q": {
            "en": "Kinetic energy is a scalar. If a car turns a corner at constant speed,",
            "zh": ""
          },
          "options": [
            {
              "en": "When a car turns at constant speed, kinetic energy must increase because direction changes.",
              "zh": ""
            },
            {
              "en": "When a car turns at constant speed, kinetic energy becomes negative.",
              "zh": ""
            },
            {
              "en": "When a car turns at constant speed, kinetic energy is destroyed by the sideways force.",
              "zh": ""
            },
            {
              "en": "its kinetic energy stays the same because speed is unchanged",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-1",
          "qid": "2C-q10"
        },
        {
          "title": "",
          "q": {
            "en": "The work–energy theorem states that the net work done on a particle equals",
            "zh": ""
          },
          "options": [
            {
              "en": "its change in kinetic energy",
              "zh": ""
            },
            {
              "en": "its potential energy only",
              "zh": ""
            },
            {
              "en": "its mass times velocity, which is the momentum of the particle",
              "zh": ""
            },
            {
              "en": "its power divided by time",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-1",
          "qid": "2C-q11"
        },
        {
          "title": "",
          "q": {
            "en": "If the speed of a body doubles at constant mass, its kinetic energy",
            "zh": ""
          },
          "options": [
            {
              "en": "If speed doubles at constant mass, kinetic energy becomes four times.",
              "zh": ""
            },
            {
              "en": "If speed doubles at constant mass, kinetic energy is unchanged.",
              "zh": ""
            },
            {
              "en": "If speed doubles at constant mass, kinetic energy only doubles.",
              "zh": ""
            },
            {
              "en": "If speed doubles at constant mass, kinetic energy halves.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-1",
          "qid": "2C-q12"
        },
        {
          "title": "",
          "q": {
            "en": "A ball is thrown upward. On the way up, the work done by gravity is",
            "zh": ""
          },
          "options": [
            {
              "en": "Work by gravity on the way up is positive because height increases.",
              "zh": ""
            },
            {
              "en": "negative because the gravitational force is opposite to the displacement",
              "zh": ""
            },
            {
              "en": "Work by gravity on the way up is zero because gravity is a conservative force.",
              "zh": ""
            },
            {
              "en": "Work by gravity equals the ball's kinetic energy at the top of the path.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-1",
          "qid": "2C-q13"
        },
        {
          "title": "",
          "q": {
            "en": "A machine lifts a load at a constant speed. Its useful power depends on the weight of the load and its",
            "zh": ""
          },
          "options": [
            {
              "en": "Useful power depends on the weight of the load and the temperature of the load being lifted.",
              "zh": ""
            },
            {
              "en": "mass",
              "zh": ""
            },
            {
              "en": "acceleration",
              "zh": ""
            },
            {
              "en": "speed",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-1",
          "qid": "2C-q14"
        },
        {
          "title": "",
          "q": {
            "en": "As a ball falls freely, energy is converted from",
            "zh": ""
          },
          "options": [
            {
              "en": "potential to kinetic",
              "zh": ""
            },
            {
              "en": "kinetic to chemical",
              "zh": ""
            },
            {
              "en": "kinetic to potential",
              "zh": ""
            },
            {
              "en": "chemical to kinetic",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-1",
          "qid": "2C-q15"
        },
        {
          "title": "",
          "q": {
            "en": "Efficiency of a machine is less than 100% mainly because",
            "zh": ""
          },
          "options": [
            {
              "en": "Energy is destroyed inside the machine, so efficiency stays below 100%.",
              "zh": ""
            },
            {
              "en": "Output work is always larger than input work for a real machine.",
              "zh": ""
            },
            {
              "en": "some input energy is transferred to less useful forms such as heat due to friction",
              "zh": ""
            },
            {
              "en": "Power cannot be defined for machines, so efficiency is always below 100%.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-1",
          "qid": "2C-q16"
        },
        {
          "title": "",
          "q": {
            "en": "Power is the rate of",
            "zh": ""
          },
          "options": [
            {
              "en": "doing work",
              "zh": ""
            },
            {
              "en": "change of momentum",
              "zh": ""
            },
            {
              "en": "change of velocity",
              "zh": ""
            },
            {
              "en": "change of force",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-1",
          "qid": "2C-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Elastic potential energy stored in a stretched spring is greater when the extension is greater because",
            "zh": ""
          },
          "options": [
            {
              "en": "the mass of the spring increases with extension",
              "zh": ""
            },
            {
              "en": "gravity does more positive work on the spring as it is stretched",
              "zh": ""
            },
            {
              "en": "kinetic energy of the spring must be maximum at maximum extension",
              "zh": ""
            },
            {
              "en": "average force during stretching is larger for larger extension (U = ½kx²)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-1",
          "qid": "2C-q18"
        },
        {
          "title": "",
          "q": {
            "en": "In \\(W=Fs\\), when work is done by a force, \\(s\\) must be the displacement",
            "zh": ""
          },
          "options": [
            {
              "en": "in any direction",
              "zh": ""
            },
            {
              "en": "perpendicular to the force",
              "zh": ""
            },
            {
              "en": "in the direction of the force",
              "zh": ""
            },
            {
              "en": "opposite to the force",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-1",
          "qid": "2C-q19"
        },
        {
          "title": "",
          "q": {
            "en": "As a body falls freely, its potential energy",
            "zh": ""
          },
          "options": [
            {
              "en": "decreases and its kinetic energy increases",
              "zh": ""
            },
            {
              "en": "increases and its kinetic energy decreases",
              "zh": ""
            },
            {
              "en": "and kinetic energy both increase",
              "zh": ""
            },
            {
              "en": "and kinetic energy both stay constant",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-1",
          "qid": "2C-q20"
        },
        {
          "title": "",
          "q": {
            "en": "Momentum is defined as the product of",
            "zh": ""
          },
          "options": [
            {
              "en": "mass and velocity",
              "zh": ""
            },
            {
              "en": "mass and acceleration",
              "zh": ""
            },
            {
              "en": "force and time",
              "zh": ""
            },
            {
              "en": "force and distance",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-2",
          "qid": "2C-q21"
        },
        {
          "title": "",
          "q": {
            "en": "In an elastic collision between two bodies,",
            "zh": ""
          },
          "options": [
            {
              "en": "both momentum and kinetic energy are conserved",
              "zh": ""
            },
            {
              "en": "momentum is conserved but kinetic energy is not",
              "zh": ""
            },
            {
              "en": "kinetic energy is conserved but momentum is not",
              "zh": ""
            },
            {
              "en": "neither momentum nor kinetic energy is conserved",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-2",
          "qid": "2C-q22"
        },
        {
          "title": "",
          "q": {
            "en": "Impulse is equal to the",
            "zh": ""
          },
          "options": [
            {
              "en": "work done on the body",
              "zh": ""
            },
            {
              "en": "change in momentum",
              "zh": ""
            },
            {
              "en": "power delivered to the body",
              "zh": ""
            },
            {
              "en": "change in kinetic energy",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-2",
          "qid": "2C-q23"
        },
        {
          "title": "",
          "q": {
            "en": "Momentum is",
            "zh": ""
          },
          "options": [
            {
              "en": "a scalar quantity",
              "zh": ""
            },
            {
              "en": "a vector quantity",
              "zh": ""
            },
            {
              "en": "the same as kinetic energy",
              "zh": ""
            },
            {
              "en": "measured in newtons",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-2",
          "qid": "2C-q24"
        },
        {
          "title": "",
          "q": {
            "en": "In a closed system with no external resultant force, the total momentum",
            "zh": ""
          },
          "options": [
            {
              "en": "always increases",
              "zh": ""
            },
            {
              "en": "always decreases",
              "zh": ""
            },
            {
              "en": "is conserved",
              "zh": ""
            },
            {
              "en": "becomes zero",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-2",
          "qid": "2C-q25"
        },
        {
          "title": "",
          "q": {
            "en": "In a perfectly inelastic collision the bodies stick together. Kinetic energy",
            "zh": ""
          },
          "options": [
            {
              "en": "is always conserved, because momentum is conserved in the collision",
              "zh": ""
            },
            {
              "en": "decreases; some appears as thermal energy, deformation or sound",
              "zh": ""
            },
            {
              "en": "increases, because sticking the bodies together creates energy",
              "zh": ""
            },
            {
              "en": "becomes infinite, because the bodies stop moving together",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-2",
          "qid": "2C-q26"
        },
        {
          "title": "",
          "q": {
            "en": "A car airbag reduces injury in a crash mainly because it",
            "zh": ""
          },
          "options": [
            {
              "en": "An airbag reduces injury by increasing the force on the passenger.",
              "zh": ""
            },
            {
              "en": "An airbag makes the change in momentum larger than without a bag.",
              "zh": ""
            },
            {
              "en": "increases the time over which momentum changes, reducing the average force",
              "zh": ""
            },
            {
              "en": "An airbag eliminates the need for any impulse in the crash.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-2",
          "qid": "2C-q27"
        },
        {
          "title": "",
          "q": {
            "en": "A ball reverses its velocity from \\(+v\\) to \\(-v\\) without changing speed. Compared with \\(mv\\), the magnitude of its change in momentum is",
            "zh": ""
          },
          "options": [
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "\\(mv\\)",
              "zh": ""
            },
            {
              "en": "\\(2mv\\)",
              "zh": ""
            },
            {
              "en": "\\(4mv\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-2",
          "qid": "2C-q28"
        },
        {
          "title": "",
          "q": {
            "en": "An explosion separates a firework into fragments. Compared with before the explosion,",
            "zh": ""
          },
          "options": [
            {
              "en": "Total momentum increases because chemical energy from the explosion appears as extra momentum.",
              "zh": ""
            },
            {
              "en": "Total kinetic energy of the fragments must decrease because explosions always waste energy.",
              "zh": ""
            },
            {
              "en": "Momentum stops being a vector quantity after an explosion, so the usual rules no longer apply.",
              "zh": ""
            },
            {
              "en": "With no external resultant force, total momentum stays the same, but total kinetic energy increases.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-2",
          "qid": "2C-q29"
        },
        {
          "title": "",
          "q": {
            "en": "Newton's second law can be stated as: the resultant force on a body equals",
            "zh": ""
          },
          "options": [
            {
              "en": "the rate of change of its momentum",
              "zh": ""
            },
            {
              "en": "its momentum divided by its mass",
              "zh": ""
            },
            {
              "en": "its change in kinetic energy",
              "zh": ""
            },
            {
              "en": "its mass multiplied by its velocity",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-2",
          "qid": "2C-q30"
        },
        {
          "title": "",
          "q": {
            "en": "Why is kinetic energy not always conserved in collisions even when momentum is?",
            "zh": ""
          },
          "options": [
            {
              "en": "Momentum conservation always requires kinetic energy conservation, so inelastic collisions cannot occur.",
              "zh": ""
            },
            {
              "en": "Some macroscopic kinetic energy can become heat, sound or deformation while momentum stays conserved.",
              "zh": ""
            },
            {
              "en": "Mechanical energy is never conserved in any collision, so kinetic energy must always change.",
              "zh": ""
            },
            {
              "en": "Momentum is a scalar quantity, so it cannot place any constraint on kinetic energy.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-2",
          "qid": "2C-q31"
        },
        {
          "title": "",
          "q": {
            "en": "In an elastic collision, the total kinetic energy is conserved because",
            "zh": ""
          },
          "options": [
            {
              "en": "The bodies stick together in an elastic collision and therefore share their kinetic energy equally.",
              "zh": ""
            },
            {
              "en": "Momentum is a scalar quantity, so the total kinetic energy is forced to stay constant.",
              "zh": ""
            },
            {
              "en": "Kinetic energy stored briefly as elastic potential energy during the collision is returned as kinetic energy.",
              "zh": ""
            },
            {
              "en": "Friction during the collision always increases the total kinetic energy of the two bodies.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-2",
          "qid": "2C-q32"
        },
        {
          "title": "",
          "q": {
            "en": "During a collision the total momentum is conserved provided there is no external",
            "zh": ""
          },
          "options": [
            {
              "en": "energy loss",
              "zh": ""
            },
            {
              "en": "heat produced",
              "zh": ""
            },
            {
              "en": "friction only",
              "zh": ""
            },
            {
              "en": "resultant force",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-2",
          "qid": "2C-q33"
        },
        {
          "title": "",
          "q": {
            "en": "A rocket in space fires exhaust gas backwards and speeds up forwards. This happens because",
            "zh": ""
          },
          "options": [
            {
              "en": "The exhaust pushes against the air behind the rocket, and that push drives the rocket forwards.",
              "zh": ""
            },
            {
              "en": "The total momentum of the rocket plus exhaust increases when the engines fire.",
              "zh": ""
            },
            {
              "en": "The rocket loses mass as fuel burns, so gravity pulls it less hard and it speeds up.",
              "zh": ""
            },
            {
              "en": "The rocket pushes the gas backwards, and the gas pushes the rocket forwards equally (third law).",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-2",
          "qid": "2C-q34"
        },
        {
          "title": "",
          "q": {
            "en": "Two skaters at rest on frictionless ice push each other apart. Afterwards",
            "zh": ""
          },
          "options": [
            {
              "en": "they move in opposite directions, and the lighter skater has the larger speed",
              "zh": ""
            },
            {
              "en": "After they push apart, both skaters move in the same direction with equal speeds.",
              "zh": ""
            },
            {
              "en": "After they push apart, only the lighter skater moves on the ice.",
              "zh": ""
            },
            {
              "en": "After they push apart, the heavier skater has the larger speed.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-2",
          "qid": "2C-q35"
        },
        {
          "title": "",
          "q": {
            "en": "The area under a force-time graph for a collision represents the",
            "zh": ""
          },
          "options": [
            {
              "en": "work done by the force during collision",
              "zh": ""
            },
            {
              "en": "impulse, which equals the change in momentum",
              "zh": ""
            },
            {
              "en": "power delivered during the collision",
              "zh": ""
            },
            {
              "en": "kinetic energy after the collision",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-2",
          "qid": "2C-q36"
        },
        {
          "title": "",
          "q": {
            "en": "In a collision between two bodies in an isolated system, the total momentum",
            "zh": ""
          },
          "options": [
            {
              "en": "increases",
              "zh": ""
            },
            {
              "en": "is conserved",
              "zh": ""
            },
            {
              "en": "decreases",
              "zh": ""
            },
            {
              "en": "becomes zero",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-2",
          "qid": "2C-q37"
        },
        {
          "title": "",
          "q": {
            "en": "A rifle recoils when fired. The bullet has much larger speed than the rifle because",
            "zh": ""
          },
          "options": [
            {
              "en": "The rifle has larger momentum than the bullet, which is why the bullet leaves faster.",
              "zh": ""
            },
            {
              "en": "Energy conservation forbids the rifle from moving at all when the bullet is fired.",
              "zh": ""
            },
            {
              "en": "Momentum magnitudes are equal and opposite; the rifle's larger mass means a smaller speed.",
              "zh": ""
            },
            {
              "en": "The bullet has larger mass than the rifle, so it must leave with a larger speed.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-2",
          "qid": "2C-q38"
        },
        {
          "title": "",
          "q": {
            "en": "A ball hits a wall and rebounds with a smaller speed in the opposite direction. The magnitude of its change in momentum is",
            "zh": ""
          },
          "options": [
            {
              "en": "m(u−v) only, ignoring direction",
              "zh": ""
            },
            {
              "en": "mu only",
              "zh": ""
            },
            {
              "en": "mv only",
              "zh": ""
            },
            {
              "en": "m(u+v)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-2",
          "qid": "2C-q39"
        },
        {
          "title": "",
          "q": {
            "en": "Change in momentum is a",
            "zh": ""
          },
          "options": [
            {
              "en": "vector equal to final momentum minus initial momentum",
              "zh": ""
            },
            {
              "en": "scalar equal to mass times speed, with no direction",
              "zh": ""
            },
            {
              "en": "scalar equal to the change in kinetic energy",
              "zh": ""
            },
            {
              "en": "force divided by time only when speed is constant",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-2",
          "qid": "2C-q40"
        },
        {
          "title": "",
          "q": {
            "en": "For maximum horizontal range on level ground, a projectile should be launched at",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(45^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(0^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(90^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(60^\\circ\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-3",
          "qid": "2C-q41"
        },
        {
          "title": "",
          "q": {
            "en": "The horizontal motion of a projectile has an acceleration of",
            "zh": ""
          },
          "options": [
            {
              "en": "g downwards, the same as the vertical acceleration",
              "zh": ""
            },
            {
              "en": "g upwards, opposite to the vertical acceleration",
              "zh": ""
            },
            {
              "en": "2g downwards, twice the vertical acceleration",
              "zh": ""
            },
            {
              "en": "zero, because no horizontal force acts if air resistance is neglected",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-3",
          "qid": "2C-q42"
        },
        {
          "title": "",
          "q": {
            "en": "The vertical motion of a projectile has an acceleration of",
            "zh": ""
          },
          "options": [
            {
              "en": "g downwards",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "g upwards",
              "zh": ""
            },
            {
              "en": "2g downwards",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-3",
          "qid": "2C-q43"
        },
        {
          "title": "",
          "q": {
            "en": "The horizontal and vertical motions of a projectile are",
            "zh": ""
          },
          "options": [
            {
              "en": "in the same direction",
              "zh": ""
            },
            {
              "en": "independent of each other",
              "zh": ""
            },
            {
              "en": "both accelerated by g",
              "zh": ""
            },
            {
              "en": "always equal in size, so they cannot be treated separately",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-3",
          "qid": "2C-q44"
        },
        {
          "title": "",
          "q": {
            "en": "Neglecting air resistance, the horizontal velocity of a projectile",
            "zh": ""
          },
          "options": [
            {
              "en": "remains constant",
              "zh": ""
            },
            {
              "en": "increases steadily",
              "zh": ""
            },
            {
              "en": "decreases steadily",
              "zh": ""
            },
            {
              "en": "becomes zero at the top",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-3",
          "qid": "2C-q45"
        },
        {
          "title": "",
          "q": {
            "en": "A ball is thrown horizontally from a cliff at the same instant an identical ball is dropped from rest from the same height. Neglecting air resistance,",
            "zh": ""
          },
          "options": [
            {
              "en": "both hit the ground at the same time because vertical motions are the same",
              "zh": ""
            },
            {
              "en": "The horizontally thrown ball hits the ground first because it travels faster.",
              "zh": ""
            },
            {
              "en": "The dropped ball hits the ground later than the ball thrown horizontally.",
              "zh": ""
            },
            {
              "en": "The two balls hit at different times because their vertical accelerations differ.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-3",
          "qid": "2C-q46"
        },
        {
          "title": "",
          "q": {
            "en": "At the highest point of a projectile launched at an angle (not vertical), the speed is",
            "zh": ""
          },
          "options": [
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "equal to the horizontal component of the initial velocity (vertical component is zero)",
              "zh": ""
            },
            {
              "en": "Speed equals only the vertical component of velocity; the horizontal component has vanished.",
              "zh": ""
            },
            {
              "en": "Speed is a maximum for the whole flight at the highest point of the trajectory.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-3",
          "qid": "2C-q47"
        },
        {
          "title": "",
          "q": {
            "en": "Air resistance on a real projectile typically",
            "zh": ""
          },
          "options": [
            {
              "en": "Air resistance increases both range and maximum height of the projectile.",
              "zh": ""
            },
            {
              "en": "Air resistance affects only the horizontal motion and never the vertical motion.",
              "zh": ""
            },
            {
              "en": "reduces speed, cutting both range and height compared with the no-resistance ideal",
              "zh": ""
            },
            {
              "en": "Air resistance makes the projectile's acceleration exactly zero throughout flight.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-3",
          "qid": "2C-q48"
        },
        {
          "title": "",
          "q": {
            "en": "Why can the horizontal and vertical motions of a projectile be treated separately?",
            "zh": ""
          },
          "options": [
            {
              "en": "Gravity always has both horizontal and vertical components, so the two motions must stay linked.",
              "zh": ""
            },
            {
              "en": "Projectiles do not obey Newton's laws of motion, so their components can be chosen freely.",
              "zh": ""
            },
            {
              "en": "Displacement is a scalar quantity, so horizontal and vertical parts cannot be treated as vectors.",
              "zh": ""
            },
            {
              "en": "With no air resistance the only acceleration is vertical (−g), so horizontal and vertical motions separate.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-3",
          "qid": "2C-q49"
        },
        {
          "title": "",
          "q": {
            "en": "For complementary angles such as 30° and 60° with the same launch speed on level ground,",
            "zh": ""
          },
          "options": [
            {
              "en": "ranges are equal (in the no-air-resistance model) but maximum heights and times of flight differ",
              "zh": ""
            },
            {
              "en": "both range and height are identical in every respect",
              "zh": ""
            },
            {
              "en": "30° always gives a longer time of flight than 60°",
              "zh": ""
            },
            {
              "en": "ranges cannot be equal for any pair of angles",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-3",
          "qid": "2C-q50"
        },
        {
          "title": "",
          "q": {
            "en": "At the highest point of its flight the vertical velocity of a projectile is",
            "zh": ""
          },
          "options": [
            {
              "en": "maximum, because the projectile has climbed as high as it can",
              "zh": ""
            },
            {
              "en": "At the highest point the vertical velocity equals the horizontal velocity.",
              "zh": ""
            },
            {
              "en": "zero, because the vertical motion stops for an instant at the top",
              "zh": ""
            },
            {
              "en": "g, because the acceleration at the highest point is g",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-3",
          "qid": "2C-q51"
        },
        {
          "title": "",
          "q": {
            "en": "At the highest point of its flight the acceleration of a projectile is",
            "zh": ""
          },
          "options": [
            {
              "en": "a maximum",
              "zh": ""
            },
            {
              "en": "zero, because the velocity is zero at the highest point",
              "zh": ""
            },
            {
              "en": "g downwards",
              "zh": ""
            },
            {
              "en": "g upwards",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-3",
          "qid": "2C-q52"
        },
        {
          "title": "",
          "q": {
            "en": "On level ground, which launch angle gives the same range as 30°?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(90^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(40^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(60^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(50^\\circ\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-3",
          "qid": "2C-q53"
        },
        {
          "title": "",
          "q": {
            "en": "The time of flight of a projectile depends on the",
            "zh": ""
          },
          "options": [
            {
              "en": "mass of the projectile",
              "zh": ""
            },
            {
              "en": "horizontal component of velocity",
              "zh": ""
            },
            {
              "en": "vertical component of velocity",
              "zh": ""
            },
            {
              "en": "shape of the projectile",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-3",
          "qid": "2C-q54"
        },
        {
          "title": "",
          "q": {
            "en": "Between 30° and 45°, increasing the launch angle (same speed) makes the horizontal range",
            "zh": ""
          },
          "options": [
            {
              "en": "increase",
              "zh": ""
            },
            {
              "en": "become zero",
              "zh": ""
            },
            {
              "en": "decrease",
              "zh": ""
            },
            {
              "en": "stay the same",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-3",
          "qid": "2C-q55"
        },
        {
          "title": "",
          "q": {
            "en": "Neglecting air resistance, the horizontal acceleration of a projectile is",
            "zh": ""
          },
          "options": [
            {
              "en": "g downwards, the same as the vertical acceleration",
              "zh": ""
            },
            {
              "en": "zero, because no horizontal force acts on the projectile",
              "zh": ""
            },
            {
              "en": "g upwards, opposite to the pull of gravity",
              "zh": ""
            },
            {
              "en": "2g downwards, twice the acceleration due to gravity",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-3",
          "qid": "2C-q56"
        },
        {
          "title": "",
          "q": {
            "en": "Neglecting air resistance, the vertical acceleration of a projectile is",
            "zh": ""
          },
          "options": [
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "2g downwards",
              "zh": ""
            },
            {
              "en": "g upwards",
              "zh": ""
            },
            {
              "en": "g downwards",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-3",
          "qid": "2C-q57"
        },
        {
          "title": "",
          "q": {
            "en": "For maximum horizontal range on level ground, the launch angle should be",
            "zh": ""
          },
          "options": [
            {
              "en": "30°",
              "zh": ""
            },
            {
              "en": "45°",
              "zh": ""
            },
            {
              "en": "60°",
              "zh": ""
            },
            {
              "en": "90°",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-3",
          "qid": "2C-q58"
        },
        {
          "title": "",
          "q": {
            "en": "A stone is thrown horizontally from a cliff. Which quantity stays constant during the flight?",
            "zh": ""
          },
          "options": [
            {
              "en": "vertical velocity",
              "zh": ""
            },
            {
              "en": "speed",
              "zh": ""
            },
            {
              "en": "horizontal velocity",
              "zh": ""
            },
            {
              "en": "kinetic energy",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-3",
          "qid": "2C-q59"
        },
        {
          "title": "",
          "q": {
            "en": "Neglecting air resistance, the path of a projectile launched at an angle is a parabola because",
            "zh": ""
          },
          "options": [
            {
              "en": "Both horizontal and vertical motions have constant acceleration g, giving a parabola.",
              "zh": ""
            },
            {
              "en": "the horizontal displacement increases at a constant rate while the vertical motion has constant acceleration",
              "zh": ""
            },
            {
              "en": "The horizontal velocity decreases steadily while the vertical velocity stays fixed.",
              "zh": ""
            },
            {
              "en": "Gravity acts horizontally as well as vertically on the projectile.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-3",
          "qid": "2C-q60"
        }
      ]
    },
    {
      "id": "2D",
      "file": "img/scientists/2D_newton_gravity.webp",
      "zone": "2",
      "chineseName": "牛頓",
      "englishName": "Isaac Newton",
      "standNameZh": "萬有引力",
      "standNameEn": "Universal Gravitation",
      "formula": "F = \\frac{GMm}{r^2}",
      "life": "1643 – 1727",
      "stats": {
        "power": 95,
        "speed": 45,
        "range": 85,
        "intel": 100
      },
      "bio": {
        "zh": "『萬有引力』—— 宇宙間最原始的吸引力。牛頓從蘋果落地洞悉了天體運行的法則，他的替身讓任何有質量的物體都無法逃脫相互吸引的宿命。",
        "en": "『Universal Gravitation』— An apple spoke and Newton heard the cosmos. His Stand pulls every mass toward every other mass, an inescapable attraction across all distance."
      },
      "concepts": [
        {
          "name": {
            "zh": "萬有引力",
            "en": "Universal Gravitation"
          },
          "desc": {
            "zh": "任何兩個有質量的物體互相吸引，力與質量乘積成正比，與距離平方成反比。宇宙的束縛之鏈。",
            "en": "Every mass attracts every other mass. Force is proportional to mass product and inverse to distance squared. The cosmic chain that binds all."
          }
        },
        {
          "name": {
            "zh": "平方反比律",
            "en": "Inverse Square Law"
          },
          "desc": {
            "zh": "距離加倍，引力減為四分之一。這是自然界最常見的力量衰減模式，從重力到光皆適用。",
            "en": "Double the distance, force drops to one-quarter. Nature's most common decay pattern, from gravity to light."
          }
        },
        {
          "name": {
            "zh": "引力常數",
            "en": "Gravitational Constant"
          },
          "desc": {
            "zh": "G=6.674×10⁻¹¹ N·m²/kg²，卡文迪什以扭秤首次捕捉到這極微小的數字。它是宇宙引力的匯率。",
            "en": "G=6.674×10⁻¹¹ N·m²/kg², first captured by Cavendish's torsion balance. The exchange rate of cosmic gravity."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "In uniform circular motion the velocity vector",
            "zh": ""
          },
          "options": [
            {
              "en": "is zero throughout",
              "zh": ""
            },
            {
              "en": "changes only in direction",
              "zh": ""
            },
            {
              "en": "is constant in both magnitude and direction",
              "zh": ""
            },
            {
              "en": "changes only in magnitude",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-1",
          "qid": "2D-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the centripetal force do no work in uniform circular motion?",
            "zh": ""
          },
          "options": [
            {
              "en": "Because the force is always perpendicular to the velocity, so the power F·v is zero",
              "zh": ""
            },
            {
              "en": "Centripetal force does no work because that force is always zero in circular motion.",
              "zh": ""
            },
            {
              "en": "Centripetal force must change kinetic energy whenever the path is circular.",
              "zh": ""
            },
            {
              "en": "Centripetal force does no work only because the speed continually decreases.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-1",
          "qid": "2D-q2"
        },
        {
          "title": "",
          "q": {
            "en": "An object in uniform circular motion has constant",
            "zh": ""
          },
          "options": [
            {
              "en": "speed, while the velocity keeps changing direction",
              "zh": ""
            },
            {
              "en": "velocity, even though the direction of motion keeps changing",
              "zh": ""
            },
            {
              "en": "net force direction, even though that force always points to the centre",
              "zh": ""
            },
            {
              "en": "acceleration direction, even though that direction keeps changing",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-1",
          "qid": "2D-q3"
        },
        {
          "title": "",
          "q": {
            "en": "A car turns a level curve. The centripetal force is provided mainly by",
            "zh": ""
          },
          "options": [
            {
              "en": "On a level curve the centripetal force is provided mainly by the car's weight.",
              "zh": ""
            },
            {
              "en": "static friction between tyres and road toward the centre of the curve",
              "zh": ""
            },
            {
              "en": "On a level curve the centripetal force is provided by air resistance along the tangent.",
              "zh": ""
            },
            {
              "en": "On a level curve the centripetal force is the engine force alone, independent of the road.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-1",
          "qid": "2D-q4"
        },
        {
          "title": "",
          "q": {
            "en": "At the top of a vertical loop, a roller-coaster car just stays on the track when",
            "zh": ""
          },
          "options": [
            {
              "en": "Speed at the top of the loop must be exactly zero for the car to stay on the track.",
              "zh": ""
            },
            {
              "en": "The normal force from the track must point upward and be larger than the car's weight.",
              "zh": ""
            },
            {
              "en": "the required centripetal force can be supplied by the car's weight (and any normal force downward)",
              "zh": ""
            },
            {
              "en": "Gravity switches off at the top so the car can stay on the track.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-1",
          "qid": "2D-q5"
        },
        {
          "title": "",
          "q": {
            "en": "The term centripetal force refers to",
            "zh": ""
          },
          "options": [
            {
              "en": "Centripetal force is a new kind of force that appears only when an object moves in a circle.",
              "zh": ""
            },
            {
              "en": "In an inertial frame, centripetal force is a real force that acts outward on the object.",
              "zh": ""
            },
            {
              "en": "Centripetal force is the force that keeps changing the object's speed as it goes around.",
              "zh": ""
            },
            {
              "en": "It is the resultant toward the centre, provided by real forces such as tension, friction or gravity.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-1",
          "qid": "2D-q6"
        },
        {
          "title": "",
          "q": {
            "en": "For an object in uniform circular motion, the velocity is always",
            "zh": ""
          },
          "options": [
            {
              "en": "tangent to the circle, and perpendicular to the centripetal acceleration",
              "zh": ""
            },
            {
              "en": "In uniform circular motion velocity is directed toward the centre, parallel to the acceleration.",
              "zh": ""
            },
            {
              "en": "In uniform circular motion the velocity is zero at every point on the path.",
              "zh": ""
            },
            {
              "en": "In uniform circular motion velocity is in the same direction as the centripetal force.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-1",
          "qid": "2D-q7"
        },
        {
          "title": "",
          "q": {
            "en": "A stone on a string moves in a horizontal circle. If the string breaks, the stone",
            "zh": ""
          },
          "options": [
            {
              "en": "It flies radially outward along the line of the radius when the string breaks.",
              "zh": ""
            },
            {
              "en": "continues along the tangent to the circle at the breaking instant (Newton's first law)",
              "zh": ""
            },
            {
              "en": "It stops immediately when the string tension vanishes and no other force acts.",
              "zh": ""
            },
            {
              "en": "It spirals inward toward the centre of the circle after the string breaks.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-1",
          "qid": "2D-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Banking a curve helps cars turn safely because the road's normal force",
            "zh": ""
          },
          "options": [
            {
              "en": "Banking makes the normal force from the road become zero, which somehow helps the turn.",
              "zh": ""
            },
            {
              "en": "Banking makes the normal force act along the velocity, so it speeds the car around the curve.",
              "zh": ""
            },
            {
              "en": "gains a horizontal component toward the centre of the curve, contributing to the centripetal force",
              "zh": ""
            },
            {
              "en": "Banking cancels the need for any centripetal force, so the car can turn without a resultant force.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-1",
          "qid": "2D-q9"
        },
        {
          "title": "",
          "q": {
            "en": "A force is needed to keep an object moving in a circle even when its speed is constant, because",
            "zh": ""
          },
          "options": [
            {
              "en": "Any motion needs a driving force to keep going, even straight-line motion at constant speed.",
              "zh": ""
            },
            {
              "en": "The speed of the object keeps increasing all the way around the circle.",
              "zh": ""
            },
            {
              "en": "Friction must be balanced by an equal outward force, and that balance needs a driving force.",
              "zh": ""
            },
            {
              "en": "the direction of the velocity keeps changing, so there is an acceleration that needs a resultant force",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-1",
          "qid": "2D-q10"
        },
        {
          "title": "",
          "q": {
            "en": "In uniform circular motion the acceleration is perpendicular to the velocity. Because of this,",
            "zh": ""
          },
          "options": [
            {
              "en": "the acceleration changes the direction of the velocity but not its magnitude",
              "zh": ""
            },
            {
              "en": "The centripetal acceleration steadily increases the object's speed.",
              "zh": ""
            },
            {
              "en": "The centripetal acceleration steadily decreases the object's speed.",
              "zh": ""
            },
            {
              "en": "Perpendicular acceleration means the velocity of the object must be zero.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-1",
          "qid": "2D-q11"
        },
        {
          "title": "",
          "q": {
            "en": "If the speed of circular motion doubles at the same radius, the centripetal force",
            "zh": ""
          },
          "options": [
            {
              "en": "If circular speed doubles at the same radius, centripetal force becomes four times.",
              "zh": ""
            },
            {
              "en": "If circular speed doubles at the same radius, centripetal force only doubles.",
              "zh": ""
            },
            {
              "en": "If circular speed doubles at the same radius, centripetal force halves.",
              "zh": ""
            },
            {
              "en": "If circular speed doubles at the same radius, centripetal force is unchanged.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-1",
          "qid": "2D-q12"
        },
        {
          "title": "",
          "q": {
            "en": "In uniform circular motion the acceleration is directed",
            "zh": ""
          },
          "options": [
            {
              "en": "away from the centre",
              "zh": ""
            },
            {
              "en": "towards the centre",
              "zh": ""
            },
            {
              "en": "opposite to the velocity",
              "zh": ""
            },
            {
              "en": "along the velocity",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-1",
          "qid": "2D-q13"
        },
        {
          "title": "",
          "q": {
            "en": "For a conical pendulum the horizontal component of tension",
            "zh": ""
          },
          "options": [
            {
              "en": "The horizontal component of tension in a conical pendulum balances the weight.",
              "zh": ""
            },
            {
              "en": "provides the centripetal force for the circular motion of the bob",
              "zh": ""
            },
            {
              "en": "The horizontal component of tension in a conical pendulum is always zero.",
              "zh": ""
            },
            {
              "en": "The horizontal component of tension does work that increases kinetic energy each lap.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-1",
          "qid": "2D-q14"
        },
        {
          "title": "",
          "q": {
            "en": "In uniform circular motion, the speed is",
            "zh": ""
          },
          "options": [
            {
              "en": "always increasing, because a force is acting towards the centre",
              "zh": ""
            },
            {
              "en": "and the velocity both constant",
              "zh": ""
            },
            {
              "en": "zero, because the object keeps returning to the same points",
              "zh": ""
            },
            {
              "en": "constant but the velocity changes",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-1",
          "qid": "2D-q15"
        },
        {
          "title": "",
          "q": {
            "en": "At the bottom of a vertical circle on a string, the tension is larger than the weight because",
            "zh": ""
          },
          "options": [
            {
              "en": "At the bottom, tension alone equals the weight, with no extra force needed for the circle.",
              "zh": ""
            },
            {
              "en": "Weight becomes negative at the bottom of the circle, so tension must cancel that negative weight.",
              "zh": ""
            },
            {
              "en": "tension must supply weight plus the upward centripetal force requirement (T − mg = mv²/r)",
              "zh": ""
            },
            {
              "en": "The speed is zero at the bottom, so tension only has to balance the weight.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-1",
          "qid": "2D-q16"
        },
        {
          "title": "",
          "q": {
            "en": "A satellite in a circular orbit is often described as continually falling toward the Earth. This means that",
            "zh": ""
          },
          "options": [
            {
              "en": "Its sideways speed is zero, so the satellite falls straight down toward the Earth.",
              "zh": ""
            },
            {
              "en": "There is no gravity in orbit, so the satellite floats without falling at all.",
              "zh": ""
            },
            {
              "en": "The satellite moves in a straight line away from Earth once it is above the atmosphere.",
              "zh": ""
            },
            {
              "en": "Gravity keeps changing the velocity's direction, so the satellite falls around Earth, not into it.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-1",
          "qid": "2D-q17"
        },
        {
          "title": "",
          "q": {
            "en": "A satellite orbits the Earth in a circle. Its centripetal force is provided by the",
            "zh": ""
          },
          "options": [
            {
              "en": "Earth's gravitational pull",
              "zh": ""
            },
            {
              "en": "Earth's magnetic field",
              "zh": ""
            },
            {
              "en": "satellite's thrusters",
              "zh": ""
            },
            {
              "en": "atmospheric drag, which slows the satellite as it orbits",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-1",
          "qid": "2D-q18"
        },
        {
          "title": "",
          "q": {
            "en": "In uniform circular motion, the centripetal force on the body is",
            "zh": ""
          },
          "options": [
            {
              "en": "zero, because the speed is constant",
              "zh": ""
            },
            {
              "en": "constant in both magnitude and direction",
              "zh": ""
            },
            {
              "en": "constant in magnitude but changes direction",
              "zh": ""
            },
            {
              "en": "along the velocity, so it changes the speed",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-1",
          "qid": "2D-q19"
        },
        {
          "title": "",
          "q": {
            "en": "An object rests on a rotating turntable. If the friction is not large enough to provide the required centripetal force, the object",
            "zh": ""
          },
          "options": [
            {
              "en": "slides outward relative to the turntable",
              "zh": ""
            },
            {
              "en": "moves toward the centre",
              "zh": ""
            },
            {
              "en": "stays at rest relative to the ground and the turntable",
              "zh": ""
            },
            {
              "en": "moves in a circle of smaller radius",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-1",
          "qid": "2D-q20"
        },
        {
          "title": "",
          "q": {
            "en": "Astronauts inside an orbiting shuttle appear weightless because",
            "zh": ""
          },
          "options": [
            {
              "en": "they and the shuttle are in free fall together, accelerating toward Earth at the same rate",
              "zh": ""
            },
            {
              "en": "Astronauts appear weightless because there is no gravity beyond the atmosphere.",
              "zh": ""
            },
            {
              "en": "Astronauts appear weightless because their mass becomes zero in orbit.",
              "zh": ""
            },
            {
              "en": "The shuttle cancels Earth's gravity with continuous engine thrust.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-2",
          "qid": "2D-q21"
        },
        {
          "title": "",
          "q": {
            "en": "According to Newton's law of gravitation, the gravitational force between two point masses is",
            "zh": ""
          },
          "options": [
            {
              "en": "proportional to the sum of the masses and to their separation",
              "zh": ""
            },
            {
              "en": "proportional to the product of the masses and inversely proportional to the square of their separation",
              "zh": ""
            },
            {
              "en": "independent of the distance between the masses, so moving them apart does not change the force",
              "zh": ""
            },
            {
              "en": "proportional to the square of the distance between the masses",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-2",
          "qid": "2D-q22"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the gravitational field strength g on the Moon's surface smaller than on Earth's surface?",
            "zh": ""
          },
          "options": [
            {
              "en": "The Moon has no mass of its own, so it cannot produce a gravitational field at its surface.",
              "zh": ""
            },
            {
              "en": "g = GM/R²; the Moon's smaller mass reduces g more than its smaller radius increases g.",
              "zh": ""
            },
            {
              "en": "Surface g depends only on the body's radius and is independent of its mass.",
              "zh": ""
            },
            {
              "en": "The Moon is not attracted by the Earth, so its own surface gravity must be weaker.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-2",
          "qid": "2D-q23"
        },
        {
          "title": "",
          "q": {
            "en": "Weight is the force of",
            "zh": ""
          },
          "options": [
            {
              "en": "friction on a mass",
              "zh": ""
            },
            {
              "en": "gravity acting on a mass",
              "zh": ""
            },
            {
              "en": "air resistance on a mass",
              "zh": ""
            },
            {
              "en": "the Earth on a mass",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-2",
          "qid": "2D-q24"
        },
        {
          "title": "",
          "q": {
            "en": "Mass differs from weight because mass is a",
            "zh": ""
          },
          "options": [
            {
              "en": "measure of gravitational field strength",
              "zh": ""
            },
            {
              "en": "force measured in newtons, just like weight",
              "zh": ""
            },
            {
              "en": "vector that depends on gravity and on location",
              "zh": ""
            },
            {
              "en": "scalar that does not change with location",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-2",
          "qid": "2D-q25"
        },
        {
          "title": "",
          "q": {
            "en": "The Earth pulls the Moon with a gravitational force. The force with which the Moon pulls the Earth is",
            "zh": ""
          },
          "options": [
            {
              "en": "smaller, because the Moon has less mass",
              "zh": ""
            },
            {
              "en": "zero, because the Moon has no gravity of its own",
              "zh": ""
            },
            {
              "en": "equal in magnitude and opposite in direction",
              "zh": ""
            },
            {
              "en": "larger, because the Moon is smaller than the Earth",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-2",
          "qid": "2D-q26"
        },
        {
          "title": "",
          "q": {
            "en": "A satellite in orbit still has weight, even though astronauts inside appear weightless. This is because",
            "zh": ""
          },
          "options": [
            {
              "en": "Weight becomes zero above the atmosphere, so gravity no longer pulls on the satellite.",
              "zh": ""
            },
            {
              "en": "Apparent weightlessness means gravity has stopped acting on the satellite.",
              "zh": ""
            },
            {
              "en": "The satellite's mass becomes zero in orbit, so it has no weight.",
              "zh": ""
            },
            {
              "en": "weight is the gravitational force on the satellite, and gravity still acts in orbit",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-2",
          "qid": "2D-q27"
        },
        {
          "title": "",
          "q": {
            "en": "To move a satellite from a lower circular orbit to a higher circular orbit, rockets must",
            "zh": ""
          },
          "options": [
            {
              "en": "give the satellite more total energy, even though its kinetic energy in the higher orbit is smaller",
              "zh": ""
            },
            {
              "en": "A higher circular orbit has less total energy, so rockets must remove energy.",
              "zh": ""
            },
            {
              "en": "Both circular orbits have the same total energy, so no burn is needed.",
              "zh": ""
            },
            {
              "en": "Raising the orbit requires reducing the satellite's mass to zero.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-2",
          "qid": "2D-q28"
        },
        {
          "title": "",
          "q": {
            "en": "Compared with sea level, the gravitational field strength at the top of a high mountain is",
            "zh": ""
          },
          "options": [
            {
              "en": "larger, because the mountain adds mass underneath the measuring point",
              "zh": ""
            },
            {
              "en": "slightly smaller, because the point is farther from the centre of the Earth",
              "zh": ""
            },
            {
              "en": "the same, because gravitational field strength does not depend on height",
              "zh": ""
            },
            {
              "en": "zero, because mountains are above the atmosphere",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-2",
          "qid": "2D-q29"
        },
        {
          "title": "",
          "q": {
            "en": "The distance between two masses is doubled. Which expression gives the new gravitational force in terms of the original force \\(F\\)?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(4F\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{F}{4}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{F}{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(2F\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-2",
          "qid": "2D-q30"
        },
        {
          "title": "",
          "q": {
            "en": "Inside a spherical planet of uniform density, gravitational field strength increases linearly with distance from the centre. At the centre,",
            "zh": ""
          },
          "options": [
            {
              "en": "Gravitational field strength g is maximum at the centre of the planet.",
              "zh": ""
            },
            {
              "en": "Inside the planet, g equals the surface value at every radius.",
              "zh": ""
            },
            {
              "en": "g is zero by symmetry: attractions from all directions cancel",
              "zh": ""
            },
            {
              "en": "Gravitational field strength g is infinite at the centre of a uniform sphere.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-2",
          "qid": "2D-q31"
        },
        {
          "title": "",
          "q": {
            "en": "The reading on a bathroom scale is the person's apparent weight. This reading is",
            "zh": ""
          },
          "options": [
            {
              "en": "The scale reading is always exactly equal to the gravitational force on the person, whatever they do.",
              "zh": ""
            },
            {
              "en": "The scale reading equals the person's mass, so it does not depend on gravity or acceleration.",
              "zh": ""
            },
            {
              "en": "The scale reading is zero whenever the person stands still, because then no forces act.",
              "zh": ""
            },
            {
              "en": "It is the contact force from the scale, which can differ from weight if the person accelerates.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-2",
          "qid": "2D-q32"
        },
        {
          "title": "",
          "q": {
            "en": "A satellite in a higher circular orbit has an orbital speed that is",
            "zh": ""
          },
          "options": [
            {
              "en": "smaller",
              "zh": ""
            },
            {
              "en": "larger",
              "zh": ""
            },
            {
              "en": "the same",
              "zh": ""
            },
            {
              "en": "infinite",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-2",
          "qid": "2D-q33"
        },
        {
          "title": "",
          "q": {
            "en": "Geostationary satellites orbit above the equator with a period of one day so that",
            "zh": ""
          },
          "options": [
            {
              "en": "they stay fixed above the same point on Earth as Earth rotates",
              "zh": ""
            },
            {
              "en": "Geostationary satellites escape the Solar System with a one-day period.",
              "zh": ""
            },
            {
              "en": "A geostationary orbit has orbital radius equal to Earth's radius.",
              "zh": ""
            },
            {
              "en": "Gravity is zero at geostationary height, which is why the period is one day.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-2",
          "qid": "2D-q34"
        },
        {
          "title": "",
          "q": {
            "en": "Mass is a measure of the amount of matter and is",
            "zh": ""
          },
          "options": [
            {
              "en": "a vector that depends on location, just like weight",
              "zh": ""
            },
            {
              "en": "a force measured in newtons, just like weight",
              "zh": ""
            },
            {
              "en": "a scalar that does not change with location",
              "zh": ""
            },
            {
              "en": "the same as weight, so the two words mean one quantity",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-2",
          "qid": "2D-q35"
        },
        {
          "title": "",
          "q": {
            "en": "Newton's law of gravitation applies between",
            "zh": ""
          },
          "options": [
            {
              "en": "Earth and the Moon only",
              "zh": ""
            },
            {
              "en": "any two masses, with force along the line joining them",
              "zh": ""
            },
            {
              "en": "charged objects only, not neutral masses",
              "zh": ""
            },
            {
              "en": "objects in contact only",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-2",
          "qid": "2D-q36"
        },
        {
          "title": "",
          "q": {
            "en": "Escape speed from a planet is the launch speed needed so that",
            "zh": ""
          },
          "options": [
            {
              "en": "The projectile settles into a permanent circular orbit just above the surface forever.",
              "zh": ""
            },
            {
              "en": "Gravity becomes a repulsive force once the launch reaches escape speed.",
              "zh": ""
            },
            {
              "en": "It can reach infinity with zero residual speed in the ideal model, overcoming gravitational binding.",
              "zh": ""
            },
            {
              "en": "The orbital period becomes equal to one day when escape speed is reached.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-2",
          "qid": "2D-q37"
        },
        {
          "title": "",
          "q": {
            "en": "Gravitational forces differ from electric forces between charges because gravitational forces",
            "zh": ""
          },
          "options": [
            {
              "en": "can be attractive or repulsive",
              "zh": ""
            },
            {
              "en": "act only between the Earth and the Moon",
              "zh": ""
            },
            {
              "en": "become repulsive at very large distances",
              "zh": ""
            },
            {
              "en": "are always attractive",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-2",
          "qid": "2D-q38"
        },
        {
          "title": "",
          "q": {
            "en": "A satellite in a higher circular orbit has an orbital period that is",
            "zh": ""
          },
          "options": [
            {
              "en": "shorter",
              "zh": ""
            },
            {
              "en": "the same",
              "zh": ""
            },
            {
              "en": "longer",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-2",
          "qid": "2D-q39"
        },
        {
          "title": "",
          "q": {
            "en": "Total mechanical energy of a satellite in a circular orbit is negative. This means",
            "zh": ""
          },
          "options": [
            {
              "en": "it is bound in orbit; kinetic energy is less than the magnitude of the (negative) potential energy",
              "zh": ""
            },
            {
              "en": "Negative total energy means the satellite cannot move at all in its orbit.",
              "zh": ""
            },
            {
              "en": "Negative total energy means the usual mechanical energy formulas stop working in space.",
              "zh": ""
            },
            {
              "en": "Potential energy of an orbiting satellite must always be taken as a positive number.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-2",
          "qid": "2D-q40"
        }
      ]
    },
    {
      "id": "3A",
      "file": "img/scientists/3A_snell.webp",
      "zone": "3",
      "chineseName": "斯涅耳",
      "englishName": "Willebrord Snellius",
      "standNameZh": "幾何折射",
      "standNameEn": "Geometric Refraction",
      "formula": "n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2",
      "life": "1580 – 1626",
      "stats": {
        "power": 35,
        "speed": 40,
        "range": 70,
        "intel": 80
      },
      "bio": {
        "zh": "『幾何折射』—— 斯涅耳以正弦之比精確描述了光的轉折角。他的替身n₁sinθ₁=n₂sinθ₂能控制光線在介質間的彎折路徑，讓視線偏轉、影像錯位。",
        "en": "『Geometric Refraction』— Snellius measured light's bend with perfect sines. His Stand n₁sinθ₁=n₂sinθ₂ deflects vision, twists images, and bends reality across boundaries."
      },
      "concepts": [
        {
          "name": {
            "zh": "斯涅耳定律",
            "en": "Snell's Law"
          },
          "desc": {
            "zh": "光在介質交界處折射，入射角與折射角正弦之比等於兩介質折射率之比。光的路徑在此改變。",
            "en": "Light refracts at medium boundaries. The ratio of incident to refracted angle sines equals the inverse ratio of refractive indices. Light's path changes here."
          }
        },
        {
          "name": {
            "zh": "折射率",
            "en": "Refractive Index"
          },
          "desc": {
            "zh": "n=c/v，光在介質中減速的程度。水1.33、玻璃1.5、鑽石2.4，每種介質都有自己的光的絆腳石。",
            "en": "n=c/v measures how much light slows in a medium. Water 1.33, glass 1.5, diamond 2.4 — each medium has its own light-trap."
          }
        },
        {
          "name": {
            "zh": "全反射",
            "en": "Total Internal Reflection"
          },
          "desc": {
            "zh": "入射角超越臨界角時，光全部反彈回原介質。光纖利用這現象傳送光訊號，無損穿透長距離。",
            "en": "When the incident angle exceeds the critical angle, light reflects completely back. Fiber optics use this to transmit light signals across vast distances."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "The law of reflection states that the angle of incidence is",
            "zh": ""
          },
          "options": [
            {
              "en": "always 90°",
              "zh": ""
            },
            {
              "en": "equal to the angle of reflection",
              "zh": ""
            },
            {
              "en": "greater than the angle of reflection",
              "zh": ""
            },
            {
              "en": "less than the angle of reflection",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-1",
          "qid": "3A-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Angles of incidence and reflection are measured from the",
            "zh": ""
          },
          "options": [
            {
              "en": "incident ray",
              "zh": ""
            },
            {
              "en": "reflected ray",
              "zh": ""
            },
            {
              "en": "mirror surface",
              "zh": ""
            },
            {
              "en": "normal",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-1",
          "qid": "3A-q2"
        },
        {
          "title": "",
          "q": {
            "en": "The image formed by a plane mirror is",
            "zh": ""
          },
          "options": [
            {
              "en": "real and diminished, because the rays meet in front of the mirror",
              "zh": ""
            },
            {
              "en": "virtual and diminished",
              "zh": ""
            },
            {
              "en": "real and enlarged, because the mirror magnifies the object",
              "zh": ""
            },
            {
              "en": "virtual and the same size",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-1",
          "qid": "3A-q3"
        },
        {
          "title": "",
          "q": {
            "en": "For a plane mirror the distance of the image behind the mirror is",
            "zh": ""
          },
          "options": [
            {
              "en": "half the object distance",
              "zh": ""
            },
            {
              "en": "equal to the object distance",
              "zh": ""
            },
            {
              "en": "twice the object distance",
              "zh": ""
            },
            {
              "en": "zero, because the image lies on the surface of the mirror",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-1",
          "qid": "3A-q4"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the image formed by a plane mirror described as virtual?",
            "zh": ""
          },
          "options": [
            {
              "en": "The reflected rays only appear to come from behind the mirror; they do not actually meet there.",
              "zh": ""
            },
            {
              "en": "The reflected rays pass through the mirror and meet at a point behind it.",
              "zh": ""
            },
            {
              "en": "The image is formed by light emitted by the mirror itself.",
              "zh": ""
            },
            {
              "en": "The image can be caught on a screen placed behind the mirror.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-1",
          "qid": "3A-q5"
        },
        {
          "title": "",
          "q": {
            "en": "The incident ray, the normal and the reflected ray at a plane mirror",
            "zh": ""
          },
          "options": [
            {
              "en": "lie in three different planes.",
              "zh": ""
            },
            {
              "en": "all lie in the same plane.",
              "zh": ""
            },
            {
              "en": "are always at right angles to one another.",
              "zh": ""
            },
            {
              "en": "are all parallel to the mirror surface.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-1",
          "qid": "3A-q6"
        },
        {
          "title": "",
          "q": {
            "en": "A student measures the angle between an incident ray and a plane mirror and calls it the angle of incidence. Why is this wrong?",
            "zh": ""
          },
          "options": [
            {
              "en": "The angle of incidence should be measured from the reflected ray, not the incident ray.",
              "zh": ""
            },
            {
              "en": "The angle of incidence is measured from the mirror only when the mirror is vertical.",
              "zh": ""
            },
            {
              "en": "The angle of incidence is measured from the normal, which is perpendicular to the mirror, not from the mirror surface.",
              "zh": ""
            },
            {
              "en": "The angle of incidence must always be 90° for a plane mirror.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-1",
          "qid": "3A-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Parallel rays of light fall on a rough sheet of paper. The reflected rays go in many different directions. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "The law of reflection does not apply to rough surfaces, so reflected rays may go in any direction.",
              "zh": ""
            },
            {
              "en": "The paper absorbs the light and then re-emits it later in random directions as new radiation.",
              "zh": ""
            },
            {
              "en": "Rough surfaces change the frequency of the light, and that frequency change alters its direction.",
              "zh": ""
            },
            {
              "en": "Different parts of the rough surface face different ways, so each ray meets a different normal.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-1",
          "qid": "3A-q8"
        },
        {
          "title": "",
          "q": {
            "en": "A student says that light must travel behind a plane mirror to form the image seen there. Why is this wrong?",
            "zh": ""
          },
          "options": [
            {
              "en": "No light travels behind the mirror; the reflected rays only appear to come from the image position.",
              "zh": ""
            },
            {
              "en": "Light does travel behind the mirror, but it is invisible.",
              "zh": ""
            },
            {
              "en": "The image is formed by light that passes through the mirror and is reflected by the wall behind it.",
              "zh": ""
            },
            {
              "en": "The mirror stores the light and releases it behind the mirror later.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-1",
          "qid": "3A-q9"
        },
        {
          "title": "",
          "q": {
            "en": "A plane mirror is often said to swap left and right. What does the mirror actually reverse?",
            "zh": ""
          },
          "options": [
            {
              "en": "A plane mirror actually reverses top and bottom of the object.",
              "zh": ""
            },
            {
              "en": "It reverses front and back, along the direction perpendicular to the mirror.",
              "zh": ""
            },
            {
              "en": "A plane mirror rotates the image upside down like a lens.",
              "zh": ""
            },
            {
              "en": "A plane mirror reverses left and right by turning the object round.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-1",
          "qid": "3A-q10"
        },
        {
          "title": "",
          "q": {
            "en": "Light is reflected by a plane mirror in air. Which statement about the reflected light is correct?",
            "zh": ""
          },
          "options": [
            {
              "en": "It travels more slowly than the incident light because the mirror absorbs energy.",
              "zh": ""
            },
            {
              "en": "It travels faster than the incident light because it is reflected.",
              "zh": ""
            },
            {
              "en": "It travels at the same speed as the incident light, but in a different direction.",
              "zh": ""
            },
            {
              "en": "It has a different frequency from the incident light.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-1",
          "qid": "3A-q11"
        },
        {
          "title": "",
          "q": {
            "en": "A periscope lets a person see over a wall. How do its two plane mirrors make the final image upright?",
            "zh": ""
          },
          "options": [
            {
              "en": "Each mirror focuses the light like a lens, and that focusing is what makes the final image upright again.",
              "zh": ""
            },
            {
              "en": "The mirrors refract the light as glass would, and refraction turns an inverted image upright.",
              "zh": ""
            },
            {
              "en": "The first mirror turns the image upright and the second mirror then turns it upside down again.",
              "zh": ""
            },
            {
              "en": "Each mirror turns the light through 90°; the second reflection undoes the first, so the image is upright.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-1",
          "qid": "3A-q12"
        },
        {
          "title": "",
          "q": {
            "en": "When a plane mirror is rotated through an angle θ, the reflected ray of a fixed incident ray turns through 2θ. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "The normal turns through θ, so i changes by θ and the reflected ray turns through θ on the other side too.",
              "zh": ""
            },
            {
              "en": "The mirror pushes the reflected ray, so the ray turns through exactly the same angle as the mirror.",
              "zh": ""
            },
            {
              "en": "The angle of incidence stays the same when the mirror turns, but the reflected ray speeds up.",
              "zh": ""
            },
            {
              "en": "The normal stays fixed when the mirror rotates, so only the reflected ray is free to move.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-1",
          "qid": "3A-q13"
        },
        {
          "title": "",
          "q": {
            "en": "The image in a plane mirror is laterally inverted, which means",
            "zh": ""
          },
          "options": [
            {
              "en": "top and bottom are interchanged",
              "zh": ""
            },
            {
              "en": "the image is upside down",
              "zh": ""
            },
            {
              "en": "the image is magnified",
              "zh": ""
            },
            {
              "en": "left and right are interchanged",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-1",
          "qid": "3A-q14"
        },
        {
          "title": "",
          "q": {
            "en": "A plane mirror always forms an image that is",
            "zh": ""
          },
          "options": [
            {
              "en": "virtual and upright",
              "zh": ""
            },
            {
              "en": "real and upright",
              "zh": ""
            },
            {
              "en": "virtual and inverted",
              "zh": ""
            },
            {
              "en": "real and inverted",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-1",
          "qid": "3A-q15"
        },
        {
          "title": "",
          "q": {
            "en": "A girl stands in front of a vertical plane mirror and walks towards it. What happens to her image?",
            "zh": ""
          },
          "options": [
            {
              "en": "It stays fixed behind the mirror while she moves.",
              "zh": ""
            },
            {
              "en": "It moves towards the mirror from behind, staying the same distance behind the mirror as she is in front.",
              "zh": ""
            },
            {
              "en": "It moves away from the mirror as she moves towards it.",
              "zh": ""
            },
            {
              "en": "It moves behind the mirror at a different speed from the girl, so the distances become unequal.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-1",
          "qid": "3A-q16"
        },
        {
          "title": "",
          "q": {
            "en": "A clock with hands is placed facing a plane mirror. In the mirror, the hands appear to move",
            "zh": ""
          },
          "options": [
            {
              "en": "clockwise, as on the real clock, because a plane mirror does not change the image.",
              "zh": ""
            },
            {
              "en": "in the same direction, but more slowly, because the image is behind the mirror.",
              "zh": ""
            },
            {
              "en": "anticlockwise, because the mirror reverses front and back.",
              "zh": ""
            },
            {
              "en": "clockwise, because the mirror turns the image upside down.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-1",
          "qid": "3A-q17"
        },
        {
          "title": "",
          "q": {
            "en": "You can see your face clearly in a plane mirror but not in a white wall. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "The wall absorbs all the light falling on it, so no reflected light can form an image of your face on the wall.",
              "zh": ""
            },
            {
              "en": "The wall reflects light regularly like a mirror, but the mirror scatters light in many directions.",
              "zh": ""
            },
            {
              "en": "The mirror gives out its own light to form an image, but the wall does not emit light.",
              "zh": ""
            },
            {
              "en": "The mirror reflects regularly so rays from one point reach the eye together; the wall scatters them.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-1",
          "qid": "3A-q18"
        },
        {
          "title": "",
          "q": {
            "en": "As an object moves away from a plane mirror, the size of its image",
            "zh": ""
          },
          "options": [
            {
              "en": "gets smaller",
              "zh": ""
            },
            {
              "en": "gets larger",
              "zh": ""
            },
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "first grows then shrinks",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-1",
          "qid": "3A-q19"
        },
        {
          "title": "",
          "q": {
            "en": "The angle of reflection is equal to the angle of",
            "zh": ""
          },
          "options": [
            {
              "en": "refraction",
              "zh": ""
            },
            {
              "en": "incidence",
              "zh": ""
            },
            {
              "en": "diffraction",
              "zh": ""
            },
            {
              "en": "deviation",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-1",
          "qid": "3A-q20"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the frequency of light stay the same when it passes from air into glass?",
            "zh": ""
          },
          "options": [
            {
              "en": "Glass increases the frequency at entry, but the exit boundary decreases it by the same amount.",
              "zh": ""
            },
            {
              "en": "Frequency is set by the source; wave crests arriving each second must equal those leaving each second.",
              "zh": ""
            },
            {
              "en": "Frequency depends only on the speed of light, and that speed does not change in glass.",
              "zh": ""
            },
            {
              "en": "The frequency does change at the boundary, but the change is too small to notice in practice.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-2",
          "qid": "3A-q21"
        },
        {
          "title": "",
          "q": {
            "en": "Refraction occurs because light changes its",
            "zh": ""
          },
          "options": [
            {
              "en": "speed when it enters a new medium",
              "zh": ""
            },
            {
              "en": "frequency when it enters a new medium",
              "zh": ""
            },
            {
              "en": "wavelength only, with its speed unchanged",
              "zh": ""
            },
            {
              "en": "amplitude when it enters a new medium",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-2",
          "qid": "3A-q22"
        },
        {
          "title": "",
          "q": {
            "en": "When light passes from air into glass (a denser medium) it bends",
            "zh": ""
          },
          "options": [
            {
              "en": "away from the normal",
              "zh": ""
            },
            {
              "en": "back on itself",
              "zh": ""
            },
            {
              "en": "along the normal",
              "zh": ""
            },
            {
              "en": "towards the normal",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-2",
          "qid": "3A-q23"
        },
        {
          "title": "",
          "q": {
            "en": "Total internal reflection can only occur when light travels from",
            "zh": ""
          },
          "options": [
            {
              "en": "one vacuum into another",
              "zh": ""
            },
            {
              "en": "a less dense to a denser medium",
              "zh": ""
            },
            {
              "en": "a denser to a less dense medium",
              "zh": ""
            },
            {
              "en": "a vacuum into glass",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-2",
          "qid": "3A-q24"
        },
        {
          "title": "",
          "q": {
            "en": "By definition, refractive index equals the speed of light in vacuum divided by the speed of light in the",
            "zh": ""
          },
          "options": [
            {
              "en": "air only",
              "zh": ""
            },
            {
              "en": "medium",
              "zh": ""
            },
            {
              "en": "vacuum",
              "zh": ""
            },
            {
              "en": "mirror",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-2",
          "qid": "3A-q25"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the wavelength of light become shorter when light passes from air into glass?",
            "zh": ""
          },
          "options": [
            {
              "en": "The frequency increases, so the wavelength becomes shorter.",
              "zh": ""
            },
            {
              "en": "The glass absorbs some wave crests, so fewer crests are left.",
              "zh": ""
            },
            {
              "en": "The frequency stays the same but the light slows down, so the wave crests are closer together.",
              "zh": ""
            },
            {
              "en": "The wavelength stays the same, but the light appears shorter because it bends.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-2",
          "qid": "3A-q26"
        },
        {
          "title": "",
          "q": {
            "en": "A beam of light enters glass from air at an angle. Why does it bend towards the normal?",
            "zh": ""
          },
          "options": [
            {
              "en": "The whole wavefront slows down at the same moment, so it turns towards the normal.",
              "zh": ""
            },
            {
              "en": "The glass pulls the light towards its centre.",
              "zh": ""
            },
            {
              "en": "The frequency of the light decreases, so the ray turns.",
              "zh": ""
            },
            {
              "en": "One side of each wavefront enters the glass and slows down before the other side, so the wavefront turns.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-2",
          "qid": "3A-q27"
        },
        {
          "title": "",
          "q": {
            "en": "Why is a ray of light not bent when it enters glass along the normal?",
            "zh": ""
          },
          "options": [
            {
              "en": "The whole wavefront enters at once, so every part slows together and the wavefront does not turn.",
              "zh": ""
            },
            {
              "en": "Light travelling along the normal does not slow down at all when it enters glass.",
              "zh": ""
            },
            {
              "en": "The normal is a special line where the glass has no refractive index, so bending cannot occur along that line.",
              "zh": ""
            },
            {
              "en": "The light is reflected straight back along the normal, so there is no transmitted ray to bend.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-2",
          "qid": "3A-q28"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a critical angle exist only when light travels from glass towards air, and not from air towards glass?",
            "zh": ""
          },
          "options": [
            {
              "en": "Only glass can reflect light; air cannot, so a critical angle cannot exist for air-to-glass.",
              "zh": ""
            },
            {
              "en": "Only into a less dense medium does light bend away from the normal, so the refracted angle can reach 90°.",
              "zh": ""
            },
            {
              "en": "Light going from air into glass speeds up, so it bends away from the normal and can hit 90°.",
              "zh": ""
            },
            {
              "en": "The critical angle depends only on the colour of the light and not on which media are used.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-2",
          "qid": "3A-q29"
        },
        {
          "title": "",
          "q": {
            "en": "At the critical angle, the refracted ray travels along the boundary. If the angle of incidence in the glass is made larger than the critical angle, what happens?",
            "zh": ""
          },
          "options": [
            {
              "en": "The refracted ray bends back towards the normal.",
              "zh": ""
            },
            {
              "en": "The light passes into the air but with a longer wavelength.",
              "zh": ""
            },
            {
              "en": "No light is refracted out; all of it is reflected back into the glass.",
              "zh": ""
            },
            {
              "en": "If the angle of incidence in glass exceeds the critical angle, the light is absorbed at the boundary.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-2",
          "qid": "3A-q30"
        },
        {
          "title": "",
          "q": {
            "en": "Light bends towards the normal when it enters a",
            "zh": ""
          },
          "options": [
            {
              "en": "less dense medium",
              "zh": ""
            },
            {
              "en": "vacuum",
              "zh": ""
            },
            {
              "en": "denser medium",
              "zh": ""
            },
            {
              "en": "mirror",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-2",
          "qid": "3A-q31"
        },
        {
          "title": "",
          "q": {
            "en": "Total internal reflection can occur only when the angle of incidence is",
            "zh": ""
          },
          "options": [
            {
              "en": "smaller than the critical angle",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "equal to the critical angle",
              "zh": ""
            },
            {
              "en": "greater than the critical angle",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-2",
          "qid": "3A-q32"
        },
        {
          "title": "",
          "q": {
            "en": "If the refractive index of a medium increases, its critical angle",
            "zh": ""
          },
          "options": [
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "becomes 90°",
              "zh": ""
            },
            {
              "en": "increases",
              "zh": ""
            },
            {
              "en": "decreases",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-2",
          "qid": "3A-q33"
        },
        {
          "title": "",
          "q": {
            "en": "When light travels from air into water, its frequency",
            "zh": ""
          },
          "options": [
            {
              "en": "increases",
              "zh": ""
            },
            {
              "en": "becomes zero",
              "zh": ""
            },
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "decreases",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-2",
          "qid": "3A-q34"
        },
        {
          "title": "",
          "q": {
            "en": "A swimming pool looks shallower than it really is because light from the bottom",
            "zh": ""
          },
          "options": [
            {
              "en": "reflects off the water surface before reaching the eye",
              "zh": ""
            },
            {
              "en": "is completely absorbed by the water before reaching the eye",
              "zh": ""
            },
            {
              "en": "refracts away from the normal at the water surface",
              "zh": ""
            },
            {
              "en": "travels in a straight line from the bottom to the eye",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-2",
          "qid": "3A-q35"
        },
        {
          "title": "",
          "q": {
            "en": "The refractive index of a material is defined as the ratio of the speed of light in a vacuum to its speed in the",
            "zh": ""
          },
          "options": [
            {
              "en": "air",
              "zh": ""
            },
            {
              "en": "medium",
              "zh": ""
            },
            {
              "en": "mirror",
              "zh": ""
            },
            {
              "en": "vacuum",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-2",
          "qid": "3A-q36"
        },
        {
          "title": "",
          "q": {
            "en": "Light travels from air into glass. As it enters the glass, its speed",
            "zh": ""
          },
          "options": [
            {
              "en": "increases",
              "zh": ""
            },
            {
              "en": "becomes zero",
              "zh": ""
            },
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "decreases",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-2",
          "qid": "3A-q37"
        },
        {
          "title": "",
          "q": {
            "en": "Optical fibres carry light along a bent fibre. How is the light kept inside the fibre?",
            "zh": ""
          },
          "options": [
            {
              "en": "Light is refracted out of the fibre into the air and then bent back into the fibre again.",
              "zh": ""
            },
            {
              "en": "The fibre absorbs any light that tries to leave and then re-emits it back along the fibre.",
              "zh": ""
            },
            {
              "en": "Light always travels in a straight line, so once inside it can never leave a bent fibre.",
              "zh": ""
            },
            {
              "en": "Light hits the inside beyond the critical angle and is totally internally reflected again and again.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-2",
          "qid": "3A-q38"
        },
        {
          "title": "",
          "q": {
            "en": "A fish in a pond looks up at the water surface. Why can the surface act like a mirror for the fish?",
            "zh": ""
          },
          "options": [
            {
              "en": "Light from underwater hitting the surface beyond the critical angle is totally internally reflected.",
              "zh": ""
            },
            {
              "en": "Water always reflects all light that reaches its surface, whatever the angle of incidence.",
              "zh": ""
            },
            {
              "en": "The surface absorbs the light and later gives it out again as a reflected beam.",
              "zh": ""
            },
            {
              "en": "Light from the fish changes frequency at the surface and that change turns the light back.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-2",
          "qid": "3A-q39"
        },
        {
          "title": "",
          "q": {
            "en": "Light passes from air into a transparent medium and bends towards the normal. This means the medium is",
            "zh": ""
          },
          "options": [
            {
              "en": "less dense than air",
              "zh": ""
            },
            {
              "en": "denser than air",
              "zh": ""
            },
            {
              "en": "a vacuum",
              "zh": ""
            },
            {
              "en": "opaque",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-2",
          "qid": "3A-q40"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a convex glass lens make parallel rays converge?",
            "zh": ""
          },
          "options": [
            {
              "en": "The lens reflects the rays from its curved surfaces.",
              "zh": ""
            },
            {
              "en": "The lens absorbs the outer rays, so only the middle rays pass through.",
              "zh": ""
            },
            {
              "en": "The lens is thicker in the middle, and at each surface the rays are refracted towards the principal axis.",
              "zh": ""
            },
            {
              "en": "The lens increases the speed of light, which pulls the rays together.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-3",
          "qid": "3A-q41"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a concave lens make parallel rays spread out?",
            "zh": ""
          },
          "options": [
            {
              "en": "The lens reflects the rays away from the principal axis.",
              "zh": ""
            },
            {
              "en": "The lens is thicker in the middle, so the rays are bent inwards.",
              "zh": ""
            },
            {
              "en": "The lens slows the middle rays more, which makes them turn inwards.",
              "zh": ""
            },
            {
              "en": "The lens is thinner in the middle, and at each surface the rays are refracted away from the principal axis.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-3",
          "qid": "3A-q42"
        },
        {
          "title": "",
          "q": {
            "en": "The focal length of a lens is the distance from the lens to its",
            "zh": ""
          },
          "options": [
            {
              "en": "principal focus",
              "zh": ""
            },
            {
              "en": "centre of the lens",
              "zh": ""
            },
            {
              "en": "object in front of the lens",
              "zh": ""
            },
            {
              "en": "edge of the lens",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-3",
          "qid": "3A-q43"
        },
        {
          "title": "",
          "q": {
            "en": "A real image formed by a convex lens is always",
            "zh": ""
          },
          "options": [
            {
              "en": "virtual",
              "zh": ""
            },
            {
              "en": "magnified",
              "zh": ""
            },
            {
              "en": "inverted",
              "zh": ""
            },
            {
              "en": "upright",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-3",
          "qid": "3A-q44"
        },
        {
          "title": "",
          "q": {
            "en": "What is the difference between a real image and a virtual image formed by a lens?",
            "zh": ""
          },
          "options": [
            {
              "en": "A real image is where rays actually meet and can be caught on a screen; a virtual image only appears.",
              "zh": ""
            },
            {
              "en": "A real image is always upright, and a virtual image is always inverted, whatever the lens.",
              "zh": ""
            },
            {
              "en": "A real image is formed only by reflection, and a virtual image only by refraction through a lens.",
              "zh": ""
            },
            {
              "en": "A virtual image can be caught on a screen, but a real image cannot be displayed that way.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-3",
          "qid": "3A-q46"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a convex lens form a virtual image when the object is placed inside its focal length?",
            "zh": ""
          },
          "options": [
            {
              "en": "The rays meet on the other side of the lens, but the image is too small to see.",
              "zh": ""
            },
            {
              "en": "After refraction the rays are still spreading out, so they never meet; they only appear to come from a point behind the object.",
              "zh": ""
            },
            {
              "en": "The lens reflects the rays back towards the object.",
              "zh": ""
            },
            {
              "en": "The rays become parallel, so the image is formed at infinity.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-3",
          "qid": "3A-q47"
        },
        {
          "title": "",
          "q": {
            "en": "The top half of a convex lens is covered with black paper. What happens to the real image on the screen?",
            "zh": ""
          },
          "options": [
            {
              "en": "Only rays through the top half form the top of the image, so the top half of the image disappears.",
              "zh": ""
            },
            {
              "en": "Only rays through the bottom half form the bottom of the image, so the bottom half disappears.",
              "zh": ""
            },
            {
              "en": "The whole image is still formed but dimmer, because every object point sends light through all of the lens.",
              "zh": ""
            },
            {
              "en": "Covering half the lens reverses which way up the image is, so the image becomes inverted differently.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-3",
          "qid": "3A-q49"
        },
        {
          "title": "",
          "q": {
            "en": "A convex lens forms a virtual image when the object is placed",
            "zh": ""
          },
          "options": [
            {
              "en": "beyond 2f, where a real diminished image is formed",
              "zh": ""
            },
            {
              "en": "inside the focal length, so the rays leave the lens diverging",
              "zh": ""
            },
            {
              "en": "between f and 2f, where a real magnified image is formed",
              "zh": ""
            },
            {
              "en": "at infinity, where the image is formed at the focal plane",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-3",
          "qid": "3A-q51"
        },
        {
          "title": "",
          "q": {
            "en": "A diverging (concave) lens always forms an image that is",
            "zh": ""
          },
          "options": [
            {
              "en": "virtual and diminished",
              "zh": ""
            },
            {
              "en": "virtual and magnified",
              "zh": ""
            },
            {
              "en": "real and inverted, like a real image from a convex lens",
              "zh": ""
            },
            {
              "en": "real and magnified, which a diverging lens cannot form",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-3",
          "qid": "3A-q52"
        },
        {
          "title": "",
          "q": {
            "en": "A convex lens forms a real image. If the object is moved closer to the lens (still beyond f), the image",
            "zh": ""
          },
          "options": [
            {
              "en": "moves further away and gets larger",
              "zh": ""
            },
            {
              "en": "stays in place",
              "zh": ""
            },
            {
              "en": "disappears",
              "zh": ""
            },
            {
              "en": "moves closer and gets smaller",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-3",
          "qid": "3A-q53"
        },
        {
          "title": "",
          "q": {
            "en": "For a magnifying glass, the object must be placed",
            "zh": ""
          },
          "options": [
            {
              "en": "beyond 2f, where the image is real and diminished",
              "zh": ""
            },
            {
              "en": "at 2f, where the image is real and the same size",
              "zh": ""
            },
            {
              "en": "between f and 2f, where the image is real and magnified",
              "zh": ""
            },
            {
              "en": "inside the focal length, so the eye sees a virtual magnified image",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-3",
          "qid": "3A-q55"
        },
        {
          "title": "",
          "q": {
            "en": "An object is placed 60 cm from a convex lens of focal length 20 cm. The image is",
            "zh": ""
          },
          "options": [
            {
              "en": "real, inverted and magnified",
              "zh": ""
            },
            {
              "en": "real, inverted and the same size",
              "zh": ""
            },
            {
              "en": "real, inverted and diminished",
              "zh": ""
            },
            {
              "en": "virtual and magnified",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-3",
          "qid": "3A-q56"
        },
        {
          "title": "",
          "q": {
            "en": "An object is placed at the principal focus of a convex lens. The image is formed",
            "zh": ""
          },
          "options": [
            {
              "en": "at the principal focus on the other side",
              "zh": ""
            },
            {
              "en": "at the lens",
              "zh": ""
            },
            {
              "en": "at infinity",
              "zh": ""
            },
            {
              "en": "at twice the focal length",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-3",
          "qid": "3A-q58"
        },
        {
          "title": "",
          "q": {
            "en": "The magnification of a lens is the ratio of the",
            "zh": ""
          },
          "options": [
            {
              "en": "object distance to the image distance",
              "zh": ""
            },
            {
              "en": "image distance to the object distance",
              "zh": ""
            },
            {
              "en": "focal length to the object distance",
              "zh": ""
            },
            {
              "en": "image distance to the focal length",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-3",
          "qid": "3A-q59"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following can form a real image?",
            "zh": ""
          },
          "options": [
            {
              "en": "a plane mirror",
              "zh": ""
            },
            {
              "en": "a concave lens",
              "zh": ""
            },
            {
              "en": "a convex lens",
              "zh": ""
            },
            {
              "en": "a diverging lens",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-3",
          "qid": "3A-q60"
        },
        {
          "title": "",
          "q": {
            "en": "An object is placed 40 cm from a convex lens of focal length 20 cm. The image is",
            "zh": ""
          },
          "options": [
            {
              "en": "virtual, upright and magnified",
              "zh": ""
            },
            {
              "en": "real, inverted and magnified",
              "zh": ""
            },
            {
              "en": "virtual, upright and the same size",
              "zh": ""
            },
            {
              "en": "real, inverted and the same size",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-3",
          "qid": "3A-q61"
        },
        {
          "title": "",
          "q": {
            "en": "An object is placed 30 cm from a convex lens of focal length 20 cm. The image is",
            "zh": ""
          },
          "options": [
            {
              "en": "virtual, upright and diminished",
              "zh": ""
            },
            {
              "en": "real, inverted and diminished",
              "zh": ""
            },
            {
              "en": "real, inverted and magnified",
              "zh": ""
            },
            {
              "en": "virtual, upright and magnified",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-3",
          "qid": "3A-q62"
        },
        {
          "title": "",
          "q": {
            "en": "A ray parallel to the principal axis of a convex lens passes through",
            "zh": ""
          },
          "options": [
            {
              "en": "the principal focus after refraction",
              "zh": ""
            },
            {
              "en": "the optical centre without deviation",
              "zh": ""
            },
            {
              "en": "the centre of curvature of the lens",
              "zh": ""
            },
            {
              "en": "the same point on the principal axis as the object",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-3",
          "qid": "3A-q63"
        }
      ]
    },
    {
      "id": "3B",
      "file": "img/scientists/3B_huygens.webp",
      "zone": "3",
      "chineseName": "惠更斯",
      "englishName": "Christiaan Huygens",
      "standNameZh": "傳播波前",
      "standNameEn": "Wavefront Propagation",
      "formula": "v = f\\lambda",
      "life": "1629 – 1695",
      "stats": {
        "power": 40,
        "speed": 55,
        "range": 60,
        "intel": 85
      },
      "bio": {
        "zh": "『傳播波前』—— 惠更斯揭示了波前上每一點都是新的子波源。他的替身能操縱波的傳播方向，使光與聲音按他的意志前進、反射、折射。",
        "en": "『Wavefront Propagation』— Huygens saw every wave point as a new source. His Stand bends light and sound at will, making waves march to his command."
      },
      "concepts": [
        {
          "name": {
            "zh": "惠更斯原理",
            "en": "Huygens' Principle"
          },
          "desc": {
            "zh": "波前上每一點都是新的球面子波源，所有子波的包絡形成新的波前。這是波動操控的根本原理。",
            "en": "Every point on a wavefront is a source of secondary spherical wavelets. The envelope of all wavelets forms the new wavefront — the fundamental principle of wave manipulation."
          }
        },
        {
          "name": {
            "zh": "擺鐘",
            "en": "Pendulum Clock"
          },
          "desc": {
            "zh": "利用單擺的等時性，惠更斯發明了人類第一座實用擺鐘。時間從此被精確地切割。",
            "en": "Using pendulum isochronism, Huygens invented the first practical pendulum clock. Time itself was now precisely divided."
          }
        },
        {
          "name": {
            "zh": "光的波動說",
            "en": "Wave Theory of Light"
          },
          "desc": {
            "zh": "光是乙太中的機械波，干涉與繞射是它波動本質的證據。惠更斯以波動說對抗牛頓的粒子論。",
            "en": "Light is a mechanical wave in ether. Interference and diffraction prove its wave nature. Huygens' wave theory stood against Newton's particles."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "The amplitude of a wave is the maximum",
            "zh": ""
          },
          "options": [
            {
              "en": "Amplitude is the maximum speed of a particle as the wave passes.",
              "zh": ""
            },
            {
              "en": "Amplitude is the maximum frequency with which the particles oscillate.",
              "zh": ""
            },
            {
              "en": "displacement of a particle from its equilibrium position",
              "zh": ""
            },
            {
              "en": "Amplitude is the distance between one crest and the next crest.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-1",
          "qid": "3B-q1"
        },
        {
          "title": "",
          "q": {
            "en": "The wavelength of a wave is the distance between",
            "zh": ""
          },
          "options": [
            {
              "en": "two nodes",
              "zh": ""
            },
            {
              "en": "a crest and the next trough",
              "zh": ""
            },
            {
              "en": "two successive crests",
              "zh": ""
            },
            {
              "en": "the source and the observer",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-1",
          "qid": "3B-q2"
        },
        {
          "title": "",
          "q": {
            "en": "The frequency of a wave is the number of",
            "zh": ""
          },
          "options": [
            {
              "en": "crests contained in one metre of the wave",
              "zh": ""
            },
            {
              "en": "seconds needed to complete one cycle, which is the period",
              "zh": ""
            },
            {
              "en": "metres travelled by the wave each second",
              "zh": ""
            },
            {
              "en": "complete cycles passing a point each second",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-1",
          "qid": "3B-q3"
        },
        {
          "title": "",
          "q": {
            "en": "A small floating leaf bobs up and down as water waves pass. What does this show about the wave?",
            "zh": ""
          },
          "options": [
            {
              "en": "The water travels along with the wave and carries the leaf forward.",
              "zh": ""
            },
            {
              "en": "The leaf moves because the wave pushes water from the source to the leaf.",
              "zh": ""
            },
            {
              "en": "The wave carries the leaf because waves carry matter, not energy.",
              "zh": ""
            },
            {
              "en": "The wave carries energy past the leaf, but the water itself does not travel along with the wave.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-1",
          "qid": "3B-q4"
        },
        {
          "title": "",
          "q": {
            "en": "How is a transverse wave different from a longitudinal wave?",
            "zh": ""
          },
          "options": [
            {
              "en": "Transverse: particles vibrate perpendicular to travel; longitudinal: particles vibrate parallel to travel.",
              "zh": ""
            },
            {
              "en": "In a transverse wave the particles travel along with the wave; in a longitudinal wave the particles stay still.",
              "zh": ""
            },
            {
              "en": "A transverse wave needs a material medium, but a longitudinal wave can travel without one.",
              "zh": ""
            },
            {
              "en": "A transverse wave carries energy from place to place, but a longitudinal wave does not carry energy.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3B-1",
          "qid": "3B-q5"
        },
        {
          "title": "",
          "q": {
            "en": "A wave travels from one medium into another. What decides the frequency of the wave in the second medium?",
            "zh": ""
          },
          "options": [
            {
              "en": "The speed of the wave in the second medium alone decides what frequency the wave must have there.",
              "zh": ""
            },
            {
              "en": "The source decides it: each particle in the second medium is driven at the same rate as the arriving wave.",
              "zh": ""
            },
            {
              "en": "The wavelength in the second medium alone fixes the frequency of the transmitted wave.",
              "zh": ""
            },
            {
              "en": "The amplitude of the wave in the second medium determines the frequency of that wave.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-1",
          "qid": "3B-q6"
        },
        {
          "title": "",
          "q": {
            "en": "A wave passes from one medium into another where it travels more slowly. What happens to its wavelength, and why?",
            "zh": ""
          },
          "options": [
            {
              "en": "Wavelength becomes longer because the wave slows down when it enters the new medium.",
              "zh": ""
            },
            {
              "en": "Wavelength stays the same because changing medium never affects wavelength, only speed.",
              "zh": ""
            },
            {
              "en": "Wavelength shortens because frequency is unchanged and the wave travels a shorter distance each period.",
              "zh": ""
            },
            {
              "en": "Wavelength becomes shorter because the frequency of the wave increases in the slower medium.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-1",
          "qid": "3B-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Which graph can be used to read the wavelength of a wave directly?",
            "zh": ""
          },
          "options": [
            {
              "en": "Wavelength can be read directly from a displacement–time graph for one particle.",
              "zh": ""
            },
            {
              "en": "Wavelength can be read directly from a graph of wave speed against time.",
              "zh": ""
            },
            {
              "en": "Wavelength can be read directly from a graph of frequency against amplitude.",
              "zh": ""
            },
            {
              "en": "A graph of displacement against distance along the wave at one moment.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-1",
          "qid": "3B-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Which graph can be used to read the period of a wave directly?",
            "zh": ""
          },
          "options": [
            {
              "en": "A graph of displacement against time for one particle of the medium.",
              "zh": ""
            },
            {
              "en": "A graph of displacement against distance along the wave at one moment.",
              "zh": ""
            },
            {
              "en": "A graph of wavelength against speed.",
              "zh": ""
            },
            {
              "en": "A graph of amplitude against distance.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3B-1",
          "qid": "3B-q9"
        },
        {
          "title": "",
          "q": {
            "en": "In the time taken for one particle of a wave to complete one oscillation, how far does the wave travel?",
            "zh": ""
          },
          "options": [
            {
              "en": "One amplitude.",
              "zh": ""
            },
            {
              "en": "One wavelength.",
              "zh": ""
            },
            {
              "en": "Half a wavelength.",
              "zh": ""
            },
            {
              "en": "The distance from the source to the observer.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-1",
          "qid": "3B-q10"
        },
        {
          "title": "",
          "q": {
            "en": "Two waves of the same type travel in the same medium. One has a larger amplitude than the other. Which statement is correct?",
            "zh": ""
          },
          "options": [
            {
              "en": "The wave with the larger amplitude travels faster.",
              "zh": ""
            },
            {
              "en": "The wave with the larger amplitude has a higher frequency.",
              "zh": ""
            },
            {
              "en": "The wave with the larger amplitude carries more energy, but both waves travel at the same speed.",
              "zh": ""
            },
            {
              "en": "Both waves carry the same energy, because they are in the same medium.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-1",
          "qid": "3B-q11"
        },
        {
          "title": "",
          "q": {
            "en": "Water waves travelling into shallow water keep a constant",
            "zh": ""
          },
          "options": [
            {
              "en": "wave speed",
              "zh": ""
            },
            {
              "en": "frequency",
              "zh": ""
            },
            {
              "en": "wavelength",
              "zh": ""
            },
            {
              "en": "amplitude",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-1",
          "qid": "3B-q12"
        },
        {
          "title": "",
          "q": {
            "en": "The speed of a wave in a given medium is determined by the",
            "zh": ""
          },
          "options": [
            {
              "en": "amplitude of the wave",
              "zh": ""
            },
            {
              "en": "properties of the medium",
              "zh": ""
            },
            {
              "en": "frequency of the source",
              "zh": ""
            },
            {
              "en": "wavelength of the wave",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-1",
          "qid": "3B-q13"
        },
        {
          "title": "",
          "q": {
            "en": "Two waves travel at the same speed. Compared with the lower-frequency wave, the higher-frequency wave has a",
            "zh": ""
          },
          "options": [
            {
              "en": "greater speed, although the two waves travel at the same speed",
              "zh": ""
            },
            {
              "en": "longer wavelength",
              "zh": ""
            },
            {
              "en": "shorter wavelength",
              "zh": ""
            },
            {
              "en": "larger amplitude",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-1",
          "qid": "3B-q14"
        },
        {
          "title": "",
          "q": {
            "en": "The loudness of a sound wave depends mainly on its",
            "zh": ""
          },
          "options": [
            {
              "en": "speed",
              "zh": ""
            },
            {
              "en": "frequency",
              "zh": ""
            },
            {
              "en": "wavelength",
              "zh": ""
            },
            {
              "en": "amplitude",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-1",
          "qid": "3B-q15"
        },
        {
          "title": "",
          "q": {
            "en": "Two particles in a wave are one wavelength apart. How do their motions compare?",
            "zh": ""
          },
          "options": [
            {
              "en": "Particles one wavelength apart are exactly out of phase: one at a crest when the other is at a trough.",
              "zh": ""
            },
            {
              "en": "Particles one wavelength apart always move in opposite directions.",
              "zh": ""
            },
            {
              "en": "One of the particles one wavelength apart never moves while the other oscillates.",
              "zh": ""
            },
            {
              "en": "They are in phase: they move in the same direction and reach their highest points at the same time.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-1",
          "qid": "3B-q16"
        },
        {
          "title": "",
          "q": {
            "en": "In a longitudinal wave, what are compressions and rarefactions?",
            "zh": ""
          },
          "options": [
            {
              "en": "A compression is a region where the particles are closer together; a rarefaction is a region where they are further apart.",
              "zh": ""
            },
            {
              "en": "A compression is a high point of the wave; a rarefaction is a low point.",
              "zh": ""
            },
            {
              "en": "A compression is where particles stop moving; a rarefaction is where they move fastest.",
              "zh": ""
            },
            {
              "en": "A compression is a region of high frequency; a rarefaction is a region of low frequency.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3B-1",
          "qid": "3B-q17"
        },
        {
          "title": "",
          "q": {
            "en": "A pulse travels along a rope. After the pulse has passed, a point on the rope",
            "zh": ""
          },
          "options": [
            {
              "en": "The point moves along the rope in the direction of the pulse after the pulse has gone.",
              "zh": ""
            },
            {
              "en": "returns to its original position, because the particles only vibrate about their rest positions.",
              "zh": ""
            },
            {
              "en": "The point keeps moving away from the rope after the pulse has passed and never comes back.",
              "zh": ""
            },
            {
              "en": "The point stays forever at the highest position reached while the pulse went by.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-1",
          "qid": "3B-q18"
        },
        {
          "title": "",
          "q": {
            "en": "The energy carried by a wave depends mainly on its",
            "zh": ""
          },
          "options": [
            {
              "en": "amplitude",
              "zh": ""
            },
            {
              "en": "frequency",
              "zh": ""
            },
            {
              "en": "speed",
              "zh": ""
            },
            {
              "en": "wavelength",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3B-1",
          "qid": "3B-q19"
        },
        {
          "title": "",
          "q": {
            "en": "On a wave, a wavefront is a line",
            "zh": ""
          },
          "options": [
            {
              "en": "A wavefront joins a crest to the next trough rather than points that are in phase.",
              "zh": ""
            },
            {
              "en": "Along a wavefront the particles travel along with the wave itself.",
              "zh": ""
            },
            {
              "en": "joining points that are all in phase, such as points on the same crest.",
              "zh": ""
            },
            {
              "en": "A wavefront is the line that shows the amplitude of the wave.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-1",
          "qid": "3B-q20"
        },
        {
          "title": "",
          "q": {
            "en": "A standing wave is formed when two waves of the same frequency travel in",
            "zh": ""
          },
          "options": [
            {
              "en": "random directions",
              "zh": ""
            },
            {
              "en": "perpendicular directions",
              "zh": ""
            },
            {
              "en": "opposite directions",
              "zh": ""
            },
            {
              "en": "the same direction",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-2",
          "qid": "3B-q21"
        },
        {
          "title": "",
          "q": {
            "en": "Reflection of a wave occurs when the wave meets",
            "zh": ""
          },
          "options": [
            {
              "en": "another wave only, as if reflection needed two waves to meet",
              "zh": ""
            },
            {
              "en": "a boundary between two media, and part of the wave returns",
              "zh": ""
            },
            {
              "en": "a point source, which is where the wave begins",
              "zh": ""
            },
            {
              "en": "a vacuum, where there is no medium to reflect it",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-2",
          "qid": "3B-q22"
        },
        {
          "title": "",
          "q": {
            "en": "Refraction of a wave occurs when the wave changes its",
            "zh": ""
          },
          "options": [
            {
              "en": "wavelength only, with no change of speed",
              "zh": ""
            },
            {
              "en": "frequency in the new medium, although frequency is set by the source",
              "zh": ""
            },
            {
              "en": "speed as it passes into the new medium",
              "zh": ""
            },
            {
              "en": "amplitude at the boundary, which changes how loud or bright it is",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-2",
          "qid": "3B-q23"
        },
        {
          "title": "",
          "q": {
            "en": "Diffraction of a wave is most noticeable when the gap is",
            "zh": ""
          },
          "options": [
            {
              "en": "much larger than the wavelength",
              "zh": ""
            },
            {
              "en": "comparable to the wavelength",
              "zh": ""
            },
            {
              "en": "much smaller than the amplitude",
              "zh": ""
            },
            {
              "en": "any size",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-2",
          "qid": "3B-q24"
        },
        {
          "title": "",
          "q": {
            "en": "Interference of two waves produces regions of",
            "zh": ""
          },
          "options": [
            {
              "en": "reinforcement only, with no cancellation",
              "zh": ""
            },
            {
              "en": "reinforcement and cancellation",
              "zh": ""
            },
            {
              "en": "cancellation only, with no reinforcement",
              "zh": ""
            },
            {
              "en": "reflection only, not superposition",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-2",
          "qid": "3B-q25"
        },
        {
          "title": "",
          "q": {
            "en": "When two waves meet at a point, how is the displacement of the medium at that point found?",
            "zh": ""
          },
          "options": [
            {
              "en": "By adding the displacements each wave would produce there at that moment, with direction included.",
              "zh": ""
            },
            {
              "en": "By taking only the larger of the two displacements and ignoring the smaller wave completely.",
              "zh": ""
            },
            {
              "en": "By multiplying the two displacements together to get the resultant displacement of the medium.",
              "zh": ""
            },
            {
              "en": "By adding the amplitudes only, whatever the phase difference between the two waves happens to be at that point.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3B-2",
          "qid": "3B-q26"
        },
        {
          "title": "",
          "q": {
            "en": "In an interference pattern there are places where the waves cancel and the medium hardly moves. What happens to the energy of the waves?",
            "zh": ""
          },
          "options": [
            {
              "en": "Energy is destroyed at the places of cancellation, so those points have no energy left at all.",
              "zh": ""
            },
            {
              "en": "Energy is not destroyed but redistributed: cancellation regions have less, reinforcement regions more.",
              "zh": ""
            },
            {
              "en": "Energy is changed into heat at every point of the pattern, whether bright or dark.",
              "zh": ""
            },
            {
              "en": "Energy is reflected back to the sources at cancellation points and lost from the interference region completely.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-2",
          "qid": "3B-q27"
        },
        {
          "title": "",
          "q": {
            "en": "Two sources produce a stable interference pattern only if they are coherent. What does coherent mean?",
            "zh": ""
          },
          "options": [
            {
              "en": "The sources have the same amplitude only, with no requirement on frequency or phase.",
              "zh": ""
            },
            {
              "en": "The sources are placed at exactly the same point in space so their waves always overlap.",
              "zh": ""
            },
            {
              "en": "The sources have the same frequency and a constant phase difference.",
              "zh": ""
            },
            {
              "en": "The sources send out waves in the same direction only, regardless of frequency.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-2",
          "qid": "3B-q28"
        },
        {
          "title": "",
          "q": {
            "en": "Sound of wavelength about 1 m passes through a doorway about 1 m wide. Which phenomenon is most noticeable?",
            "zh": ""
          },
          "options": [
            {
              "en": "polarisation",
              "zh": ""
            },
            {
              "en": "reflection",
              "zh": ""
            },
            {
              "en": "diffraction",
              "zh": ""
            },
            {
              "en": "total internal reflection",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-2",
          "qid": "3B-q29"
        },
        {
          "title": "",
          "q": {
            "en": "At a point equidistant from two loudspeakers emitting the same frequency in phase, a loud sound is heard because of",
            "zh": ""
          },
          "options": [
            {
              "en": "constructive interference",
              "zh": ""
            },
            {
              "en": "refraction, because the sound waves change direction",
              "zh": ""
            },
            {
              "en": "destructive interference",
              "zh": ""
            },
            {
              "en": "reflection, because the sound waves bounce back",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3B-2",
          "qid": "3B-q30"
        },
        {
          "title": "",
          "q": {
            "en": "Diffraction of a wave through a gap becomes more noticeable when the",
            "zh": ""
          },
          "options": [
            {
              "en": "frequency increases",
              "zh": ""
            },
            {
              "en": "wavelength decreases relative to the gap",
              "zh": ""
            },
            {
              "en": "amplitude increases",
              "zh": ""
            },
            {
              "en": "wavelength increases relative to the gap",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-2",
          "qid": "3B-q31"
        },
        {
          "title": "",
          "q": {
            "en": "At a node of a stationary wave the displacement is",
            "zh": ""
          },
          "options": [
            {
              "en": "equal to the amplitude, which is the largest displacement",
              "zh": ""
            },
            {
              "en": "maximum, the same as at an antinode",
              "zh": ""
            },
            {
              "en": "always zero, because the two waves always cancel there",
              "zh": ""
            },
            {
              "en": "twice the amplitude, because the two waves add there",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-2",
          "qid": "3B-q32"
        },
        {
          "title": "",
          "q": {
            "en": "Water waves change direction on entering water of a different depth because their",
            "zh": ""
          },
          "options": [
            {
              "en": "frequency changes",
              "zh": ""
            },
            {
              "en": "speed changes",
              "zh": ""
            },
            {
              "en": "wavelength stays constant",
              "zh": ""
            },
            {
              "en": "amplitude changes",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-2",
          "qid": "3B-q33"
        },
        {
          "title": "",
          "q": {
            "en": "Reflection of a wave at a fixed boundary produces a reflected wave that is",
            "zh": ""
          },
          "options": [
            {
              "en": "in phase with the incident wave, not inverted",
              "zh": ""
            },
            {
              "en": "of larger amplitude, because energy is added",
              "zh": ""
            },
            {
              "en": "of different frequency from the incident wave",
              "zh": ""
            },
            {
              "en": "inverted relative to the incident wave",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-2",
          "qid": "3B-q34"
        },
        {
          "title": "",
          "q": {
            "en": "In a stationary wave, the points that always have maximum amplitude are called",
            "zh": ""
          },
          "options": [
            {
              "en": "antinodes",
              "zh": ""
            },
            {
              "en": "nodes, which are actually the points that stay at rest",
              "zh": ""
            },
            {
              "en": "crests",
              "zh": ""
            },
            {
              "en": "troughs",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3B-2",
          "qid": "3B-q35"
        },
        {
          "title": "",
          "q": {
            "en": "Two loudspeakers emit sound waves of the same frequency. At a point where the waves arrive exactly out of phase, the sound is",
            "zh": ""
          },
          "options": [
            {
              "en": "quietest",
              "zh": ""
            },
            {
              "en": "loudest",
              "zh": ""
            },
            {
              "en": "unchanged",
              "zh": ""
            },
            {
              "en": "of higher frequency",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3B-2",
          "qid": "3B-q36"
        },
        {
          "title": "",
          "q": {
            "en": "The spreading of a wave as it passes through a narrow gap is called",
            "zh": ""
          },
          "options": [
            {
              "en": "reflection",
              "zh": ""
            },
            {
              "en": "refraction",
              "zh": ""
            },
            {
              "en": "interference",
              "zh": ""
            },
            {
              "en": "diffraction",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-2",
          "qid": "3B-q37"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a stationary wave on a string not carry energy along the string?",
            "zh": ""
          },
          "options": [
            {
              "en": "The string does not vibrate at all in a stationary wave, so no energy can be carried along it to the far end.",
              "zh": ""
            },
            {
              "en": "Energy is destroyed at the nodes, so nothing remains that could travel along the string.",
              "zh": ""
            },
            {
              "en": "Stationary waves have zero amplitude everywhere, so they store no energy to transport.",
              "zh": ""
            },
            {
              "en": "Oppositely travelling waves carry energy both ways, so there is no net transfer along the string.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-2",
          "qid": "3B-q38"
        },
        {
          "title": "",
          "q": {
            "en": "How is a stationary wave different from a progressive (travelling) wave?",
            "zh": ""
          },
          "options": [
            {
              "en": "In a stationary wave the pattern does not travel; in a progressive wave it moves and carries energy.",
              "zh": ""
            },
            {
              "en": "In a stationary wave every point on the string vibrates with the same amplitude at all times.",
              "zh": ""
            },
            {
              "en": "In a stationary wave the string particles themselves travel along the string with the wave.",
              "zh": ""
            },
            {
              "en": "A progressive wave has fixed nodes and antinodes, but a stationary wave has none of these.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3B-2",
          "qid": "3B-q39"
        },
        {
          "title": "",
          "q": {
            "en": "Why is a wave on a string inverted when it is reflected from a fixed end?",
            "zh": ""
          },
          "options": [
            {
              "en": "The fixed end absorbs the wave and re-emits a new wave of higher frequency than the original.",
              "zh": ""
            },
            {
              "en": "The fixed end cannot move, so the reflected wave must cancel the incoming wave there and is inverted.",
              "zh": ""
            },
            {
              "en": "The fixed end speeds up the wave, and that sudden speed change turns the pulse upside down.",
              "zh": ""
            },
            {
              "en": "The wave inverts because the string becomes longer after the reflection at the fixed end.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-2",
          "qid": "3B-q40"
        }
      ]
    },
    {
      "id": "3C",
      "file": "img/scientists/3C_young.webp",
      "zone": "3",
      "chineseName": "湯瑪士楊",
      "englishName": "Thomas Young",
      "standNameZh": "雙縫干涉",
      "standNameEn": "Double-Slit Interference",
      "formula": "\\Delta y = \\frac{\\lambda D}{a}",
      "life": "1773 – 1829",
      "stats": {
        "power": 45,
        "speed": 50,
        "range": 55,
        "intel": 90
      },
      "bio": {
        "zh": "『雙縫干涉』—— 楊氏以雙狹縫實驗證明了光的波動性。他的替身d·sinθ=mλ能生成干涉條紋，以建設性與破壞性干涉編織光之迷宮。",
        "en": "『Double-Slit Interference』— Young proved light is a wave with two slits. His Stand d·sinθ=mλ weaves light into interference patterns, building labyrinths of brightness and shadow."
      },
      "concepts": [
        {
          "name": {
            "zh": "雙狹縫干涉",
            "en": "Double-Slit Interference"
          },
          "desc": {
            "zh": "光通過兩條狹縫產生干涉條紋，波峰相遇為亮、波峰與波谷相遇為暗。這是有關光之本質的終極實驗。",
            "en": "Light through two slits creates interference fringes — peaks meet for brightness, peak meets trough for darkness. The ultimate experiment on light's nature."
          }
        },
        {
          "name": {
            "zh": "光的波動性",
            "en": "Wave Nature of Light"
          },
          "desc": {
            "zh": "干涉條紋只有波才能產生。雙縫實驗是光之波動性的鐵證，粒子論在此敗下陣來。",
            "en": "Only waves produce interference fringes. The double-slit experiment is the iron proof of light's wave nature — particle theory falls here."
          }
        },
        {
          "name": {
            "zh": "楊氏模量",
            "en": "Young's Modulus"
          },
          "desc": {
            "zh": "材料抵抗彈性變形的能力，應力與應變之比。這是物質的韌性之尺。",
            "en": "A material's resistance to elastic deformation — the ratio of stress to strain. The measure of a substance's toughness."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "All electromagnetic waves in a vacuum travel at",
            "zh": ""
          },
          "options": [
            {
              "en": "a speed that is practically zero, because a vacuum stops waves",
              "zh": ""
            },
            {
              "en": "the same speed as sound travelling in air",
              "zh": ""
            },
            {
              "en": "speeds that depend strongly on their frequency",
              "zh": ""
            },
            {
              "en": "a speed of about \\(3 \\times 10^{8}\\ \\text{m s}^{-1}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-1",
          "qid": "3C-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Why can electromagnetic waves travel through a vacuum, while sound cannot?",
            "zh": ""
          },
          "options": [
            {
              "en": "Electromagnetic waves are carried by air particles that sound waves are unable to use in a vacuum.",
              "zh": ""
            },
            {
              "en": "EM waves are changing E and B fields needing no material medium; sound needs particles to pass vibrations.",
              "zh": ""
            },
            {
              "en": "Sound is simply too slow to cross a vacuum, while electromagnetic waves travel fast enough.",
              "zh": ""
            },
            {
              "en": "A vacuum absorbs sound waves completely but reflects electromagnetic waves back into matter.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-1",
          "qid": "3C-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Light can be polarised, but sound cannot. What does this show about light?",
            "zh": ""
          },
          "options": [
            {
              "en": "Polarisation shows that light is a longitudinal wave like sound.",
              "zh": ""
            },
            {
              "en": "Polarisation shows that light needs a material medium to travel.",
              "zh": ""
            },
            {
              "en": "Light is a transverse wave, because only transverse waves can be polarised.",
              "zh": ""
            },
            {
              "en": "Polarisation shows that light travels more slowly than sound in air.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-1",
          "qid": "3C-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Light is an example of",
            "zh": ""
          },
          "options": [
            {
              "en": "a mechanical wave",
              "zh": ""
            },
            {
              "en": "a longitudinal wave",
              "zh": ""
            },
            {
              "en": "a transverse wave",
              "zh": ""
            },
            {
              "en": "a sound wave",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-1",
          "qid": "3C-q4"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the frequency of light not change when the light passes from air into glass?",
            "zh": ""
          },
          "options": [
            {
              "en": "Glass increases the frequency at entry, and the exit boundary decreases it again by the same amount, so the colour is unchanged.",
              "zh": ""
            },
            {
              "en": "Frequency depends only on wave speed, and the speed of light does not change when it enters glass.",
              "zh": ""
            },
            {
              "en": "The frequency does change at the boundary, but the colour of the light hides that change.",
              "zh": ""
            },
            {
              "en": "Frequency is set by the source; wave crests arriving at the boundary each second equal those leaving.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-1",
          "qid": "3C-q5"
        },
        {
          "title": "",
          "q": {
            "en": "When light passes from air into glass, its wavelength becomes shorter. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "Its frequency stays the same but it travels more slowly in glass, so the wave crests are closer together.",
              "zh": ""
            },
            {
              "en": "Its frequency increases in glass, which shortens the wavelength.",
              "zh": ""
            },
            {
              "en": "The glass absorbs some of the wave crests, leaving a shorter wavelength.",
              "zh": ""
            },
            {
              "en": "The wavelength stays the same, but refraction makes it look shorter.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3C-1",
          "qid": "3C-q6"
        },
        {
          "title": "",
          "q": {
            "en": "The fringe separation formula for a double slit, Δy = λD/a, can be used only if",
            "zh": ""
          },
          "options": [
            {
              "en": "the slit separation a is much greater than the distance D.",
              "zh": ""
            },
            {
              "en": "the distance D from the slits to the screen is much greater than the slit separation a.",
              "zh": ""
            },
            {
              "en": "the wavelength λ is much greater than the distance D.",
              "zh": ""
            },
            {
              "en": "the screen is placed very close to the slits, so the fringes are easier to see",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-1",
          "qid": "3C-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Why are the bright fringes in a double-slit pattern equally spaced across the screen?",
            "zh": ""
          },
          "options": [
            {
              "en": "The slits themselves are equally spaced, so the bright fringes on the screen must also be equally spaced.",
              "zh": ""
            },
            {
              "en": "The screen reflects light only at equal angles, which forces the bright fringes to be evenly spaced.",
              "zh": ""
            },
            {
              "en": "Path difference from the two slits changes steadily along the screen, so in-phase positions are evenly spaced.",
              "zh": ""
            },
            {
              "en": "Bright fringes are places where the screen absorbs light equally, so they appear at equal intervals.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-1",
          "qid": "3C-q8"
        },
        {
          "title": "",
          "q": {
            "en": "In a double-slit experiment, red light is replaced by blue light. What happens to the fringes?",
            "zh": ""
          },
          "options": [
            {
              "en": "They become further apart, because blue light has a longer wavelength.",
              "zh": ""
            },
            {
              "en": "They stay the same distance apart, because fringe separation does not depend on wavelength.",
              "zh": ""
            },
            {
              "en": "They disappear, because blue light cannot interfere.",
              "zh": ""
            },
            {
              "en": "They become closer together, because blue light has a shorter wavelength.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-1",
          "qid": "3C-q9"
        },
        {
          "title": "",
          "q": {
            "en": "White light is used in a double-slit experiment. What is seen on the screen?",
            "zh": ""
          },
          "options": [
            {
              "en": "A white central fringe with coloured fringes beside it, since different colours have different fringe spacing.",
              "zh": ""
            },
            {
              "en": "Only white fringes everywhere, because all colours are assumed to have the same wavelength.",
              "zh": ""
            },
            {
              "en": "A black central fringe, because all colours cancel each other completely at the centre of the screen.",
              "zh": ""
            },
            {
              "en": "Coloured fringes with a red central fringe, because red light is taken to be the brightest colour.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3C-1",
          "qid": "3C-q10"
        },
        {
          "title": "",
          "q": {
            "en": "In a vacuum, all electromagnetic waves have the same",
            "zh": ""
          },
          "options": [
            {
              "en": "speed, about 3 × 10^8 m/s, whatever their frequency",
              "zh": ""
            },
            {
              "en": "wavelength, even though wavelength depends on frequency",
              "zh": ""
            },
            {
              "en": "energy, even though photon energy depends on frequency",
              "zh": ""
            },
            {
              "en": "frequency, even though different waves can have different frequencies",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3C-1",
          "qid": "3C-q11"
        },
        {
          "title": "",
          "q": {
            "en": "As the frequency of electromagnetic radiation increases, its wavelength",
            "zh": ""
          },
          "options": [
            {
              "en": "becomes zero",
              "zh": ""
            },
            {
              "en": "decreases",
              "zh": ""
            },
            {
              "en": "increases",
              "zh": ""
            },
            {
              "en": "stays the same",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-1",
          "qid": "3C-q12"
        },
        {
          "title": "",
          "q": {
            "en": "Compared with red light, blue light has",
            "zh": ""
          },
          "options": [
            {
              "en": "a longer wavelength and higher frequency",
              "zh": ""
            },
            {
              "en": "the same wavelength, so the colour does not depend on wavelength",
              "zh": ""
            },
            {
              "en": "a shorter wavelength and higher frequency",
              "zh": ""
            },
            {
              "en": "a longer wavelength and lower frequency",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-1",
          "qid": "3C-q13"
        },
        {
          "title": "",
          "q": {
            "en": "When light passes from air into glass, its frequency",
            "zh": ""
          },
          "options": [
            {
              "en": "becomes zero",
              "zh": ""
            },
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "increases",
              "zh": ""
            },
            {
              "en": "decreases",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-1",
          "qid": "3C-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Why does white light split into colours when it passes through a glass prism?",
            "zh": ""
          },
          "options": [
            {
              "en": "A glass prism adds new colours to white light as the light passes through.",
              "zh": ""
            },
            {
              "en": "Different colours travel at slightly different speeds in glass, so they are refracted by different amounts.",
              "zh": ""
            },
            {
              "en": "Different colours have the same speed in glass, but the prism reflects them differently.",
              "zh": ""
            },
            {
              "en": "The prism changes the frequency of the light, which creates new colours.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-1",
          "qid": "3C-q15"
        },
        {
          "title": "",
          "q": {
            "en": "Light passing through a narrow slit spreads out most noticeably when",
            "zh": ""
          },
          "options": [
            {
              "en": "the width of the slit is much larger than the wavelength of the light, so the spreading is greatest.",
              "zh": ""
            },
            {
              "en": "the light is very bright, so more of it spreads sideways",
              "zh": ""
            },
            {
              "en": "the width of the slit is about the same as the wavelength of the light.",
              "zh": ""
            },
            {
              "en": "the slit is made of glass, which bends the light outwards",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-1",
          "qid": "3C-q16"
        },
        {
          "title": "",
          "q": {
            "en": "Compared with visible light, X-rays have",
            "zh": ""
          },
          "options": [
            {
              "en": "longer wavelength and lower frequency",
              "zh": ""
            },
            {
              "en": "shorter wavelength and higher frequency",
              "zh": ""
            },
            {
              "en": "the same wavelength in a vacuum, because both travel at the same speed",
              "zh": ""
            },
            {
              "en": "longer wavelength and higher frequency",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-1",
          "qid": "3C-q17"
        },
        {
          "title": "",
          "q": {
            "en": "To see a stable interference pattern with light, the two sources must be coherent. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "Coherent sources are needed only so that the two beams have exactly the same brightness.",
              "zh": ""
            },
            {
              "en": "Coherent sources are needed only so that they emit light of different wavelengths.",
              "zh": ""
            },
            {
              "en": "Coherent sources are needed only so that the light from both is polarised in the same way.",
              "zh": ""
            },
            {
              "en": "They must keep a constant phase difference so bright and dark fringe positions do not keep shifting.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-1",
          "qid": "3C-q18"
        },
        {
          "title": "",
          "q": {
            "en": "In a double-slit pattern, a bright fringe is formed at a point where the path difference from the two slits is",
            "zh": ""
          },
          "options": [
            {
              "en": "a whole number of wavelengths, so the waves arrive in phase.",
              "zh": ""
            },
            {
              "en": "an odd number of half wavelengths, so the waves arrive in phase.",
              "zh": ""
            },
            {
              "en": "a whole number of wavelengths, so the waves arrive out of phase.",
              "zh": ""
            },
            {
              "en": "zero only, because only the centre can be bright.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3C-1",
          "qid": "3C-q19"
        },
        {
          "title": "",
          "q": {
            "en": "Which electromagnetic wave has a frequency just below that of visible light?",
            "zh": ""
          },
          "options": [
            {
              "en": "infrared",
              "zh": ""
            },
            {
              "en": "ultraviolet",
              "zh": ""
            },
            {
              "en": "X-rays",
              "zh": ""
            },
            {
              "en": "gamma rays",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3C-1",
          "qid": "3C-q20"
        },
        {
          "title": "",
          "q": {
            "en": "Sound waves are",
            "zh": ""
          },
          "options": [
            {
              "en": "transverse waves",
              "zh": ""
            },
            {
              "en": "electromagnetic waves",
              "zh": ""
            },
            {
              "en": "surface waves",
              "zh": ""
            },
            {
              "en": "longitudinal waves",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-2",
          "qid": "3C-q21"
        },
        {
          "title": "",
          "q": {
            "en": "Why can sound not travel through a vacuum?",
            "zh": ""
          },
          "options": [
            {
              "en": "Sound travels too slowly to cross a vacuum in any useful time.",
              "zh": ""
            },
            {
              "en": "A vacuum reflects all sound back to the source instead of letting it through.",
              "zh": ""
            },
            {
              "en": "Sound is passed on by particles vibrating and colliding with neighbouring particles, and a vacuum has no particles.",
              "zh": ""
            },
            {
              "en": "Sound is a transverse wave, and transverse waves cannot cross a vacuum.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-2",
          "qid": "3C-q22"
        },
        {
          "title": "",
          "q": {
            "en": "Sound cannot travel through",
            "zh": ""
          },
          "options": [
            {
              "en": "a liquid",
              "zh": ""
            },
            {
              "en": "a gas",
              "zh": ""
            },
            {
              "en": "a solid",
              "zh": ""
            },
            {
              "en": "a vacuum",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-2",
          "qid": "3C-q23"
        },
        {
          "title": "",
          "q": {
            "en": "The pitch of a sound is determined by its",
            "zh": ""
          },
          "options": [
            {
              "en": "speed",
              "zh": ""
            },
            {
              "en": "frequency",
              "zh": ""
            },
            {
              "en": "amplitude",
              "zh": ""
            },
            {
              "en": "loudness",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-2",
          "qid": "3C-q24"
        },
        {
          "title": "",
          "q": {
            "en": "Why does sound usually travel faster in a solid than in a gas of the same material?",
            "zh": ""
          },
          "options": [
            {
              "en": "The particles in a solid are further apart, so they can move more easily.",
              "zh": ""
            },
            {
              "en": "Sound in a solid is electromagnetic, so it travels faster.",
              "zh": ""
            },
            {
              "en": "Solids have no particles to slow the sound down.",
              "zh": ""
            },
            {
              "en": "The particles in a solid are closer together and held more strongly, so vibrations are passed on more quickly.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-2",
          "qid": "3C-q25"
        },
        {
          "title": "",
          "q": {
            "en": "A sound wave passes from air into water, where it travels faster. What happens to its wavelength, and why?",
            "zh": ""
          },
          "options": [
            {
              "en": "The wavelength becomes longer, because the frequency stays the same and the wave travels further in each period.",
              "zh": ""
            },
            {
              "en": "The wavelength becomes shorter, because the sound speeds up.",
              "zh": ""
            },
            {
              "en": "The wavelength stays the same, because water does not affect wavelength.",
              "zh": ""
            },
            {
              "en": "The wavelength becomes longer, because the frequency increases.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3C-2",
          "qid": "3C-q26"
        },
        {
          "title": "",
          "q": {
            "en": "Two musical notes have the same pitch and the same loudness, but they sound different. What is different about the two sound waves?",
            "zh": ""
          },
          "options": [
            {
              "en": "Their frequencies, even at the same pitch.",
              "zh": ""
            },
            {
              "en": "Their waveforms, which give each instrument its own quality or timbre.",
              "zh": ""
            },
            {
              "en": "Their amplitudes, even at the same loudness.",
              "zh": ""
            },
            {
              "en": "Their speeds in air.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-2",
          "qid": "3C-q27"
        },
        {
          "title": "",
          "q": {
            "en": "A person shouts near a wall and hears an echo. Why can the echo be heard as a separate sound?",
            "zh": ""
          },
          "options": [
            {
              "en": "The reflected sound has a different frequency from the original sound.",
              "zh": ""
            },
            {
              "en": "The reflected sound travels faster than the original sound in air.",
              "zh": ""
            },
            {
              "en": "The reflected sound returns after a long enough time gap for the ear to tell it apart from the original sound.",
              "zh": ""
            },
            {
              "en": "The wall produces a new sound of its own, unrelated to the original shout.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-2",
          "qid": "3C-q28"
        },
        {
          "title": "",
          "q": {
            "en": "Why can you hear someone talking around the corner of a wall, but you cannot see them?",
            "zh": ""
          },
          "options": [
            {
              "en": "Sound travels faster than light around corners, so you hear the person before any light arrives.",
              "zh": ""
            },
            {
              "en": "Light is strongly absorbed by air around the corner, but sound waves travel through air freely.",
              "zh": ""
            },
            {
              "en": "Sound is reflected by the wall into your ear, but light passes straight through the same wall.",
              "zh": ""
            },
            {
              "en": "Sound diffracts strongly because its wavelength matches the opening; light's wavelength is much shorter.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-2",
          "qid": "3C-q29"
        },
        {
          "title": "",
          "q": {
            "en": "Sound is a longitudinal wave, so its particles vibrate",
            "zh": ""
          },
          "options": [
            {
              "en": "perpendicular to the direction of travel",
              "zh": ""
            },
            {
              "en": "parallel to the direction of travel",
              "zh": ""
            },
            {
              "en": "in random directions",
              "zh": ""
            },
            {
              "en": "not at all",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-2",
          "qid": "3C-q30"
        },
        {
          "title": "",
          "q": {
            "en": "As a sound wave travels from air into water, its frequency",
            "zh": ""
          },
          "options": [
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "increases",
              "zh": ""
            },
            {
              "en": "decreases",
              "zh": ""
            },
            {
              "en": "becomes zero",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3C-2",
          "qid": "3C-q31"
        },
        {
          "title": "",
          "q": {
            "en": "An echo is produced by the",
            "zh": ""
          },
          "options": [
            {
              "en": "reflection of sound",
              "zh": ""
            },
            {
              "en": "absorption of sound",
              "zh": ""
            },
            {
              "en": "refraction of sound",
              "zh": ""
            },
            {
              "en": "diffraction of sound",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3C-2",
          "qid": "3C-q32"
        },
        {
          "title": "",
          "q": {
            "en": "For a given material, sound travels fastest in the",
            "zh": ""
          },
          "options": [
            {
              "en": "gas",
              "zh": ""
            },
            {
              "en": "solid",
              "zh": ""
            },
            {
              "en": "liquid",
              "zh": ""
            },
            {
              "en": "vacuum",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-2",
          "qid": "3C-q33"
        },
        {
          "title": "",
          "q": {
            "en": "The loudness of a sound depends mainly on its",
            "zh": ""
          },
          "options": [
            {
              "en": "frequency",
              "zh": ""
            },
            {
              "en": "amplitude",
              "zh": ""
            },
            {
              "en": "wavelength",
              "zh": ""
            },
            {
              "en": "speed",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-2",
          "qid": "3C-q34"
        },
        {
          "title": "",
          "q": {
            "en": "A person walks between two loudspeakers that give out the same note and finds places where the sound is very quiet. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "At those places the waves from the two speakers arrive out of phase and cancel each other.",
              "zh": ""
            },
            {
              "en": "At those places the sound energy is absorbed completely by the air.",
              "zh": ""
            },
            {
              "en": "At those places the sound changes into a higher frequency the ear cannot hear.",
              "zh": ""
            },
            {
              "en": "At those quiet places both speakers stop vibrating for a moment.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3C-2",
          "qid": "3C-q35"
        },
        {
          "title": "",
          "q": {
            "en": "On a warm day, sound travels faster in air than on a cold day. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "Warm air has more particles, so sound has more to push against.",
              "zh": ""
            },
            {
              "en": "The air particles move faster when the air is warmer, so they pass on the vibrations more quickly.",
              "zh": ""
            },
            {
              "en": "Warm air changes sound into light, which travels faster.",
              "zh": ""
            },
            {
              "en": "The frequency of sound increases on a warm day.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-2",
          "qid": "3C-q36"
        },
        {
          "title": "",
          "q": {
            "en": "A ship sends a sound pulse down to the seabed and measures the time for the echo to return. Why must the distance to the seabed be found from half of the distance the sound travels?",
            "zh": ""
          },
          "options": [
            {
              "en": "Half of the sound energy is absorbed by the seabed, so only half the path should be counted.",
              "zh": ""
            },
            {
              "en": "The sound travels more slowly on the return trip, so the outbound distance alone is the depth.",
              "zh": ""
            },
            {
              "en": "Sound goes down to the seabed and back up, so the total path is twice the depth.",
              "zh": ""
            },
            {
              "en": "The echo has half the frequency of the original pulse, so the calculated distance must be halved.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-2",
          "qid": "3C-q37"
        },
        {
          "title": "",
          "q": {
            "en": "Two sound waves have the same frequency but different amplitudes. They differ in",
            "zh": ""
          },
          "options": [
            {
              "en": "pitch",
              "zh": ""
            },
            {
              "en": "speed",
              "zh": ""
            },
            {
              "en": "loudness",
              "zh": ""
            },
            {
              "en": "wavelength",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-2",
          "qid": "3C-q38"
        },
        {
          "title": "",
          "q": {
            "en": "Sound waves travel through air by",
            "zh": ""
          },
          "options": [
            {
              "en": "the air particles travelling from the source to the listener",
              "zh": ""
            },
            {
              "en": "electromagnetic radiation",
              "zh": ""
            },
            {
              "en": "vibrations passing from particle to particle",
              "zh": ""
            },
            {
              "en": "a vacuum",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-2",
          "qid": "3C-q39"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following can diffract around an obstacle?",
            "zh": ""
          },
          "options": [
            {
              "en": "only light waves",
              "zh": ""
            },
            {
              "en": "all types of wave",
              "zh": ""
            },
            {
              "en": "only water waves",
              "zh": ""
            },
            {
              "en": "only sound waves",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-2",
          "qid": "3C-q40"
        }
      ]
    },
    {
      "id": "4A",
      "file": "img/scientists/4A_coulomb.webp",
      "zone": "4",
      "chineseName": "庫倫",
      "englishName": "Charles-Augustin de Coulomb",
      "standNameZh": "靜電引力",
      "standNameEn": "Electrostatic Attraction",
      "formula": "F = \\frac{Q_1 Q_2}{4\\pi\\varepsilon_0 r^2}",
      "life": "1736 – 1806",
      "stats": {
        "power": 65,
        "speed": 45,
        "range": 60,
        "intel": 85
      },
      "bio": {
        "zh": "『靜電引力』—— 庫倫以扭秤測量了電荷間最微弱的力。他的替身\\(F = k_e q_1q_2/r^2\\)能操縱靜電力，同性相斥、異性相吸，電荷在他的掌心起舞。",
        "en": "『Electrostatic Attraction』— Coulomb's torsion balance felt the faintest electric whisper. His Stand commands attraction and repulsion, charges dancing in his palm."
      },
      "concepts": [
        {
          "name": {
            "zh": "庫倫定律",
            "en": "Coulomb's Law"
          },
          "desc": {
            "zh": "兩電荷間靜電力與電荷乘積成正比，與距離平方成反比。同性相斥、異性相吸，這是電荷的戰鬥本能。",
            "en": "The electrostatic force between charges is proportional to charge product and inverse to distance squared. Like repels, opposites attract — the combat instinct of charge."
          }
        },
        {
          "name": {
            "zh": "扭秤",
            "en": "Torsion Balance"
          },
          "desc": {
            "zh": "庫倫以金屬絲的扭轉來測量最微小的靜電力。天平的極致，捕捉看不見的力量。",
            "en": "Coulomb measured the faintest electrostatic forces through wire torsion. The ultimate balance, capturing invisible power."
          }
        },
        {
          "name": {
            "zh": "靜電屏蔽",
            "en": "Electrostatic Shielding"
          },
          "desc": {
            "zh": "中空導體屏蔽外部電場，內部電場為零。法拉第籠是電磁世界的絕對防禦。",
            "en": "A hollow conductor blocks external electric fields, making the interior field zero. The Faraday cage is absolute defense in the electromagnetic world."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "Why does a plastic rod become charged when it is rubbed with a cloth?",
            "zh": ""
          },
          "options": [
            {
              "en": "Electrons transfer between rod and cloth, so one becomes negative and the other positive.",
              "zh": ""
            },
            {
              "en": "Protons are transferred from the rod to the cloth during the rubbing process.",
              "zh": ""
            },
            {
              "en": "New electric charges are created on the rod by the mechanical work of rubbing.",
              "zh": ""
            },
            {
              "en": "The rubbing turns whole atoms of the rod into free electrons that leave the surface of the rod.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4A-1",
          "qid": "4A-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Like charges repel each other and unlike charges",
            "zh": ""
          },
          "options": [
            {
              "en": "become neutral",
              "zh": ""
            },
            {
              "en": "attract each other",
              "zh": ""
            },
            {
              "en": "also repel",
              "zh": ""
            },
            {
              "en": "have no effect on each other",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4A-1",
          "qid": "4A-q2"
        },
        {
          "title": "",
          "q": {
            "en": "When a plastic rod is charged by friction, it gains or loses",
            "zh": ""
          },
          "options": [
            {
              "en": "atoms",
              "zh": ""
            },
            {
              "en": "electrons",
              "zh": ""
            },
            {
              "en": "neutrons",
              "zh": ""
            },
            {
              "en": "protons",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4A-1",
          "qid": "4A-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Outside a positive point charge, the electric field lines point",
            "zh": ""
          },
          "options": [
            {
              "en": "towards the charge",
              "zh": ""
            },
            {
              "en": "in circles around the charge",
              "zh": ""
            },
            {
              "en": "randomly",
              "zh": ""
            },
            {
              "en": "away from the charge",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4A-1",
          "qid": "4A-q4"
        },
        {
          "title": "",
          "q": {
            "en": "Coulomb's law states that the electrostatic force between two point charges is",
            "zh": ""
          },
          "options": [
            {
              "en": "proportional to \\(q_1 q_2\\) and inversely proportional to \\(r^{2}\\)",
              "zh": ""
            },
            {
              "en": "Coulomb force is proportional to the sum q1 + q2 only, not to the product.",
              "zh": ""
            },
            {
              "en": "Coulomb force is proportional to r squared, growing stronger with separation.",
              "zh": ""
            },
            {
              "en": "Coulomb force is independent of both the charges and their separation.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4A-1",
          "qid": "4A-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the electrostatic force between two point charges fall off so quickly as they move apart?",
            "zh": ""
          },
          "options": [
            {
              "en": "The charges gradually lose charge as they move apart, so the force between them weakens.",
              "zh": ""
            },
            {
              "en": "The force follows an inverse-square law as the field spreads over an area that grows with distance squared.",
              "zh": ""
            },
            {
              "en": "The charges slow down as they separate, so the electrostatic force between them falls.",
              "zh": ""
            },
            {
              "en": "Air between the charges absorbs the force, so less of it reaches the other charge farther away.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4A-1",
          "qid": "4A-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Two charged spheres repel each other. A student concludes that both spheres must be positively charged. Why is this conclusion not justified?",
            "zh": ""
          },
          "options": [
            {
              "en": "The spheres could have opposite charges, because unlike charges repel.",
              "zh": ""
            },
            {
              "en": "The spheres must both be positive, because only positive charges can repel each other.",
              "zh": ""
            },
            {
              "en": "The spheres could both be negatively charged, because any two like charges repel.",
              "zh": ""
            },
            {
              "en": "The spheres must be neutral, because only neutral objects repel.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4A-1",
          "qid": "4A-q7"
        },
        {
          "title": "",
          "q": {
            "en": "The direction of an electric field at a point is defined as the direction of",
            "zh": ""
          },
          "options": [
            {
              "en": "the force on a small negative test charge placed at that point.",
              "zh": ""
            },
            {
              "en": "the motion of the electrons in a nearby wire.",
              "zh": ""
            },
            {
              "en": "the force on any neutral object placed at that point.",
              "zh": ""
            },
            {
              "en": "the force on a small positive test charge placed at that point.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4A-1",
          "qid": "4A-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Two point charges are separated by distance \\(r\\). The distance is then halved. Which expression gives the new force in terms of the original force \\(F\\)?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(4F\\)",
              "zh": ""
            },
            {
              "en": "\\(2F\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{F}{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{F}{4}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4A-1",
          "qid": "4A-q9"
        },
        {
          "title": "",
          "q": {
            "en": "Why can two electric field lines never cross?",
            "zh": ""
          },
          "options": [
            {
              "en": "At a crossing the field would have two directions, but the force on a test charge can have only one.",
              "zh": ""
            },
            {
              "en": "Field lines are streams of charged particles that would collide if the lines were allowed to cross each other.",
              "zh": ""
            },
            {
              "en": "Field lines exist only near positive charges, so they never meet lines from negative charges.",
              "zh": ""
            },
            {
              "en": "Field lines always run exactly parallel to each other and therefore can never meet or cross.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4A-1",
          "qid": "4A-q10"
        },
        {
          "title": "",
          "q": {
            "en": "A metal sphere on an insulating stand is touched by a charged rod and then the rod is removed. Why does the sphere keep a charge?",
            "zh": ""
          },
          "options": [
            {
              "en": "The sphere keeps the charge because the rod's charge is copied onto it.",
              "zh": ""
            },
            {
              "en": "Charge has been transferred to the sphere, and it cannot flow away because the stand is an insulator.",
              "zh": ""
            },
            {
              "en": "The sphere keeps the charge only while the rod is nearby.",
              "zh": ""
            },
            {
              "en": "The insulating stand creates new charge on the sphere.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4A-1",
          "qid": "4A-q11"
        },
        {
          "title": "",
          "q": {
            "en": "Why can a metal object be charged by rubbing only if it is held by an insulating handle?",
            "zh": ""
          },
          "options": [
            {
              "en": "Metal cannot gain or lose electrons at all when it is rubbed.",
              "zh": ""
            },
            {
              "en": "The insulating handle itself creates the charge that appears on the metal.",
              "zh": ""
            },
            {
              "en": "Metal is a conductor, so if it is held by hand the transferred charge flows through the body to the earth.",
              "zh": ""
            },
            {
              "en": "Rubbing only works on insulators because insulators contain more free electrons.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4A-1",
          "qid": "4A-q12"
        },
        {
          "title": "",
          "q": {
            "en": "A charged rod attracts a small uncharged piece of paper because the paper",
            "zh": ""
          },
          "options": [
            {
              "en": "becomes polarised by induction",
              "zh": ""
            },
            {
              "en": "has the opposite charge",
              "zh": ""
            },
            {
              "en": "gains electrons from the rod",
              "zh": ""
            },
            {
              "en": "is a conductor",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4A-1",
          "qid": "4A-q13"
        },
        {
          "title": "",
          "q": {
            "en": "Between two parallel metal plates connected to a battery, the electric field is uniform. What does this mean?",
            "zh": ""
          },
          "options": [
            {
              "en": "The field is zero everywhere between the plates.",
              "zh": ""
            },
            {
              "en": "The field is strongest near the positive plate and zero near the negative plate.",
              "zh": ""
            },
            {
              "en": "The field lines run in circles between the plates.",
              "zh": ""
            },
            {
              "en": "The field has the same strength and direction everywhere between the plates, away from the edges.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4A-1",
          "qid": "4A-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Two positively charged objects are brought near each other. They will",
            "zh": ""
          },
          "options": [
            {
              "en": "not interact",
              "zh": ""
            },
            {
              "en": "become neutral",
              "zh": ""
            },
            {
              "en": "repel",
              "zh": ""
            },
            {
              "en": "attract",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4A-1",
          "qid": "4A-q15"
        },
        {
          "title": "",
          "q": {
            "en": "A charged conductor is connected to the earth by a wire. Why does it lose its charge?",
            "zh": ""
          },
          "options": [
            {
              "en": "Electrons flow through the wire between the conductor and the earth until the conductor is neutral.",
              "zh": ""
            },
            {
              "en": "The connecting wire absorbs the charge and destroys it completely.",
              "zh": ""
            },
            {
              "en": "The earth pushes the charge off the conductor into the surrounding air.",
              "zh": ""
            },
            {
              "en": "The charge stays on the conductor but becomes neutral by itself over time.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4A-1",
          "qid": "4A-q16"
        },
        {
          "title": "",
          "q": {
            "en": "Why is a small positive test charge used when defining electric field strength, rather than a large charge?",
            "zh": ""
          },
          "options": [
            {
              "en": "A large test charge would not feel any force at all in an electric field.",
              "zh": ""
            },
            {
              "en": "A large test charge would itself disturb the charges producing the field, so the field would change.",
              "zh": ""
            },
            {
              "en": "A large test charge always moves in the opposite direction to the defined electric field.",
              "zh": ""
            },
            {
              "en": "A small test charge is used because electric field strength is defined to have no direction.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4A-1",
          "qid": "4A-q17"
        },
        {
          "title": "",
          "q": {
            "en": "The electric field lines around an isolated negative point charge point",
            "zh": ""
          },
          "options": [
            {
              "en": "in circles around the charge",
              "zh": ""
            },
            {
              "en": "away from the charge",
              "zh": ""
            },
            {
              "en": "towards the charge",
              "zh": ""
            },
            {
              "en": "randomly",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4A-1",
          "qid": "4A-q18"
        },
        {
          "title": "",
          "q": {
            "en": "Why do two objects with like charges repel each other?",
            "zh": ""
          },
          "options": [
            {
              "en": "Like charges repel because they exchange electrons until both objects become electrically neutral.",
              "zh": ""
            },
            {
              "en": "Like charges repel because the air between them is pushed away and that push separates them.",
              "zh": ""
            },
            {
              "en": "Each charge produces an electric field, and the other charge in that field is forced away.",
              "zh": ""
            },
            {
              "en": "Like charges repel because each charge loses its charge by transferring it to the other.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4A-1",
          "qid": "4A-q19"
        },
        {
          "title": "",
          "q": {
            "en": "In electrostatic charging, the total charge of an isolated system stays the same. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "Charging creates equal amounts of new positive and negative charge on each object.",
              "zh": ""
            },
            {
              "en": "The total charge stays the same because charges disappear when objects touch.",
              "zh": ""
            },
            {
              "en": "The total charge stays the same only if both objects are conductors.",
              "zh": ""
            },
            {
              "en": "Charging only moves electrons from one object to another; charge is not created or destroyed.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4A-1",
          "qid": "4A-q20"
        }
      ]
    },
    {
      "id": "4B",
      "file": "img/scientists/4B_ohm.webp",
      "zone": "4",
      "chineseName": "歐姆",
      "englishName": "Georg Ohm",
      "standNameZh": "線性電阻",
      "standNameEn": "Linear Resistance",
      "formula": "V = IR",
      "life": "1789 – 1854",
      "stats": {
        "power": 55,
        "speed": 40,
        "range": 50,
        "intel": 88
      },
      "bio": {
        "zh": "『線性電阻』—— 歐姆發現了電壓與電流的最簡潔關係。他的替身V=IR是電路的絕對法則，電阻值決定了一切，電流必須服從這線性之約。",
        "en": "『Linear Resistance』— Ohm spoke the simplest truth of circuits. His Stand V=IR is the law of conduction — resistance rules, and current obeys."
      },
      "concepts": [
        {
          "name": {
            "zh": "歐姆定律",
            "en": "Ohm's Law"
          },
          "desc": {
            "zh": "導體中的電流與電壓成正比，與電阻成反比：V=IR。電路分析的基礎法則，簡單而絕對。",
            "en": "Current is proportional to voltage and inversely proportional to resistance: V=IR. The fundamental law of circuit analysis — simple and absolute."
          }
        },
        {
          "name": {
            "zh": "電阻",
            "en": "Resistance"
          },
          "desc": {
            "zh": "電阻阻礙電流通行，由材料、長度、截面積和溫度決定。單位為歐姆Ω，是電路的防禦力。",
            "en": "Resistance opposes current flow, determined by material, length, area, and temperature. Measured in ohms Ω — the circuit's defense stat."
          }
        },
        {
          "name": {
            "zh": "串並聯電路",
            "en": "Series & Parallel Circuits"
          },
          "desc": {
            "zh": "串聯總電阻為各電阻之和，並聯總電阻的倒數為各電阻倒數之和。兩種陣型，兩種戰術。",
            "en": "Series: R_total = R₁+R₂+... Parallel: 1/R_total = 1/R₁+1/R₂+... Two formations, two tactics."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "Electric current is defined as the",
            "zh": ""
          },
          "options": [
            {
              "en": "power per unit charge",
              "zh": ""
            },
            {
              "en": "energy transferred per unit time",
              "zh": ""
            },
            {
              "en": "voltage per unit resistance",
              "zh": ""
            },
            {
              "en": "rate of flow of electric charge",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-1",
          "qid": "4B-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Why must an ammeter be connected in series with a component?",
            "zh": ""
          },
          "options": [
            {
              "en": "An ammeter has very high resistance, so it must be placed in series to avoid shorting the component.",
              "zh": ""
            },
            {
              "en": "The current to be measured must flow through it; low resistance means it barely changes that current.",
              "zh": ""
            },
            {
              "en": "An ammeter must be in series because that is how it measures the potential difference across a component.",
              "zh": ""
            },
            {
              "en": "An ammeter can only work if it is connected directly across the terminals of the battery.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-1",
          "qid": "4B-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Why must a voltmeter be connected in parallel with a component?",
            "zh": ""
          },
          "options": [
            {
              "en": "A voltmeter has very low resistance, so it must be placed in parallel to avoid a large voltage drop across it.",
              "zh": ""
            },
            {
              "en": "In parallel, all of the circuit current is forced through the voltmeter so it can read the current.",
              "zh": ""
            },
            {
              "en": "It measures p.d. between the ends of the component; high resistance means it takes almost no current.",
              "zh": ""
            },
            {
              "en": "A voltmeter must be in parallel because it measures the charge stored inside the component.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-1",
          "qid": "4B-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Why does an ammeter have a very low resistance?",
            "zh": ""
          },
          "options": [
            {
              "en": "An ammeter has low resistance so it can take a large share of the circuit voltage.",
              "zh": ""
            },
            {
              "en": "An ammeter has low resistance so that no current flows through it.",
              "zh": ""
            },
            {
              "en": "An ammeter has low resistance so it can be connected in parallel without affecting the circuit.",
              "zh": ""
            },
            {
              "en": "So that connecting it in series does not noticeably reduce the current it is measuring.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-1",
          "qid": "4B-q4"
        },
        {
          "title": "",
          "q": {
            "en": "Ohm's law states that, at constant temperature, the current through a conductor is proportional to the",
            "zh": ""
          },
          "options": [
            {
              "en": "charge stored",
              "zh": ""
            },
            {
              "en": "resistance, so a larger resistance would mean a larger current",
              "zh": ""
            },
            {
              "en": "voltage across it",
              "zh": ""
            },
            {
              "en": "power dissipated",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-1",
          "qid": "4B-q5"
        },
        {
          "title": "",
          "q": {
            "en": "A student says that a resistor 'uses up' current, so the current leaving a resistor is smaller than the current entering it. Why is this wrong?",
            "zh": ""
          },
          "options": [
            {
              "en": "Charge is conserved, so current is the same on both sides; the resistor transfers energy, not charge.",
              "zh": ""
            },
            {
              "en": "The resistor adds electrons to the circuit, so the current leaving it is larger than the current entering.",
              "zh": ""
            },
            {
              "en": "Electrons are destroyed inside the resistor, so less current leaves than enters the component.",
              "zh": ""
            },
            {
              "en": "Current is the same on both sides only if the resistor has zero resistance and dissipates no energy.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-1",
          "qid": "4B-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the resistance of a metal wire increase when the wire gets hotter?",
            "zh": ""
          },
          "options": [
            {
              "en": "The electrons stop moving completely when the wire is hot, so resistance appears to rise.",
              "zh": ""
            },
            {
              "en": "The metal ions vibrate more, so the drifting electrons collide with them more often.",
              "zh": ""
            },
            {
              "en": "The wire gains more electrons when it is hot, and those electrons block the current.",
              "zh": ""
            },
            {
              "en": "The voltage across the wire becomes zero when it is hot, which is read as higher resistance.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-1",
          "qid": "4B-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Why is Ohm's law only true for a metal wire at constant temperature?",
            "zh": ""
          },
          "options": [
            {
              "en": "At other temperatures the current in the wire stops flowing completely, so Ohm's law cannot apply.",
              "zh": ""
            },
            {
              "en": "At other temperatures the voltage across the wire becomes zero, so there is nothing to be proportional.",
              "zh": ""
            },
            {
              "en": "Resistance changes with temperature, so if temperature changes, current is no longer proportional to voltage.",
              "zh": ""
            },
            {
              "en": "Ohm's law applies only to electrical insulators that are kept at constant temperature.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-1",
          "qid": "4B-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a thin wire have a greater resistance than a thick wire of the same material and length?",
            "zh": ""
          },
          "options": [
            {
              "en": "The thin wire contains more free electrons, which block each other and raise the resistance of the wire.",
              "zh": ""
            },
            {
              "en": "The thin wire has greater resistance because a higher voltage is automatically put across it.",
              "zh": ""
            },
            {
              "en": "The thick wire actually has greater resistance because it contains more metal to impede flow.",
              "zh": ""
            },
            {
              "en": "Drifting electrons in the thin wire have a narrower path, so they collide more with the lattice.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-1",
          "qid": "4B-q9"
        },
        {
          "title": "",
          "q": {
            "en": "For a fixed resistance, if the current is doubled, the power dissipated in the resistor",
            "zh": ""
          },
          "options": [
            {
              "en": "If current through a fixed resistor doubles, the power dissipated becomes four times.",
              "zh": ""
            },
            {
              "en": "If current through a fixed resistor doubles, the power dissipated only doubles.",
              "zh": ""
            },
            {
              "en": "If current through a fixed resistor doubles, the power dissipated halves.",
              "zh": ""
            },
            {
              "en": "If current through a fixed resistor doubles, the power dissipated is unchanged.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-1",
          "qid": "4B-q10"
        },
        {
          "title": "",
          "q": {
            "en": "The potential difference across a component is 6 V. What does this tell us?",
            "zh": ""
          },
          "options": [
            {
              "en": "Each coulomb of charge passing through the component transfers 6 J of electrical energy.",
              "zh": ""
            },
            {
              "en": "A potential difference of 6 V means a current of 6 A always flows through the component.",
              "zh": ""
            },
            {
              "en": "A potential difference of 6 V means the component stores 6 C of charge.",
              "zh": ""
            },
            {
              "en": "A potential difference of 6 V means the power of the component is always 6 W.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-1",
          "qid": "4B-q11"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the voltage of the supply shared between resistors connected in series?",
            "zh": ""
          },
          "options": [
            {
              "en": "The voltage is shared because the current splits between the series resistors like parallel branches.",
              "zh": ""
            },
            {
              "en": "Each coulomb passes through every resistor and transfers some energy in each, so energy per coulomb is shared.",
              "zh": ""
            },
            {
              "en": "Each resistor creates its own independent voltage, which somehow adds up to the supply voltage.",
              "zh": ""
            },
            {
              "en": "The supply voltage is shared only when all the series resistors have different resistances.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-1",
          "qid": "4B-q12"
        },
        {
          "title": "",
          "q": {
            "en": "In a series circuit, the current is",
            "zh": ""
          },
          "options": [
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "the same at all points",
              "zh": ""
            },
            {
              "en": "largest across the largest resistor",
              "zh": ""
            },
            {
              "en": "different in each component",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-1",
          "qid": "4B-q13"
        },
        {
          "title": "",
          "q": {
            "en": "In a parallel circuit, the voltage across each branch is",
            "zh": ""
          },
          "options": [
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "inversely proportional to resistance",
              "zh": ""
            },
            {
              "en": "the same",
              "zh": ""
            },
            {
              "en": "different",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-1",
          "qid": "4B-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Adding another resistor in parallel with an existing one makes the total resistance",
            "zh": ""
          },
          "options": [
            {
              "en": "increase",
              "zh": ""
            },
            {
              "en": "stay the same",
              "zh": ""
            },
            {
              "en": "become zero",
              "zh": ""
            },
            {
              "en": "decrease",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-1",
          "qid": "4B-q15"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a diode allow current to flow in only one direction?",
            "zh": ""
          },
          "options": [
            {
              "en": "It stores charge in one direction and releases it in the other.",
              "zh": ""
            },
            {
              "en": "It has the same low resistance in both directions.",
              "zh": ""
            },
            {
              "en": "It has a very low resistance in one direction but a very high resistance in the opposite direction.",
              "zh": ""
            },
            {
              "en": "It increases the voltage in one direction and decreases it in the other.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-1",
          "qid": "4B-q16"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a short circuit cause a very large current?",
            "zh": ""
          },
          "options": [
            {
              "en": "A short circuit increases the resistance of the circuit, which somehow drives a larger current.",
              "zh": ""
            },
            {
              "en": "A short circuit decreases the current because charge is lost from the circuit at the short.",
              "zh": ""
            },
            {
              "en": "A short circuit increases the voltage of the battery, and the higher voltage drives more current.",
              "zh": ""
            },
            {
              "en": "Current finds a very low-resistance path, so for the same supply voltage the current becomes very large.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-1",
          "qid": "4B-q17"
        },
        {
          "title": "",
          "q": {
            "en": "At a junction in a circuit, the total current flowing in equals the total current flowing out. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "Charge cannot build up or vanish at the junction, so charge in per second equals charge out per second.",
              "zh": ""
            },
            {
              "en": "The junction stores charge for a while and then releases it later into the branches.",
              "zh": ""
            },
            {
              "en": "The currents are equal only when every branch connected at the junction has the same resistance.",
              "zh": ""
            },
            {
              "en": "The junction itself creates extra current that is then shared among the outgoing branches.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-1",
          "qid": "4B-q18"
        },
        {
          "title": "",
          "q": {
            "en": "Two unequal resistors are connected in parallel. Compared with the smaller resistor alone, the combined resistance is",
            "zh": ""
          },
          "options": [
            {
              "en": "larger than either resistor",
              "zh": ""
            },
            {
              "en": "equal to the larger resistor",
              "zh": ""
            },
            {
              "en": "smaller than either resistor",
              "zh": ""
            },
            {
              "en": "equal to their arithmetic mean",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-1",
          "qid": "4B-q19"
        },
        {
          "title": "",
          "q": {
            "en": "Why do the lamps in a home lighting circuit stay lit when one lamp is switched off?",
            "zh": ""
          },
          "options": [
            {
              "en": "The lamps are connected in series, so the current skips the lamp that is off.",
              "zh": ""
            },
            {
              "en": "The lamps are connected in parallel, so each lamp has its own path to the supply.",
              "zh": ""
            },
            {
              "en": "Do the lamps in a home lighting circuit stay lit when one lamp is switched off because the lamps store charge and keep glowing.",
              "zh": ""
            },
            {
              "en": "The switched-off lamp passes its current to the others through the switch.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-1",
          "qid": "4B-q20"
        },
        {
          "title": "",
          "q": {
            "en": "Why is mains electricity supplied as alternating current rather than direct current?",
            "zh": ""
          },
          "options": [
            {
              "en": "Alternating current does not heat the transmission cables at all, unlike direct current.",
              "zh": ""
            },
            {
              "en": "Direct current cannot flow through ordinary metal wires, so mains must use alternating current.",
              "zh": ""
            },
            {
              "en": "AC voltage can be stepped up or down by transformers, which makes long-distance transmission efficient.",
              "zh": ""
            },
            {
              "en": "Alternating current has no voltage of its own, so it is safer to send through long cables.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-2",
          "qid": "4B-q21"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the earth wire connected to the metal case of an appliance?",
            "zh": ""
          },
          "options": [
            {
              "en": "The earth wire carries the normal working current into the appliance during everyday use.",
              "zh": ""
            },
            {
              "en": "The earth wire increases the voltage supplied to the metal case so that appliances work better.",
              "zh": ""
            },
            {
              "en": "The earth wire stores charge on the case so that the case can never become live.",
              "zh": ""
            },
            {
              "en": "If live touches the case, a large earth current blows the fuse and disconnects the appliance.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-2",
          "qid": "4B-q22"
        },
        {
          "title": "",
          "q": {
            "en": "The purpose of the earth wire is to",
            "zh": ""
          },
          "options": [
            {
              "en": "protect the user if the live wire touches the case",
              "zh": ""
            },
            {
              "en": "carry the working current to the appliance, like the live wire",
              "zh": ""
            },
            {
              "en": "reduce the current drawn by the appliance during normal use",
              "zh": ""
            },
            {
              "en": "increase the voltage supplied to the appliance",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-2",
          "qid": "4B-q23"
        },
        {
          "title": "",
          "q": {
            "en": "A fuse is connected in the",
            "zh": ""
          },
          "options": [
            {
              "en": "neutral wire",
              "zh": ""
            },
            {
              "en": "earth wire",
              "zh": ""
            },
            {
              "en": "case of the appliance",
              "zh": ""
            },
            {
              "en": "live wire",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-2",
          "qid": "4B-q24"
        },
        {
          "title": "",
          "q": {
            "en": "A fuse is designed to",
            "zh": ""
          },
          "options": [
            {
              "en": "store electric charge to protect the appliance",
              "zh": ""
            },
            {
              "en": "reduce the voltage across the appliance, like a resistor",
              "zh": ""
            },
            {
              "en": "increase the current in the circuit when needed",
              "zh": ""
            },
            {
              "en": "melt and break the circuit if the current is too large",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-2",
          "qid": "4B-q25"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a fuse protect the wiring of a circuit, and not just the appliance?",
            "zh": ""
          },
          "options": [
            {
              "en": "If the current is too large the cables can overheat; the fuse melts and cuts the current first.",
              "zh": ""
            },
            {
              "en": "The fuse protects the wiring by increasing the resistance of the cables so less heat is produced.",
              "zh": ""
            },
            {
              "en": "The fuse protects the wiring by lowering the mains voltage supplied to the whole circuit.",
              "zh": ""
            },
            {
              "en": "The fuse protects the wiring by storing the extra current until the overload has passed.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-2",
          "qid": "4B-q26"
        },
        {
          "title": "",
          "q": {
            "en": "Why are some appliances described as double insulated and do not need an earth wire?",
            "zh": ""
          },
          "options": [
            {
              "en": "Double-insulated appliances use a lower voltage, so they cannot give an electric shock.",
              "zh": ""
            },
            {
              "en": "Their casing is insulating, or they have extra insulation, so the user cannot touch live metal.",
              "zh": ""
            },
            {
              "en": "They have a fuse fitted in the earth wire instead of needing a separate earth connection.",
              "zh": ""
            },
            {
              "en": "Double-insulated appliances do not use any electric current when they are switched on.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-2",
          "qid": "4B-q27"
        },
        {
          "title": "",
          "q": {
            "en": "Why is electrical energy in the home measured in kilowatt-hours rather than kilowatts?",
            "zh": ""
          },
          "options": [
            {
              "en": "The kilowatt-hour is a unit of power, and the kilowatt is a unit of energy.",
              "zh": ""
            },
            {
              "en": "The kilowatt-hour measures the current drawn by the appliance.",
              "zh": ""
            },
            {
              "en": "The kilowatt is a unit of power, the rate of using energy; the energy used also depends on how long the appliance runs.",
              "zh": ""
            },
            {
              "en": "The kilowatt-hour measures the voltage of the supply.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-2",
          "qid": "4B-q28"
        },
        {
          "title": "",
          "q": {
            "en": "Why can an overloaded extension lead become hot and cause a fire?",
            "zh": ""
          },
          "options": [
            {
              "en": "The supply voltage increases when more appliances are plugged into the same extension lead in parallel.",
              "zh": ""
            },
            {
              "en": "The cable absorbs electric charge from the appliances and stores that charge as heat.",
              "zh": ""
            },
            {
              "en": "The fuse makes the cable hotter just before the fuse melts, causing the fire risk.",
              "zh": ""
            },
            {
              "en": "A large current flows through the cable, and heating in the cable rises strongly with current.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-2",
          "qid": "4B-q29"
        },
        {
          "title": "",
          "q": {
            "en": "Why is a circuit breaker sometimes used instead of a fuse?",
            "zh": ""
          },
          "options": [
            {
              "en": "A circuit breaker switches off on overload and can be reset; a fuse melts and must be replaced.",
              "zh": ""
            },
            {
              "en": "A circuit breaker increases the current when there is a fault so that the fault clears faster afterwards.",
              "zh": ""
            },
            {
              "en": "A circuit breaker can operate only with direct current and fails on alternating mains.",
              "zh": ""
            },
            {
              "en": "A circuit breaker reduces the supply voltage to zero at all times, even in normal use.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-2",
          "qid": "4B-q30"
        },
        {
          "title": "",
          "q": {
            "en": "If too many appliances are connected to one socket, the total current",
            "zh": ""
          },
          "options": [
            {
              "en": "decreases and the fuse is safe",
              "zh": ""
            },
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "increases and may blow the fuse",
              "zh": ""
            },
            {
              "en": "becomes zero",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-2",
          "qid": "4B-q31"
        },
        {
          "title": "",
          "q": {
            "en": "A ring main circuit is preferred over a radial circuit because it",
            "zh": ""
          },
          "options": [
            {
              "en": "doubles the voltage supplied to each socket",
              "zh": ""
            },
            {
              "en": "allows thinner cables to carry the current",
              "zh": ""
            },
            {
              "en": "uses fewer cables than a radial circuit",
              "zh": ""
            },
            {
              "en": "prevents any short circuits from happening",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-2",
          "qid": "4B-q32"
        },
        {
          "title": "",
          "q": {
            "en": "The fuse should be placed in the live wire so that, when it melts, the appliance",
            "zh": ""
          },
          "options": [
            {
              "en": "keeps working normally without any danger",
              "zh": ""
            },
            {
              "en": "becomes charged up with static electricity",
              "zh": ""
            },
            {
              "en": "stays at a high voltage even after the fault",
              "zh": ""
            },
            {
              "en": "is disconnected from the high-voltage live wire",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-2",
          "qid": "4B-q33"
        },
        {
          "title": "",
          "q": {
            "en": "A larger current flows through a fuse than its rating. The fuse will",
            "zh": ""
          },
          "options": [
            {
              "en": "store the extra charge",
              "zh": ""
            },
            {
              "en": "melt and break the circuit",
              "zh": ""
            },
            {
              "en": "lower the voltage",
              "zh": ""
            },
            {
              "en": "get brighter",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-2",
          "qid": "4B-q34"
        },
        {
          "title": "",
          "q": {
            "en": "A fuse should be rated a little above the appliance’s normal operating current. If that operating current is larger than 5 A, a 5 A fuse is",
            "zh": ""
          },
          "options": [
            {
              "en": "ideal because it is smaller",
              "zh": ""
            },
            {
              "en": "likely to blow in normal use",
              "zh": ""
            },
            {
              "en": "suitable if the cable is thick",
              "zh": ""
            },
            {
              "en": "needed for lighting only",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-2",
          "qid": "4B-q35"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the switch of an appliance placed in the live wire?",
            "zh": ""
          },
          "options": [
            {
              "en": "The switch is placed in the live wire because the neutral wire carries no current.",
              "zh": ""
            },
            {
              "en": "When the switch is open, the appliance is disconnected from the live wire, so it is not live and is safer to touch.",
              "zh": ""
            },
            {
              "en": "The switch in the live wire increases the voltage to the appliance.",
              "zh": ""
            },
            {
              "en": "The switch in the live wire earths the appliance.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-2",
          "qid": "4B-q36"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the metal case of an appliance dangerous if it becomes connected to the live wire and there is no working earth connection?",
            "zh": ""
          },
          "options": [
            {
              "en": "The case becomes live at zero voltage, so it mainly attracts static charge from the surroundings.",
              "zh": ""
            },
            {
              "en": "The case becomes dangerous only if it is accidentally connected to the neutral wire instead.",
              "zh": ""
            },
            {
              "en": "The case sits at mains voltage, so a person touching it while earthed can receive a large shock.",
              "zh": ""
            },
            {
              "en": "The case becomes dangerous because it stores heat produced by the fault current.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-2",
          "qid": "4B-q37"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the neutral wire of the mains supply at about the same potential as the earth?",
            "zh": ""
          },
          "options": [
            {
              "en": "The neutral wire is joined to the live wire inside every socket, so both are at the same potential.",
              "zh": ""
            },
            {
              "en": "The neutral wire carries no current at any time, so its potential must stay equal to earth.",
              "zh": ""
            },
            {
              "en": "The neutral wire is kept at a higher potential than the live wire by the electricity company.",
              "zh": ""
            },
            {
              "en": "Neutral is earthed at the supply, so the live-to-neutral p.d. is about the mains voltage.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-2",
          "qid": "4B-q38"
        },
        {
          "title": "",
          "q": {
            "en": "An appliance is rated 220 V, 1000 W. What does this tell us?",
            "zh": ""
          },
          "options": [
            {
              "en": "When connected to a 220 V supply, it transfers 1000 J of electrical energy each second.",
              "zh": ""
            },
            {
              "en": "A 220 V, 1000 W rating means the appliance always draws 1000 A from any supply.",
              "zh": ""
            },
            {
              "en": "A 220 V, 1000 W rating means the appliance stores 1000 J of charge at 220 V.",
              "zh": ""
            },
            {
              "en": "A 220 V, 1000 W rating means the appliance needs a current of 1000 A to work.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-2",
          "qid": "4B-q39"
        },
        {
          "title": "",
          "q": {
            "en": "Why is it dangerous to touch a mains appliance with wet hands?",
            "zh": ""
          },
          "options": [
            {
              "en": "Water increases the voltage of the mains supply.",
              "zh": ""
            },
            {
              "en": "Wet skin has a much lower resistance than dry skin, so a larger current can flow through the body.",
              "zh": ""
            },
            {
              "en": "Wet skin has a higher resistance, so the voltage across the body increases.",
              "zh": ""
            },
            {
              "en": "Water makes the body an insulator, so charge builds up on the skin.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-2",
          "qid": "4B-q40"
        }
      ]
    },
    {
      "id": "4C",
      "file": "img/scientists/4C_ampere.webp",
      "zone": "4",
      "chineseName": "安培",
      "englishName": "André-Marie Ampère",
      "standNameZh": "電動生磁",
      "standNameEn": "Electromagnetism",
      "formula": "F = BIL\\sin\\theta",
      "life": "1775 – 1836",
      "stats": {
        "power": 60,
        "speed": 50,
        "range": 55,
        "intel": 88
      },
      "bio": {
        "zh": "『電動生磁』—— 安培揭示了電流與磁場的共生關係。他的替身∮B·dl=μ₀I能讓電流化為磁場，右手定則掌握方向，電動機的旋轉之力為他所用。",
        "en": "『Electromagnetism』— Ampère saw current weave magnetic fields. His Stand makes wires into magnets, right-hand rule guiding invisible forces that spin the world."
      },
      "concepts": [
        {
          "name": {
            "zh": "安培定律",
            "en": "Ampère's Law"
          },
          "desc": {
            "zh": "沿閉合路徑的磁場環量等於穿過該路徑的總電流乘以μ₀。電流就是磁場的源頭。",
            "en": "The line integral of magnetic field around a closed path equals the current through it times μ₀. Current is the source of magnetic fields."
          }
        },
        {
          "name": {
            "zh": "右手定則",
            "en": "Right-Hand Rule"
          },
          "desc": {
            "zh": "右手拇指指向電流方向，四指彎曲方向即為磁場方向。直觀而優雅的空間判斷法。",
            "en": "Thumb points in current direction, curled fingers show magnetic field direction. Intuitive and elegant spatial judgment."
          }
        },
        {
          "name": {
            "zh": "安培力",
            "en": "Ampère Force"
          },
          "desc": {
            "zh": "載流導線在磁場中受力F=IL×B。電動機以此力旋轉，將電能化為機械能。",
            "en": "A current-carrying wire in a magnetic field experiences force F=IL×B. Motors spin with this force, converting electricity to motion."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "Why are magnetic field lines drawn as closed loops?",
            "zh": ""
          },
          "options": [
            {
              "en": "Magnetic field lines start on a north pole and end on a south pole, so they stop inside the magnet.",
              "zh": ""
            },
            {
              "en": "Magnetic field lines are closed because magnets have no poles.",
              "zh": ""
            },
            {
              "en": "Magnetic field lines are closed only outside the magnet.",
              "zh": ""
            },
            {
              "en": "Magnetic poles always come in north-south pairs, so field lines continue inside the magnet from south to north and form closed loops.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-1",
          "qid": "4C-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a compass needle point along the magnetic field?",
            "zh": ""
          },
          "options": [
            {
              "en": "The magnetic field exerts a turning effect on the needle until it lines up with the field direction.",
              "zh": ""
            },
            {
              "en": "The compass needle is attracted only by gravity.",
              "zh": ""
            },
            {
              "en": "The compass needle points along the field because it carries an electric current.",
              "zh": ""
            },
            {
              "en": "The compass needle points at right angles to the field.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-1",
          "qid": "4C-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Outside a magnet, the magnetic field lines run from",
            "zh": ""
          },
          "options": [
            {
              "en": "the centre outwards only",
              "zh": ""
            },
            {
              "en": "north to south",
              "zh": ""
            },
            {
              "en": "south to north",
              "zh": ""
            },
            {
              "en": "east to west",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-1",
          "qid": "4C-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Like magnetic poles repel each other and unlike poles",
            "zh": ""
          },
          "options": [
            {
              "en": "have no effect",
              "zh": ""
            },
            {
              "en": "attract each other",
              "zh": ""
            },
            {
              "en": "also repel",
              "zh": ""
            },
            {
              "en": "become neutral",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-1",
          "qid": "4C-q4"
        },
        {
          "title": "",
          "q": {
            "en": "A current-carrying solenoid produces a magnetic field similar to that of a",
            "zh": ""
          },
          "options": [
            {
              "en": "straight wire",
              "zh": ""
            },
            {
              "en": "single charge",
              "zh": ""
            },
            {
              "en": "uniform field everywhere",
              "zh": ""
            },
            {
              "en": "bar magnet",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-1",
          "qid": "4C-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Why does placing a soft iron core inside a solenoid make the electromagnet stronger?",
            "zh": ""
          },
          "options": [
            {
              "en": "The soft iron increases the current in the coil.",
              "zh": ""
            },
            {
              "en": "The soft iron becomes magnetised by the field of the solenoid, and its own field adds to the field of the coil.",
              "zh": ""
            },
            {
              "en": "The soft iron blocks the magnetic field outside the coil.",
              "zh": ""
            },
            {
              "en": "The soft iron turns the magnetic field into an electric field.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-1",
          "qid": "4C-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Why is soft iron used for the core of an electromagnet rather than steel?",
            "zh": ""
          },
          "options": [
            {
              "en": "Soft iron keeps its magnetism permanently after the current is switched off.",
              "zh": ""
            },
            {
              "en": "Steel cannot be magnetised at all, so it is useless as an electromagnet core.",
              "zh": ""
            },
            {
              "en": "Soft iron loses its magnetism quickly when the current is switched off, so the electromagnet can be turned on and off.",
              "zh": ""
            },
            {
              "en": "Soft iron is used because it does not conduct electricity at all.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4C-1",
          "qid": "4C-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the magnetic field become weaker further away from a long straight current-carrying wire?",
            "zh": ""
          },
          "options": [
            {
              "en": "The current in the wire becomes smaller the further you are from the wire, so the field weakens.",
              "zh": ""
            },
            {
              "en": "The wire loses electric charge with distance from itself, so its magnetic field must weaken.",
              "zh": ""
            },
            {
              "en": "Air between you and the wire absorbs the magnetic field, so less field remains farther away.",
              "zh": ""
            },
            {
              "en": "Field lines are circles around the wire; farther out the circles are larger, so lines are more spaced.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-1",
          "qid": "4C-q8"
        },
        {
          "title": "",
          "q": {
            "en": "The force on a current-carrying conductor in a magnetic field is largest when the conductor is",
            "zh": ""
          },
          "options": [
            {
              "en": "along the field lines",
              "zh": ""
            },
            {
              "en": "at 45° to the field, halfway between parallel and perpendicular",
              "zh": ""
            },
            {
              "en": "perpendicular to the field",
              "zh": ""
            },
            {
              "en": "parallel to the field",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4C-1",
          "qid": "4C-q9"
        },
        {
          "title": "",
          "q": {
            "en": "The magnetic field strength at the centre of a solenoid increases with",
            "zh": ""
          },
          "options": [
            {
              "en": "the material of the connecting wire, rather than the current or the turns",
              "zh": ""
            },
            {
              "en": "the resistance and length of the connecting wire",
              "zh": ""
            },
            {
              "en": "the number of turns per unit length and the current",
              "zh": ""
            },
            {
              "en": "the length and diameter of the solenoid, rather than turns per unit length",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4C-1",
          "qid": "4C-q10"
        },
        {
          "title": "",
          "q": {
            "en": "Two long straight wires carry currents in the same direction. Why do they attract each other?",
            "zh": ""
          },
          "options": [
            {
              "en": "Each wire sits in the other's magnetic field, and the force on each current is toward the other wire.",
              "zh": ""
            },
            {
              "en": "The wires attract because they carry opposite electric charges along their lengths.",
              "zh": ""
            },
            {
              "en": "The wires attract because the two currents cancel each other and leave an attractive residue.",
              "zh": ""
            },
            {
              "en": "The wires attract because the magnetic field in the space between them falls exactly to zero.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-1",
          "qid": "4C-q11"
        },
        {
          "title": "",
          "q": {
            "en": "The magnetic field strength around a long straight wire decreases with",
            "zh": ""
          },
          "options": [
            {
              "en": "the current, because a larger current makes a weaker field",
              "zh": ""
            },
            {
              "en": "the number of turns",
              "zh": ""
            },
            {
              "en": "distance from the wire",
              "zh": ""
            },
            {
              "en": "the charge stored on the wire, rather than the distance",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4C-1",
          "qid": "4C-q12"
        },
        {
          "title": "",
          "q": {
            "en": "Reversing the direction of the current in a wire reverses the",
            "zh": ""
          },
          "options": [
            {
              "en": "charge of the electrons in the wire",
              "zh": ""
            },
            {
              "en": "direction of the magnetic field",
              "zh": ""
            },
            {
              "en": "resistance of the wire",
              "zh": ""
            },
            {
              "en": "magnitude of the magnetic field",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-1",
          "qid": "4C-q13"
        },
        {
          "title": "",
          "q": {
            "en": "A magnetic field can be produced by",
            "zh": ""
          },
          "options": [
            {
              "en": "a moving charge or a current",
              "zh": ""
            },
            {
              "en": "a stationary charge, which produces only an electric field",
              "zh": ""
            },
            {
              "en": "a neutral insulator at rest",
              "zh": ""
            },
            {
              "en": "a vacuum, because empty space itself is magnetic",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-1",
          "qid": "4C-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Increasing the current through a solenoid while keeping the turns constant",
            "zh": ""
          },
          "options": [
            {
              "en": "increases the field strength",
              "zh": ""
            },
            {
              "en": "keeps the field strength unchanged",
              "zh": ""
            },
            {
              "en": "decreases the field strength",
              "zh": ""
            },
            {
              "en": "reverses the field direction",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-1",
          "qid": "4C-q15"
        },
        {
          "title": "",
          "q": {
            "en": "The magnetic field around a long straight current-carrying wire consists of",
            "zh": ""
          },
          "options": [
            {
              "en": "straight lines parallel to the wire",
              "zh": ""
            },
            {
              "en": "a uniform field",
              "zh": ""
            },
            {
              "en": "radial lines from the wire",
              "zh": ""
            },
            {
              "en": "circles around the wire",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-1",
          "qid": "4C-q16"
        },
        {
          "title": "",
          "q": {
            "en": "The magnetic field inside a current-carrying solenoid is strongest",
            "zh": ""
          },
          "options": [
            {
              "en": "at the ends",
              "zh": ""
            },
            {
              "en": "at the connecting wires",
              "zh": ""
            },
            {
              "en": "outside the coil",
              "zh": ""
            },
            {
              "en": "at the centre",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-1",
          "qid": "4C-q17"
        },
        {
          "title": "",
          "q": {
            "en": "The magnetic field lines inside a solenoid are",
            "zh": ""
          },
          "options": [
            {
              "en": "widely spaced and weak, unlike the field outside the solenoid",
              "zh": ""
            },
            {
              "en": "directed radially outwards, away from the axis",
              "zh": ""
            },
            {
              "en": "circular around the axis, like the field around a straight wire",
              "zh": ""
            },
            {
              "en": "parallel straight lines and uniform",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-1",
          "qid": "4C-q18"
        },
        {
          "title": "",
          "q": {
            "en": "A magnetic field is produced around a wire only when the wire",
            "zh": ""
          },
          "options": [
            {
              "en": "is at rest",
              "zh": ""
            },
            {
              "en": "is made of copper",
              "zh": ""
            },
            {
              "en": "carries a current",
              "zh": ""
            },
            {
              "en": "is earthed",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4C-1",
          "qid": "4C-q19"
        },
        {
          "title": "",
          "q": {
            "en": "How can the direction of the magnetic field around a straight current-carrying wire be found?",
            "zh": ""
          },
          "options": [
            {
              "en": "Grip the wire with the right hand, with the thumb pointing in the direction of the field; the fingers curl in the direction of the current.",
              "zh": ""
            },
            {
              "en": "Grip the wire with the right hand, with the thumb pointing in the direction of the current; the fingers curl in the direction of the field.",
              "zh": ""
            },
            {
              "en": "Use Fleming's left-hand rule, with the first finger pointing along the wire.",
              "zh": ""
            },
            {
              "en": "The field points in the same direction as the current, along the wire.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-1",
          "qid": "4C-q20"
        },
        {
          "title": "",
          "q": {
            "en": "Fleming's left-hand rule gives the direction of which quantity?",
            "zh": ""
          },
          "options": [
            {
              "en": "the induced current in a moving coil",
              "zh": ""
            },
            {
              "en": "the electric field near a point charge",
              "zh": ""
            },
            {
              "en": "the magnetic flux through a surface",
              "zh": ""
            },
            {
              "en": "the force on a current-carrying conductor",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-2",
          "qid": "4C-q21"
        },
        {
          "title": "",
          "q": {
            "en": "A charged particle moving parallel to a magnetic field experiences",
            "zh": ""
          },
          "options": [
            {
              "en": "a force opposite its motion",
              "zh": ""
            },
            {
              "en": "maximum force",
              "zh": ""
            },
            {
              "en": "no force",
              "zh": ""
            },
            {
              "en": "a force along its motion",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4C-2",
          "qid": "4C-q22"
        },
        {
          "title": "",
          "q": {
            "en": "A charged particle moving perpendicular to a uniform magnetic field follows a",
            "zh": ""
          },
          "options": [
            {
              "en": "parabolic path",
              "zh": ""
            },
            {
              "en": "circular path",
              "zh": ""
            },
            {
              "en": "straight path",
              "zh": ""
            },
            {
              "en": "elliptical path",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-2",
          "qid": "4C-q23"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a current-carrying wire experience a force in a magnetic field?",
            "zh": ""
          },
          "options": [
            {
              "en": "Moving charges that make the current feel a magnetic force, and that force is passed on to the wire.",
              "zh": ""
            },
            {
              "en": "The wire feels a force because it becomes electrically charged by sitting in the magnetic field.",
              "zh": ""
            },
            {
              "en": "The wire feels a force because the magnetic field heats the wire and the hot wire expands sideways.",
              "zh": ""
            },
            {
              "en": "The wire feels a magnetic force only if the wire itself is already a permanent magnet.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-2",
          "qid": "4C-q24"
        },
        {
          "title": "",
          "q": {
            "en": "The motor effect is",
            "zh": ""
          },
          "options": [
            {
              "en": "The heating effect of a current in a resistor, which is sometimes called the motor effect.",
              "zh": ""
            },
            {
              "en": "The charge stored on the plates of a capacitor when a voltage is applied.",
              "zh": ""
            },
            {
              "en": "The induced emf in a coil moving through a magnetic field (generator effect).",
              "zh": ""
            },
            {
              "en": "the force on a current-carrying conductor in a magnetic field",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-2",
          "qid": "4C-q25"
        },
        {
          "title": "",
          "q": {
            "en": "Why is a split-ring commutator used in a simple d.c. motor?",
            "zh": ""
          },
          "options": [
            {
              "en": "It changes alternating current from the supply into direct current before current reaches the coil.",
              "zh": ""
            },
            {
              "en": "It reverses the coil current every half turn so the turning effect keeps the same sense.",
              "zh": ""
            },
            {
              "en": "It increases the current in the coil every half turn so the motor gradually speeds up.",
              "zh": ""
            },
            {
              "en": "It stops the coil from turning after half a turn so the motor rests in a fixed position.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-2",
          "qid": "4C-q26"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a charged particle moving perpendicular to a uniform magnetic field follow a circular path?",
            "zh": ""
          },
          "options": [
            {
              "en": "The magnetic force is always in the direction of motion, so the particle speeds up in a circle.",
              "zh": ""
            },
            {
              "en": "The magnetic force pulls the particle towards the magnet in a straight line.",
              "zh": ""
            },
            {
              "en": "The magnetic force is always perpendicular to the velocity, so it changes the direction of motion but not the speed.",
              "zh": ""
            },
            {
              "en": "The particle follows a circle because the magnetic force does work on it.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4C-2",
          "qid": "4C-q27"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the magnetic force on a moving charged particle do no work on the particle?",
            "zh": ""
          },
          "options": [
            {
              "en": "The force is always parallel to the motion, so it speeds the particle up.",
              "zh": ""
            },
            {
              "en": "The force is zero whenever the particle moves.",
              "zh": ""
            },
            {
              "en": "The force does no work because magnetic fields have no energy.",
              "zh": ""
            },
            {
              "en": "The force is always perpendicular to the motion, so the particle does not move in the direction of the force.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-2",
          "qid": "4C-q28"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a current-carrying coil in a magnetic field experience a turning effect?",
            "zh": ""
          },
          "options": [
            {
              "en": "The forces on opposite sides of the coil are in opposite directions, so they form a couple that turns the coil.",
              "zh": ""
            },
            {
              "en": "The forces on opposite sides of the coil are in the same direction, so the coil moves sideways.",
              "zh": ""
            },
            {
              "en": "The coil turns because it becomes a permanent magnet with no forces.",
              "zh": ""
            },
            {
              "en": "The coil turns because the current heats one side more than the other.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-2",
          "qid": "4C-q29"
        },
        {
          "title": "",
          "q": {
            "en": "In a loudspeaker, why does the cone vibrate when an alternating current flows through the coil?",
            "zh": ""
          },
          "options": [
            {
              "en": "The coil heats and cools with the alternating current, and that thermal expansion pushes the cone.",
              "zh": ""
            },
            {
              "en": "The coil in a magnetic field feels an alternating force, which moves the cone to and fro.",
              "zh": ""
            },
            {
              "en": "The coil becomes electrically charged by the current and repeatedly attracts and repels the cone.",
              "zh": ""
            },
            {
              "en": "The alternating current produces a steady force in one direction only, which holds the cone still.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-2",
          "qid": "4C-q30"
        },
        {
          "title": "",
          "q": {
            "en": "Why is there no force on a current-carrying wire placed parallel to a magnetic field?",
            "zh": ""
          },
          "options": [
            {
              "en": "The magnetic field is zero everywhere near a wire that lies parallel to the external field.",
              "zh": ""
            },
            {
              "en": "The current in the wire stops flowing as soon as the wire is placed parallel to the field.",
              "zh": ""
            },
            {
              "en": "Magnetic force needs the current component perpendicular to B; that component is zero when wire ∥ B.",
              "zh": ""
            },
            {
              "en": "The force is zero because the wire is parallel to the field and so has no resistance.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4C-2",
          "qid": "4C-q31"
        },
        {
          "title": "",
          "q": {
            "en": "A current-carrying wire placed parallel to a magnetic field experiences a force of",
            "zh": ""
          },
          "options": [
            {
              "en": "A current-carrying wire parallel to a magnetic field experiences twice the maximum force.",
              "zh": ""
            },
            {
              "en": "A current-carrying wire parallel to a magnetic field experiences half the maximum force.",
              "zh": ""
            },
            {
              "en": "A current-carrying wire parallel to a magnetic field experiences a force of zero.",
              "zh": ""
            },
            {
              "en": "A current-carrying wire parallel to a magnetic field experiences the maximum force.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4C-2",
          "qid": "4C-q32"
        },
        {
          "title": "",
          "q": {
            "en": "Increasing the number of turns in a motor coil (same current and field)",
            "zh": ""
          },
          "options": [
            {
              "en": "reverses the rotation",
              "zh": ""
            },
            {
              "en": "decreases the turning effect",
              "zh": ""
            },
            {
              "en": "has no effect",
              "zh": ""
            },
            {
              "en": "increases the turning effect",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-2",
          "qid": "4C-q33"
        },
        {
          "title": "",
          "q": {
            "en": "A charged particle enters a magnetic field parallel to the field lines. Its path is",
            "zh": ""
          },
          "options": [
            {
              "en": "a parabola",
              "zh": ""
            },
            {
              "en": "a spiral, because the magnetic force winds the path around",
              "zh": ""
            },
            {
              "en": "a straight line",
              "zh": ""
            },
            {
              "en": "a circle, which happens only when the velocity is perpendicular to the field",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4C-2",
          "qid": "4C-q34"
        },
        {
          "title": "",
          "q": {
            "en": "Fleming's left-hand rule gives the direction of the force on a",
            "zh": ""
          },
          "options": [
            {
              "en": "magnet at rest, not carrying current",
              "zh": ""
            },
            {
              "en": "stationary charge in the field",
              "zh": ""
            },
            {
              "en": "current-carrying conductor",
              "zh": ""
            },
            {
              "en": "magnetic pole of a bar magnet",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4C-2",
          "qid": "4C-q35"
        },
        {
          "title": "",
          "q": {
            "en": "A charged particle enters a uniform magnetic field at an angle, so its velocity has one component parallel to the field and one perpendicular to it. What path does it follow?",
            "zh": ""
          },
          "options": [
            {
              "en": "A circle, because the parallel component is cancelled by the magnetic force.",
              "zh": ""
            },
            {
              "en": "A straight line, because the two components cancel each other.",
              "zh": ""
            },
            {
              "en": "A parabola, because the magnetic force is constant in one direction.",
              "zh": ""
            },
            {
              "en": "A helix, because the perpendicular component makes it circle while the parallel component carries it along the field.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-2",
          "qid": "4C-q36"
        },
        {
          "title": "",
          "q": {
            "en": "The force on a current-carrying conductor is greatest when the conductor is",
            "zh": ""
          },
          "options": [
            {
              "en": "perpendicular to the field",
              "zh": ""
            },
            {
              "en": "parallel to the field",
              "zh": ""
            },
            {
              "en": "at 45° to the field, rather than perpendicular to it",
              "zh": ""
            },
            {
              "en": "along the field lines",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-2",
          "qid": "4C-q37"
        },
        {
          "title": "",
          "q": {
            "en": "A current-carrying coil placed in a magnetic field experiences a turning effect. This is the principle of the",
            "zh": ""
          },
          "options": [
            {
              "en": "capacitor, which stores charge rather than producing a turning effect",
              "zh": ""
            },
            {
              "en": "generator, which uses a turning coil to induce an emf",
              "zh": ""
            },
            {
              "en": "transformer",
              "zh": ""
            },
            {
              "en": "electric motor",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-2",
          "qid": "4C-q38"
        },
        {
          "title": "",
          "q": {
            "en": "Why are carbon brushes used in a d.c. motor?",
            "zh": ""
          },
          "options": [
            {
              "en": "They keep electrical contact between the supply and the rotating commutator.",
              "zh": ""
            },
            {
              "en": "Carbon brushes reverse the magnetic field of the motor every half turn of the coil.",
              "zh": ""
            },
            {
              "en": "Carbon brushes stop the coil from rotating once current flows.",
              "zh": ""
            },
            {
              "en": "Carbon brushes increase the resistance of the coil to limit the current.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-2",
          "qid": "4C-q39"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a moving-coil loudspeaker need a permanent magnet?",
            "zh": ""
          },
          "options": [
            {
              "en": "The magnet provides the current that flows in the loudspeaker coil.",
              "zh": ""
            },
            {
              "en": "The magnet provides the magnetic field, so that the current in the coil experiences a force.",
              "zh": ""
            },
            {
              "en": "The permanent magnet in a loudspeaker stops the coil from moving.",
              "zh": ""
            },
            {
              "en": "The permanent magnet changes the alternating current into direct current.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-2",
          "qid": "4C-q40"
        }
      ]
    },
    {
      "id": "4D",
      "file": "img/scientists/4D_faraday.webp",
      "zone": "4",
      "chineseName": "法拉第",
      "englishName": "Michael Faraday",
      "standNameZh": "磁動生電",
      "standNameEn": "Magnetic Induction",
      "formula": "\\varepsilon = -N\\frac{\\Delta\\Phi}{\\Delta t}",
      "life": "1791 – 1867",
      "stats": {
        "power": 70,
        "speed": 50,
        "range": 65,
        "intel": 92
      },
      "bio": {
        "zh": "『磁動生電』—— 法拉第以磁鐵與線圈感應出電流，將磁場的變化化為電力。他的替身ε=−dΦ/dt能將磁通量變化轉為電動勢，發電機的原型就在此。",
        "en": "『Magnetic Induction』— Faraday moved magnets and summoned electricity from nothing. His Stand ε=−dΦ/dt turns flux change into power — the birth of every generator."
      },
      "concepts": [
        {
          "name": {
            "zh": "電磁感應",
            "en": "Electromagnetic Induction"
          },
          "desc": {
            "zh": "變化的磁場產生感應電動勢：ε=−dΦ_B/dt。發電機與變壓器的奧義就在這道公式之中。",
            "en": "A changing magnetic field induces an electromotive force: ε=−dΦ_B/dt. The secret of generators and transformers lies in this equation."
          }
        },
        {
          "name": {
            "zh": "法拉第定律",
            "en": "Faraday's Law"
          },
          "desc": {
            "zh": "感應電動勢等於磁通量變化率的相反數。負號是楞次定律的警告——感應永遠反抗變化。",
            "en": "Induced EMF equals the negative rate of change of magnetic flux. The minus sign is Lenz's warning — induction always opposes change."
          }
        },
        {
          "name": {
            "zh": "法拉第籠",
            "en": "Faraday Cage"
          },
          "desc": {
            "zh": "導電殼體屏蔽一切外部電磁場。這是電子設備的絕對防禦領域。",
            "en": "A conductive shell blocks all external electromagnetic fields. The absolute defense domain for electronic equipment."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "Why is an emf induced in a coil when a magnet is moved towards it, but not when the magnet is held still nearby?",
            "zh": ""
          },
          "options": [
            {
              "en": "An emf is induced only when the magnet is still, because the field is then strongest.",
              "zh": ""
            },
            {
              "en": "An emf is induced only while the magnetic flux through the coil is changing, and the flux changes only while the magnet is moving.",
              "zh": ""
            },
            {
              "en": "An emf is induced by the moving magnet because the magnet transfers charge to the coil.",
              "zh": ""
            },
            {
              "en": "An emf is induced only if the coil is made of a magnetic material.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-1",
          "qid": "4D-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Electromagnetic induction is the production of an emf by a",
            "zh": ""
          },
          "options": [
            {
              "en": "changing magnetic field",
              "zh": ""
            },
            {
              "en": "fixed charge, which produces a steady electric field",
              "zh": ""
            },
            {
              "en": "steady magnetic field",
              "zh": ""
            },
            {
              "en": "steady current, which produces a steady magnetic field",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4D-1",
          "qid": "4D-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Lenz's law states that the induced current always",
            "zh": ""
          },
          "options": [
            {
              "en": "opposes the change producing it",
              "zh": ""
            },
            {
              "en": "is in the same direction as the field",
              "zh": ""
            },
            {
              "en": "has no effect",
              "zh": ""
            },
            {
              "en": "increases the change producing it",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4D-1",
          "qid": "4D-q3"
        },
        {
          "title": "",
          "q": {
            "en": "The magnitude of the induced emf depends on the",
            "zh": ""
          },
          "options": [
            {
              "en": "size of the coil only",
              "zh": ""
            },
            {
              "en": "resistance of the coil only",
              "zh": ""
            },
            {
              "en": "steady value of the flux linkage",
              "zh": ""
            },
            {
              "en": "rate of change of magnetic flux linkage",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-1",
          "qid": "4D-q4"
        },
        {
          "title": "",
          "q": {
            "en": "A generator converts",
            "zh": ""
          },
          "options": [
            {
              "en": "light into current",
              "zh": ""
            },
            {
              "en": "mechanical energy into electrical energy",
              "zh": ""
            },
            {
              "en": "electrical energy into mechanical energy",
              "zh": ""
            },
            {
              "en": "chemical energy into heat",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-1",
          "qid": "4D-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Why is a larger emf induced when a magnet is moved into a coil more quickly?",
            "zh": ""
          },
          "options": [
            {
              "en": "The magnetic flux linkage becomes larger when the magnet moves faster.",
              "zh": ""
            },
            {
              "en": "The resistance of the coil decreases when the magnet moves faster.",
              "zh": ""
            },
            {
              "en": "The magnetic flux linkage changes more quickly, and the induced emf depends on the rate of change of flux linkage.",
              "zh": ""
            },
            {
              "en": "The magnet produces more magnetic field when it moves faster.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-1",
          "qid": "4D-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Why must the induced current oppose the change that produces it?",
            "zh": ""
          },
          "options": [
            {
              "en": "If the induced current helped the change, the current would immediately stop flowing in the circuit.",
              "zh": ""
            },
            {
              "en": "The induced current opposes the change because induced currents themselves carry no energy.",
              "zh": ""
            },
            {
              "en": "The induced current opposes the change only in superconducting materials, not in ordinary metals.",
              "zh": ""
            },
            {
              "en": "If it helped the change, the change would grow by itself and create energy from nothing.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-1",
          "qid": "4D-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a simple a.c. generator use slip rings rather than a split-ring commutator?",
            "zh": ""
          },
          "options": [
            {
              "en": "The slip rings keep each end of the coil connected to the same brush, so the output current reverses every half turn, as in the coil.",
              "zh": ""
            },
            {
              "en": "The slip rings reverse the connections every half turn, so the output is direct current.",
              "zh": ""
            },
            {
              "en": "The slip rings lock the coil so it cannot keep rotating in the magnetic field.",
              "zh": ""
            },
            {
              "en": "The slip rings strengthen the magnetic field that cuts the spinning coil.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4D-1",
          "qid": "4D-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Why are eddy currents induced in a metal plate moving through a magnetic field?",
            "zh": ""
          },
          "options": [
            {
              "en": "The metal plate becomes electrically charged by the magnetic field, so currents appear on its surface.",
              "zh": ""
            },
            {
              "en": "Moving through the field changes flux through parts of the plate, inducing emfs and looping currents.",
              "zh": ""
            },
            {
              "en": "The magnetic field itself turns directly into an electric current inside the metal plate.",
              "zh": ""
            },
            {
              "en": "Eddy currents can flow in the plate only while the plate remains completely stationary in the field.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-1",
          "qid": "4D-q9"
        },
        {
          "title": "",
          "q": {
            "en": "A magnet is dropped through a copper tube and falls more slowly than through a plastic tube. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "Copper is a magnetic material, so the tube attracts the falling magnet and pulls it upwards.",
              "zh": ""
            },
            {
              "en": "The copper tube has more air resistance than plastic, so the magnet is slowed by air drag alone.",
              "zh": ""
            },
            {
              "en": "Changing flux induces eddy currents; by Lenz's law their field opposes the magnet's motion.",
              "zh": ""
            },
            {
              "en": "The copper tube cancels part of the magnet's weight, so the net downward force is smaller.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-1",
          "qid": "4D-q10"
        },
        {
          "title": "",
          "q": {
            "en": "Why is an emf induced across the ends of a metal rod moving through a magnetic field?",
            "zh": ""
          },
          "options": [
            {
              "en": "The rod becomes a magnet and attracts free charges from the surrounding air onto its ends.",
              "zh": ""
            },
            {
              "en": "The rod heats up as it moves, and that heating alone produces a voltage between its ends.",
              "zh": ""
            },
            {
              "en": "The magnetic field turns directly into electric charge that collects at one end of the rod.",
              "zh": ""
            },
            {
              "en": "Charges in the rod move through the field with the rod and feel a magnetic force toward one end.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-1",
          "qid": "4D-q11"
        },
        {
          "title": "",
          "q": {
            "en": "Lenz's law is a consequence of the conservation of",
            "zh": ""
          },
          "options": [
            {
              "en": "energy",
              "zh": ""
            },
            {
              "en": "momentum",
              "zh": ""
            },
            {
              "en": "mass",
              "zh": ""
            },
            {
              "en": "charge",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4D-1",
          "qid": "4D-q12"
        },
        {
          "title": "",
          "q": {
            "en": "An emf is induced in a coil only when the magnetic flux through it",
            "zh": ""
          },
          "options": [
            {
              "en": "is at a maximum",
              "zh": ""
            },
            {
              "en": "is constant",
              "zh": ""
            },
            {
              "en": "changes",
              "zh": ""
            },
            {
              "en": "is zero",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-1",
          "qid": "4D-q13"
        },
        {
          "title": "",
          "q": {
            "en": "Increasing the number of turns of a coil, for the same flux change, makes the induced emf",
            "zh": ""
          },
          "options": [
            {
              "en": "the same",
              "zh": ""
            },
            {
              "en": "larger",
              "zh": ""
            },
            {
              "en": "smaller",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-1",
          "qid": "4D-q14"
        },
        {
          "title": "",
          "q": {
            "en": "A transformer works on the principle of",
            "zh": ""
          },
          "options": [
            {
              "en": "Coulomb's law, which describes the force between charges",
              "zh": ""
            },
            {
              "en": "electromagnetic induction",
              "zh": ""
            },
            {
              "en": "Ohm's law, which relates current and voltage in a resistor",
              "zh": ""
            },
            {
              "en": "electrostatic induction",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-1",
          "qid": "4D-q15"
        },
        {
          "title": "",
          "q": {
            "en": "When the north pole of a magnet is pushed towards a coil, the induced current makes the near end of the coil a north pole. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "The near end must repel the approaching north pole to oppose the increase of flux, as required by Lenz's law.",
              "zh": ""
            },
            {
              "en": "The near end must attract the approaching magnet to help it enter.",
              "zh": ""
            },
            {
              "en": "The near end becomes a north pole because the magnet loses its poles.",
              "zh": ""
            },
            {
              "en": "The near end becomes a north pole because the coil is made of iron.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4D-1",
          "qid": "4D-q16"
        },
        {
          "title": "",
          "q": {
            "en": "The magnetic flux through a coil is the product of the magnetic flux density and the",
            "zh": ""
          },
          "options": [
            {
              "en": "Magnetic flux equals B times the current in the coil.",
              "zh": ""
            },
            {
              "en": "Magnetic flux equals B times the area of the coil perpendicular to the field.",
              "zh": ""
            },
            {
              "en": "Magnetic flux equals B times the number of turns only.",
              "zh": ""
            },
            {
              "en": "Magnetic flux equals B times the length of the wire in the coil.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-1",
          "qid": "4D-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a bicycle dynamo produce alternating current?",
            "zh": ""
          },
          "options": [
            {
              "en": "The dynamo produces alternating current because the coil reverses its direction of rotation.",
              "zh": ""
            },
            {
              "en": "As the magnet rotates, the flux through the coil increases and decreases in turn, so the induced emf reverses direction repeatedly.",
              "zh": ""
            },
            {
              "en": "The dynamo produces alternating current because the magnet stops every half turn.",
              "zh": ""
            },
            {
              "en": "The dynamo produces alternating current because the resistance changes.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-1",
          "qid": "4D-q18"
        },
        {
          "title": "",
          "q": {
            "en": "The direction of an induced current is given by",
            "zh": ""
          },
          "options": [
            {
              "en": "Lenz's law",
              "zh": ""
            },
            {
              "en": "the right-hand grip rule",
              "zh": ""
            },
            {
              "en": "Fleming's left-hand rule",
              "zh": ""
            },
            {
              "en": "Ohm's law",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4D-1",
          "qid": "4D-q19"
        },
        {
          "title": "",
          "q": {
            "en": "An emf is induced in a straight conductor that is moved through a magnetic field because the conductor",
            "zh": ""
          },
          "options": [
            {
              "en": "gains net charge from the magnetic field",
              "zh": ""
            },
            {
              "en": "heats up while moving through the field",
              "zh": ""
            },
            {
              "en": "experiences a change in magnetic flux",
              "zh": ""
            },
            {
              "en": "becomes a permanent magnet in the field",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-1",
          "qid": "4D-q20"
        },
        {
          "title": "",
          "q": {
            "en": "A step-up transformer has",
            "zh": ""
          },
          "options": [
            {
              "en": "equal turns on both coils, so the voltage is unchanged",
              "zh": ""
            },
            {
              "en": "no core, so the changing flux cannot link the coils",
              "zh": ""
            },
            {
              "en": "more primary turns than secondary turns",
              "zh": ""
            },
            {
              "en": "fewer primary turns than secondary turns",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-2",
          "qid": "4D-q21"
        },
        {
          "title": "",
          "q": {
            "en": "A transformer only works with",
            "zh": ""
          },
          "options": [
            {
              "en": "direct current",
              "zh": ""
            },
            {
              "en": "a battery",
              "zh": ""
            },
            {
              "en": "a steady magnetic field",
              "zh": ""
            },
            {
              "en": "alternating current",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-2",
          "qid": "4D-q22"
        },
        {
          "title": "",
          "q": {
            "en": "The core of a transformer is laminated in order to reduce",
            "zh": ""
          },
          "options": [
            {
              "en": "the primary resistance",
              "zh": ""
            },
            {
              "en": "eddy current losses",
              "zh": ""
            },
            {
              "en": "magnetic flux linkage",
              "zh": ""
            },
            {
              "en": "the weight",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-2",
          "qid": "4D-q23"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a transformer not work with a steady direct current in the primary coil?",
            "zh": ""
          },
          "options": [
            {
              "en": "A steady current produces no magnetic field at all, so the secondary coil cannot experience any flux.",
              "zh": ""
            },
            {
              "en": "Direct current cannot flow through the primary coil of a transformer, so nothing reaches the secondary.",
              "zh": ""
            },
            {
              "en": "A steady current gives steady flux; an emf is induced in the secondary only when the flux is changing.",
              "zh": ""
            },
            {
              "en": "A steady current makes the iron core lose its magnetism permanently, so no field remains.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-2",
          "qid": "4D-q24"
        },
        {
          "title": "",
          "q": {
            "en": "Why does transmitting electrical power at high voltage reduce the power lost in the cables?",
            "zh": ""
          },
          "options": [
            {
              "en": "A higher transmission voltage reduces the resistance of the cables themselves, so less power is lost.",
              "zh": ""
            },
            {
              "en": "A higher voltage increases the current in the cables, and larger current somehow reduces heating loss.",
              "zh": ""
            },
            {
              "en": "At high voltage no current flows in the cables at all, so there can be no I²R heating.",
              "zh": ""
            },
            {
              "en": "For the same power, higher voltage means smaller current, and cable heating loss depends on I².",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-2",
          "qid": "4D-q25"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the secondary current of a step-up transformer smaller than the primary current?",
            "zh": ""
          },
          "options": [
            {
              "en": "An ideal transformer cannot output more power than it takes in, so stepping voltage up steps current down.",
              "zh": ""
            },
            {
              "en": "The transformer stores some of the primary current in its iron core, so less of that current reaches the secondary.",
              "zh": ""
            },
            {
              "en": "The secondary coil has more resistance than the primary, so it destroys part of the current.",
              "zh": ""
            },
            {
              "en": "The secondary current is smaller because the transformer reduces the frequency of the alternating supply.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4D-2",
          "qid": "4D-q26"
        },
        {
          "title": "",
          "q": {
            "en": "For a transmission cable of fixed resistance, if the current is doubled, the power loss",
            "zh": ""
          },
          "options": [
            {
              "en": "If current in a fixed-resistance cable doubles, the power loss only doubles.",
              "zh": ""
            },
            {
              "en": "If current in a fixed-resistance cable doubles, the power loss halves.",
              "zh": ""
            },
            {
              "en": "If current in a fixed-resistance cable doubles, the power loss becomes four times.",
              "zh": ""
            },
            {
              "en": "If current in a fixed-resistance cable doubles, the power loss is unchanged.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-2",
          "qid": "4D-q27"
        },
        {
          "title": "",
          "q": {
            "en": "Why do eddy currents in a transformer core cause energy loss?",
            "zh": ""
          },
          "options": [
            {
              "en": "The eddy currents increase the voltage of the secondary.",
              "zh": ""
            },
            {
              "en": "The eddy currents flow through the resistance of the core and heat it, so some energy is lost as heat.",
              "zh": ""
            },
            {
              "en": "The eddy currents store energy and release it later as light.",
              "zh": ""
            },
            {
              "en": "The eddy currents stop the flux from changing.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-2",
          "qid": "4D-q28"
        },
        {
          "title": "",
          "q": {
            "en": "Why is a soft iron core used in a transformer?",
            "zh": ""
          },
          "options": [
            {
              "en": "A soft iron core connects the primary and secondary coils electrically so current can cross between them.",
              "zh": ""
            },
            {
              "en": "A soft iron core stops the magnetic flux from the primary ever reaching the secondary coil.",
              "zh": ""
            },
            {
              "en": "It carries changing flux from primary to secondary and is easily magnetised and demagnetised.",
              "zh": ""
            },
            {
              "en": "A soft iron core changes the alternating current in the primary into direct current in the secondary.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-2",
          "qid": "4D-q29"
        },
        {
          "title": "",
          "q": {
            "en": "Electricity is transmitted at high voltage in order to",
            "zh": ""
          },
          "options": [
            {
              "en": "increase the power loss, although the aim is to reduce it",
              "zh": ""
            },
            {
              "en": "increase the current in the cables, which would increase the heating",
              "zh": ""
            },
            {
              "en": "reduce the current and hence the power loss",
              "zh": ""
            },
            {
              "en": "reduce the resistance of the cables, which high voltage does not do",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-2",
          "qid": "4D-q30"
        },
        {
          "title": "",
          "q": {
            "en": "Why are transmission cables made thick?",
            "zh": ""
          },
          "options": [
            {
              "en": "A thick cable has a higher resistance, so it can carry more voltage without loss.",
              "zh": ""
            },
            {
              "en": "A thick cable increases the current in the cable for the same transmitted power.",
              "zh": ""
            },
            {
              "en": "A thick cable changes the frequency of the alternating supply as power is sent.",
              "zh": ""
            },
            {
              "en": "A thick cable has a lower resistance, so less power is lost as heat in the cable.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-2",
          "qid": "4D-q31"
        },
        {
          "title": "",
          "q": {
            "en": "The power lost in a transmission cable is proportional to",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{1}{I}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\sqrt{I}\\)",
              "zh": ""
            },
            {
              "en": "\\(I^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(I\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-2",
          "qid": "4D-q32"
        },
        {
          "title": "",
          "q": {
            "en": "A step-down transformer has",
            "zh": ""
          },
          "options": [
            {
              "en": "equal turns",
              "zh": ""
            },
            {
              "en": "more secondary turns than primary turns",
              "zh": ""
            },
            {
              "en": "more primary turns than secondary turns",
              "zh": ""
            },
            {
              "en": "no core",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-2",
          "qid": "4D-q33"
        },
        {
          "title": "",
          "q": {
            "en": "Laminating the core of a transformer reduces energy loss due to",
            "zh": ""
          },
          "options": [
            {
              "en": "flux leakage",
              "zh": ""
            },
            {
              "en": "magnetic hysteresis",
              "zh": ""
            },
            {
              "en": "the resistance of the windings",
              "zh": ""
            },
            {
              "en": "eddy currents",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-2",
          "qid": "4D-q34"
        },
        {
          "title": "",
          "q": {
            "en": "Why must the primary and secondary coils of a transformer be electrically insulated from each other?",
            "zh": ""
          },
          "options": [
            {
              "en": "Energy transfers by changing magnetic flux in the core, not by charge flowing between the coils.",
              "zh": ""
            },
            {
              "en": "The coils must be insulated so that magnetic flux cannot pass from the primary to the secondary.",
              "zh": ""
            },
            {
              "en": "The coils must be insulated so that the transformer can operate from a steady direct current.",
              "zh": ""
            },
            {
              "en": "The coils must be insulated so that the iron core does not become magnetised by the current.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4D-2",
          "qid": "4D-q35"
        },
        {
          "title": "",
          "q": {
            "en": "To reduce \\(I^2R\\) losses for the same power transmitted, the current in the cables should be",
            "zh": ""
          },
          "options": [
            {
              "en": "increased",
              "zh": ""
            },
            {
              "en": "kept as large as possible",
              "zh": ""
            },
            {
              "en": "reduced",
              "zh": ""
            },
            {
              "en": "made alternating at higher frequency only",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-2",
          "qid": "4D-q36"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the voltage stepped down before electricity reaches homes?",
            "zh": ""
          },
          "options": [
            {
              "en": "A lower voltage reduces the resistance of household wiring.",
              "zh": ""
            },
            {
              "en": "A lower voltage is safer for users and suitable for household appliances.",
              "zh": ""
            },
            {
              "en": "A lower voltage is needed because transformers cannot work at high voltage.",
              "zh": ""
            },
            {
              "en": "A lower voltage increases the power delivered to homes.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-2",
          "qid": "4D-q37"
        },
        {
          "title": "",
          "q": {
            "en": "A transformer is used mainly to",
            "zh": ""
          },
          "options": [
            {
              "en": "change the frequency of an AC supply",
              "zh": ""
            },
            {
              "en": "store electrical energy",
              "zh": ""
            },
            {
              "en": "change AC into DC",
              "zh": ""
            },
            {
              "en": "change the voltage of an AC supply",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-2",
          "qid": "4D-q38"
        },
        {
          "title": "",
          "q": {
            "en": "In a transformer, why is an emf induced in the secondary coil?",
            "zh": ""
          },
          "options": [
            {
              "en": "The primary and secondary coils are joined by connecting wires, so current flows straight into the secondary.",
              "zh": ""
            },
            {
              "en": "The iron core carries electric current from the primary coil across into the secondary coil.",
              "zh": ""
            },
            {
              "en": "Alternating current in the primary makes changing flux in the core that links with the secondary.",
              "zh": ""
            },
            {
              "en": "The secondary coil produces its own steady magnetic field, which somehow induces an emf in itself.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-2",
          "qid": "4D-q39"
        },
        {
          "title": "",
          "q": {
            "en": "For an ideal transformer, the power in the secondary coil is",
            "zh": ""
          },
          "options": [
            {
              "en": "greater than in the primary coil",
              "zh": ""
            },
            {
              "en": "equal to the power in the primary",
              "zh": ""
            },
            {
              "en": "less than in the primary, even if ideal",
              "zh": ""
            },
            {
              "en": "zero, because no energy reaches it",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-2",
          "qid": "4D-q40"
        }
      ]
    },
    {
      "id": "5A",
      "file": "img/scientists/5A_curie.webp",
      "zone": "5",
      "chineseName": "居禮",
      "englishName": "Marie Curie",
      "standNameZh": "核輻射",
      "standNameEn": "Nuclear Radiation",
      "formula": "{^{A}_{Z}}\\text{X} \\rightarrow {^{A-4}_{Z-2}}\\text{Y} + {^{4}_{2}}\\text{He}",
      "life": "1867 – 1934",
      "bio": {
        "zh": "『核輻射』—— 居禮以驚人的毅力從噸級绀青鈾礦中提煉出釘和鑲，兩度獲得諾貝爾獎。她的替身掌控三種射線——α的強大游離、β的靈活穿透、γ的無邊遠矚，是核輻射世界的絕對女王。",
        "en": "『Nuclear Radiation』— Curie refined polonium and radium from tons of pitchblende, winning two Nobel Prizes. Her Stand commands three rays — alpha’s fierce ionization, beta’s piercing flight, gamma’s omnipresent gaze."
      },
      "concepts": [
        {
          "name": {
            "zh": "α衰變",
            "en": "Alpha Decay"
          },
          "desc": {
            "zh": "原子核釋出α粒子（²⁴He核），質量數減4、原子序減2。游離力最強但穿透力最弱，一張紙即可阻擋。",
            "en": "An alpha particle (⁴₂He nucleus) is emitted. Mass drops by 4, atomic number by 2. Strongest ionizer but weakest penetration — stopped by paper."
          }
        },
        {
          "name": {
            "zh": "β衰變",
            "en": "Beta Decay"
          },
          "desc": {
            "zh": "中子轉化為質子並釋出β粒子（高速電子）。穿透力中等，鋁片可阻擋，游離力約為α的百分之一。",
            "en": "A neutron converts to a proton and emits a fast electron. Moderate penetration — stopped by aluminium. Ionization about 1% of alpha."
          }
        },
        {
          "name": {
            "zh": "γ輻射",
            "en": "Gamma Radiation"
          },
          "desc": {
            "zh": "高能電磁波，無質量無電荷。穿透力最強，需要厚鉛板阻擋。游離力最低但最具危險性的遠程攻擊。",
            "en": "High-energy EM waves with no mass or charge. Most penetrating — requires thick lead. Lowest ionization but the most dangerous long-range attack."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "Alpha particles are",
            "zh": ""
          },
          "options": [
            {
              "en": "electrons",
              "zh": ""
            },
            {
              "en": "high-energy photons",
              "zh": ""
            },
            {
              "en": "neutrons",
              "zh": ""
            },
            {
              "en": "helium nuclei",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5A-1",
          "qid": "5A-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Beta particles are",
            "zh": ""
          },
          "options": [
            {
              "en": "Beta particles are helium nuclei.",
              "zh": ""
            },
            {
              "en": "Beta particles are protons.",
              "zh": ""
            },
            {
              "en": "high-energy photons",
              "zh": ""
            },
            {
              "en": "fast-moving electrons",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5A-1",
          "qid": "5A-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Gamma radiation is",
            "zh": ""
          },
          "options": [
            {
              "en": "a stream of helium nuclei",
              "zh": ""
            },
            {
              "en": "high-energy electromagnetic radiation",
              "zh": ""
            },
            {
              "en": "a stream of electrons from the nucleus",
              "zh": ""
            },
            {
              "en": "a stream of neutrons from the nucleus",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5A-1",
          "qid": "5A-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Which type of radiation is the most penetrating?",
            "zh": ""
          },
          "options": [
            {
              "en": "all the same",
              "zh": ""
            },
            {
              "en": "gamma",
              "zh": ""
            },
            {
              "en": "beta",
              "zh": ""
            },
            {
              "en": "alpha",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5A-1",
          "qid": "5A-q4"
        },
        {
          "title": "",
          "q": {
            "en": "Which type of radiation is the most ionising?",
            "zh": ""
          },
          "options": [
            {
              "en": "gamma",
              "zh": ""
            },
            {
              "en": "beta",
              "zh": ""
            },
            {
              "en": "alpha",
              "zh": ""
            },
            {
              "en": "all the same",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5A-1",
          "qid": "5A-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Count rate is defined as the number of counts recorded divided by the",
            "zh": ""
          },
          "options": [
            {
              "en": "mass of the source, rather than the time used for counting",
              "zh": ""
            },
            {
              "en": "time interval of counting",
              "zh": ""
            },
            {
              "en": "volume of the detector",
              "zh": ""
            },
            {
              "en": "atomic number, rather than the time used for counting",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5A-1",
          "qid": "5A-q6"
        },
        {
          "title": "",
          "q": {
            "en": "The count rate from a radioactive source is measured several times for the same time interval, and the readings are different. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "The detector changes the half-life of the source during each measurement.",
              "zh": ""
            },
            {
              "en": "The source stops decaying between measurements.",
              "zh": ""
            },
            {
              "en": "The readings differ because the source becomes hotter during counting.",
              "zh": ""
            },
            {
              "en": "Radioactive decay is random, so the number of nuclei that decay in each interval is not exactly the same.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5A-1",
          "qid": "5A-q7"
        },
        {
          "title": "",
          "q": {
            "en": "The corrected count rate of a radioactive source is obtained by",
            "zh": ""
          },
          "options": [
            {
              "en": "adding the background count rate",
              "zh": ""
            },
            {
              "en": "subtracting the background count rate",
              "zh": ""
            },
            {
              "en": "multiplying by the background count rate",
              "zh": ""
            },
            {
              "en": "dividing by the background count rate",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5A-1",
          "qid": "5A-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Why does alpha radiation travel only a few centimetres in air?",
            "zh": ""
          },
          "options": [
            {
              "en": "Alpha particles are strongly ionising, so they lose their energy quickly by ionising air molecules and soon stop.",
              "zh": ""
            },
            {
              "en": "Alpha particles are weakly ionising, so they are easily absorbed by air.",
              "zh": ""
            },
            {
              "en": "Alpha particles travel only a short distance because they have no mass.",
              "zh": ""
            },
            {
              "en": "Alpha particles stop in air because air reflects them back to the source.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5A-1",
          "qid": "5A-q9"
        },
        {
          "title": "",
          "q": {
            "en": "If counts are recorded for twice as long from a steady source, the average count rate",
            "zh": ""
          },
          "options": [
            {
              "en": "doubles",
              "zh": ""
            },
            {
              "en": "halves",
              "zh": ""
            },
            {
              "en": "is unchanged",
              "zh": ""
            },
            {
              "en": "becomes four times",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5A-1",
          "qid": "5A-q10"
        },
        {
          "title": "",
          "q": {
            "en": "Background radiation comes from",
            "zh": ""
          },
          "options": [
            {
              "en": "only nuclear power stations and their waste",
              "zh": ""
            },
            {
              "en": "only medical X-rays taken in hospitals",
              "zh": ""
            },
            {
              "en": "only the Sun's light reaching the Earth",
              "zh": ""
            },
            {
              "en": "natural sources such as cosmic rays, rocks and radon",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5A-1",
          "qid": "5A-q11"
        },
        {
          "title": "",
          "q": {
            "en": "Radioactive emissions are dangerous to living things mainly because they",
            "zh": ""
          },
          "options": [
            {
              "en": "ionise atoms in living cells",
              "zh": ""
            },
            {
              "en": "are hot",
              "zh": ""
            },
            {
              "en": "are electrically neutral",
              "zh": ""
            },
            {
              "en": "travel slowly",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5A-1",
          "qid": "5A-q12"
        },
        {
          "title": "",
          "q": {
            "en": "Compared with beta particles, alpha particles are",
            "zh": ""
          },
          "options": [
            {
              "en": "less penetrating and more ionising",
              "zh": ""
            },
            {
              "en": "more penetrating and less ionising",
              "zh": ""
            },
            {
              "en": "less penetrating and less ionising",
              "zh": ""
            },
            {
              "en": "more penetrating and more ionising",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5A-1",
          "qid": "5A-q13"
        },
        {
          "title": "",
          "q": {
            "en": "Which radiation is stopped by a sheet of paper?",
            "zh": ""
          },
          "options": [
            {
              "en": "gamma",
              "zh": ""
            },
            {
              "en": "beta",
              "zh": ""
            },
            {
              "en": "alpha",
              "zh": ""
            },
            {
              "en": "X-rays",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5A-1",
          "qid": "5A-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Which radiation requires several centimetres of lead to be stopped?",
            "zh": ""
          },
          "options": [
            {
              "en": "gamma",
              "zh": ""
            },
            {
              "en": "beta",
              "zh": ""
            },
            {
              "en": "alpha",
              "zh": ""
            },
            {
              "en": "infrared",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5A-1",
          "qid": "5A-q15"
        },
        {
          "title": "",
          "q": {
            "en": "Compared with alpha particles, beta particles are",
            "zh": ""
          },
          "options": [
            {
              "en": "less penetrating and less ionising",
              "zh": ""
            },
            {
              "en": "more penetrating and more ionising",
              "zh": ""
            },
            {
              "en": "more penetrating and less ionising",
              "zh": ""
            },
            {
              "en": "less penetrating and more ionising",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5A-1",
          "qid": "5A-q16"
        },
        {
          "title": "",
          "q": {
            "en": "If only the background count rate doubles while the measured (gross) count rate stays the same, the corrected count rate",
            "zh": ""
          },
          "options": [
            {
              "en": "increases",
              "zh": ""
            },
            {
              "en": "decreases",
              "zh": ""
            },
            {
              "en": "is unchanged",
              "zh": ""
            },
            {
              "en": "becomes zero always",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5A-1",
          "qid": "5A-q17"
        },
        {
          "title": "",
          "q": {
            "en": "How does a Geiger-Müller tube detect radiation?",
            "zh": ""
          },
          "options": [
            {
              "en": "The radiation heats the gas in the tube, and the measured temperature rise is counted as pulses.",
              "zh": ""
            },
            {
              "en": "Radiation ionises the gas; ions and electrons move to the electrodes, producing a current pulse.",
              "zh": ""
            },
            {
              "en": "The radiation is absorbed by the tube wall and turned directly into a flash of light.",
              "zh": ""
            },
            {
              "en": "The radiation makes the tube magnetic, and each change in magnetism is counted as an event.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5A-1",
          "qid": "5A-q18"
        },
        {
          "title": "",
          "q": {
            "en": "The count rate of a source is measured with and without the source present. This corrects for",
            "zh": ""
          },
          "options": [
            {
              "en": "dead time of the counter",
              "zh": ""
            },
            {
              "en": "background radiation",
              "zh": ""
            },
            {
              "en": "absorption by the counter",
              "zh": ""
            },
            {
              "en": "the mass of the source",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5A-1",
          "qid": "5A-q19"
        },
        {
          "title": "",
          "q": {
            "en": "Gamma radiation is used in medicine mainly because it",
            "zh": ""
          },
          "options": [
            {
              "en": "is highly ionising",
              "zh": ""
            },
            {
              "en": "has a large mass, so it can push through tissue",
              "zh": ""
            },
            {
              "en": "can penetrate tissue",
              "zh": ""
            },
            {
              "en": "carries a charge, so it is attracted through the body",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5A-1",
          "qid": "5A-q20"
        }
      ]
    },
    {
      "id": "5B",
      "file": "img/scientists/5B_becquerel.webp",
      "zone": "5",
      "chineseName": "貝克勒爾",
      "englishName": "Henri Becquerel",
      "standNameZh": "放射衰變",
      "standNameEn": "Radioactive Decay",
      "formula": "A = A_0 e^{-kt}",
      "life": "1852 – 1908",
      "bio": {
        "zh": "『放射衰變』—— 貝克勒爾意外發現鈾能讓底片感光，揭開了放射性的序幕。他的替身\\(N = N_0 e^{-\\lambda t}\\)使不穩定原子核自發釋放輻射，衰變不可逆轉。",
        "en": "『Radioactive Decay』— Becquerel’s uranium burned through photographic plates in the dark. His Stand A=A₀e^{−kt} unleashes irreversible decay, radiation escaping unstoppable."
      },
      "concepts": [
        {
          "name": {
            "zh": "天然放射性",
            "en": "Natural Radioactivity"
          },
          "desc": {
            "zh": "不穩定原子核自發釋放輻射。貝克勒爾在無意間打開了原子核的大門。",
            "en": "Unstable atomic nuclei spontaneously emit radiation. Becquerel accidentally opened the door to the atomic nucleus."
          }
        },
        {
          "name": {
            "zh": "指數衰變",
            "en": "Exponential Decay"
          },
          "desc": {
            "zh": "放射性衰變遵循\\(N = N_0 \\cdot e^{-\\lambda t}\\)，剩餘原子數隨時間指數減少。這是不可逆轉的倒數計時。",
            "en": "Radioactive decay follows \\(N = N_0 \\cdot e^{-\\lambda t}\\). Remaining atoms decrease exponentially over time. An irreversible countdown."
          }
        },
        {
          "name": {
            "zh": "半衰期",
            "en": "Half-Life"
          },
          "desc": {
            "zh": "一半原子核衰變所需的時間。從秒到數十億年——每種同位素都有自己的生命節奏。",
            "en": "The time for half of radioactive atoms to decay. From seconds to billions of years — each isotope has its own rhythm of death."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "Why is the half-life of a radioactive isotope not changed by heating or cooling the sample?",
            "zh": ""
          },
          "options": [
            {
              "en": "Decay happens in the nucleus, and the nucleus is not affected by temperature or chemical conditions.",
              "zh": ""
            },
            {
              "en": "Heating increases the half-life, but cooling decreases it by the same amount, so the net change is zero.",
              "zh": ""
            },
            {
              "en": "The half-life depends on temperature, but the change is far too small to measure in the lab.",
              "zh": ""
            },
            {
              "en": "The half-life looks unchanged only because heating stops all decay until the sample cools.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5B-1",
          "qid": "5B-q1"
        },
        {
          "title": "",
          "q": {
            "en": "The half-life of a radioactive isotope is the time taken for",
            "zh": ""
          },
          "options": [
            {
              "en": "the temperature to fall by half, rather than the number of nuclei",
              "zh": ""
            },
            {
              "en": "half of the radioactive nuclei to decay",
              "zh": ""
            },
            {
              "en": "the sample to disappear completely",
              "zh": ""
            },
            {
              "en": "the mass to double, rather than for half the nuclei to decay",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5B-1",
          "qid": "5B-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Radioactive decay is described as a",
            "zh": ""
          },
          "options": [
            {
              "en": "chemical reaction",
              "zh": ""
            },
            {
              "en": "reversible process",
              "zh": ""
            },
            {
              "en": "random and spontaneous process",
              "zh": ""
            },
            {
              "en": "predictable process for each nucleus",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5B-1",
          "qid": "5B-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the atomic number of a nucleus decrease by 2 when it emits an alpha particle?",
            "zh": ""
          },
          "options": [
            {
              "en": "An alpha particle contains 2 electrons, so the nucleus loses 2 electrons.",
              "zh": ""
            },
            {
              "en": "An alpha particle is a helium nucleus, which contains 2 protons, so the nucleus loses 2 protons.",
              "zh": ""
            },
            {
              "en": "An alpha particle contains 4 protons, but 2 stay in the nucleus.",
              "zh": ""
            },
            {
              "en": "The atomic number decreases because the nucleus loses 2 neutrons.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5B-1",
          "qid": "5B-q4"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the atomic number of a nucleus increase by 1 when it emits a beta particle?",
            "zh": ""
          },
          "options": [
            {
              "en": "In beta decay a proton changes into a neutron and an electron, lowering atomic number.",
              "zh": ""
            },
            {
              "en": "In beta decay the nucleus captures an extra proton from outside the atom.",
              "zh": ""
            },
            {
              "en": "In beta decay a neutron in the nucleus changes into a proton and an electron, and the electron is emitted.",
              "zh": ""
            },
            {
              "en": "In beta decay the nucleus loses one proton, so the atomic number falls by 1.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5B-1",
          "qid": "5B-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Why can we not say exactly when a particular radioactive nucleus will decay?",
            "zh": ""
          },
          "options": [
            {
              "en": "Decay is random, which would mean the half-life of a large sample could never be measured.",
              "zh": ""
            },
            {
              "en": "A nucleus decays only when it is heated, and that heating cannot be predicted in advance.",
              "zh": ""
            },
            {
              "en": "The moment of decay depends on the age of the nucleus, and that age is never known.",
              "zh": ""
            },
            {
              "en": "Each nucleus has a fixed chance of decaying in a given time, but which one decays when is unpredictable.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5B-1",
          "qid": "5B-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a large sample of a radioactive isotope have a well-defined half-life even though decay is random?",
            "zh": ""
          },
          "options": [
            {
              "en": "With very many nuclei, the fraction decaying in a given time is predictable even though each decay is random.",
              "zh": ""
            },
            {
              "en": "In a large sample radioactive decay stops being random and becomes a fully deterministic process.",
              "zh": ""
            },
            {
              "en": "In a large sample every nucleus decays at the same moment once the half-life is reached.",
              "zh": ""
            },
            {
              "en": "The half-life is a well-defined quantity only for very small samples with few nuclei.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5B-1",
          "qid": "5B-q7"
        },
        {
          "title": "",
          "q": {
            "en": "A radioactive source is used as a tracer in medicine. Why should it have a short half-life?",
            "zh": ""
          },
          "options": [
            {
              "en": "A short half-life means the radiation is less ionising.",
              "zh": ""
            },
            {
              "en": "Its activity falls quickly, so the patient is exposed to radiation for a shorter time.",
              "zh": ""
            },
            {
              "en": "A short half-life means the source gives out no radiation at first.",
              "zh": ""
            },
            {
              "en": "A short half-life makes the radiation penetrate less.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5B-1",
          "qid": "5B-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a radioactive sample never become completely safe after a few half-lives?",
            "zh": ""
          },
          "options": [
            {
              "en": "After a few half-lives the activity starts to increase again.",
              "zh": ""
            },
            {
              "en": "After a few half-lives all the nuclei decay at once.",
              "zh": ""
            },
            {
              "en": "Each half-life halves the number of undecayed nuclei, so the activity gets smaller but does not become exactly zero.",
              "zh": ""
            },
            {
              "en": "The sample stays radioactive because its half-life increases with time.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5B-1",
          "qid": "5B-q9"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the activity of a radioactive sample decrease with time?",
            "zh": ""
          },
          "options": [
            {
              "en": "Each nucleus decays more slowly as it gets older.",
              "zh": ""
            },
            {
              "en": "The half-life of the sample increases with time.",
              "zh": ""
            },
            {
              "en": "The detector becomes less sensitive with time.",
              "zh": ""
            },
            {
              "en": "As nuclei decay, fewer undecayed nuclei remain, so fewer nuclei decay each second.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5B-1",
          "qid": "5B-q10"
        },
        {
          "title": "",
          "q": {
            "en": "Why is a radioactive source with a long half-life suitable for measuring the thickness of paper in a factory?",
            "zh": ""
          },
          "options": [
            {
              "en": "Its activity stays nearly constant over long times, so reading changes track thickness, not source decay.",
              "zh": ""
            },
            {
              "en": "A long half-life means the radiation is stopped by paper, so it is ideal for thickness gauging.",
              "zh": ""
            },
            {
              "en": "A long half-life means the source emits alpha particles only, which are best for paper thickness.",
              "zh": ""
            },
            {
              "en": "A long half-life means the source does not emit radiation, so it is safe to use in a factory.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5B-1",
          "qid": "5B-q11"
        },
        {
          "title": "",
          "q": {
            "en": "A larger sample of the same radioactive isotope has a half-life that is",
            "zh": ""
          },
          "options": [
            {
              "en": "the same",
              "zh": ""
            },
            {
              "en": "shorter",
              "zh": ""
            },
            {
              "en": "infinite",
              "zh": ""
            },
            {
              "en": "longer",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5B-1",
          "qid": "5B-q12"
        },
        {
          "title": "",
          "q": {
            "en": "The number of undecayed nuclei in a source halves every",
            "zh": ""
          },
          "options": [
            {
              "en": "double half-life",
              "zh": ""
            },
            {
              "en": "second",
              "zh": ""
            },
            {
              "en": "minute",
              "zh": ""
            },
            {
              "en": "half-life",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5B-1",
          "qid": "5B-q13"
        },
        {
          "title": "",
          "q": {
            "en": "Radioactive decay is spontaneous, which means it",
            "zh": ""
          },
          "options": [
            {
              "en": "is not affected by external conditions",
              "zh": ""
            },
            {
              "en": "depends on pressure on the sample",
              "zh": ""
            },
            {
              "en": "can be speeded up by heating",
              "zh": ""
            },
            {
              "en": "stops in the dark, so light is needed",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5B-1",
          "qid": "5B-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the decay curve of a radioactive sample a curve that falls steeply at first and then more slowly?",
            "zh": ""
          },
          "options": [
            {
              "en": "The half-life of the sample becomes longer as time passes, so the curve falls more slowly later.",
              "zh": ""
            },
            {
              "en": "The number of decays each second is proportional to the number of undecayed nuclei, which falls.",
              "zh": ""
            },
            {
              "en": "The nuclei decay faster when there are fewer of them left, which flattens the later part of the curve.",
              "zh": ""
            },
            {
              "en": "The detector records fewer counts later only because the detector itself gets tired.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5B-1",
          "qid": "5B-q15"
        },
        {
          "title": "",
          "q": {
            "en": "Why must radioactive waste with a long half-life be stored safely for a very long time?",
            "zh": ""
          },
          "options": [
            {
              "en": "Its activity increases with time, so the waste becomes more dangerous the longer it is stored away.",
              "zh": ""
            },
            {
              "en": "Its half-life becomes shorter in storage, so it must be watched as the rate of decay rises.",
              "zh": ""
            },
            {
              "en": "Its activity decreases very slowly, so it remains radioactive and dangerous for a very long time.",
              "zh": ""
            },
            {
              "en": "It must be stored because it slowly becomes chemically poisonous even when not radioactive.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5B-1",
          "qid": "5B-q16"
        },
        {
          "title": "",
          "q": {
            "en": "Why can gamma radiation be used to sterilise medical equipment?",
            "zh": ""
          },
          "options": [
            {
              "en": "Gamma radiation heats the equipment until the bacteria burn, so sterilisation is by high temperature.",
              "zh": ""
            },
            {
              "en": "Gamma radiation is stopped by paper, so it stays on the surface and kills only surface bacteria.",
              "zh": ""
            },
            {
              "en": "Gamma radiation makes the equipment itself radioactive, and that radioactivity then kills the bacteria.",
              "zh": ""
            },
            {
              "en": "Gamma is penetrating and ionising enough to kill bacteria through packaging without opening it.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5B-1",
          "qid": "5B-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Which quantities are unchanged when a radioactive nucleus emits a gamma ray?",
            "zh": ""
          },
          "options": [
            {
              "en": "the atomic number, mass number and charge",
              "zh": ""
            },
            {
              "en": "only the mass number stays unchanged",
              "zh": ""
            },
            {
              "en": "only the atomic number stays unchanged",
              "zh": ""
            },
            {
              "en": "the energy of the nucleus is unchanged",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5B-1",
          "qid": "5B-q18"
        },
        {
          "title": "",
          "q": {
            "en": "Why is alpha radiation more dangerous inside the body than outside it?",
            "zh": ""
          },
          "options": [
            {
              "en": "Alpha particles are strongly ionising; inside they damage cells directly, while outside skin stops them.",
              "zh": ""
            },
            {
              "en": "Alpha particles become much more penetrating once they are inside the body than they are in air.",
              "zh": ""
            },
            {
              "en": "Alpha particles are dangerous outside the body because they pass through skin easily and reach the organs.",
              "zh": ""
            },
            {
              "en": "Alpha particles are dangerous inside the body mainly because they carry no electric charge.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5B-1",
          "qid": "5B-q19"
        },
        {
          "title": "",
          "q": {
            "en": "A radioactive source should be handled with tongs mainly to",
            "zh": ""
          },
          "options": [
            {
              "en": "avoid heating the source and starting decay",
              "zh": ""
            },
            {
              "en": "keep it dry so it stays less radioactive",
              "zh": ""
            },
            {
              "en": "prevent it becoming magnetic",
              "zh": ""
            },
            {
              "en": "reduce exposure to ionising radiation",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5B-1",
          "qid": "5B-q20"
        }
      ]
    },
    {
      "id": "5C",
      "file": "img/scientists/5C_einstein.webp",
      "zone": "5",
      "chineseName": "愛因斯坦",
      "englishName": "Albert Einstein",
      "standNameZh": "質能轉換",
      "standNameEn": "Mass-Energy Conversion",
      "formula": "E = \\Delta m c^2",
      "life": "1879 – 1955",
      "bio": {
        "zh": "『質能轉換』—— 愛因斯坦以最簡潔的公式揭示了質量與能量的統一。他的替身\\(E = \\Delta mc^2\\)能將微小質量化為毀滅性的巨大能量，改寫了物質世界的法則。",
        "en": "『Mass-Energy Conversion』— Einstein’s simplest equation rewrote reality. His Stand \\(E = \\Delta mc^2\\) turns a whisper of mass into a scream of energy, unmaking matter itself."
      },
      "concepts": [
        {
          "name": {
            "zh": "質能等價",
            "en": "Mass-Energy Equivalence"
          },
          "desc": {
            "zh": "質量與能量是同一存在的兩種面貌，\\(E = \\Delta mc^2\\)。微小的質量蘊藏毀滅性的巨大能量。",
            "en": "Mass and energy are two faces of the same existence: \\(E = \\Delta mc^2\\). Tiny mass holds devastating energy."
          }
        },
        {
          "name": {
            "zh": "狹義相對論",
            "en": "Special Relativity"
          },
          "desc": {
            "zh": "基於相對性原理與光速不變，推導出時間膨張與長度收縮。\\(E = mc^2\\)是它的最強派生技。",
            "en": "Based on the relativity principle and constant light speed, deriving time dilation and length contraction. \\(E = mc^2\\) is its ultimate technique."
          }
        },
        {
          "name": {
            "zh": "核能",
            "en": "Nuclear Energy"
          },
          "desc": {
            "zh": "原子核分裂或融合時釋放的能量。質能等價原理讓核反應成為最強的能量武器。",
            "en": "Energy released when atomic nuclei split or fuse. Mass-energy equivalence makes nuclear reactions the ultimate energy weapon."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "Why is energy released in a nuclear reaction when the total mass decreases?",
            "zh": ""
          },
          "options": [
            {
              "en": "The lost mass is turned into extra neutrons with no energy.",
              "zh": ""
            },
            {
              "en": "Mass and energy are equivalent, so a loss of mass appears as released energy.",
              "zh": ""
            },
            {
              "en": "The lost mass is turned into electric charge.",
              "zh": ""
            },
            {
              "en": "Energy is released only when the total mass increases.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5C-1",
          "qid": "5C-q1"
        },
        {
          "title": "",
          "q": {
            "en": "In nuclear fission",
            "zh": ""
          },
          "options": [
            {
              "en": "an electron is emitted",
              "zh": ""
            },
            {
              "en": "a photon is absorbed",
              "zh": ""
            },
            {
              "en": "light nuclei combine",
              "zh": ""
            },
            {
              "en": "a heavy nucleus splits",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5C-1",
          "qid": "5C-q2"
        },
        {
          "title": "",
          "q": {
            "en": "In nuclear fusion",
            "zh": ""
          },
          "options": [
            {
              "en": "a heavy nucleus splits",
              "zh": ""
            },
            {
              "en": "an alpha particle is emitted",
              "zh": ""
            },
            {
              "en": "a neutron decays",
              "zh": ""
            },
            {
              "en": "light nuclei combine",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5C-1",
          "qid": "5C-q3"
        },
        {
          "title": "",
          "q": {
            "en": "The energy released in a nuclear reaction comes from",
            "zh": ""
          },
          "options": [
            {
              "en": "a gain in total mass, rather than a loss of mass",
              "zh": ""
            },
            {
              "en": "the temperature rise only",
              "zh": ""
            },
            {
              "en": "a loss of mass (mass defect)",
              "zh": ""
            },
            {
              "en": "the electric charge of the nuclei, rather than the mass defect",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5C-1",
          "qid": "5C-q4"
        },
        {
          "title": "",
          "q": {
            "en": "Which particle released in fission can trigger further fission events in a chain reaction?",
            "zh": ""
          },
          "options": [
            {
              "en": "neutrons",
              "zh": ""
            },
            {
              "en": "beta particles",
              "zh": ""
            },
            {
              "en": "gamma rays",
              "zh": ""
            },
            {
              "en": "alpha particles",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5C-1",
          "qid": "5C-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Why must the temperature be extremely high for fusion to occur?",
            "zh": ""
          },
          "options": [
            {
              "en": "The nuclei must be heated until they lose their positive charge and can then approach freely.",
              "zh": ""
            },
            {
              "en": "High temperature is needed so that the nuclei split into separate protons before fusion starts.",
              "zh": ""
            },
            {
              "en": "Both nuclei are positive and repel; they must move very fast to get close enough to fuse.",
              "zh": ""
            },
            {
              "en": "High temperature is needed because fusion reactions can occur only inside solid materials.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5C-1",
          "qid": "5C-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a moderator slow down neutrons in a nuclear reactor?",
            "zh": ""
          },
          "options": [
            {
              "en": "Slow neutrons are less likely to cause fission, so the reaction is safer.",
              "zh": ""
            },
            {
              "en": "The moderator slows neutrons so that they can be absorbed by the coolant.",
              "zh": ""
            },
            {
              "en": "Slow neutrons have more energy, so they cause more fission.",
              "zh": ""
            },
            {
              "en": "Slow neutrons are more likely to be absorbed by uranium-235 nuclei and cause fission.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5C-1",
          "qid": "5C-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Why is energy released in fission and fusion, in terms of binding energy?",
            "zh": ""
          },
          "options": [
            {
              "en": "Products have higher binding energy per nucleon, so nuclei are more tightly bound and energy is released.",
              "zh": ""
            },
            {
              "en": "Products have lower binding energy per nucleon than the originals, and that decrease is released as energy.",
              "zh": ""
            },
            {
              "en": "Energy is released because the binding energy of the product nuclei falls exactly to zero.",
              "zh": ""
            },
            {
              "en": "Energy is released because the nucleons gain rest mass during fission or fusion.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5C-1",
          "qid": "5C-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Why must there be a minimum amount of fissile material, called the critical mass, for a chain reaction to be sustained?",
            "zh": ""
          },
          "options": [
            {
              "en": "If the amount is too small, the neutrons move too slowly to cause fission.",
              "zh": ""
            },
            {
              "en": "If the amount is too small, too many neutrons escape from the surface before causing fission.",
              "zh": ""
            },
            {
              "en": "If the amount is too small, the nuclei stop being radioactive.",
              "zh": ""
            },
            {
              "en": "The critical mass is needed because small amounts of fuel absorb no neutrons at all.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5C-1",
          "qid": "5C-q9"
        },
        {
          "title": "",
          "q": {
            "en": "The binding energy of a nucleus is the energy needed to",
            "zh": ""
          },
          "options": [
            {
              "en": "raise its temperature until the nucleus melts",
              "zh": ""
            },
            {
              "en": "separate it completely into its individual nucleons",
              "zh": ""
            },
            {
              "en": "excite all of its orbital electrons to higher levels",
              "zh": ""
            },
            {
              "en": "add an extra neutron to the nucleus",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5C-1",
          "qid": "5C-q10"
        },
        {
          "title": "",
          "q": {
            "en": "In a chain reaction, each fission releases neutrons that",
            "zh": ""
          },
          "options": [
            {
              "en": "are absorbed by electrons",
              "zh": ""
            },
            {
              "en": "cause further fission events",
              "zh": ""
            },
            {
              "en": "reduce the energy released",
              "zh": ""
            },
            {
              "en": "stop further fission, so the reaction dies out after one split",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5C-1",
          "qid": "5C-q11"
        },
        {
          "title": "",
          "q": {
            "en": "Energy is released in fission because the total mass of the products is",
            "zh": ""
          },
          "options": [
            {
              "en": "less than the original",
              "zh": ""
            },
            {
              "en": "greater than the original",
              "zh": ""
            },
            {
              "en": "the same as the original",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5C-1",
          "qid": "5C-q12"
        },
        {
          "title": "",
          "q": {
            "en": "The role of a moderator in a nuclear reactor is to",
            "zh": ""
          },
          "options": [
            {
              "en": "increase the neutron speed",
              "zh": ""
            },
            {
              "en": "absorb neutrons completely",
              "zh": ""
            },
            {
              "en": "reflect the neutrons out",
              "zh": ""
            },
            {
              "en": "slow down the neutrons",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5C-1",
          "qid": "5C-q13"
        },
        {
          "title": "",
          "q": {
            "en": "Control rods in a nuclear reactor are used to",
            "zh": ""
          },
          "options": [
            {
              "en": "produce fresh neutrons for the chain reaction",
              "zh": ""
            },
            {
              "en": "cool the core without affecting the reaction",
              "zh": ""
            },
            {
              "en": "absorb neutrons and control the reaction rate",
              "zh": ""
            },
            {
              "en": "speed up the chain reaction in the core",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5C-1",
          "qid": "5C-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Fusion releases energy when light nuclei combine because the products have",
            "zh": ""
          },
          "options": [
            {
              "en": "more protons",
              "zh": ""
            },
            {
              "en": "more charge",
              "zh": ""
            },
            {
              "en": "less mass than the reactants",
              "zh": ""
            },
            {
              "en": "more mass than the reactants",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5C-1",
          "qid": "5C-q15"
        },
        {
          "title": "",
          "q": {
            "en": "The main advantage of nuclear power over burning fossil fuels is that nuclear power",
            "zh": ""
          },
          "options": [
            {
              "en": "Nuclear power is completely safe compared with burning fossil fuels.",
              "zh": ""
            },
            {
              "en": "produces no greenhouse gases during operation",
              "zh": ""
            },
            {
              "en": "Nuclear power uses a fuel that is renewable on human timescales.",
              "zh": ""
            },
            {
              "en": "Nuclear power produces no radioactive waste at all.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5C-1",
          "qid": "5C-q16"
        },
        {
          "title": "",
          "q": {
            "en": "Why are control rods made of a material that absorbs neutrons?",
            "zh": ""
          },
          "options": [
            {
              "en": "Absorbing neutrons produces still more neutrons, which speeds up the chain reaction.",
              "zh": ""
            },
            {
              "en": "Control rods absorb neutrons mainly to make the nuclear fuel hotter and more reactive.",
              "zh": ""
            },
            {
              "en": "Absorbing neutrons cuts the number available for fission, so the reaction rate can be controlled.",
              "zh": ""
            },
            {
              "en": "Control rods absorb neutrons so that the moderator can then slow those neutrons down.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5C-1",
          "qid": "5C-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following is a product of the fission of a heavy nucleus?",
            "zh": ""
          },
          "options": [
            {
              "en": "two lighter nuclei and neutrons",
              "zh": ""
            },
            {
              "en": "two heavier nuclei than the original",
              "zh": ""
            },
            {
              "en": "only electrons from the nucleus",
              "zh": ""
            },
            {
              "en": "only gamma rays from the nucleus",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5C-1",
          "qid": "5C-q18"
        },
        {
          "title": "",
          "q": {
            "en": "In a nuclear power station, the energy released in fission is finally used to",
            "zh": ""
          },
          "options": [
            {
              "en": "produce light directly from the fission",
              "zh": ""
            },
            {
              "en": "charge batteries inside the power station",
              "zh": ""
            },
            {
              "en": "produce steam that drives turbines",
              "zh": ""
            },
            {
              "en": "heat only the walls of the reactor",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5C-1",
          "qid": "5C-q19"
        },
        {
          "title": "",
          "q": {
            "en": "The binding energy of a nucleus is the energy released when",
            "zh": ""
          },
          "options": [
            {
              "en": "the nucleus is heated",
              "zh": ""
            },
            {
              "en": "the nucleus splits into atoms",
              "zh": ""
            },
            {
              "en": "an electron is removed from the atom",
              "zh": ""
            },
            {
              "en": "its nucleons combine to form the nucleus",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5C-1",
          "qid": "5C-q20"
        }
      ]
    },
    {
      "id": "E2A",
      "file": "img/scientists/E2A_einstein.webp",
      "zone": "E2",
      "chineseName": "愛因斯坦",
      "englishName": "Albert Einstein",
      "standNameZh": "光電效應",
      "standNameEn": "Photoelectric Effect",
      "formula": "\\frac{1}{2} m v_{\\max}^2 = hf - \\phi",
      "life": "1879 – 1955",
      "stats": {
        "power": 90,
        "speed": 55,
        "range": 85,
        "intel": 100
      },
      "bio": {
        "zh": "『光電效應』—— 愛因斯坦以光子理論證明光既是波也是粒子。他的替身\\(E = hf\\)讓高頻光子從金屬中擊打出電子，光的量子本質在他手中化作攻擊。",
        "en": "『Photoelectric Effect』— Einstein saw light as particles of pure energy. His Stand \\(E = hf\\) strikes metal with photons, kicking electrons free — the quantum blade."
      },
      "concepts": [
        {
          "name": {
            "zh": "光電效應",
            "en": "Photoelectric Effect"
          },
          "desc": {
            "zh": "高頻光照射金屬表面擊打出電子。愛因斯坦以光子理論完勝解釋，為量子力學打下根基。",
            "en": "High-frequency light strikes metal and ejects electrons. Einstein's photon theory explained it perfectly, laying quantum mechanics' foundation."
          }
        },
        {
          "name": {
            "zh": "光子",
            "en": "Photons"
          },
          "desc": {
            "zh": "光的能量量子\\(E = hf\\)，既是波也是粒子。光子概念揭示了自然界最深刻的二象性。",
            "en": "Light energy quanta \\(E = hf\\), both wave and particle. The photon concept revealed nature's deepest duality."
          }
        },
        {
          "name": {
            "zh": "光的量子本質",
            "en": "Quantum Nature of Light"
          },
          "desc": {
            "zh": "光同時具有波動性與粒子性。光電效應展示粒子性，干涉展示波動性，二者並存。",
            "en": "Light has both wave and particle properties. The photoelectric effect shows its particle nature; interference shows its wave nature — both coexist."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "The photoelectric effect provides evidence that light behaves as",
            "zh": ""
          },
          "options": [
            {
              "en": "a mechanical wave that needs a medium",
              "zh": ""
            },
            {
              "en": "a continuous wave only, not particles",
              "zh": ""
            },
            {
              "en": "a longitudinal wave, like sound",
              "zh": ""
            },
            {
              "en": "a stream of particles (photons)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2A-1",
          "qid": "E2A-q1"
        },
        {
          "title": "",
          "q": {
            "en": "The work function of a metal is the minimum energy needed to",
            "zh": ""
          },
          "options": [
            {
              "en": "break a covalent bond within the metal",
              "zh": ""
            },
            {
              "en": "release an electron from the metal surface",
              "zh": ""
            },
            {
              "en": "excite an atom to a higher energy level",
              "zh": ""
            },
            {
              "en": "raise the temperature until the metal melts",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2A-1",
          "qid": "E2A-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Increasing only the intensity of radiation whose frequency is below a metal's threshold frequency",
            "zh": ""
          },
          "options": [
            {
              "en": "causes photoelectrons to be emitted with higher kinetic energy",
              "zh": ""
            },
            {
              "en": "does not produce photoelectrons",
              "zh": ""
            },
            {
              "en": "lowers the work function of the metal",
              "zh": ""
            },
            {
              "en": "increases the threshold frequency of the metal",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2A-1",
          "qid": "E2A-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Photoelectrons are emitted from a metal surface",
            "zh": ""
          },
          "options": [
            {
              "en": "after a long delay while energy builds up",
              "zh": ""
            },
            {
              "en": "only in darkness",
              "zh": ""
            },
            {
              "en": "almost instantaneously",
              "zh": ""
            },
            {
              "en": "only when heated",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2A-1",
          "qid": "E2A-q4"
        },
        {
          "title": "",
          "q": {
            "en": "The energy of a photon of frequency \\(f\\) is",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(h f^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{f}{h}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{h}{f}\\)",
              "zh": ""
            },
            {
              "en": "\\(h f\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2A-1",
          "qid": "E2A-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a metal with a larger work function have a higher threshold frequency for the photoelectric effect?",
            "zh": ""
          },
          "options": [
            {
              "en": "A larger work function means each electron needs more energy to escape, so the photons must have a higher frequency to supply that energy.",
              "zh": ""
            },
            {
              "en": "A larger work function means electrons need less energy to escape, so a lower frequency is enough.",
              "zh": ""
            },
            {
              "en": "The threshold frequency depends only on the intensity of the light, not on the work function.",
              "zh": ""
            },
            {
              "en": "A larger work function lowers the threshold frequency because Planck's constant decreases.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2A-1",
          "qid": "E2A-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the maximum kinetic energy of a photoelectron equal to the photon energy minus the work function?",
            "zh": ""
          },
          "options": [
            {
              "en": "The work function is added to the photon energy to give the photoelectron its kinetic energy.",
              "zh": ""
            },
            {
              "en": "Part of the photon energy frees the electron; only the leftover appears as kinetic energy.",
              "zh": ""
            },
            {
              "en": "The whole photon energy becomes kinetic energy, and the work function can be ignored.",
              "zh": ""
            },
            {
              "en": "The work function itself is the kinetic energy, and the photon energy is not involved.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2A-1",
          "qid": "E2A-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a photon of higher frequency carry more energy?",
            "zh": ""
          },
          "options": [
            {
              "en": "Higher-frequency photons travel faster, so they have more energy.",
              "zh": ""
            },
            {
              "en": "Higher frequency means more photons arrive each second, so each photon has more energy.",
              "zh": ""
            },
            {
              "en": "Photon energy is proportional to frequency (E = hf), so raising the frequency raises the energy of each photon.",
              "zh": ""
            },
            {
              "en": "Photon energy depends only on intensity, not on frequency.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2A-1",
          "qid": "E2A-q8"
        },
        {
          "title": "",
          "q": {
            "en": "In the photoelectric effect, why can increasing the light intensity not increase the maximum kinetic energy of the photoelectrons?",
            "zh": ""
          },
          "options": [
            {
              "en": "Higher intensity gives each photon more energy, so the maximum kinetic energy of photoelectrons must rise.",
              "zh": ""
            },
            {
              "en": "Higher intensity lowers the work function of the metal, so more kinetic energy is left for each electron.",
              "zh": ""
            },
            {
              "en": "Higher intensity raises the threshold frequency, which forces the photoelectron kinetic energy to increase.",
              "zh": ""
            },
            {
              "en": "Higher intensity means more photons per second, but each still has energy hf, so leftover KE is unchanged.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2A-1",
          "qid": "E2A-q9"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a photon of shorter wavelength have greater momentum?",
            "zh": ""
          },
          "options": [
            {
              "en": "Photon momentum is p = h/λ, so a shorter wavelength means a larger momentum.",
              "zh": ""
            },
            {
              "en": "Shorter wavelength means smaller momentum, because momentum is proportional to wavelength.",
              "zh": ""
            },
            {
              "en": "Photon momentum depends only on intensity, not on wavelength.",
              "zh": ""
            },
            {
              "en": "Photons have zero momentum because they have no rest mass.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2A-1",
          "qid": "E2A-q10"
        },
        {
          "title": "",
          "q": {
            "en": "If the frequency of the incident light is below the threshold frequency of a metal",
            "zh": ""
          },
          "options": [
            {
              "en": "no photoelectrons are emitted regardless of intensity",
              "zh": ""
            },
            {
              "en": "the work function decreases",
              "zh": ""
            },
            {
              "en": "more electrons are emitted",
              "zh": ""
            },
            {
              "en": "electrons are emitted with higher kinetic energy even below the threshold frequency",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2A-1",
          "qid": "E2A-q11"
        },
        {
          "title": "",
          "q": {
            "en": "Increasing the intensity of light (of frequency above threshold) increases the",
            "zh": ""
          },
          "options": [
            {
              "en": "maximum kinetic energy of the electrons",
              "zh": ""
            },
            {
              "en": "number of photoelectrons emitted per second",
              "zh": ""
            },
            {
              "en": "work function of the metal, although the work function is a property of the metal",
              "zh": ""
            },
            {
              "en": "threshold frequency, although that frequency depends on the metal",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2A-1",
          "qid": "E2A-q12"
        },
        {
          "title": "",
          "q": {
            "en": "Increasing the frequency of light (above threshold) increases the",
            "zh": ""
          },
          "options": [
            {
              "en": "wavelength of the light, which also increases",
              "zh": ""
            },
            {
              "en": "maximum kinetic energy of the photoelectrons",
              "zh": ""
            },
            {
              "en": "number of photoelectrons emitted each second",
              "zh": ""
            },
            {
              "en": "work function of the metal being illuminated",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2A-1",
          "qid": "E2A-q13"
        },
        {
          "title": "",
          "q": {
            "en": "The threshold frequency is the minimum frequency needed to",
            "zh": ""
          },
          "options": [
            {
              "en": "break the metal lattice apart",
              "zh": ""
            },
            {
              "en": "ionise the metal atoms in the bulk",
              "zh": ""
            },
            {
              "en": "emit photoelectrons from the metal",
              "zh": ""
            },
            {
              "en": "heat the metal to a fixed temperature",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2A-1",
          "qid": "E2A-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Photoelectrons are emitted almost instantaneously because",
            "zh": ""
          },
          "options": [
            {
              "en": "light travels fast to the metal surface",
              "zh": ""
            },
            {
              "en": "electrons are already free in the metal",
              "zh": ""
            },
            {
              "en": "one photon is absorbed by one electron",
              "zh": ""
            },
            {
              "en": "the metal is heated quickly by the light",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2A-1",
          "qid": "E2A-q15"
        },
        {
          "title": "",
          "q": {
            "en": "Why must the frequency of the incident light be above the threshold frequency before photoelectrons can be emitted?",
            "zh": ""
          },
          "options": [
            {
              "en": "Below the threshold frequency the metal reflects all light, so no energy reaches the electrons inside.",
              "zh": ""
            },
            {
              "en": "Only then does each photon have enough energy to overcome the work function and free an electron.",
              "zh": ""
            },
            {
              "en": "The threshold frequency is needed to heat the metal until electrons boil off.",
              "zh": ""
            },
            {
              "en": "Below the threshold frequency the intensity is always zero, so no electrons can leave.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2A-1",
          "qid": "E2A-q16"
        },
        {
          "title": "",
          "q": {
            "en": "The stopping potential in a photoelectric experiment is a measure of the",
            "zh": ""
          },
          "options": [
            {
              "en": "number of photoelectrons emitted each second",
              "zh": ""
            },
            {
              "en": "maximum kinetic energy of the photoelectrons",
              "zh": ""
            },
            {
              "en": "work function of the metal, in volts",
              "zh": ""
            },
            {
              "en": "intensity of the incident light",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2A-1",
          "qid": "E2A-q17"
        },
        {
          "title": "",
          "q": {
            "en": "The threshold frequency of a metal depends on the",
            "zh": ""
          },
          "options": [
            {
              "en": "intensity of the incident light",
              "zh": ""
            },
            {
              "en": "speed of the incident light",
              "zh": ""
            },
            {
              "en": "work function of the metal",
              "zh": ""
            },
            {
              "en": "angle of incidence",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2A-1",
          "qid": "E2A-q18"
        },
        {
          "title": "",
          "q": {
            "en": "Why does applying a stopping potential stop the photoelectrons from reaching the collector?",
            "zh": ""
          },
          "options": [
            {
              "en": "The stopping potential raises the work function until no electron can leave the metal surface.",
              "zh": ""
            },
            {
              "en": "The stopping potential absorbs the incoming photons before they can reach the metal.",
              "zh": ""
            },
            {
              "en": "The stopping potential does work against the electrons and removes their KE, so the fastest just fail to arrive.",
              "zh": ""
            },
            {
              "en": "The stopping potential reverses the charge of the photoelectrons, so they cannot move toward the collector plate.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2A-1",
          "qid": "E2A-q19"
        },
        {
          "title": "",
          "q": {
            "en": "Why is there no time delay between switching on light (above threshold) and the emission of photoelectrons?",
            "zh": ""
          },
          "options": [
            {
              "en": "The metal stores light energy for a long time and then releases many electrons together.",
              "zh": ""
            },
            {
              "en": "Electrons need time to heat up the surface before they can leave.",
              "zh": ""
            },
            {
              "en": "Photons must accumulate until their total energy equals the work function.",
              "zh": ""
            },
            {
              "en": "Emission happens when a single photon is absorbed by a single electron, so the electron can leave as soon as that absorption occurs.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2A-1",
          "qid": "E2A-q20"
        }
      ]
    },
    {
      "id": "E2B",
      "file": "img/scientists/E2B_bohr.webp",
      "zone": "E2",
      "chineseName": "波耳",
      "englishName": "Niels Bohr",
      "standNameZh": "量子能階",
      "standNameEn": "Quantum Energy Levels",
      "formula": "E_n = -\\frac{13.6}{n^2} \\text{ eV}",
      "life": "1885 – 1962",
      "stats": {
        "power": 70,
        "speed": 50,
        "range": 65,
        "intel": 95
      },
      "bio": {
        "zh": "『量子能階』—— 波耳以量子化軌道解釋了氫原子光譜。他的替身\\(E_n = -13.6/n^2\\ \\text{eV}\\)讓電子只能在特定能階間躍遷，吸收或發射的光子能量精確無誤。",
        "en": "『Quantum Energy Levels』— Bohr trapped electrons in quantized orbits. His Stand \\(E_n = -13.6/n^2\\ \\text{eV}\\) permits only precise transitions, each photon a perfect quantum leap."
      },
      "concepts": [
        {
          "name": {
            "zh": "波耳原子模型",
            "en": "Bohr Model"
          },
          "desc": {
            "zh": "電子在特定量子化軌道上繞核運動，不輻射能量。躍遷時吸收或發射精確能量的光子。",
            "en": "Electrons orbit in specific quantized orbits without radiating. Transitions absorb or emit photons of precise energies."
          }
        },
        {
          "name": {
            "zh": "能階",
            "en": "Energy Levels"
          },
          "desc": {
            "zh": "氫原子能階\\(E_n = -13.6/n^2\\ \\text{eV}\\)。主量子數n越大，能階間距越小，通向游離的極限。",
            "en": "Hydrogen energy levels: \\(E_n = -13.6/n^2\\ \\text{eV}\\). As principal quantum number n increases, level spacing shrinks toward the ionization limit."
          }
        },
        {
          "name": {
            "zh": "原子光譜",
            "en": "Atomic Spectra"
          },
          "desc": {
            "zh": "電子在能階間躍遷產生各元素獨有的光譜指紋。每一條譜線都是原子的簽名。",
            "en": "Electron transitions between levels produce each element's unique spectral fingerprint. Every spectral line is an atom's signature."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "According to Bohr's model, electrons can only occupy",
            "zh": ""
          },
          "options": [
            {
              "en": "certain allowed orbits (quantized levels)",
              "zh": ""
            },
            {
              "en": "random positions spread around the nucleus",
              "zh": ""
            },
            {
              "en": "any orbit at any radius they choose",
              "zh": ""
            },
            {
              "en": "the lowest orbit and no other orbit at all",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2B-1",
          "qid": "E2B-q1"
        },
        {
          "title": "",
          "q": {
            "en": "In Bohr's model a photon is emitted when an electron",
            "zh": ""
          },
          "options": [
            {
              "en": "moves from a higher to a lower energy level",
              "zh": ""
            },
            {
              "en": "jumps upward to a higher energy level and gives out a photon",
              "zh": ""
            },
            {
              "en": "stays in the same orbit without changing",
              "zh": ""
            },
            {
              "en": "is completely removed from the atom",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2B-1",
          "qid": "E2B-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Why must energy be supplied to ionise a hydrogen atom that is in its ground state?",
            "zh": ""
          },
          "options": [
            {
              "en": "In the ground state the electron is bound with negative total energy, so positive energy must be given to free it completely from the atom.",
              "zh": ""
            },
            {
              "en": "The ground-state electron already has positive energy, so ionisation releases energy instead of needing it.",
              "zh": ""
            },
            {
              "en": "Ionisation needs no energy because the electron is already free in the ground state.",
              "zh": ""
            },
            {
              "en": "Energy is needed only to move the electron to n = 2, not to remove it from the atom.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2B-1",
          "qid": "E2B-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Line emission spectra provide evidence that electrons in atoms occupy",
            "zh": ""
          },
          "options": [
            {
              "en": "only the ground state",
              "zh": ""
            },
            {
              "en": "no defined energy",
              "zh": ""
            },
            {
              "en": "a continuous range of energies rather than separate levels",
              "zh": ""
            },
            {
              "en": "discrete quantized energy levels",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2B-1",
          "qid": "E2B-q4"
        },
        {
          "title": "",
          "q": {
            "en": "In Bohr's model the ground state refers to",
            "zh": ""
          },
          "options": [
            {
              "en": "an excited state above the ground level",
              "zh": ""
            },
            {
              "en": "the ionized state of the hydrogen atom",
              "zh": ""
            },
            {
              "en": "the lowest energy level (\\(n = 1\\))",
              "zh": ""
            },
            {
              "en": "the highest energy level of the atom",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2B-1",
          "qid": "E2B-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Why does an atom emit a photon when an electron moves from a higher energy level to a lower one?",
            "zh": ""
          },
          "options": [
            {
              "en": "The electron gains energy in the jump, and a photon is absorbed.",
              "zh": ""
            },
            {
              "en": "The electron loses energy in the jump, and that energy difference is carried away as a photon.",
              "zh": ""
            },
            {
              "en": "The nucleus emits the photon while the electron stays in the same level.",
              "zh": ""
            },
            {
              "en": "A photon is emitted only when the electron leaves the atom completely.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2B-1",
          "qid": "E2B-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Why must an atom absorb a photon of exactly the right energy to excite an electron between two levels?",
            "zh": ""
          },
          "options": [
            {
              "en": "Any photon energy works, because the atom can store leftover energy as heat.",
              "zh": ""
            },
            {
              "en": "Only photons with energy larger than the ionisation energy can cause excitation.",
              "zh": ""
            },
            {
              "en": "The energy levels are discrete, so only a photon whose energy matches the gap between two levels can cause that jump.",
              "zh": ""
            },
            {
              "en": "Excitation does not involve photons; the electron jumps by itself at random.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2B-1",
          "qid": "E2B-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a larger energy gap between two levels produce a photon of higher frequency when the electron falls?",
            "zh": ""
          },
          "options": [
            {
              "en": "A larger gap means a longer wavelength and therefore a lower frequency.",
              "zh": ""
            },
            {
              "en": "Photon frequency depends only on the intensity of the light source, not on the energy gap.",
              "zh": ""
            },
            {
              "en": "A larger gap produces more photons, but each photon has the same frequency.",
              "zh": ""
            },
            {
              "en": "The photon energy equals the energy gap, and energy is proportional to frequency, so a larger gap means a higher frequency.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2B-1",
          "qid": "E2B-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Why do different elements produce different line spectra?",
            "zh": ""
          },
          "options": [
            {
              "en": "Each element has its own energy levels, so photon energies from jumps between those levels are characteristic.",
              "zh": ""
            },
            {
              "en": "All atoms share the same energy levels, so spectra differ only because of the temperature of the source itself.",
              "zh": ""
            },
            {
              "en": "Line spectra depend only on nuclear mass and have nothing to do with electron energy levels.",
              "zh": ""
            },
            {
              "en": "Different elements emit the same spectral lines, but filters in the apparatus change the colours that are seen.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2B-1",
          "qid": "E2B-q9"
        },
        {
          "title": "",
          "q": {
            "en": "Why does an absorption spectrum show dark lines at the same wavelengths as the bright lines in that element's emission spectrum?",
            "zh": ""
          },
          "options": [
            {
              "en": "Absorption lines are caused by a different set of energy levels from emission lines.",
              "zh": ""
            },
            {
              "en": "The same energy gaps are involved: atoms absorb photons that match those gaps, removing those wavelengths from a continuous background.",
              "zh": ""
            },
            {
              "en": "Dark lines appear because the atoms emit those wavelengths more strongly than the background.",
              "zh": ""
            },
            {
              "en": "Absorption and emission spectra never match; any overlap is a coincidence.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2B-1",
          "qid": "E2B-q10"
        },
        {
          "title": "",
          "q": {
            "en": "As the principal quantum number \\(n\\) increases, the energy levels in hydrogen",
            "zh": ""
          },
          "options": [
            {
              "en": "become closer together",
              "zh": ""
            },
            {
              "en": "disappear",
              "zh": ""
            },
            {
              "en": "become farther apart",
              "zh": ""
            },
            {
              "en": "stay equally spaced",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2B-1",
          "qid": "E2B-q11"
        },
        {
          "title": "",
          "q": {
            "en": "Rutherford's model of the atom could NOT explain",
            "zh": ""
          },
          "options": [
            {
              "en": "the existence of the nucleus",
              "zh": ""
            },
            {
              "en": "the positive charge of the nucleus",
              "zh": ""
            },
            {
              "en": "alpha particle deflection",
              "zh": ""
            },
            {
              "en": "the discrete line spectra of atoms",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2B-1",
          "qid": "E2B-q12"
        },
        {
          "title": "",
          "q": {
            "en": "An absorption spectrum appears as",
            "zh": ""
          },
          "options": [
            {
              "en": "bright coloured lines on a dark background",
              "zh": ""
            },
            {
              "en": "dark lines on a continuous bright background",
              "zh": ""
            },
            {
              "en": "a uniform continuous band of colours, with no lines removed",
              "zh": ""
            },
            {
              "en": "a single isolated bright line of colour",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2B-1",
          "qid": "E2B-q13"
        },
        {
          "title": "",
          "q": {
            "en": "Which source produces a line emission spectrum?",
            "zh": ""
          },
          "options": [
            {
              "en": "the photosphere of the Sun",
              "zh": ""
            },
            {
              "en": "molten iron in a furnace",
              "zh": ""
            },
            {
              "en": "a hot solid filament in a light bulb",
              "zh": ""
            },
            {
              "en": "a hot low-pressure gas discharge tube",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2B-1",
          "qid": "E2B-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Ionization differs from excitation because the electron",
            "zh": ""
          },
          "options": [
            {
              "en": "moves only up to the level \\(n = 2\\)",
              "zh": ""
            },
            {
              "en": "emits a photon and loses energy",
              "zh": ""
            },
            {
              "en": "becomes completely free from the atom",
              "zh": ""
            },
            {
              "en": "remains in the ground state throughout",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2B-1",
          "qid": "E2B-q15"
        },
        {
          "title": "",
          "q": {
            "en": "The ground state energy of a hydrogen atom is -13.6 eV. The energy needed to ionise it from the ground state is",
            "zh": ""
          },
          "options": [
            {
              "en": "-13.6 eV",
              "zh": ""
            },
            {
              "en": "13.6 eV",
              "zh": ""
            },
            {
              "en": "0 eV",
              "zh": ""
            },
            {
              "en": "27.2 eV",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2B-1",
          "qid": "E2B-q16"
        },
        {
          "title": "",
          "q": {
            "en": "When an electron in a hydrogen atom moves from n = 3 to n = 1, the atom",
            "zh": ""
          },
          "options": [
            {
              "en": "absorbs a photon",
              "zh": ""
            },
            {
              "en": "emits a photon",
              "zh": ""
            },
            {
              "en": "emits a neutron",
              "zh": ""
            },
            {
              "en": "stays unchanged",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2B-1",
          "qid": "E2B-q17"
        },
        {
          "title": "",
          "q": {
            "en": "The line spectrum of an element is produced when electrons",
            "zh": ""
          },
          "options": [
            {
              "en": "move within the nucleus",
              "zh": ""
            },
            {
              "en": "are at rest",
              "zh": ""
            },
            {
              "en": "jump between energy levels",
              "zh": ""
            },
            {
              "en": "leave the atom permanently",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2B-1",
          "qid": "E2B-q18"
        },
        {
          "title": "",
          "q": {
            "en": "Why do the energy levels of hydrogen become closer together as the principal quantum number n increases?",
            "zh": ""
          },
          "options": [
            {
              "en": "The levels become farther apart because the electron is farther from the nucleus.",
              "zh": ""
            },
            {
              "en": "The levels stay equally spaced for all values of n.",
              "zh": ""
            },
            {
              "en": "In the Bohr model the level energies approach zero from below and crowd together as n becomes large.",
              "zh": ""
            },
            {
              "en": "Higher-n levels disappear, so there are no levels to compare.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2B-1",
          "qid": "E2B-q19"
        },
        {
          "title": "",
          "q": {
            "en": "A line emission spectrum consists of",
            "zh": ""
          },
          "options": [
            {
              "en": "a continuous band of all colours",
              "zh": ""
            },
            {
              "en": "bright lines on a dark background",
              "zh": ""
            },
            {
              "en": "dark lines on a bright background",
              "zh": ""
            },
            {
              "en": "a single white line",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2B-1",
          "qid": "E2B-q20"
        }
      ]
    },
    {
      "id": "E2C",
      "file": "img/scientists/E2C_broglie.webp",
      "zone": "E2",
      "chineseName": "德布羅意",
      "englishName": "Louis de Broglie",
      "standNameZh": "波粒二象性",
      "standNameEn": "Wave-Particle Duality",
      "formula": "\\lambda = \\frac{h}{p} = \\frac{h}{mv}",
      "life": "1892 – 1987",
      "bio": {
        "zh": "『波粒二象性』—— 德布羅意以驚人洞見提出物質波假設：所有運動粒子都具有波動性。他的替身λ=h/p賦予粒子波的靈魂，使電子像光一樣干涉與繞射。",
        "en": "『Wave-Particle Duality』— De Broglie saw waves in every particle. His Stand λ=h/p gives matter a wave soul, making electrons interfere and diffract like light."
      },
      "concepts": [
        {
          "name": {
            "zh": "物質波",
            "en": "Matter Waves"
          },
          "desc": {
            "zh": "所有運動粒子都具有伴隨的波長λ=h/p。電子顯微鏡利用此原理達到遠超光學顯微鏡的解析度。",
            "en": "Every moving particle has an associated wavelength λ=h/p. Electron microscopes exploit this for resolution far beyond optical limits."
          }
        },
        {
          "name": {
            "zh": "波粒二象性",
            "en": "Wave-Particle Duality"
          },
          "desc": {
            "zh": "微觀粒子同時表現出波動性與粒子性。這是量子力學最反直覺卻最核心的本質。",
            "en": "Microscopic particles exhibit both wave and particle properties. The most counterintuitive yet central truth of quantum mechanics."
          }
        },
        {
          "name": {
            "zh": "德布羅意波長",
            "en": "De Broglie Wavelength"
          },
          "desc": {
            "zh": "λ=h/p，動量越大波長越短。宏觀物體的波長極小無法觀測，但在原子尺度此波動性主宰一切。",
            "en": "λ=h/p. Greater momentum means shorter wavelength. Macroscopic objects have undetectably tiny wavelengths, but at atomic scales wave nature rules."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "The de Broglie wavelength of a particle is given by",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\lambda = \\frac{h}{p}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\lambda = \\frac{p}{h}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\lambda = \\frac{1}{hp}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\lambda = h p\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2C-1",
          "qid": "E2C-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Why are matter-wave effects usually noticeable only for particles such as electrons, not for everyday objects?",
            "zh": ""
          },
          "options": [
            {
              "en": "Everyday objects do not move, so they have no wavelength.",
              "zh": ""
            },
            {
              "en": "Only charged particles can have a de Broglie wavelength.",
              "zh": ""
            },
            {
              "en": "Matter waves exist only inside atoms, never for free particles.",
              "zh": ""
            },
            {
              "en": "Everyday objects have much larger momentum, so their de Broglie wavelengths are far too small to observe.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2C-1",
          "qid": "E2C-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Matter waves show that particles can behave as",
            "zh": ""
          },
          "options": [
            {
              "en": "purely as particles",
              "zh": ""
            },
            {
              "en": "waves",
              "zh": ""
            },
            {
              "en": "energy only",
              "zh": ""
            },
            {
              "en": "fields only",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2C-1",
          "qid": "E2C-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Electron diffraction provides evidence for the",
            "zh": ""
          },
          "options": [
            {
              "en": "wave nature of electrons",
              "zh": ""
            },
            {
              "en": "mass of the electron",
              "zh": ""
            },
            {
              "en": "particle nature of light",
              "zh": ""
            },
            {
              "en": "charge of the electron",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2C-1",
          "qid": "E2C-q4"
        },
        {
          "title": "",
          "q": {
            "en": "As the momentum of a particle increases, its de Broglie wavelength",
            "zh": ""
          },
          "options": [
            {
              "en": "increases",
              "zh": ""
            },
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "becomes infinite",
              "zh": ""
            },
            {
              "en": "decreases",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2C-1",
          "qid": "E2C-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Why does increasing a particle's momentum shorten its de Broglie wavelength?",
            "zh": ""
          },
          "options": [
            {
              "en": "The de Broglie relation is λ = h/p, so wavelength is inversely proportional to momentum.",
              "zh": ""
            },
            {
              "en": "Wavelength is proportional to momentum, so increasing momentum lengthens the wavelength.",
              "zh": ""
            },
            {
              "en": "Momentum and wavelength are independent; wavelength depends only on mass.",
              "zh": ""
            },
            {
              "en": "Increasing momentum increases Planck's constant, which shortens the wavelength.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2C-1",
          "qid": "E2C-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Why can a fast electron resolve finer detail in an electron microscope than a slower electron?",
            "zh": ""
          },
          "options": [
            {
              "en": "A faster electron has a longer wavelength, which spreads out and resolves more detail.",
              "zh": ""
            },
            {
              "en": "A faster electron has larger momentum and therefore a shorter de Broglie wavelength, which allows finer resolution.",
              "zh": ""
            },
            {
              "en": "Resolution depends only on the electron's charge, not on its speed.",
              "zh": ""
            },
            {
              "en": "Slower electrons always resolve better because they spend more time near the specimen.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2C-1",
          "qid": "E2C-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the nanometre a useful unit when discussing nanotechnology and matter waves for electrons?",
            "zh": ""
          },
          "options": [
            {
              "en": "A nanometre is about the size of a room, so it matches everyday objects.",
              "zh": ""
            },
            {
              "en": "Nanotechnology deals only with kilometre-scale machines, so the nanometre is just a name.",
              "zh": ""
            },
            {
              "en": "Structures and electron wavelengths of interest are often on the scale of about 10⁻⁹ m, so the nanometre matches that size.",
              "zh": ""
            },
            {
              "en": "Electron wavelengths are always many metres long, so the nanometre is unrelated.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2C-1",
          "qid": "E2C-q8"
        },
        {
          "title": "",
          "q": {
            "en": "For a particle of given mass, why does greater kinetic energy mean a shorter de Broglie wavelength?",
            "zh": ""
          },
          "options": [
            {
              "en": "Greater kinetic energy means smaller momentum, so the wavelength becomes longer.",
              "zh": ""
            },
            {
              "en": "Kinetic energy does not affect momentum, so the wavelength is unchanged.",
              "zh": ""
            },
            {
              "en": "Greater kinetic energy increases Planck's constant, which lengthens the wavelength.",
              "zh": ""
            },
            {
              "en": "Greater kinetic energy means greater speed and thus greater momentum, and wavelength shortens as momentum increases.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2C-1",
          "qid": "E2C-q9"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a photon have momentum even though it has zero rest mass?",
            "zh": ""
          },
          "options": [
            {
              "en": "A photon carries energy and momentum related by p = E/c = h/λ; rest mass zero does not mean momentum zero for light.",
              "zh": ""
            },
            {
              "en": "Photons have zero momentum because they have no rest mass.",
              "zh": ""
            },
            {
              "en": "Photon momentum comes from the mass they gain when they move.",
              "zh": ""
            },
            {
              "en": "Only charged particles can have momentum; photons are uncharged so they have none.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2C-1",
          "qid": "E2C-q10"
        },
        {
          "title": "",
          "q": {
            "en": "Why does an electron diffraction pattern provide evidence that electrons behave as waves?",
            "zh": ""
          },
          "options": [
            {
              "en": "Diffraction proves electrons are purely particles with no wave properties.",
              "zh": ""
            },
            {
              "en": "Diffraction is a wave phenomenon; a pattern of fringes or rings means the electrons have a wavelength.",
              "zh": ""
            },
            {
              "en": "Diffraction patterns are caused only by the charge of the electron, not by any wavelength of the electron.",
              "zh": ""
            },
            {
              "en": "Electrons diffract because they heat the crystal, not because they behave as waves.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2C-1",
          "qid": "E2C-q11"
        },
        {
          "title": "",
          "q": {
            "en": "At the same speed, a heavier particle has a de Broglie wavelength that is",
            "zh": ""
          },
          "options": [
            {
              "en": "the same",
              "zh": ""
            },
            {
              "en": "infinite",
              "zh": ""
            },
            {
              "en": "longer",
              "zh": ""
            },
            {
              "en": "shorter",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2C-1",
          "qid": "E2C-q12"
        },
        {
          "title": "",
          "q": {
            "en": "An electron microscope can resolve very small details because high-speed electrons have a",
            "zh": ""
          },
          "options": [
            {
              "en": "large charge, rather than a short wavelength",
              "zh": ""
            },
            {
              "en": "short de Broglie wavelength",
              "zh": ""
            },
            {
              "en": "long de Broglie wavelength",
              "zh": ""
            },
            {
              "en": "large mass, which would make the wavelength longer, not shorter",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2C-1",
          "qid": "E2C-q13"
        },
        {
          "title": "",
          "q": {
            "en": "In the de Broglie relation, why is momentum used rather than speed alone?",
            "zh": ""
          },
          "options": [
            {
              "en": "Wavelength depends only on speed, so mass never matters.",
              "zh": ""
            },
            {
              "en": "Momentum is used only because it is easier to measure than speed.",
              "zh": ""
            },
            {
              "en": "Wavelength depends on momentum p = mv; two particles with the same speed but different mass have different wavelengths.",
              "zh": ""
            },
            {
              "en": "The de Broglie wavelength depends on kinetic energy alone, never on momentum.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2C-1",
          "qid": "E2C-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a photon of blue light have greater momentum than a photon of red light?",
            "zh": ""
          },
          "options": [
            {
              "en": "Blue light travels faster than red light, so its photons have more momentum.",
              "zh": ""
            },
            {
              "en": "Blue photons have greater rest mass than red photons.",
              "zh": ""
            },
            {
              "en": "Red light has a shorter wavelength, so red photons have greater momentum.",
              "zh": ""
            },
            {
              "en": "Blue light has a shorter wavelength than red light, and photon momentum is inversely proportional to wavelength.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2C-1",
          "qid": "E2C-q15"
        },
        {
          "title": "",
          "q": {
            "en": "An electron and a proton have the same speed. Compared with the electron, the proton's de Broglie wavelength is",
            "zh": ""
          },
          "options": [
            {
              "en": "shorter",
              "zh": ""
            },
            {
              "en": "longer",
              "zh": ""
            },
            {
              "en": "the same",
              "zh": ""
            },
            {
              "en": "infinite",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2C-1",
          "qid": "E2C-q16"
        },
        {
          "title": "",
          "q": {
            "en": "Matter waves are significant only for",
            "zh": ""
          },
          "options": [
            {
              "en": "large moving objects such as cars",
              "zh": ""
            },
            {
              "en": "charged particles that are at rest and have no momentum",
              "zh": ""
            },
            {
              "en": "stationary objects of any size",
              "zh": ""
            },
            {
              "en": "very small particles such as electrons",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2C-1",
          "qid": "E2C-q17"
        },
        {
          "title": "",
          "q": {
            "en": "At the same speed, why does a proton have a shorter de Broglie wavelength than an electron?",
            "zh": ""
          },
          "options": [
            {
              "en": "The proton has greater mass, so at the same speed it has greater momentum and therefore a shorter wavelength.",
              "zh": ""
            },
            {
              "en": "The proton has greater mass, so its wavelength is longer.",
              "zh": ""
            },
            {
              "en": "Mass does not affect de Broglie wavelength; only charge does.",
              "zh": ""
            },
            {
              "en": "The electron always has the shorter wavelength because it is negatively charged.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2C-1",
          "qid": "E2C-q18"
        },
        {
          "title": "",
          "q": {
            "en": "Why can nanotechnology properties differ from those of the same material in bulk form?",
            "zh": ""
          },
          "options": [
            {
              "en": "Nanometre pieces always have exactly the same properties as large pieces of the same material.",
              "zh": ""
            },
            {
              "en": "At nanometre scales a large fraction of atoms are at surfaces, and quantum effects can matter, so behaviour can change.",
              "zh": ""
            },
            {
              "en": "Nanotechnology changes the chemical identity of the element itself.",
              "zh": ""
            },
            {
              "en": "Properties change only because nanometre objects travel at the speed of light.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2C-1",
          "qid": "E2C-q19"
        },
        {
          "title": "",
          "q": {
            "en": "Nanotechnology deals with structures of size about",
            "zh": ""
          },
          "options": [
            {
              "en": "1 nm to 100 nm",
              "zh": ""
            },
            {
              "en": "1 mm to 1 cm",
              "zh": ""
            },
            {
              "en": "1 m to 10 m",
              "zh": ""
            },
            {
              "en": "1 μm to 1 mm",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2C-1",
          "qid": "E2C-q20"
        }
      ]
    },
    {
      "id": "E1A",
      "file": "img/scientists/E1A_kepler.webp",
      "zone": "E1",
      "chineseName": "開普勒",
      "englishName": "Johannes Kepler",
      "standNameZh": "天體運動",
      "standNameEn": "Celestial Motion",
      "formula": "T^2 \\propto r^3",
      "life": "1571 – 1630",
      "bio": {
        "zh": "『天體運動』—— 開普勒以第谷的精密觀測數據破解了行星運動的奧秘。他的替身\\(T^2 \\propto r^3\\)使天體遵循橢圓軌道繞日運行，週期與距離的關係精準如宇宙時鐘。",
        "en": "『Celestial Motion』— Kepler cracked the code of planetary motion with Tycho's data. His Stand \\(T^2 \\propto r^3\\) binds planets to elliptical orbits, ticking with cosmic precision."
      },
      "concepts": [
        {
          "name": {
            "zh": "克卜勒行星三定律",
            "en": "Kepler's Three Laws"
          },
          "desc": {
            "zh": "第一定律：行星沿橢圓軌道運行，太陽位於焦點。第二定律：相等時間掃過相等面積。第三定律：\\(T^2 \\propto r^3\\)，週期平方與半長軸立方成正比。",
            "en": "First Law: Planets orbit in ellipses with the Sun at one focus. Second Law: Equal areas in equal times. Third Law: \\(T^2 \\propto r^3\\)."
          }
        },
        {
          "name": {
            "zh": "萬有引力與軌道",
            "en": "Gravity and Orbits"
          },
          "desc": {
            "zh": "行星軌道的動力學根源來自萬有引力。衛星繞地球、地球繞太陽，皆遵守這相同的宇宙鐵律。",
            "en": "Orbital dynamics spring from universal gravitation. Satellites around Earth, Earth around the Sun — all obey the same cosmic law."
          }
        },
        {
          "name": {
            "zh": "同步衛星",
            "en": "Geostationary Satellites"
          },
          "desc": {
            "zh": "在地球赤道上方特定高度運行的衛星，週期24小時，與地球自轉同步，固定在同一經度上空。",
            "en": "A satellite orbiting above the Equator with a 24-hour period, matching Earth's rotation."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "Kepler's first law states that the planets move in",
            "zh": ""
          },
          "options": [
            {
              "en": "straight lines",
              "zh": ""
            },
            {
              "en": "spirals",
              "zh": ""
            },
            {
              "en": "ellipses with the Sun at one focus",
              "zh": ""
            },
            {
              "en": "perfect circles",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1A-1",
          "qid": "E1A-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Kepler's second law states that a line from the Sun to a planet sweeps out equal",
            "zh": ""
          },
          "options": [
            {
              "en": "speeds in equal times",
              "zh": ""
            },
            {
              "en": "angles in equal times",
              "zh": ""
            },
            {
              "en": "areas in equal times",
              "zh": ""
            },
            {
              "en": "distances in equal times",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1A-1",
          "qid": "E1A-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Kepler's third law states that the square of the orbital period is proportional to",
            "zh": ""
          },
          "options": [
            {
              "en": "the cube of the orbital radius",
              "zh": ""
            },
            {
              "en": "the orbital radius",
              "zh": ""
            },
            {
              "en": "the square of the orbital radius",
              "zh": ""
            },
            {
              "en": "the inverse of the orbital radius",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1A-1",
          "qid": "E1A-q3"
        },
        {
          "title": "",
          "q": {
            "en": "A geostationary satellite has an orbital period of about",
            "zh": ""
          },
          "options": [
            {
              "en": "24 hours",
              "zh": ""
            },
            {
              "en": "12 hours",
              "zh": ""
            },
            {
              "en": "1 hour",
              "zh": ""
            },
            {
              "en": "365 days",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1A-1",
          "qid": "E1A-q4"
        },
        {
          "title": "",
          "q": {
            "en": "In a circular orbit, the gravitational force on a satellite acts as its",
            "zh": ""
          },
          "options": [
            {
              "en": "centrifugal force",
              "zh": ""
            },
            {
              "en": "contact force",
              "zh": ""
            },
            {
              "en": "normal force",
              "zh": ""
            },
            {
              "en": "centripetal force",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1A-1",
          "qid": "E1A-q5"
        },
        {
          "title": "",
          "q": {
            "en": "A planet orbits at radius \\(4 \\times 10^{11}\\) m with period \\(2 \\times 10^{7}\\) s. Which expression gives \\(T^{2}/r^{3}\\)?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\((2 \\times 10^{7})^{2} \\times (4 \\times 10^{11})^{3}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{(2 \\times 10^{7})^{3}}{(4 \\times 10^{11})^{2}}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{2 \\times 10^{7}}{4 \\times 10^{11}}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{(2 \\times 10^{7})^{2}}{(4 \\times 10^{11})^{3}}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1A-1",
          "qid": "E1A-q6"
        },
        {
          "title": "",
          "q": {
            "en": "A satellite orbits in a circle of radius \\(7 \\times 10^{6}\\) m at a speed of 7500 m/s. Which expression gives its period in s?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{1}{2\\pi \\times 7 \\times 10^{6} \\times 7500}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{2\\pi \\times 7 \\times 10^{6}}{7500}\\)",
              "zh": ""
            },
            {
              "en": "\\(2\\pi \\times 7 \\times 10^{6} \\times 7500\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{7500}{2\\pi \\times 7 \\times 10^{6}}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1A-1",
          "qid": "E1A-q7"
        },
        {
          "title": "",
          "q": {
            "en": "One planet's orbital radius is 4 times that of another. Which expression gives the ratio of their orbital periods \\(T_2/T_1\\)?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\sqrt{4}\\)",
              "zh": ""
            },
            {
              "en": "\\(4\\)",
              "zh": ""
            },
            {
              "en": "\\(\\sqrt{4^{3}}\\)",
              "zh": ""
            },
            {
              "en": "\\(4^{3}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1A-1",
          "qid": "E1A-q8"
        },
        {
          "title": "",
          "q": {
            "en": "A satellite orbits at 7500 m/s in a circle of radius \\(7 \\times 10^{6}\\) m. Which expression gives its centripetal acceleration in m s⁻²?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{7500}{7 \\times 10^{6}}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{7 \\times 10^{6}}{7500^{2}}\\)",
              "zh": ""
            },
            {
              "en": "\\(7500^{2} \\times 7 \\times 10^{6}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{7500^{2}}{7 \\times 10^{6}}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1A-1",
          "qid": "E1A-q9"
        },
        {
          "title": "",
          "q": {
            "en": "A geostationary satellite has a period of 24 h. Which expression gives its angular velocity in rad per hour?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{1}{24}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{24}{2\\pi}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{2\\pi}{24}\\)",
              "zh": ""
            },
            {
              "en": "\\(2\\pi \\times 24\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1A-1",
          "qid": "E1A-q10"
        },
        {
          "title": "",
          "q": {
            "en": "If a planet's orbital radius becomes 4 times larger, its period becomes about",
            "zh": ""
          },
          "options": [
            {
              "en": "4 times",
              "zh": ""
            },
            {
              "en": "16 times",
              "zh": ""
            },
            {
              "en": "2 times",
              "zh": ""
            },
            {
              "en": "8 times",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1A-1",
          "qid": "E1A-q11"
        },
        {
          "title": "",
          "q": {
            "en": "A planet moves fastest in its orbit when it is",
            "zh": ""
          },
          "options": [
            {
              "en": "closest to the Sun",
              "zh": ""
            },
            {
              "en": "farthest from the Sun",
              "zh": ""
            },
            {
              "en": "always the same speed",
              "zh": ""
            },
            {
              "en": "at its average distance",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1A-1",
          "qid": "E1A-q12"
        },
        {
          "title": "",
          "q": {
            "en": "As the orbital radius of a satellite increases, its orbital speed",
            "zh": ""
          },
          "options": [
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "decreases",
              "zh": ""
            },
            {
              "en": "increases",
              "zh": ""
            },
            {
              "en": "becomes zero",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1A-1",
          "qid": "E1A-q13"
        },
        {
          "title": "",
          "q": {
            "en": "A geostationary satellite appears fixed above one point on the Earth because its period equals the Earth's",
            "zh": ""
          },
          "options": [
            {
              "en": "rotation period",
              "zh": ""
            },
            {
              "en": "distance from the Sun",
              "zh": ""
            },
            {
              "en": "radius",
              "zh": ""
            },
            {
              "en": "orbital period",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1A-1",
          "qid": "E1A-q14"
        },
        {
          "title": "",
          "q": {
            "en": "A satellite in a circular orbit has its mass doubled. Its orbital period",
            "zh": ""
          },
          "options": [
            {
              "en": "halves",
              "zh": ""
            },
            {
              "en": "doubles",
              "zh": ""
            },
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "becomes four times",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1A-1",
          "qid": "E1A-q15"
        },
        {
          "title": "",
          "q": {
            "en": "A planet orbits the Sun. The gravitational force on the planet is directed",
            "zh": ""
          },
          "options": [
            {
              "en": "along the planet's velocity",
              "zh": ""
            },
            {
              "en": "towards the Sun",
              "zh": ""
            },
            {
              "en": "away from the Sun",
              "zh": ""
            },
            {
              "en": "tangential to the orbit",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1A-1",
          "qid": "E1A-q16"
        },
        {
          "title": "",
          "q": {
            "en": "The centripetal acceleration of a satellite in a circular orbit is directed",
            "zh": ""
          },
          "options": [
            {
              "en": "along its velocity",
              "zh": ""
            },
            {
              "en": "away from the Earth",
              "zh": ""
            },
            {
              "en": "tangential to the orbit",
              "zh": ""
            },
            {
              "en": "towards the Earth",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1A-1",
          "qid": "E1A-q17"
        },
        {
          "title": "",
          "q": {
            "en": "A satellite's orbital radius is r and its period is T. The value of T²/r³ is the same for",
            "zh": ""
          },
          "options": [
            {
              "en": "only that satellite",
              "zh": ""
            },
            {
              "en": "all satellites orbiting the same planet",
              "zh": ""
            },
            {
              "en": "all satellites in the Solar System",
              "zh": ""
            },
            {
              "en": "satellites of different planets",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1A-1",
          "qid": "E1A-q18"
        },
        {
          "title": "",
          "q": {
            "en": "An astronaut in orbit feels weightless mainly because",
            "zh": ""
          },
          "options": [
            {
              "en": "there is no gravity in space",
              "zh": ""
            },
            {
              "en": "the astronaut and spacecraft are both in free fall",
              "zh": ""
            },
            {
              "en": "the spacesuit cancels gravity",
              "zh": ""
            },
            {
              "en": "the spacecraft is beyond the Earth's gravity",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1A-1",
          "qid": "E1A-q19"
        },
        {
          "title": "",
          "q": {
            "en": "If a satellite's orbital radius becomes nine times larger, its period becomes",
            "zh": ""
          },
          "options": [
            {
              "en": "27 times larger",
              "zh": ""
            },
            {
              "en": "9 times larger",
              "zh": ""
            },
            {
              "en": "3 times larger",
              "zh": ""
            },
            {
              "en": "81 times larger",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1A-1",
          "qid": "E1A-q20"
        }
      ]
    },
    {
      "id": "E1B",
      "file": "img/scientists/E1B_stefan.webp",
      "zone": "E1",
      "chineseName": "斯蒂芬",
      "englishName": "Josef Stefan",
      "standNameZh": "黑體輻射",
      "standNameEn": "Blackbody Radiation",
      "formula": "P = \\sigma A T^4",
      "life": "1835 – 1893",
      "bio": {
        "zh": "『黑體輻射』—— 斯蒂芬以實驗發現輻射功率與溫度的四次方成正比。他的替身P=σAT⁴讓恆星亮度隨溫度劇烈攀升，是宇宙中最華麗的能量釋放。",
        "en": "『Blackbody Radiation』— Stefan saw that hot bodies glow with the fourth power of temperature. His Stand P=σAT⁴ makes stars blaze with temperature's fury."
      },
      "concepts": [
        {
          "name": {
            "zh": "史蒂芬-波茲曼定律",
            "en": "Stefan-Boltzmann Law"
          },
          "desc": {
            "zh": "黑體輻射總功率與表面溫度的四次方成正比：P=σAT⁴。溫度微升即引發輻射暴增。",
            "en": "Total radiated power is proportional to T⁴: P=σAT⁴. A small temperature rise causes an explosive increase in radiation."
          }
        },
        {
          "name": {
            "zh": "視差法",
            "en": "Parallax Method"
          },
          "desc": {
            "zh": "利用地球公轉造成恆星視位置的微小變化來測量距離。d=1/p，視差角越小恆星越遠。",
            "en": "Using Earth's orbit to measure tiny shifts in a star's apparent position. d=1/p — smaller parallax means greater distance."
          }
        },
        {
          "name": {
            "zh": "星等與亮度",
            "en": "Magnitude and Brightness"
          },
          "desc": {
            "zh": "目視星等每差5等亮度差100倍。絕對星等定義為恆星在10秒差距處的亮度。",
            "en": "A difference of 5 magnitudes equals a brightness factor of exactly 100. Absolute magnitude is brightness at 10 parsecs."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "A light-year is a unit of",
            "zh": ""
          },
          "options": [
            {
              "en": "mass",
              "zh": ""
            },
            {
              "en": "distance",
              "zh": ""
            },
            {
              "en": "brightness",
              "zh": ""
            },
            {
              "en": "time",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1B-1",
          "qid": "E1B-q1"
        },
        {
          "title": "",
          "q": {
            "en": "The parsec is a unit of",
            "zh": ""
          },
          "options": [
            {
              "en": "temperature",
              "zh": ""
            },
            {
              "en": "time",
              "zh": ""
            },
            {
              "en": "distance",
              "zh": ""
            },
            {
              "en": "mass",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1B-1",
          "qid": "E1B-q2"
        },
        {
          "title": "",
          "q": {
            "en": "The luminosity of a star is its total",
            "zh": ""
          },
          "options": [
            {
              "en": "surface area of the star",
              "zh": ""
            },
            {
              "en": "apparent brightness as seen from Earth",
              "zh": ""
            },
            {
              "en": "mass of the star",
              "zh": ""
            },
            {
              "en": "power radiated into space",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1B-1",
          "qid": "E1B-q3"
        },
        {
          "title": "",
          "q": {
            "en": "The apparent brightness of a star decreases with the",
            "zh": ""
          },
          "options": [
            {
              "en": "cube of the distance",
              "zh": ""
            },
            {
              "en": "square of the distance",
              "zh": ""
            },
            {
              "en": "distance",
              "zh": ""
            },
            {
              "en": "distance only",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1B-1",
          "qid": "E1B-q4"
        },
        {
          "title": "",
          "q": {
            "en": "One parsec is approximately equal to",
            "zh": ""
          },
          "options": [
            {
              "en": "3.26 light-years",
              "zh": ""
            },
            {
              "en": "1 light-year",
              "zh": ""
            },
            {
              "en": "206 light-years",
              "zh": ""
            },
            {
              "en": "10 light-years",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1B-1",
          "qid": "E1B-q5"
        },
        {
          "title": "",
          "q": {
            "en": "A star of luminosity \\(4 \\times 10^{26}\\) W is at a distance of \\(2 \\times 10^{17}\\) m. Which expression gives its apparent brightness in W m⁻²?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{4\\pi (2 \\times 10^{17})^{2}}{4 \\times 10^{26}}\\)",
              "zh": ""
            },
            {
              "en": "\\(4 \\times 10^{26} \\times 4\\pi (2 \\times 10^{17})^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{4 \\times 10^{26}}{4\\pi (2 \\times 10^{17})}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{4 \\times 10^{26}}{4\\pi (2 \\times 10^{17})^{2}}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1B-1",
          "qid": "E1B-q6"
        },
        {
          "title": "",
          "q": {
            "en": "How far does light travel in one year? Which expression gives the distance in m? (\\(c = 3.0 \\times 10^{8}\\) m/s, 1 year = \\(3.15 \\times 10^{7}\\) s)",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{3.15 \\times 10^{7}}{3.0 \\times 10^{8}}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{3.0 \\times 10^{8} \\times 3.15 \\times 10^{7}}\\)",
              "zh": ""
            },
            {
              "en": "\\(3.0 \\times 10^{8} \\times 3.15 \\times 10^{7}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{3.0 \\times 10^{8}}{3.15 \\times 10^{7}}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1B-1",
          "qid": "E1B-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Two stars have the same luminosity but one is twice as far away. Which expression gives the ratio of the brightness of the nearer to the farther star?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(2^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(2^{3}\\)",
              "zh": ""
            },
            {
              "en": "\\(2\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{2}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1B-1",
          "qid": "E1B-q8"
        },
        {
          "title": "",
          "q": {
            "en": "A star has apparent brightness \\(2 \\times 10^{-8}\\) W m⁻² at a distance of \\(5 \\times 10^{17}\\) m. Which expression gives its luminosity in W?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{2 \\times 10^{-8}}{4\\pi (5 \\times 10^{17})^{2}}\\)",
              "zh": ""
            },
            {
              "en": "\\(4\\pi (5 \\times 10^{17})^{2} \\times 2 \\times 10^{-8}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{4\\pi (5 \\times 10^{17})^{2}}{2 \\times 10^{-8}}\\)",
              "zh": ""
            },
            {
              "en": "\\(4\\pi (5 \\times 10^{17}) \\times 2 \\times 10^{-8}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1B-1",
          "qid": "E1B-q9"
        },
        {
          "title": "",
          "q": {
            "en": "If a star is 3 times farther away, its apparent brightness is multiplied by",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{1}{3}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{3^{2}}\\)",
              "zh": ""
            },
            {
              "en": "\\(3^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(3\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1B-1",
          "qid": "E1B-q10"
        },
        {
          "title": "",
          "q": {
            "en": "If the distance to a star doubles, its apparent brightness",
            "zh": ""
          },
          "options": [
            {
              "en": "rises to four times its original value",
              "zh": ""
            },
            {
              "en": "rises to twice its original value",
              "zh": ""
            },
            {
              "en": "stays the same as its original value",
              "zh": ""
            },
            {
              "en": "falls to one quarter of its value",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1B-1",
          "qid": "E1B-q11"
        },
        {
          "title": "",
          "q": {
            "en": "The apparent brightness of a star is proportional to",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{1}{d^{2}}\\)",
              "zh": ""
            },
            {
              "en": "\\(d^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{d}\\)",
              "zh": ""
            },
            {
              "en": "\\(d\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1B-1",
          "qid": "E1B-q12"
        },
        {
          "title": "",
          "q": {
            "en": "The luminosity of a star mainly depends on its",
            "zh": ""
          },
          "options": [
            {
              "en": "distance from the Earth",
              "zh": ""
            },
            {
              "en": "apparent magnitude and distance",
              "zh": ""
            },
            {
              "en": "radius and surface temperature",
              "zh": ""
            },
            {
              "en": "strength of its magnetic field",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1B-1",
          "qid": "E1B-q13"
        },
        {
          "title": "",
          "q": {
            "en": "On the apparent magnitude scale, a smaller magnitude number means a",
            "zh": ""
          },
          "options": [
            {
              "en": "fainter star",
              "zh": ""
            },
            {
              "en": "hotter star",
              "zh": ""
            },
            {
              "en": "brighter star",
              "zh": ""
            },
            {
              "en": "larger star",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1B-1",
          "qid": "E1B-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Two stars appear equally bright, but one is more luminous. That star must be",
            "zh": ""
          },
          "options": [
            {
              "en": "much farther away from the Earth",
              "zh": ""
            },
            {
              "en": "much closer to the Earth",
              "zh": ""
            },
            {
              "en": "much smaller in physical size",
              "zh": ""
            },
            {
              "en": "much hotter at its surface",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1B-1",
          "qid": "E1B-q15"
        },
        {
          "title": "",
          "q": {
            "en": "Two stars have the same luminosity but one is three times as far away. Which expression gives the ratio of the brightness of the nearer to the farther star?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(3\\)",
              "zh": ""
            },
            {
              "en": "\\(3^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(3^{3}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{3}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1B-1",
          "qid": "E1B-q16"
        },
        {
          "title": "",
          "q": {
            "en": "Two stars have the same luminosity. The one with the lower surface temperature must have a",
            "zh": ""
          },
          "options": [
            {
              "en": "smaller radius",
              "zh": ""
            },
            {
              "en": "greater distance from Earth",
              "zh": ""
            },
            {
              "en": "larger radius",
              "zh": ""
            },
            {
              "en": "smaller mass",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1B-1",
          "qid": "E1B-q17"
        },
        {
          "title": "",
          "q": {
            "en": "The apparent magnitude of a star is a measure of its",
            "zh": ""
          },
          "options": [
            {
              "en": "radius",
              "zh": ""
            },
            {
              "en": "luminosity",
              "zh": ""
            },
            {
              "en": "distance",
              "zh": ""
            },
            {
              "en": "apparent brightness",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1B-1",
          "qid": "E1B-q18"
        },
        {
          "title": "",
          "q": {
            "en": "A star appears very bright in the night sky. This means it is",
            "zh": ""
          },
          "options": [
            {
              "en": "necessarily very luminous",
              "zh": ""
            },
            {
              "en": "necessarily very massive",
              "zh": ""
            },
            {
              "en": "necessarily very close",
              "zh": ""
            },
            {
              "en": "either very luminous or relatively close",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1B-1",
          "qid": "E1B-q19"
        },
        {
          "title": "",
          "q": {
            "en": "The distance to a nearby star can be found from its parallax angle p (in arcseconds) using d =",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{1}{p}\\)",
              "zh": ""
            },
            {
              "en": "\\(p\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{p}{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(2p\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1B-1",
          "qid": "E1B-q20"
        }
      ]
    },
    {
      "id": "E1C",
      "file": "img/scientists/E1C_doppler.webp",
      "zone": "E1",
      "chineseName": "多普勒",
      "englishName": "Christian Doppler",
      "standNameZh": "深紅位移",
      "standNameEn": "Redshift",
      "formula": "\\frac{\\Delta\\lambda}{\\lambda_0} = \\frac{v}{c}",
      "life": "1803 – 1853",
      "bio": {
        "zh": "『深紅位移』—— 多普勒發現波源移動會改變觀測頻率，遠離時紅移、靠近時藍移。他的替身\\(\\Delta\\lambda/\\lambda_0 = v/c\\)能從光譜的偏移推斷天體的運動。",
        "en": "『Redshift』— Doppler heard pitch change with motion and saw the same in starlight. His Stand \\(\\Delta\\lambda/\\lambda_0 = v/c\\) reads cosmic motion in spectral lines."
      },
      "concepts": [
        {
          "name": {
            "zh": "都卜勒效應",
            "en": "Doppler Effect"
          },
          "desc": {
            "zh": "波源與觀測者相對運動導致觀測頻率變化。遠離時波長拉長(紅移)，靠近時波長縮短(藍移)。",
            "en": "Relative motion between source and observer changes the observed frequency. Receding sources show redshift, approaching show blueshift."
          }
        },
        {
          "name": {
            "zh": "哈伯定律",
            "en": "Hubble's Law"
          },
          "desc": {
            "zh": "v=H₀d，星系退行速度與距離成正比。這是宇宙膨脹的直接證據。",
            "en": "v=H₀d — a galaxy's recession speed is proportional to its distance. Direct evidence of an expanding universe."
          }
        },
        {
          "name": {
            "zh": "宇宙微波背景輻射",
            "en": "Cosmic Microwave Background"
          },
          "desc": {
            "zh": "大爆炸遺留的熱輻射，經紅移後成為微弱的微波信號。這是宇宙嬰兒時期的化石。",
            "en": "The remnant heat from the Big Bang, redshifted into faint microwaves. A fossil from the universe's infancy."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "The Doppler effect is the change in an observed wave's",
            "zh": ""
          },
          "options": [
            {
              "en": "speed due to the medium",
              "zh": ""
            },
            {
              "en": "amplitude due to distance",
              "zh": ""
            },
            {
              "en": "frequency due to relative motion",
              "zh": ""
            },
            {
              "en": "wavelength due to the medium",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1C-1",
          "qid": "E1C-q1"
        },
        {
          "title": "",
          "q": {
            "en": "A light source moving away from an observer produces a",
            "zh": ""
          },
          "options": [
            {
              "en": "dimming only",
              "zh": ""
            },
            {
              "en": "blueshift",
              "zh": ""
            },
            {
              "en": "brightening",
              "zh": ""
            },
            {
              "en": "redshift",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1C-1",
          "qid": "E1C-q2"
        },
        {
          "title": "",
          "q": {
            "en": "The redshift of distant galaxies shows that they are",
            "zh": ""
          },
          "options": [
            {
              "en": "stationary",
              "zh": ""
            },
            {
              "en": "rotating",
              "zh": ""
            },
            {
              "en": "moving away from us",
              "zh": ""
            },
            {
              "en": "moving towards us",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1C-1",
          "qid": "E1C-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Hubble's law states that the recession velocity of a galaxy is proportional to its",
            "zh": ""
          },
          "options": [
            {
              "en": "luminosity",
              "zh": ""
            },
            {
              "en": "distance",
              "zh": ""
            },
            {
              "en": "temperature",
              "zh": ""
            },
            {
              "en": "mass",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1C-1",
          "qid": "E1C-q4"
        },
        {
          "title": "",
          "q": {
            "en": "The cosmic microwave background radiation has a temperature of approximately",
            "zh": ""
          },
          "options": [
            {
              "en": "0 K",
              "zh": ""
            },
            {
              "en": "300 K",
              "zh": ""
            },
            {
              "en": "2.7 K",
              "zh": ""
            },
            {
              "en": "5000 K",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1C-1",
          "qid": "E1C-q5"
        },
        {
          "title": "",
          "q": {
            "en": "A galaxy's spectral line shifts from 490 nm to 500 nm. Which expression gives the redshift \\(z\\)?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{500 - 490}{490}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{490}{500 - 490}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{500 - 490}{500}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{490}{500}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1C-1",
          "qid": "E1C-q6"
        },
        {
          "title": "",
          "q": {
            "en": "A galaxy recedes at \\(2.0 \\times 10^{4}\\) km/s. Which expression gives its distance in Mpc? (\\(H_0 = 70\\) km/s per Mpc)",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(2.0 \\times 10^{4} \\times 70\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{70}{2.0 \\times 10^{4}}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{2.0 \\times 10^{4}}{70}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{2.0 \\times 10^{4} \\times 70}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1C-1",
          "qid": "E1C-q7"
        },
        {
          "title": "",
          "q": {
            "en": "A galaxy has a redshift of 0.02. Which expression gives its recession velocity in m/s? (\\(c = 3.0 \\times 10^{8}\\) m/s)",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{1}{0.02 \\times 3.0 \\times 10^{8}}\\)",
              "zh": ""
            },
            {
              "en": "\\(0.02 \\times 3.0 \\times 10^{8}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{3.0 \\times 10^{8}}{0.02}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{0.02}{3.0 \\times 10^{8}}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1C-1",
          "qid": "E1C-q8"
        },
        {
          "title": "",
          "q": {
            "en": "A spectral line at 600 nm shifts to 606 nm. Which expression gives the redshift?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{606 - 600}{606}\\)",
              "zh": ""
            },
            {
              "en": "\\(606 - 600\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{600}{606}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{606 - 600}{600}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1C-1",
          "qid": "E1C-q9"
        },
        {
          "title": "",
          "q": {
            "en": "The redshift of a galaxy is defined as the",
            "zh": ""
          },
          "options": [
            {
              "en": "original wavelength divided by the change",
              "zh": ""
            },
            {
              "en": "wavelength multiplied by the speed of light",
              "zh": ""
            },
            {
              "en": "frequency divided by the wavelength",
              "zh": ""
            },
            {
              "en": "change in wavelength divided by the original wavelength",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1C-1",
          "qid": "E1C-q10"
        },
        {
          "title": "",
          "q": {
            "en": "If a galaxy is 3 times farther away, its recession speed is about",
            "zh": ""
          },
          "options": [
            {
              "en": "unchanged",
              "zh": ""
            },
            {
              "en": "3 times smaller",
              "zh": ""
            },
            {
              "en": "9 times larger",
              "zh": ""
            },
            {
              "en": "3 times larger",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1C-1",
          "qid": "E1C-q11"
        },
        {
          "title": "",
          "q": {
            "en": "The cosmic microwave background radiation is evidence that the early universe was",
            "zh": ""
          },
          "options": [
            {
              "en": "cold and empty",
              "zh": ""
            },
            {
              "en": "stationary",
              "zh": ""
            },
            {
              "en": "hot and dense",
              "zh": ""
            },
            {
              "en": "made only of stars",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1C-1",
          "qid": "E1C-q12"
        },
        {
          "title": "",
          "q": {
            "en": "Hubble's law provides evidence that the universe is",
            "zh": ""
          },
          "options": [
            {
              "en": "expanding",
              "zh": ""
            },
            {
              "en": "contracting",
              "zh": ""
            },
            {
              "en": "rotating",
              "zh": ""
            },
            {
              "en": "static",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1C-1",
          "qid": "E1C-q13"
        },
        {
          "title": "",
          "q": {
            "en": "A star moving towards an observer shows a",
            "zh": ""
          },
          "options": [
            {
              "en": "larger amplitude",
              "zh": ""
            },
            {
              "en": "blueshift",
              "zh": ""
            },
            {
              "en": "redshift",
              "zh": ""
            },
            {
              "en": "zero Doppler shift",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1C-1",
          "qid": "E1C-q14"
        },
        {
          "title": "",
          "q": {
            "en": "A galaxy has a redshift of 0.01. Which expression gives its recession velocity in m/s? (c = 3.0 × 10⁸ m/s)",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(0.01 \\times 3.0 \\times 10^{8}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{0.01}{3.0 \\times 10^{8}}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{3.0 \\times 10^{8}}{0.01}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{0.01 \\times 3.0 \\times 10^{8}}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1C-1",
          "qid": "E1C-q15"
        },
        {
          "title": "",
          "q": {
            "en": "The cosmic microwave background radiation was produced",
            "zh": ""
          },
          "options": [
            {
              "en": "by stars in the early universe",
              "zh": ""
            },
            {
              "en": "by distant galaxies today",
              "zh": ""
            },
            {
              "en": "by the Sun",
              "zh": ""
            },
            {
              "en": "shortly after the Big Bang",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1C-1",
          "qid": "E1C-q16"
        },
        {
          "title": "",
          "q": {
            "en": "The redshift z of a galaxy is defined as the fractional change in",
            "zh": ""
          },
          "options": [
            {
              "en": "speed",
              "zh": ""
            },
            {
              "en": "wavelength",
              "zh": ""
            },
            {
              "en": "amplitude",
              "zh": ""
            },
            {
              "en": "brightness",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1C-1",
          "qid": "E1C-q17"
        },
        {
          "title": "",
          "q": {
            "en": "For a fixed Hubble constant, a galaxy twice as far away recedes at",
            "zh": ""
          },
          "options": [
            {
              "en": "twice the speed",
              "zh": ""
            },
            {
              "en": "the same speed",
              "zh": ""
            },
            {
              "en": "half the speed",
              "zh": ""
            },
            {
              "en": "four times the speed",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1C-1",
          "qid": "E1C-q18"
        },
        {
          "title": "",
          "q": {
            "en": "The Big Bang model describes the origin of the universe from",
            "zh": ""
          },
          "options": [
            {
              "en": "a cold, empty void",
              "zh": ""
            },
            {
              "en": "a very hot, dense state",
              "zh": ""
            },
            {
              "en": "a giant star",
              "zh": ""
            },
            {
              "en": "a black hole",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1C-1",
          "qid": "E1C-q19"
        },
        {
          "title": "",
          "q": {
            "en": "Evidence for the expansion of the universe comes from",
            "zh": ""
          },
          "options": [
            {
              "en": "the redshift of distant galaxies",
              "zh": ""
            },
            {
              "en": "the colour of nearby stars",
              "zh": ""
            },
            {
              "en": "the orbit of the Moon",
              "zh": ""
            },
            {
              "en": "the temperature of the Sun",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1C-1",
          "qid": "E1C-q20"
        }
      ]
    },
    {
      "id": "E3A",
      "file": "img/scientists/E3A_lambert.webp",
      "zone": "E3",
      "chineseName": "朗伯",
      "englishName": "Johann Heinrich Lambert",
      "standNameZh": "光通量",
      "standNameEn": "Luminous Flux",
      "formula": "E = \\frac{\\Phi}{A}",
      "life": "1728 – 1777",
      "bio": {
        "zh": "『光通量』—— 朗伯以數學精確描述了光的亮度與照射。他的替身E=Φ/A讓照明工程有了科學基礎。",
        "en": "『Luminous Flux』— Lambert gave light a mathematical measure. His Stand E=Φ/A brings scientific precision to illumination."
      },
      "concepts": [
        {
          "name": {
            "zh": "光通量與照度",
            "en": "Luminous Flux and Illuminance"
          },
          "desc": {
            "zh": "光通量Φ(流明)是光源每秒發出的可見光能量。照度E=Φ/A(勒克斯)是單位面積上的光通量。",
            "en": "Luminous flux Φ (lumens) is visible light emitted per second. Illuminance E=Φ/A (lux) is flux per unit area."
          }
        },
        {
          "name": {
            "zh": "發光效率",
            "en": "Luminous Efficacy"
          },
          "desc": {
            "zh": "η=Φ/P，光源每消耗一瓦電力能產生多少流明。LED可達100 lm/W以上。",
            "en": "η=Φ/P — lumens per watt. LEDs exceed 100 lm/W; incandescent bulbs manage only ~15 lm/W."
          }
        },
        {
          "name": {
            "zh": "照度平方反比律",
            "en": "Inverse Square Law for Light"
          },
          "desc": {
            "zh": "點光源的照度與距離平方成反比。距離加倍照度降為四分之一。",
            "en": "Illuminance from a point source follows the inverse square law. Double distance, one-quarter illuminance."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "Why is luminous flux a useful idea when comparing lamps for lighting?",
            "zh": ""
          },
          "options": [
            {
              "en": "Luminous flux measures only the heat produced by the lamp, not the visible light output.",
              "zh": ""
            },
            {
              "en": "Luminous flux equals electrical power, so higher wattage always means more visible light.",
              "zh": ""
            },
            {
              "en": "It measures how much visible light the lamp emits, which matters for seeing, not just electrical power consumed.",
              "zh": ""
            },
            {
              "en": "Luminous flux measures the colour of the light, not how much light there is.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3A-1",
          "qid": "E3A-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Why can a surface still look dim even if a lamp emits a large luminous flux?",
            "zh": ""
          },
          "options": [
            {
              "en": "Illuminance depends only on the colour of the lamp, not on distance or area.",
              "zh": ""
            },
            {
              "en": "A large luminous flux always produces high illuminance everywhere.",
              "zh": ""
            },
            {
              "en": "Illuminance is larger when the same flux is spread over a larger area.",
              "zh": ""
            },
            {
              "en": "Illuminance depends on how that flux is spread over area; far away or over a large area the light per square metre is small.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3A-1",
          "qid": "E3A-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Efficiency of an electrical appliance equals which ratio?",
            "zh": ""
          },
          "options": [
            {
              "en": "total energy to useful energy",
              "zh": ""
            },
            {
              "en": "useful output power to total input power",
              "zh": ""
            },
            {
              "en": "input power to useful output power, the reverse ratio",
              "zh": ""
            },
            {
              "en": "power to time for the appliance",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3A-1",
          "qid": "E3A-q3"
        },
        {
          "title": "",
          "q": {
            "en": "A tungsten filament can operate at a high temperature because tungsten has a",
            "zh": ""
          },
          "options": [
            {
              "en": "very high melting point",
              "zh": ""
            },
            {
              "en": "low resistance, so it stays cool",
              "zh": ""
            },
            {
              "en": "high resistance, so it stores charge",
              "zh": ""
            },
            {
              "en": "low melting point, so it glows early",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3A-1",
          "qid": "E3A-q4"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the power rating of a lamp not by itself a measure of how bright it looks?",
            "zh": ""
          },
          "options": [
            {
              "en": "Power rating is electrical power input; brightness depends on how much of that becomes visible light.",
              "zh": ""
            },
            {
              "en": "Power rating is defined as the luminous flux, so it directly measures how bright the lamp looks.",
              "zh": ""
            },
            {
              "en": "A higher power rating always means higher luminous efficacy and therefore a brighter lamp.",
              "zh": ""
            },
            {
              "en": "Power rating measures only the colour temperature of the lamp, not its brightness.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3A-1",
          "qid": "E3A-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a lamp with higher luminous efficacy give more visible light for the same electrical power input?",
            "zh": ""
          },
          "options": [
            {
              "en": "Higher efficacy means the lamp uses more power for the same amount of light.",
              "zh": ""
            },
            {
              "en": "Luminous efficacy is luminous flux per unit input power, so a higher value means more light out for each watt in.",
              "zh": ""
            },
            {
              "en": "Efficacy measures only heat output, not light.",
              "zh": ""
            },
            {
              "en": "Efficacy is the same for every lamp that has the same power rating.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3A-1",
          "qid": "E3A-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the efficiency of a real electrical appliance always less than 100%?",
            "zh": ""
          },
          "options": [
            {
              "en": "Efficiency is always 100% for any appliance because energy is always conserved overall.",
              "zh": ""
            },
            {
              "en": "Efficiency can exceed 100% when the appliance cools the room and so appears to create energy.",
              "zh": ""
            },
            {
              "en": "Some input energy is always wasted (for example as unwanted heat), so useful output is less than input.",
              "zh": ""
            },
            {
              "en": "Efficiency is less than 100% only for lamps; heaters can convert all input into useful heat.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3A-1",
          "qid": "E3A-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Why is an LED usually more energy-efficient for lighting than a filament lamp of similar brightness?",
            "zh": ""
          },
          "options": [
            {
              "en": "An LED uses more electrical power than a filament lamp to produce the same luminous flux.",
              "zh": ""
            },
            {
              "en": "An LED is more efficient because it produces mainly infrared heat instead of visible light.",
              "zh": ""
            },
            {
              "en": "Filament lamps convert nearly all electrical energy into visible light with little heat waste from the filament.",
              "zh": ""
            },
            {
              "en": "An LED converts a larger fraction of electrical energy into visible light and wastes less as heat.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3A-1",
          "qid": "E3A-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a tungsten filament need a very high melting point to work as a lamp?",
            "zh": ""
          },
          "options": [
            {
              "en": "It must get very hot to glow brightly with visible light, so the metal must not melt at that temperature.",
              "zh": ""
            },
            {
              "en": "A high melting point makes the filament a better electrical insulator.",
              "zh": ""
            },
            {
              "en": "The filament must melt slightly to emit light.",
              "zh": ""
            },
            {
              "en": "Melting point does not matter; only the colour of the metal matters.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3A-1",
          "qid": "E3A-q9"
        },
        {
          "title": "",
          "q": {
            "en": "Why is energy use of home appliances often quoted in kilowatt-hours rather than joules?",
            "zh": ""
          },
          "options": [
            {
              "en": "A kilowatt-hour is a unit of power rather than energy, so it matches the rating on appliances.",
              "zh": ""
            },
            {
              "en": "A kilowatt-hour conveniently matches energy used when power in kW runs for a time in hours, as on bills.",
              "zh": ""
            },
            {
              "en": "Joules cannot measure electrical energy at all and are only suitable for measuring heat.",
              "zh": ""
            },
            {
              "en": "Kilowatt-hours are preferred because each kilowatt-hour is much smaller than one joule.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3A-1",
          "qid": "E3A-q10"
        },
        {
          "title": "",
          "q": {
            "en": "The luminous efficacy of a lamp is defined as the ratio of",
            "zh": ""
          },
          "options": [
            {
              "en": "power input to luminous flux",
              "zh": ""
            },
            {
              "en": "luminous flux to illuminance",
              "zh": ""
            },
            {
              "en": "luminous flux to power input",
              "zh": ""
            },
            {
              "en": "power to voltage",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3A-1",
          "qid": "E3A-q11"
        },
        {
          "title": "",
          "q": {
            "en": "The efficiency of a real appliance is always",
            "zh": ""
          },
          "options": [
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "less than 100%",
              "zh": ""
            },
            {
              "en": "greater than 100%",
              "zh": ""
            },
            {
              "en": "equal to 100%",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3A-1",
          "qid": "E3A-q12"
        },
        {
          "title": "",
          "q": {
            "en": "An LED is more efficient than a filament lamp mainly because it produces less",
            "zh": ""
          },
          "options": [
            {
              "en": "current",
              "zh": ""
            },
            {
              "en": "ultraviolet radiation",
              "zh": ""
            },
            {
              "en": "heat",
              "zh": ""
            },
            {
              "en": "light",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3A-1",
          "qid": "E3A-q13"
        },
        {
          "title": "",
          "q": {
            "en": "If two lamps give the same luminous flux but one draws twice the electrical power, why is its luminous efficacy lower?",
            "zh": ""
          },
          "options": [
            {
              "en": "Efficacy doubles when power doubles, because more power always means higher efficacy.",
              "zh": ""
            },
            {
              "en": "Efficacy depends only on luminous flux, not on power.",
              "zh": ""
            },
            {
              "en": "Efficacy is luminous flux divided by input power, so doubling the power for the same flux halves the efficacy.",
              "zh": ""
            },
            {
              "en": "Efficacy becomes four times larger because power appears squared in the definition.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3A-1",
          "qid": "E3A-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Energy-saving lamps convert a larger fraction of electrical energy into",
            "zh": ""
          },
          "options": [
            {
              "en": "light",
              "zh": ""
            },
            {
              "en": "magnetic energy",
              "zh": ""
            },
            {
              "en": "heat",
              "zh": ""
            },
            {
              "en": "sound",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3A-1",
          "qid": "E3A-q15"
        },
        {
          "title": "",
          "q": {
            "en": "The efficiency of an appliance is the ratio of",
            "zh": ""
          },
          "options": [
            {
              "en": "input power to useful output power",
              "zh": ""
            },
            {
              "en": "power to time, which is not an efficiency ratio",
              "zh": ""
            },
            {
              "en": "total energy to useful energy",
              "zh": ""
            },
            {
              "en": "useful output power to total input power",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3A-1",
          "qid": "E3A-q16"
        },
        {
          "title": "",
          "q": {
            "en": "Why does wasting less energy as heat make a lamp more efficient for lighting?",
            "zh": ""
          },
          "options": [
            {
              "en": "Heat is the useful lighting output of a lamp, so more heat means higher lighting efficiency for the lamp.",
              "zh": ""
            },
            {
              "en": "Lighting efficiency does not depend on how input energy is split between light and heat.",
              "zh": ""
            },
            {
              "en": "A lamp that produces more heat must therefore have higher luminous flux for lighting.",
              "zh": ""
            },
            {
              "en": "Lighting efficiency is the fraction of input that becomes useful light; less heat waste raises it.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3A-1",
          "qid": "E3A-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Why can a low-power LED replace a higher-power filament lamp for the same room lighting task?",
            "zh": ""
          },
          "options": [
            {
              "en": "The LED has higher luminous efficacy, so it can produce similar luminous flux while drawing less electrical power.",
              "zh": ""
            },
            {
              "en": "The LED draws more power but somehow looks brighter.",
              "zh": ""
            },
            {
              "en": "Room lighting depends only on electrical power, not on luminous flux.",
              "zh": ""
            },
            {
              "en": "Filament lamps always produce more luminous flux per watt than LEDs.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3A-1",
          "qid": "E3A-q18"
        },
        {
          "title": "",
          "q": {
            "en": "Energy-saving lamps are more efficient than filament lamps because they convert a larger fraction of the electrical energy into",
            "zh": ""
          },
          "options": [
            {
              "en": "heat",
              "zh": ""
            },
            {
              "en": "magnetic energy",
              "zh": ""
            },
            {
              "en": "sound",
              "zh": ""
            },
            {
              "en": "light",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3A-1",
          "qid": "E3A-q19"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following lighting devices is the most energy-efficient?",
            "zh": ""
          },
          "options": [
            {
              "en": "incandescent filament lamp",
              "zh": ""
            },
            {
              "en": "LED lamp",
              "zh": ""
            },
            {
              "en": "halogen lamp",
              "zh": ""
            },
            {
              "en": "fluorescent tube",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3A-1",
          "qid": "E3A-q20"
        }
      ]
    },
    {
      "id": "E3B",
      "file": "img/scientists/E3B_fourier.webp",
      "zone": "E3",
      "chineseName": "傅立葉",
      "englishName": "Jean-Baptiste Joseph Fourier",
      "standNameZh": "熱流傳導",
      "standNameEn": "Thermal Conduction",
      "formula": "\\frac{Q}{t} = \\frac{\\kappa A \\Delta T}{d}",
      "life": "1768 – 1830",
      "bio": {
        "zh": "『熱流傳導』—— 傅立葉以數學描述了熱在物質中的傳導。他的替身\\(Q/t = \\kappa A\\Delta T/d\\)使熱量沿溫度梯度流動。",
        "en": "『Thermal Conduction』— Fourier wrote the laws of heat flow. His Stand \\(Q/t = \\kappa A\\Delta T/d\\) drives heat along temperature gradients."
      },
      "concepts": [
        {
          "name": {
            "zh": "熱傳導方程",
            "en": "Heat Conduction Equation"
          },
          "desc": {
            "zh": "熱傳導速率\\(Q/t = \\kappa A\\Delta T/d\\)，與導熱係數、面積、溫差成正比，與厚度成反比。",
            "en": "Rate of heat transfer: \\(Q/t = \\kappa A\\Delta T/d\\). Proportional to conductivity, area, and ΔT; inversely proportional to thickness."
          }
        },
        {
          "name": {
            "zh": "U值與隔熱",
            "en": "U-Value and Insulation"
          },
          "desc": {
            "zh": "U值是熱傳導係數，數值越低隔熱越好。建築中用OTTV控制外殼得熱。",
            "en": "U-value measures thermal transmittance. Lower U means better insulation. OTTV controls heat gain through building envelopes."
          }
        },
        {
          "name": {
            "zh": "空調性能係數COP",
            "en": "Coefficient of Performance (COP)"
          },
          "desc": {
            "zh": "COP=冷卻能力/輸入功率，通常大於1。空調本質上搬運熱量而非產生低溫。",
            "en": "COP = cooling capacity / electrical power input, typically >1. Air conditioners primarily move heat rather than create cold."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "The coefficient of performance (COP) of a refrigerator is defined as",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{Q_c}{W^{2}}\\)",
              "zh": ""
            },
            {
              "en": "\\(Q_c W\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{W}{Q_c}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{Q_c}{W}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3B-1",
          "qid": "E3B-q1"
        },
        {
          "title": "",
          "q": {
            "en": "The rate of heat conduction through a material increases when its thermal conductivity",
            "zh": ""
          },
          "options": [
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "becomes zero",
              "zh": ""
            },
            {
              "en": "decreases",
              "zh": ""
            },
            {
              "en": "increases",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3B-1",
          "qid": "E3B-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Double glazing reduces heat loss mainly by trapping air to reduce",
            "zh": ""
          },
          "options": [
            {
              "en": "the temperature difference",
              "zh": ""
            },
            {
              "en": "evaporation",
              "zh": ""
            },
            {
              "en": "conduction and convection",
              "zh": ""
            },
            {
              "en": "radiation",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3B-1",
          "qid": "E3B-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Cavity wall insulation reduces heat loss by",
            "zh": ""
          },
          "options": [
            {
              "en": "filling the cavity to reduce convection",
              "zh": ""
            },
            {
              "en": "increasing convection in the cavity",
              "zh": ""
            },
            {
              "en": "increasing the temperature difference",
              "zh": ""
            },
            {
              "en": "making the wall thinner, so less material has to be heated",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3B-1",
          "qid": "E3B-q4"
        },
        {
          "title": "",
          "q": {
            "en": "A vacuum between two panes of glass reduces heat loss by removing",
            "zh": ""
          },
          "options": [
            {
              "en": "light",
              "zh": ""
            },
            {
              "en": "radiation only",
              "zh": ""
            },
            {
              "en": "the temperature difference",
              "zh": ""
            },
            {
              "en": "conduction and convection",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3B-1",
          "qid": "E3B-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a larger temperature difference across a wall increase the rate of heat loss through it?",
            "zh": ""
          },
          "options": [
            {
              "en": "Heat flows from cold to hot, so a larger difference reduces heat loss.",
              "zh": ""
            },
            {
              "en": "The rate of conduction is proportional to the temperature difference; a larger difference drives a faster heat flow.",
              "zh": ""
            },
            {
              "en": "Temperature difference does not affect conduction; only the wall's colour matters.",
              "zh": ""
            },
            {
              "en": "A larger temperature difference always halves the heat loss.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3B-1",
          "qid": "E3B-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Why can the coefficient of performance (COP) of a refrigerator be greater than 1?",
            "zh": ""
          },
          "options": [
            {
              "en": "COP greater than 1 would violate conservation of energy, so it is impossible.",
              "zh": ""
            },
            {
              "en": "COP is always less than 1 because refrigerators are inefficient.",
              "zh": ""
            },
            {
              "en": "COP is heat removed from the cold space divided by the work input; the heat removed can be larger than the work supplied.",
              "zh": ""
            },
            {
              "en": "COP counts heat rejected to the room as the useful output, which is always less than the work.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3B-1",
          "qid": "E3B-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a vacuum between two panes of glass reduce heat transfer so effectively?",
            "zh": ""
          },
          "options": [
            {
              "en": "A vacuum stops radiation completely but leaves conduction unchanged.",
              "zh": ""
            },
            {
              "en": "A vacuum increases convection because air molecules move faster.",
              "zh": ""
            },
            {
              "en": "A vacuum mainly stores heat in the empty space.",
              "zh": ""
            },
            {
              "en": "With almost no material present, conduction and convection across the gap are removed; only radiation remains.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3B-1",
          "qid": "E3B-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Why does filling a wall cavity with insulation foam reduce heat loss?",
            "zh": ""
          },
          "options": [
            {
              "en": "The foam traps air and blocks convection currents in the cavity, and it is a poor conductor.",
              "zh": ""
            },
            {
              "en": "The foam is a good conductor, so heat flows out faster.",
              "zh": ""
            },
            {
              "en": "The foam increases the temperature difference across the wall.",
              "zh": ""
            },
            {
              "en": "The foam works only by reflecting sound, not by affecting heat flow.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3B-1",
          "qid": "E3B-q9"
        },
        {
          "title": "",
          "q": {
            "en": "What does a smaller U-value of a building element mean for heat loss?",
            "zh": ""
          },
          "options": [
            {
              "en": "A smaller U-value means heat escapes faster through the building element.",
              "zh": ""
            },
            {
              "en": "A smaller U-value means a lower rate of heat loss per unit area for the same temperature difference.",
              "zh": ""
            },
            {
              "en": "U-value measures only the colour of the wall, not the rate of heat loss.",
              "zh": ""
            },
            {
              "en": "U-value is simply the heat capacity of the wall material alone.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3B-1",
          "qid": "E3B-q10"
        },
        {
          "title": "",
          "q": {
            "en": "Why does making an insulating layer thicker reduce the rate of heat conduction through it?",
            "zh": ""
          },
          "options": [
            {
              "en": "A thicker insulating layer always increases conduction because there is more material to carry heat.",
              "zh": ""
            },
            {
              "en": "Thickness does not appear in the conduction relation; only the area of the layer matters.",
              "zh": ""
            },
            {
              "en": "Conduction rate is inversely proportional to thickness, so a thicker layer gives smaller heat flow.",
              "zh": ""
            },
            {
              "en": "Thickening the layer doubles conduction while at the same time halving the temperature difference.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3B-1",
          "qid": "E3B-q11"
        },
        {
          "title": "",
          "q": {
            "en": "If the thickness of an insulating layer doubles (same other conditions), the rate of conduction",
            "zh": ""
          },
          "options": [
            {
              "en": "doubles",
              "zh": ""
            },
            {
              "en": "becomes four times",
              "zh": ""
            },
            {
              "en": "halves",
              "zh": ""
            },
            {
              "en": "is unchanged",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3B-1",
          "qid": "E3B-q12"
        },
        {
          "title": "",
          "q": {
            "en": "For a refrigerator, COP equals the heat removed from the cold space divided by the",
            "zh": ""
          },
          "options": [
            {
              "en": "work done on it",
              "zh": ""
            },
            {
              "en": "mass of coolant",
              "zh": ""
            },
            {
              "en": "temperature difference",
              "zh": ""
            },
            {
              "en": "heat rejected",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3B-1",
          "qid": "E3B-q13"
        },
        {
          "title": "",
          "q": {
            "en": "Double glazing reduces heat loss mainly because the trapped air",
            "zh": ""
          },
          "options": [
            {
              "en": "is a poor conductor and suppresses convection",
              "zh": ""
            },
            {
              "en": "absorbs heat from the room and stores it instead of conducting it",
              "zh": ""
            },
            {
              "en": "is a good conductor of heat across the gap",
              "zh": ""
            },
            {
              "en": "reflects radiation back into the room",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3B-1",
          "qid": "E3B-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Building insulation helps mainly to reduce the energy needed for",
            "zh": ""
          },
          "options": [
            {
              "en": "cooking",
              "zh": ""
            },
            {
              "en": "heating",
              "zh": ""
            },
            {
              "en": "ventilation fans",
              "zh": ""
            },
            {
              "en": "lighting",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3B-1",
          "qid": "E3B-q15"
        },
        {
          "title": "",
          "q": {
            "en": "The coefficient of performance (COP) of a refrigerator is the ratio of the heat extracted to the",
            "zh": ""
          },
          "options": [
            {
              "en": "work done on it",
              "zh": ""
            },
            {
              "en": "heat rejected",
              "zh": ""
            },
            {
              "en": "temperature difference",
              "zh": ""
            },
            {
              "en": "mass of coolant",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3B-1",
          "qid": "E3B-q16"
        },
        {
          "title": "",
          "q": {
            "en": "Why does double glazing reduce heat loss better than a single pane of the same total glass thickness?",
            "zh": ""
          },
          "options": [
            {
              "en": "Double glazing works only because glass is a better thermal insulator than the air gap.",
              "zh": ""
            },
            {
              "en": "Double glazing reduces heat loss mainly by stopping all thermal radiation through the panes.",
              "zh": ""
            },
            {
              "en": "Double glazing increases the temperature difference across the window, which reduces heat flow through it.",
              "zh": ""
            },
            {
              "en": "The trapped air or gas layer is a poor conductor and also suppresses convection between the panes.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3B-1",
          "qid": "E3B-q17"
        },
        {
          "title": "",
          "q": {
            "en": "For a refrigerator, why is the useful quantity in the COP the heat extracted from the cold space, not the heat rejected to the room?",
            "zh": ""
          },
          "options": [
            {
              "en": "The purpose of a refrigerator is to remove heat from the cold space; COP compares that useful cooling to the work paid for.",
              "zh": ""
            },
            {
              "en": "The useful output is the heat dumped into the kitchen, so that should appear in the COP.",
              "zh": ""
            },
            {
              "en": "COP ignores heat entirely and is only a ratio of temperatures.",
              "zh": ""
            },
            {
              "en": "Work done on the refrigerator is the useful cooling effect.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3B-1",
          "qid": "E3B-q18"
        },
        {
          "title": "",
          "q": {
            "en": "The U-value of a material is a measure of its",
            "zh": ""
          },
          "options": [
            {
              "en": "U-value is simply another name for the thermal conductivity of the material.",
              "zh": ""
            },
            {
              "en": "rate of heat loss per unit area per unit temperature difference",
              "zh": ""
            },
            {
              "en": "U-value is the heat capacity of the wall or window material.",
              "zh": ""
            },
            {
              "en": "U-value is the density of the insulating material used in the wall.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3B-1",
          "qid": "E3B-q19"
        },
        {
          "title": "",
          "q": {
            "en": "Adding loft insulation mainly reduces heat loss by reducing",
            "zh": ""
          },
          "options": [
            {
              "en": "convection",
              "zh": ""
            },
            {
              "en": "radiation",
              "zh": ""
            },
            {
              "en": "conduction",
              "zh": ""
            },
            {
              "en": "evaporation",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3B-1",
          "qid": "E3B-q20"
        }
      ]
    },
    {
      "id": "E3C",
      "file": "img/scientists/E3C_betz.webp",
      "zone": "E3",
      "chineseName": "貝茲",
      "englishName": "Albert Betz",
      "standNameZh": "風力發電",
      "standNameEn": "Wind Power",
      "formula": "P = \\frac{1}{2} \\rho A v^3",
      "life": "1885 – 1968",
      "bio": {
        "zh": "『風力發電』—— 貝茲揭示了風力發電的理論極限。他的替身P=½ρAv³使風的動能轉為電力。",
        "en": "『Wind Power』— Betz found the limit of wind energy extraction. His Stand P=½ρAv³ turns wind into power."
      },
      "concepts": [
        {
          "name": {
            "zh": "風力功率",
            "en": "Wind Power"
          },
          "desc": {
            "zh": "風力功率P=½ρAv³，與空氣密度ρ、掃掠面積A、風速v的三次方成正比。",
            "en": "Wind power P=½ρAv³ — proportional to air density, swept area, and cube of wind speed."
          }
        },
        {
          "name": {
            "zh": "貝茲極限",
            "en": "Betz Limit"
          },
          "desc": {
            "zh": "風力機理論最大效率約59.3%。若提取100%能量，風在葉片後完全靜止。",
            "en": "Theoretical max efficiency of a wind turbine is about 59.3%. Extracting 100% would stop the wind behind blades."
          }
        },
        {
          "name": {
            "zh": "再生能源",
            "en": "Renewable Energy"
          },
          "desc": {
            "zh": "太陽能(光伏效率15-25%)、風能、抽水蓄能等形式。再生能源是對抗化石燃料的永續武器。",
            "en": "Solar PV (15-25%), wind, pumped-storage hydro — renewable energy is the sustainable weapon against fossil fuels."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "The power output of a wind turbine is proportional to the wind speed raised to the power",
            "zh": ""
          },
          "options": [
            {
              "en": "3",
              "zh": ""
            },
            {
              "en": "1",
              "zh": ""
            },
            {
              "en": "2",
              "zh": ""
            },
            {
              "en": "-3",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3C-1",
          "qid": "E3C-q1"
        },
        {
          "title": "",
          "q": {
            "en": "In a hydroelectric power station, the main energy conversion is",
            "zh": ""
          },
          "options": [
            {
              "en": "Nuclear energy to thermal energy to electrical energy, as in a reactor power station.",
              "zh": ""
            },
            {
              "en": "Chemical energy to thermal energy to electrical energy, as when a fuel is burned.",
              "zh": ""
            },
            {
              "en": "gravitational potential energy to kinetic energy to electrical energy",
              "zh": ""
            },
            {
              "en": "Electrical energy stored as gravitational potential energy in raised water afterwards.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3C-1",
          "qid": "E3C-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Identify the renewable energy source from the options below.",
            "zh": ""
          },
          "options": [
            {
              "en": "oil",
              "zh": ""
            },
            {
              "en": "wind",
              "zh": ""
            },
            {
              "en": "natural gas",
              "zh": ""
            },
            {
              "en": "coal",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3C-1",
          "qid": "E3C-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Fossil fuels are described as non-renewable because they",
            "zh": ""
          },
          "options": [
            {
              "en": "are gases, and every gas is non-renewable",
              "zh": ""
            },
            {
              "en": "burn slowly and cannot be replaced in engines",
              "zh": ""
            },
            {
              "en": "produce no useful energy when they are burned",
              "zh": ""
            },
            {
              "en": "take millions of years to form",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3C-1",
          "qid": "E3C-q4"
        },
        {
          "title": "",
          "q": {
            "en": "The overall efficiency of a power station is the ratio of",
            "zh": ""
          },
          "options": [
            {
              "en": "useful electrical output to total energy input",
              "zh": ""
            },
            {
              "en": "electrical power output to the time taken",
              "zh": ""
            },
            {
              "en": "energy stored to the mass of fuel burned",
              "zh": ""
            },
            {
              "en": "total energy input to useful electrical output",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3C-1",
          "qid": "E3C-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the power available from a wind turbine rise so steeply when the wind speed increases?",
            "zh": ""
          },
          "options": [
            {
              "en": "Wind power is proportional only to wind speed, so doubling speed only doubles power.",
              "zh": ""
            },
            {
              "en": "The kinetic energy brought per second by the air depends on mass flow and on v²; together these make power proportional to v³.",
              "zh": ""
            },
            {
              "en": "Wind power depends on wind speed squared, not cubed.",
              "zh": ""
            },
            {
              "en": "Wind turbine power is independent of wind speed once the blades are turning.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3C-1",
          "qid": "E3C-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the overall efficiency of a thermal power station always less than 100%?",
            "zh": ""
          },
          "options": [
            {
              "en": "Efficiency is always 100% because energy cannot be created or destroyed.",
              "zh": ""
            },
            {
              "en": "Thermal power stations produce more electrical energy than the fuel energy input.",
              "zh": ""
            },
            {
              "en": "Not all of the fuel's energy becomes electricity; much is lost as waste heat to the surroundings.",
              "zh": ""
            },
            {
              "en": "Efficiency is less than 100% only when the fuel is wet.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3C-1",
          "qid": "E3C-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the area swept by a wind turbine's blades matter for the power it can capture?",
            "zh": ""
          },
          "options": [
            {
              "en": "Swept area does not affect power; only the colour of the blades matters.",
              "zh": ""
            },
            {
              "en": "A larger swept area always reduces power because the wind is diluted.",
              "zh": ""
            },
            {
              "en": "Power depends on blade thickness only, not on the circle the blades sweep.",
              "zh": ""
            },
            {
              "en": "A larger swept area intercepts more air each second, so more kinetic energy arrives per second.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3C-1",
          "qid": "E3C-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a solar panel receive more radiant power when the irradiance of sunlight increases?",
            "zh": ""
          },
          "options": [
            {
              "en": "Irradiance is power per unit area; for a fixed panel area, higher irradiance means higher power received.",
              "zh": ""
            },
            {
              "en": "Irradiance is unrelated to power; only the panel's colour matters.",
              "zh": ""
            },
            {
              "en": "Higher irradiance always means less power because the panel overheats and shuts off.",
              "zh": ""
            },
            {
              "en": "Power received equals irradiance divided by area.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3C-1",
          "qid": "E3C-q9"
        },
        {
          "title": "",
          "q": {
            "en": "In a hydroelectric plant, why is water stored high up useful for generating electricity?",
            "zh": ""
          },
          "options": [
            {
              "en": "High water stores chemical energy that is burned like a fuel to make electricity.",
              "zh": ""
            },
            {
              "en": "Raised water has gravitational potential energy that can become kinetic then electrical energy.",
              "zh": ""
            },
            {
              "en": "The height of the water does not matter for generation; only its temperature matters.",
              "zh": ""
            },
            {
              "en": "Hydroelectric plants convert nuclear energy stored in water molecules into electricity as the water falls.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3C-1",
          "qid": "E3C-q10"
        },
        {
          "title": "",
          "q": {
            "en": "If the wind speed doubles, the power output of a wind turbine becomes about",
            "zh": ""
          },
          "options": [
            {
              "en": "8 times",
              "zh": ""
            },
            {
              "en": "4 times",
              "zh": ""
            },
            {
              "en": "unchanged",
              "zh": ""
            },
            {
              "en": "2 times",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3C-1",
          "qid": "E3C-q11"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following is a major environmental problem caused by burning fossil fuels?",
            "zh": ""
          },
          "options": [
            {
              "en": "release of large amounts of helium",
              "zh": ""
            },
            {
              "en": "release of greenhouse gases such as carbon dioxide",
              "zh": ""
            },
            {
              "en": "production of radioactive waste",
              "zh": ""
            },
            {
              "en": "depletion of atmospheric oxygen completely by the burning",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3C-1",
          "qid": "E3C-q12"
        },
        {
          "title": "",
          "q": {
            "en": "The overall efficiency of a power station is always",
            "zh": ""
          },
          "options": [
            {
              "en": "exactly 100%",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "greater than 100%",
              "zh": ""
            },
            {
              "en": "less than 100%",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3C-1",
          "qid": "E3C-q13"
        },
        {
          "title": "",
          "q": {
            "en": "Wind power is intermittent mainly because it depends on the",
            "zh": ""
          },
          "options": [
            {
              "en": "height of the tower",
              "zh": ""
            },
            {
              "en": "efficiency of the generator",
              "zh": ""
            },
            {
              "en": "weather and wind speed",
              "zh": ""
            },
            {
              "en": "cost of the turbines",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3C-1",
          "qid": "E3C-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Which energy source produces electricity without burning fuel?",
            "zh": ""
          },
          "options": [
            {
              "en": "coal-fired power station",
              "zh": ""
            },
            {
              "en": "natural gas plant",
              "zh": ""
            },
            {
              "en": "diesel generator",
              "zh": ""
            },
            {
              "en": "hydroelectric dam",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3C-1",
          "qid": "E3C-q15"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following is a renewable energy source?",
            "zh": ""
          },
          "options": [
            {
              "en": "coal",
              "zh": ""
            },
            {
              "en": "oil",
              "zh": ""
            },
            {
              "en": "wind",
              "zh": ""
            },
            {
              "en": "natural gas",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3C-1",
          "qid": "E3C-q16"
        },
        {
          "title": "",
          "q": {
            "en": "Why are fossil fuels described as non-renewable energy sources?",
            "zh": ""
          },
          "options": [
            {
              "en": "They cannot produce any useful energy when burned.",
              "zh": ""
            },
            {
              "en": "They are gases, and all gases are non-renewable.",
              "zh": ""
            },
            {
              "en": "They take millions of years to form, so on a human timescale they cannot be replaced once used.",
              "zh": ""
            },
            {
              "en": "They renew themselves every year through rainfall.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3C-1",
          "qid": "E3C-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Why is wind power described as intermittent?",
            "zh": ""
          },
          "options": [
            {
              "en": "Wind turbines can run only during daylight hours.",
              "zh": ""
            },
            {
              "en": "Wind power is intermittent because the fuel must be delivered by trucks.",
              "zh": ""
            },
            {
              "en": "Intermittent means the turbines produce nuclear waste between bursts of power.",
              "zh": ""
            },
            {
              "en": "The wind does not blow steadily; calm periods mean little or no generation until the weather changes.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3C-1",
          "qid": "E3C-q18"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following is a renewable energy source that produces no greenhouse gases during use?",
            "zh": ""
          },
          "options": [
            {
              "en": "coal",
              "zh": ""
            },
            {
              "en": "natural gas",
              "zh": ""
            },
            {
              "en": "diesel",
              "zh": ""
            },
            {
              "en": "solar",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3C-1",
          "qid": "E3C-q19"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following is a non-renewable energy source?",
            "zh": ""
          },
          "options": [
            {
              "en": "wind",
              "zh": ""
            },
            {
              "en": "nuclear fuel",
              "zh": ""
            },
            {
              "en": "solar",
              "zh": ""
            },
            {
              "en": "hydroelectric",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3C-1",
          "qid": "E3C-q20"
        }
      ]
    },
    {
      "id": "E4A",
      "file": "img/scientists/E4A_helmholtz.webp",
      "zone": "E4",
      "chineseName": "赫爾姆霍茲",
      "englishName": "Hermann von Helmholtz",
      "standNameZh": "會聚透鏡",
      "standNameEn": "Converging Lens",
      "formula": "P = \\frac{1}{f}",
      "life": "1821 – 1894",
      "bio": {
        "zh": "『會聚透鏡』—— 赫爾姆霍茲以物理光學解構了人眼的運作。他的替身1/u+1/v=1/f精確控制透鏡成像。",
        "en": "『Converging Lens』— Helmholtz dissected the eye with physics. His Stand 1/u+1/v=1/f masters lens imaging."
      },
      "concepts": [
        {
          "name": {
            "zh": "透鏡公式與度數",
            "en": "Lens Formula and Power"
          },
          "desc": {
            "zh": "透鏡公式1/u+1/v=1/f，度數P=1/f(單位屈光度D)。近視用凹透鏡，遠視用凸透鏡。",
            "en": "Lens formula 1/u+1/v=1/f. Power P=1/f in diopters. Myopia: concave; hypermetropia: convex."
          }
        },
        {
          "name": {
            "zh": "眼睛調節",
            "en": "Accommodation"
          },
          "desc": {
            "zh": "睫狀肌改變水晶體曲率以對焦遠近物體。近點隨年齡後退，老花眼需多焦鏡片。",
            "en": "Ciliary muscles change lens curvature for focusing. Near point recedes with age; presbyopia needs multifocals."
          }
        },
        {
          "name": {
            "zh": "光纖內視鏡",
            "en": "Endoscope"
          },
          "desc": {
            "zh": "利用全內反射在光纖中傳送影像。醫療內視鏡可深入人體內部檢查。",
            "en": "Images travel via total internal reflection in optical fibers. Medical endoscopes reach inside the body without incisions."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "The power of a lens in dioptres is defined as",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(f\\)",
              "zh": ""
            },
            {
              "en": "\\(1/f\\)",
              "zh": ""
            },
            {
              "en": "\\(f^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(2f\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4A-1",
          "qid": "E4A-q1"
        },
        {
          "title": "",
          "q": {
            "en": "The unit of the power of a lens is the",
            "zh": ""
          },
          "options": [
            {
              "en": "lumen (lm)",
              "zh": ""
            },
            {
              "en": "decibel (dB)",
              "zh": ""
            },
            {
              "en": "lux (lx)",
              "zh": ""
            },
            {
              "en": "dioptre (D)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4A-1",
          "qid": "E4A-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Short-sightedness (myopia) is corrected using a",
            "zh": ""
          },
          "options": [
            {
              "en": "bifocal lens",
              "zh": ""
            },
            {
              "en": "concave (diverging) lens",
              "zh": ""
            },
            {
              "en": "convex (converging) lens",
              "zh": ""
            },
            {
              "en": "cylindrical lens",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4A-1",
          "qid": "E4A-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Long-sightedness (hypermetropia) is corrected using a",
            "zh": ""
          },
          "options": [
            {
              "en": "plane mirror",
              "zh": ""
            },
            {
              "en": "prism",
              "zh": ""
            },
            {
              "en": "convex (converging) lens",
              "zh": ""
            },
            {
              "en": "concave (diverging) lens",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4A-1",
          "qid": "E4A-q4"
        },
        {
          "title": "",
          "q": {
            "en": "The near point of a normal human eye is about",
            "zh": ""
          },
          "options": [
            {
              "en": "25 cm",
              "zh": ""
            },
            {
              "en": "2.5 m",
              "zh": ""
            },
            {
              "en": "infinity",
              "zh": ""
            },
            {
              "en": "2.5 cm",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4A-1",
          "qid": "E4A-q5"
        },
        {
          "title": "",
          "q": {
            "en": "A camera lens has focal length 50 mm. Which expression gives its power in dioptres?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{1}{0.05}\\)",
              "zh": ""
            },
            {
              "en": "\\(50\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{50}\\)",
              "zh": ""
            },
            {
              "en": "\\(0.05\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4A-1",
          "qid": "E4A-q6"
        },
        {
          "title": "",
          "q": {
            "en": "A lens has a power of 4 D. Which expression gives its focal length in metres?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(2 \\times 4\\)",
              "zh": ""
            },
            {
              "en": "\\(4\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{4}\\)",
              "zh": ""
            },
            {
              "en": "\\(4^{2}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4A-1",
          "qid": "E4A-q7"
        },
        {
          "title": "",
          "q": {
            "en": "A lens has a focal length of 0.2 m. Which expression gives its power in dioptres?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(2 \\times 0.2\\)",
              "zh": ""
            },
            {
              "en": "\\(0.2^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(0.2\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{0.2}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4A-1",
          "qid": "E4A-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Two thin lenses in contact have powers \\(P_1\\) and \\(P_2\\). Which expression gives the combined power in dioptres?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{P_1}{P_2}\\)",
              "zh": ""
            },
            {
              "en": "\\(P_1 P_2\\)",
              "zh": ""
            },
            {
              "en": "\\(P_1 + P_2\\)",
              "zh": ""
            },
            {
              "en": "\\(P_1 - P_2\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4A-1",
          "qid": "E4A-q9"
        },
        {
          "title": "",
          "q": {
            "en": "A lens has a focal length of 0.25 m. Which expression gives its power in dioptres?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(0.25\\)",
              "zh": ""
            },
            {
              "en": "\\(0.25^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{0.25}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{0.25}{1}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4A-1",
          "qid": "E4A-q10"
        },
        {
          "title": "",
          "q": {
            "en": "A diverging lens has",
            "zh": ""
          },
          "options": [
            {
              "en": "zero power",
              "zh": ""
            },
            {
              "en": "a negative focal length and negative power",
              "zh": ""
            },
            {
              "en": "a positive focal length and positive power",
              "zh": ""
            },
            {
              "en": "a positive focal length and negative power",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4A-1",
          "qid": "E4A-q11"
        },
        {
          "title": "",
          "q": {
            "en": "If the focal length of a lens is halved, its power",
            "zh": ""
          },
          "options": [
            {
              "en": "halves",
              "zh": ""
            },
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "doubles",
              "zh": ""
            },
            {
              "en": "becomes four times",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4A-1",
          "qid": "E4A-q12"
        },
        {
          "title": "",
          "q": {
            "en": "A short-sighted person has difficulty focusing on",
            "zh": ""
          },
          "options": [
            {
              "en": "small objects",
              "zh": ""
            },
            {
              "en": "near objects",
              "zh": ""
            },
            {
              "en": "objects in bright light",
              "zh": ""
            },
            {
              "en": "distant objects",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4A-1",
          "qid": "E4A-q13"
        },
        {
          "title": "",
          "q": {
            "en": "The far point of a short-sighted eye is",
            "zh": ""
          },
          "options": [
            {
              "en": "at infinity",
              "zh": ""
            },
            {
              "en": "at the retina",
              "zh": ""
            },
            {
              "en": "at the near point",
              "zh": ""
            },
            {
              "en": "closer than infinity",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4A-1",
          "qid": "E4A-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Two lenses in contact combine such that the total power is the",
            "zh": ""
          },
          "options": [
            {
              "en": "sum of the powers",
              "zh": ""
            },
            {
              "en": "product of the powers",
              "zh": ""
            },
            {
              "en": "average of the powers",
              "zh": ""
            },
            {
              "en": "difference of the powers",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4A-1",
          "qid": "E4A-q15"
        },
        {
          "title": "",
          "q": {
            "en": "A convex lens of power +2.0 D and a concave lens of power -0.5 D are in contact. Their combined power is",
            "zh": ""
          },
          "options": [
            {
              "en": "4.0 D",
              "zh": ""
            },
            {
              "en": "2.5 D",
              "zh": ""
            },
            {
              "en": "-1.0 D",
              "zh": ""
            },
            {
              "en": "1.5 D",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4A-1",
          "qid": "E4A-q16"
        },
        {
          "title": "",
          "q": {
            "en": "The far point of a normal eye is at",
            "zh": ""
          },
          "options": [
            {
              "en": "infinity",
              "zh": ""
            },
            {
              "en": "25 cm",
              "zh": ""
            },
            {
              "en": "the retina",
              "zh": ""
            },
            {
              "en": "0.5 m",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4A-1",
          "qid": "E4A-q17"
        },
        {
          "title": "",
          "q": {
            "en": "A long-sighted person has difficulty focusing on",
            "zh": ""
          },
          "options": [
            {
              "en": "near objects",
              "zh": ""
            },
            {
              "en": "distant objects",
              "zh": ""
            },
            {
              "en": "bright objects",
              "zh": ""
            },
            {
              "en": "moving objects",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4A-1",
          "qid": "E4A-q18"
        },
        {
          "title": "",
          "q": {
            "en": "A camera lens has a power of 20 D. Which expression gives its focal length in metres?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(20\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{20}\\)",
              "zh": ""
            },
            {
              "en": "\\(2 \\times 20\\)",
              "zh": ""
            },
            {
              "en": "\\(20^{2}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4A-1",
          "qid": "E4A-q19"
        },
        {
          "title": "",
          "q": {
            "en": "The dioptre, the unit of the power of a lens, is equal to",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(m\\)",
              "zh": ""
            },
            {
              "en": "\\(m^{-1}\\)",
              "zh": ""
            },
            {
              "en": "\\(m^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(N m\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4A-1",
          "qid": "E4A-q20"
        }
      ]
    },
    {
      "id": "E4B",
      "file": "img/scientists/E4B_bell.webp",
      "zone": "E4",
      "chineseName": "貝爾",
      "englishName": "Alexander Graham Bell",
      "standNameZh": "絕對分貝",
      "standNameEn": "Absolute Decibel",
      "formula": "L = 10 \\log_{10}\\left(\\frac{I}{I_0}\\right)",
      "life": "1847 – 1922",
      "bio": {
        "zh": "『絕對分貝』—— 貝爾以電話改變人類通訊，分貝(dB)以他命名。他的替身IL=10log(I/I₀)量化一切聲音。",
        "en": "『Absolute Decibel』— Bell gave voice to wires, and the decibel bears his name. His Stand measures every sound."
      },
      "concepts": [
        {
          "name": {
            "zh": "聲強與分貝",
            "en": "Sound Intensity and Decibel"
          },
          "desc": {
            "zh": "聲強級IL=10log(I/I₀) dB，I₀=10⁻¹² W/m²。每10 dB代表強度10倍。",
            "en": "Intensity level IL=10log(I/I₀) dB, I₀=10⁻¹² W/m². Every 10 dB = 10× intensity."
          }
        },
        {
          "name": {
            "zh": "dBA加權",
            "en": "A-Weighted Scale (dBA)"
          },
          "desc": {
            "zh": "人耳對中頻最敏感。dBA加權曲線模擬人耳頻率響應，用於環境噪音測量。",
            "en": "The ear is most sensitive to mid-frequencies. dBA weighting mimics this for noise measurement."
          }
        },
        {
          "name": {
            "zh": "聽力損失",
            "en": "Hearing Loss"
          },
          "desc": {
            "zh": "高頻聽力首先隨年齡退化。長期暴露85 dB以上造成永久性損傷。",
            "en": "High-frequency hearing degrades first with age. Long-term exposure above 85 dB causes permanent damage."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "Ultrasound refers to sound waves with frequency",
            "zh": ""
          },
          "options": [
            {
              "en": "between 20 Hz and 20 kHz",
              "zh": ""
            },
            {
              "en": "above 20 kHz",
              "zh": ""
            },
            {
              "en": "exactly 1 kHz",
              "zh": ""
            },
            {
              "en": "below 20 Hz",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4B-1",
          "qid": "E4B-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Infrasound refers to sound waves with frequency",
            "zh": ""
          },
          "options": [
            {
              "en": "between 20 Hz and 20 kHz",
              "zh": ""
            },
            {
              "en": "below 20 Hz",
              "zh": ""
            },
            {
              "en": "above 20 kHz",
              "zh": ""
            },
            {
              "en": "exactly 1000 Hz",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4B-1",
          "qid": "E4B-q2"
        },
        {
          "title": "",
          "q": {
            "en": "The unit of sound intensity level is the",
            "zh": ""
          },
          "options": [
            {
              "en": "watt (W)",
              "zh": ""
            },
            {
              "en": "hertz (Hz)",
              "zh": ""
            },
            {
              "en": "pascal (Pa)",
              "zh": ""
            },
            {
              "en": "decibel (dB)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4B-1",
          "qid": "E4B-q3"
        },
        {
          "title": "",
          "q": {
            "en": "The range of human hearing is about",
            "zh": ""
          },
          "options": [
            {
              "en": "200 Hz to 2 kHz",
              "zh": ""
            },
            {
              "en": "2 Hz to 2 kHz",
              "zh": ""
            },
            {
              "en": "20 Hz to 20 kHz",
              "zh": ""
            },
            {
              "en": "20 kHz to 200 kHz",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4B-1",
          "qid": "E4B-q4"
        },
        {
          "title": "",
          "q": {
            "en": "The sound intensity level \\(L\\) in decibels is defined as",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(L = 10\\frac{I}{I_0}\\)",
              "zh": ""
            },
            {
              "en": "\\(L = 10\\log_{10}\\frac{I}{I_0}\\)",
              "zh": ""
            },
            {
              "en": "\\(L = 10\\log_{10}\\frac{I_0}{I}\\)",
              "zh": ""
            },
            {
              "en": "\\(L = \\log_{10}\\frac{I}{I_0}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4B-1",
          "qid": "E4B-q5"
        },
        {
          "title": "",
          "q": {
            "en": "A sound has intensity \\(1 \\times 10^{-8}\\ \\text{W m}^{-2}\\). Which expression gives its intensity level in dB? (\\(I_0 = 1 \\times 10^{-12}\\ \\text{W m}^{-2}\\))",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(10\\log_{10}\\frac{1 \\times 10^{-8}}{1 \\times 10^{-12}}\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\log_{10}\\frac{1 \\times 10^{-12}}{1 \\times 10^{-8}}\\)",
              "zh": ""
            },
            {
              "en": "\\(10 \\times \\frac{1 \\times 10^{-8}}{1 \\times 10^{-12}}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\log_{10}\\frac{1 \\times 10^{-8}}{1 \\times 10^{-12}}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4B-1",
          "qid": "E4B-q6"
        },
        {
          "title": "",
          "q": {
            "en": "The intensity of a sound is multiplied by 10. Its sound intensity level increases by (in dB)",
            "zh": ""
          },
          "options": [
            {
              "en": "100 dB",
              "zh": ""
            },
            {
              "en": "10 dB",
              "zh": ""
            },
            {
              "en": "1 dB",
              "zh": ""
            },
            {
              "en": "2 dB",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4B-1",
          "qid": "E4B-q7"
        },
        {
          "title": "",
          "q": {
            "en": "A sound has intensity \\(1 \\times 10^{-5}\\ \\text{W m}^{-2}\\). Which expression gives its intensity level in dB? (\\(I_0 = 1 \\times 10^{-12}\\ \\text{W m}^{-2}\\))",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(10\\log_{10}\\frac{1 \\times 10^{-5}}{1 \\times 10^{-12}}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\log_{10}\\frac{1 \\times 10^{-5}}{1 \\times 10^{-12}}\\)",
              "zh": ""
            },
            {
              "en": "\\(10 \\times \\frac{1 \\times 10^{-5}}{1 \\times 10^{-12}}\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\log_{10}\\frac{1 \\times 10^{-12}}{1 \\times 10^{-5}}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4B-1",
          "qid": "E4B-q8"
        },
        {
          "title": "",
          "q": {
            "en": "The frequency ratio between two notes one octave apart is",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(2\\)",
              "zh": ""
            },
            {
              "en": "\\(100\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4B-1",
          "qid": "E4B-q9"
        },
        {
          "title": "",
          "q": {
            "en": "A sound has intensity five times the reference \\(I_0\\). Which expression gives its level in dB?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(10 \\times 5\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{5}{10}\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\log_{10}5\\)",
              "zh": ""
            },
            {
              "en": "\\(5\\log_{10}10\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4B-1",
          "qid": "E4B-q10"
        },
        {
          "title": "",
          "q": {
            "en": "Which frequencies typically deteriorate first with age-related hearing loss?",
            "zh": ""
          },
          "options": [
            {
              "en": "mid-frequency speech sounds",
              "zh": ""
            },
            {
              "en": "infrasound",
              "zh": ""
            },
            {
              "en": "high-frequency sounds (over 10000 Hz)",
              "zh": ""
            },
            {
              "en": "low-frequency sounds (under 500 Hz)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4B-1",
          "qid": "E4B-q11"
        },
        {
          "title": "",
          "q": {
            "en": "Prolonged exposure to noise above about 85 dB can cause",
            "zh": ""
          },
          "options": [
            {
              "en": "improved hearing",
              "zh": ""
            },
            {
              "en": "no effect",
              "zh": ""
            },
            {
              "en": "permanent hearing damage",
              "zh": ""
            },
            {
              "en": "temporary deafness that always recovers",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4B-1",
          "qid": "E4B-q12"
        },
        {
          "title": "",
          "q": {
            "en": "As the intensity of a sound increases, its intensity level in dB",
            "zh": ""
          },
          "options": [
            {
              "en": "stays constant",
              "zh": ""
            },
            {
              "en": "increases logarithmically",
              "zh": ""
            },
            {
              "en": "increases linearly",
              "zh": ""
            },
            {
              "en": "decreases",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4B-1",
          "qid": "E4B-q13"
        },
        {
          "title": "",
          "q": {
            "en": "The human ear is most sensitive to frequencies around",
            "zh": ""
          },
          "options": [
            {
              "en": "1–4 kHz",
              "zh": ""
            },
            {
              "en": "100 Hz",
              "zh": ""
            },
            {
              "en": "20 kHz",
              "zh": ""
            },
            {
              "en": "20 Hz",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4B-1",
          "qid": "E4B-q14"
        },
        {
          "title": "",
          "q": {
            "en": "The intensity of a sound is multiplied by 100. Its intensity level increases by",
            "zh": ""
          },
          "options": [
            {
              "en": "1 dB",
              "zh": ""
            },
            {
              "en": "2 dB",
              "zh": ""
            },
            {
              "en": "10 dB",
              "zh": ""
            },
            {
              "en": "20 dB",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4B-1",
          "qid": "E4B-q15"
        },
        {
          "title": "",
          "q": {
            "en": "Bats use ultrasound for navigation because ultrasound",
            "zh": ""
          },
          "options": [
            {
              "en": "travels faster than audible sound",
              "zh": ""
            },
            {
              "en": "has a very long wavelength",
              "zh": ""
            },
            {
              "en": "travels through a vacuum",
              "zh": ""
            },
            {
              "en": "can be reflected by small objects",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4B-1",
          "qid": "E4B-q16"
        },
        {
          "title": "",
          "q": {
            "en": "A sound of 60 dB has an intensity how many times that of a sound of 30 dB?",
            "zh": ""
          },
          "options": [
            {
              "en": "1000",
              "zh": ""
            },
            {
              "en": "30",
              "zh": ""
            },
            {
              "en": "2",
              "zh": ""
            },
            {
              "en": "100",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4B-1",
          "qid": "E4B-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Two sounds have intensities in the ratio 1 : 100. Their intensity levels differ by",
            "zh": ""
          },
          "options": [
            {
              "en": "10 dB",
              "zh": ""
            },
            {
              "en": "2 dB",
              "zh": ""
            },
            {
              "en": "100 dB",
              "zh": ""
            },
            {
              "en": "20 dB",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4B-1",
          "qid": "E4B-q18"
        },
        {
          "title": "",
          "q": {
            "en": "Two sounds differ in intensity level by 30 dB. The ratio of their intensities is",
            "zh": ""
          },
          "options": [
            {
              "en": "3",
              "zh": ""
            },
            {
              "en": "30",
              "zh": ""
            },
            {
              "en": "100",
              "zh": ""
            },
            {
              "en": "1000",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4B-1",
          "qid": "E4B-q19"
        },
        {
          "title": "",
          "q": {
            "en": "The intensity of a sound is doubled. Its intensity level increases by about",
            "zh": ""
          },
          "options": [
            {
              "en": "10 dB",
              "zh": ""
            },
            {
              "en": "6 dB",
              "zh": ""
            },
            {
              "en": "3 dB",
              "zh": ""
            },
            {
              "en": "20 dB",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4B-1",
          "qid": "E4B-q20"
        }
      ]
    },
    {
      "id": "E4C",
      "file": "img/scientists/E4C_rontgen.webp",
      "zone": "E4",
      "chineseName": "倫琴",
      "englishName": "Wilhelm Röntgen",
      "standNameZh": "穿透凝視",
      "standNameEn": "Penetrating Gaze",
      "formula": "I = I_0 e^{-\\mu x}",
      "life": "1845 – 1923",
      "bio": {
        "zh": "『穿透凝視』—— 倫琴偶然發現X射線能穿透人體組織，拍下史上第一張X光片。他的替身\\(I = I_0 e^{-\\mu x}\\)使射線穿透物質。",
        "en": "『Penetrating Gaze』— Röntgen saw through flesh by accident. His Stand \\(I = I_0 e^{-\\mu x}\\) pierces matter, revealing bones in shadow."
      },
      "concepts": [
        {
          "name": {
            "zh": "X射線成像",
            "en": "X-Ray Imaging"
          },
          "desc": {
            "zh": "X射線穿透人體時衰減率取決於組織密度。骨頭含鈣原子序高吸收最多X光。",
            "en": "X-rays are attenuated by tissue density. Bone has high Z, absorbing most X-rays, appearing white."
          }
        },
        {
          "name": {
            "zh": "半值厚度(HVT)",
            "en": "Half-Value Thickness"
          },
          "desc": {
            "zh": "使X射線強度減半所需的材料厚度。HVT=ln2/μ，鉛的HVT很小。",
            "en": "Thickness to halve X-ray intensity. HVT=ln2/μ. Lead has small HVT for radiation shielding."
          }
        },
        {
          "name": {
            "zh": "超聲波成像",
            "en": "Ultrasound Imaging"
          },
          "desc": {
            "zh": "壓電晶體發射高頻聲波，組織界面反射回聲形成影像。耦合凝膠消除空氣層。",
            "en": "Piezoelectric crystals emit high-frequency sound. Echoes reflect at tissue boundaries. Coupling gel eliminates air."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "The half-value thickness (HVL) of a material is related to its linear attenuation coefficient \\(\\mu\\) by",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(HVL = \\frac{\\mu}{\\ln 2}\\)",
              "zh": ""
            },
            {
              "en": "\\(HVL = \\mu \\ln 2\\)",
              "zh": ""
            },
            {
              "en": "\\(HVL = \\frac{1}{\\mu}\\)",
              "zh": ""
            },
            {
              "en": "\\(HVL = \\frac{\\ln 2}{\\mu}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4C-1",
          "qid": "E4C-q1"
        },
        {
          "title": "",
          "q": {
            "en": "As X-rays pass through a material, their intensity",
            "zh": ""
          },
          "options": [
            {
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "decreases",
              "zh": ""
            },
            {
              "en": "increases",
              "zh": ""
            },
            {
              "en": "becomes zero instantly",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4C-1",
          "qid": "E4C-q2"
        },
        {
          "title": "",
          "q": {
            "en": "The intensity of an X-ray beam as it passes through material decreases",
            "zh": ""
          },
          "options": [
            {
              "en": "exponentially",
              "zh": ""
            },
            {
              "en": "quadratically",
              "zh": ""
            },
            {
              "en": "not at all",
              "zh": ""
            },
            {
              "en": "linearly",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4C-1",
          "qid": "E4C-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Ultrasound imaging uses",
            "zh": ""
          },
          "options": [
            {
              "en": "X-rays",
              "zh": ""
            },
            {
              "en": "radio waves",
              "zh": ""
            },
            {
              "en": "high-frequency sound waves",
              "zh": ""
            },
            {
              "en": "gamma rays",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4C-1",
          "qid": "E4C-q4"
        },
        {
          "title": "",
          "q": {
            "en": "The acoustic impedance \\(Z\\) of a medium is defined as",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\rho + c\\)",
              "zh": ""
            },
            {
              "en": "\\(\\rho c\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{\\rho}{c}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{c}{\\rho}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4C-1",
          "qid": "E4C-q5"
        },
        {
          "title": "",
          "q": {
            "en": "A material has linear attenuation coefficient \\(0.2\\ \\text{cm}^{-1}\\). Which expression gives its half-value thickness in cm?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{0.2}{\\ln 2}\\)",
              "zh": ""
            },
            {
              "en": "\\(0.2 \\times \\ln 2\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{0.2}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{\\ln 2}{0.2}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4C-1",
          "qid": "E4C-q6"
        },
        {
          "title": "",
          "q": {
            "en": "An X-ray beam of initial intensity \\(I_0\\) passes through 0.5 cm of material of attenuation coefficient \\(0.4\\ \\text{cm}^{-1}\\). Which expression gives the transmitted intensity in terms of \\(I_0\\)?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(I_0 \\times 0.4 \\times 0.5\\)",
              "zh": ""
            },
            {
              "en": "\\(I_0 e^{0.4 \\times 0.5}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{I_0}{0.4 \\times 0.5}\\)",
              "zh": ""
            },
            {
              "en": "\\(I_0 e^{-0.4 \\times 0.5}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4C-1",
          "qid": "E4C-q7"
        },
        {
          "title": "",
          "q": {
            "en": "An X-ray beam passes through one half-value thickness. Which expression gives the transmitted intensity in terms of the initial intensity \\(I_0\\)?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{I_0}{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(I_0\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{I_0}{4}\\)",
              "zh": ""
            },
            {
              "en": "\\(2 I_0\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4C-1",
          "qid": "E4C-q8"
        },
        {
          "title": "",
          "q": {
            "en": "A medium has density \\(1000\\ \\text{kg m}^{-3}\\) and sound speed 1500 m/s. Which expression gives its acoustic impedance \\(Z\\) in kg m⁻² s⁻¹?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{1500}{1000}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{1000 \\times 1500}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1000}{1500}\\)",
              "zh": ""
            },
            {
              "en": "\\(1000 \\times 1500\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4C-1",
          "qid": "E4C-q9"
        },
        {
          "title": "",
          "q": {
            "en": "An X-ray beam passes through two half-value thicknesses. Which expression gives the transmitted intensity in terms of the initial intensity \\(I_0\\)?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{I_0}{4}\\)",
              "zh": ""
            },
            {
              "en": "\\(2 I_0\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{I_0}{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{I_0}{8}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4C-1",
          "qid": "E4C-q10"
        },
        {
          "title": "",
          "q": {
            "en": "After passing through one half-value thickness, the intensity of an X-ray beam becomes",
            "zh": ""
          },
          "options": [
            {
              "en": "half of its initial value",
              "zh": ""
            },
            {
              "en": "unchanged",
              "zh": ""
            },
            {
              "en": "a quarter of its initial value",
              "zh": ""
            },
            {
              "en": "an eighth of its initial value",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4C-1",
          "qid": "E4C-q11"
        },
        {
          "title": "",
          "q": {
            "en": "If a medium's density doubles while the sound speed is unchanged, its acoustic impedance \\(Z\\)",
            "zh": ""
          },
          "options": [
            {
              "en": "halves",
              "zh": ""
            },
            {
              "en": "doubles",
              "zh": ""
            },
            {
              "en": "is unchanged",
              "zh": ""
            },
            {
              "en": "becomes four times",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4C-1",
          "qid": "E4C-q12"
        },
        {
          "title": "",
          "q": {
            "en": "Ultrasound imaging is preferred over X-rays for scanning a fetus because it",
            "zh": ""
          },
          "options": [
            {
              "en": "uses visible light instead of sound",
              "zh": ""
            },
            {
              "en": "is much cheaper to carry out in hospital",
              "zh": ""
            },
            {
              "en": "does not use ionising radiation",
              "zh": ""
            },
            {
              "en": "produces a much louder signal",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4C-1",
          "qid": "E4C-q13"
        },
        {
          "title": "",
          "q": {
            "en": "A material with a lower attenuation coefficient absorbs",
            "zh": ""
          },
          "options": [
            {
              "en": "no X-rays",
              "zh": ""
            },
            {
              "en": "less X-rays",
              "zh": ""
            },
            {
              "en": "more X-rays",
              "zh": ""
            },
            {
              "en": "all X-rays",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4C-1",
          "qid": "E4C-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Two materials have attenuation coefficients \\(\\mu_1 > \\mu_2\\). The material with \\(\\mu_1\\) has a",
            "zh": ""
          },
          "options": [
            {
              "en": "larger half-value thickness",
              "zh": ""
            },
            {
              "en": "zero half-value thickness",
              "zh": ""
            },
            {
              "en": "infinite half-value thickness",
              "zh": ""
            },
            {
              "en": "smaller half-value thickness",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4C-1",
          "qid": "E4C-q15"
        },
        {
          "title": "",
          "q": {
            "en": "The intensity of an X-ray beam is reduced to half after passing through 3 mm of a material. Its half-value thickness is",
            "zh": ""
          },
          "options": [
            {
              "en": "1.5 mm",
              "zh": ""
            },
            {
              "en": "6 mm",
              "zh": ""
            },
            {
              "en": "3 mm",
              "zh": ""
            },
            {
              "en": "9 mm",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4C-1",
          "qid": "E4C-q16"
        },
        {
          "title": "",
          "q": {
            "en": "At a boundary between two media, ultrasound is reflected most strongly when their acoustic impedances",
            "zh": ""
          },
          "options": [
            {
              "en": "are very different",
              "zh": ""
            },
            {
              "en": "are equal",
              "zh": ""
            },
            {
              "en": "are both zero",
              "zh": ""
            },
            {
              "en": "are both infinite",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4C-1",
          "qid": "E4C-q17"
        },
        {
          "title": "",
          "q": {
            "en": "A material has a linear attenuation coefficient of 0.5 cm⁻¹. Which expression gives its half-value thickness in cm?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{0.5}{\\ln 2}\\)",
              "zh": ""
            },
            {
              "en": "\\(0.5 \\ln 2\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{\\ln 2}{0.5}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{0.5}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4C-1",
          "qid": "E4C-q18"
        },
        {
          "title": "",
          "q": {
            "en": "A material has a half-value thickness of 2 cm. What thickness reduces the intensity to one quarter?",
            "zh": ""
          },
          "options": [
            {
              "en": "1 cm",
              "zh": ""
            },
            {
              "en": "2 cm",
              "zh": ""
            },
            {
              "en": "4 cm",
              "zh": ""
            },
            {
              "en": "8 cm",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4C-1",
          "qid": "E4C-q19"
        },
        {
          "title": "",
          "q": {
            "en": "X-rays are useful in medical imaging because they",
            "zh": ""
          },
          "options": [
            {
              "en": "are not ionising",
              "zh": ""
            },
            {
              "en": "pass through soft tissue but are absorbed more by bone",
              "zh": ""
            },
            {
              "en": "travel at the speed of sound",
              "zh": ""
            },
            {
              "en": "are reflected by bone",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4C-1",
          "qid": "E4C-q20"
        }
      ]
    }
  ],
  "topics": {
    "1A": [
      {
        "id": "1A-1",
        "zh": "溫度、熱",
        "en": "Temperature, Heat"
      },
      {
        "id": "1A-2",
        "zh": "傳熱過程",
        "en": "Transfer Processes"
      }
    ],
    "1B": [
      {
        "id": "1B-1",
        "zh": "內能",
        "en": "Internal Energy"
      },
      {
        "id": "1B-2",
        "zh": "物態變化",
        "en": "Change of State"
      }
    ],
    "1C": [
      {
        "id": "1C-1",
        "zh": "氣體定律",
        "en": "Gas Laws"
      }
    ],
    "1D": [
      {
        "id": "1D-1",
        "zh": "分子運動論",
        "en": "Kinetic Theory"
      }
    ],
    "2A": [
      {
        "id": "2A-1",
        "zh": "位置與運動",
        "en": "Position & Movement"
      }
    ],
    "2B": [
      {
        "id": "2B-1",
        "zh": "牛頓定律",
        "en": "Newton's Laws"
      },
      {
        "id": "2B-2",
        "zh": "力矩",
        "en": "Moment of Force"
      }
    ],
    "2C": [
      {
        "id": "2C-1",
        "zh": "功、能量與功率",
        "en": "Work, Energy & Power"
      },
      {
        "id": "2C-2",
        "zh": "動量",
        "en": "Momentum"
      },
      {
        "id": "2C-3",
        "zh": "拋體運動",
        "en": "Projectile Motion"
      }
    ],
    "2D": [
      {
        "id": "2D-1",
        "zh": "圓周運動",
        "en": "Circular Motion"
      },
      {
        "id": "2D-2",
        "zh": "萬有引力",
        "en": "Gravitation"
      }
    ],
    "3A": [
      {
        "id": "3A-1",
        "zh": "光的反射",
        "en": "Reflection of Light"
      },
      {
        "id": "3A-2",
        "zh": "光的折射",
        "en": "Refraction of Light"
      },
      {
        "id": "3A-3",
        "zh": "透鏡",
        "en": "Lenses"
      }
    ],
    "3B": [
      {
        "id": "3B-1",
        "zh": "波動的性質",
        "en": "Nature of Waves"
      },
      {
        "id": "3B-2",
        "zh": "波動現象",
        "en": "Wave Phenomena"
      }
    ],
    "3C": [
      {
        "id": "3C-1",
        "zh": "光波",
        "en": "Light Waves"
      },
      {
        "id": "3C-2",
        "zh": "聲波",
        "en": "Sound Waves"
      }
    ],
    "4A": [
      {
        "id": "4A-1",
        "zh": "靜電學",
        "en": "Electrostatics"
      }
    ],
    "4B": [
      {
        "id": "4B-1",
        "zh": "電路",
        "en": "Electric Circuits"
      },
      {
        "id": "4B-2",
        "zh": "家居用電",
        "en": "Domestic Electricity"
      }
    ],
    "4C": [
      {
        "id": "4C-1",
        "zh": "磁場",
        "en": "Magnetic Fields"
      },
      {
        "id": "4C-2",
        "zh": "磁力",
        "en": "Magnetic Force"
      }
    ],
    "4D": [
      {
        "id": "4D-1",
        "zh": "電磁感應",
        "en": "Electromagnetic Induction"
      },
      {
        "id": "4D-2",
        "zh": "輸電",
        "en": "Power Transmission"
      }
    ],
    "5A": [
      {
        "id": "5A-1",
        "zh": "輻射",
        "en": "Radiation"
      }
    ],
    "5B": [
      {
        "id": "5B-1",
        "zh": "放射現象",
        "en": "Radioactivity"
      }
    ],
    "5C": [
      {
        "id": "5C-1",
        "zh": "核能",
        "en": "Nuclear Energy"
      }
    ],
    "E1A": [
      {
        "id": "E1A-1",
        "zh": "克卜勒定律與衛星",
        "en": "Kepler's Laws & Satellites"
      }
    ],
    "E1B": [
      {
        "id": "E1B-1",
        "zh": "恆星光度與距離",
        "en": "Stellar Luminosity & Distance"
      }
    ],
    "E1C": [
      {
        "id": "E1C-1",
        "zh": "都卜勒效應與宇宙",
        "en": "Doppler Effect & Universe"
      }
    ],
    "E2A": [
      {
        "id": "E2A-1",
        "zh": "光電效應",
        "en": "Photoelectric Effect"
      }
    ],
    "E2B": [
      {
        "id": "E2B-1",
        "zh": "原子模型與光譜",
        "en": "Atomic Model & Spectra"
      }
    ],
    "E2C": [
      {
        "id": "E2C-1",
        "zh": "物質波與納米科技",
        "en": "Matter Waves & Nano Technology"
      }
    ],
    "E3A": [
      {
        "id": "E3A-1",
        "zh": "照明與無火煮食",
        "en": "Lighting and Cooking without fire"
      }
    ],
    "E3B": [
      {
        "id": "E3B-1",
        "zh": "建築物與交通工具的熱傳遞",
        "en": "Thermal Transfer of Buildings & Transportation"
      }
    ],
    "E3C": [
      {
        "id": "E3C-1",
        "zh": "能源",
        "en": "Energy Sources"
      }
    ],
    "E4A": [
      {
        "id": "E4A-1",
        "zh": "視覺光學",
        "en": "Visual Optics"
      }
    ],
    "E4B": [
      {
        "id": "E4B-1",
        "zh": "聲音與聽覺",
        "en": "Sound & Hearing"
      }
    ],
    "E4C": [
      {
        "id": "E4C-1",
        "zh": "醫學成像",
        "en": "Medical Imaging"
      }
    ]
  },
  "notes": {
    "chapters": [
      {
        "id": "1A",
        "zone": "1",
        "title": {
          "zh": "1A 溫度、熱與內能",
          "en": "1A Temperature, Heat and Internal Energy"
        }
      },
      {
        "id": "1B",
        "zone": "1",
        "title": {
          "zh": "1B 物態變化",
          "en": "1B Change of State"
        }
      },
      {
        "id": "1C",
        "zone": "1",
        "title": {
          "zh": "1C 傳熱過程",
          "en": "1C Transfer Processes"
        }
      },
      {
        "id": "1D",
        "zone": "1",
        "title": {
          "zh": "1D 氣體定律",
          "en": "1D Gas Law"
        }
      },
      {
        "id": "1E",
        "zone": "1",
        "title": {
          "zh": "1E 分子運動論",
          "en": "1E Kinetic Theory"
        }
      },
      {
        "id": "2A",
        "zone": "2",
        "title": {
          "zh": "2A 位置與運動",
          "en": "2A Position and Movement"
        }
      },
      {
        "id": "2B",
        "zone": "2",
        "title": {
          "zh": "2B 牛頓定律",
          "en": "2B Newton's Laws"
        }
      },
      {
        "id": "2C",
        "zone": "2",
        "title": {
          "zh": "2C 力矩",
          "en": "2C Moment of Force"
        }
      },
      {
        "id": "2D",
        "zone": "2",
        "title": {
          "zh": "2D 功、能量與功率",
          "en": "2D Work, Energy and Power"
        }
      },
      {
        "id": "2E",
        "zone": "2",
        "title": {
          "zh": "2E 動量",
          "en": "2E Momentum"
        }
      },
      {
        "id": "2F",
        "zone": "2",
        "title": {
          "zh": "2F 拋體運動",
          "en": "2F Projectile Motion"
        }
      },
      {
        "id": "2G",
        "zone": "2",
        "title": {
          "zh": "2G 圓周運動",
          "en": "2G Circular Motion"
        }
      },
      {
        "id": "2H",
        "zone": "2",
        "title": {
          "zh": "2H 萬有引力",
          "en": "2H Gravitation"
        }
      },
      {
        "id": "3A",
        "zone": "3",
        "title": {
          "zh": "3A 光的反射與折射",
          "en": "3A Reflection and Refraction of Light"
        }
      },
      {
        "id": "3B",
        "zone": "3",
        "title": {
          "zh": "3B 透鏡",
          "en": "3B Lenses"
        }
      },
      {
        "id": "3C",
        "zone": "3",
        "title": {
          "zh": "3C 波動的性質",
          "en": "3C Nature of Waves"
        }
      },
      {
        "id": "3D",
        "zone": "3",
        "title": {
          "zh": "3D 波動現象",
          "en": "3D Wave Phenomena"
        }
      },
      {
        "id": "3E",
        "zone": "3",
        "title": {
          "zh": "3E 光波",
          "en": "3E Light Wave"
        }
      },
      {
        "id": "3F",
        "zone": "3",
        "title": {
          "zh": "3F 聲波",
          "en": "3F Sound Wave"
        }
      },
      {
        "id": "4A",
        "zone": "4",
        "title": {
          "zh": "4A 靜電學",
          "en": "4A Electrostatics"
        }
      },
      {
        "id": "4B",
        "zone": "4",
        "title": {
          "zh": "4B 電路",
          "en": "4B Electric Circuit"
        }
      },
      {
        "id": "4C",
        "zone": "4",
        "title": {
          "zh": "4C 家居用電",
          "en": "4C Domestic Electricity"
        }
      },
      {
        "id": "4D",
        "zone": "4",
        "title": {
          "zh": "4D 磁場",
          "en": "4D Magnetic Field"
        }
      },
      {
        "id": "4E",
        "zone": "4",
        "title": {
          "zh": "4E 電磁感應",
          "en": "4E Electromagnetic Induction"
        }
      },
      {
        "id": "4F",
        "zone": "4",
        "title": {
          "zh": "4F 交流電",
          "en": "4F Alternating Current"
        }
      },
      {
        "id": "5A",
        "zone": "5",
        "title": {
          "zh": "5A 輻射與放射性",
          "en": "5A Radiation and Radioactivity"
        }
      },
      {
        "id": "5B",
        "zone": "5",
        "title": {
          "zh": "5B 原子模型",
          "en": "5B Atomic Model"
        }
      },
      {
        "id": "5C",
        "zone": "5",
        "title": {
          "zh": "5C 核能",
          "en": "5C Nuclear Energy"
        }
      },
      {
        "id": "E4C",
        "zone": "E4",
        "title": {
          "zh": "E4C 醫學成像",
          "en": "E4C Medical Imaging"
        }
      }
    ],
    "data": {
      "1A": "<div class=\"center\"> <p><span><strong>1A Temperature, Heat and Internal Energy</strong></span></p> </div> <h1 id=\"temperature-scale-calibration\">Temperature Scale &amp; Calibration</h1> <p>Temperature is a measure of the degree of hotness of an object. The Celsius scale (<span class=\"math inline\">\\(^\\circ\\text{C}\\)</span>) is commonly used.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>To calibrate a thermometer, we need two fixed points:</p> <ul> <li><p><strong>Ice Point (<span class=\"math inline\">\\(0 ^\\circ\\text{C}\\)</span>):</strong> The temperature of pure melting ice at standard atmospheric pressure.</p></li> <li><p><strong>Steam Point (<span class=\"math inline\">\\(100 ^\\circ\\text{C}\\)</span>):</strong> The temperature of steam over pure boiling water at standard atmospheric pressure.</p></li> </ul> <p>The interval between these two points is divided into 100 equal parts. The temperature <span class=\"math inline\">\\(T\\)</span> can be calculated using the formula: <span class=\"math display\">\\[\\frac{L_T - L_0}{L_{100} - L_0} = \\frac{T - 0}{100 - 0}\\]</span> where <span class=\"math inline\">\\(L\\)</span> is the thermometric property (e.g., length of liquid column).</p> </div> </div> <h1 id=\"different-types-of-thermometers\">Different Types of Thermometers</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Type</strong></th> <th style=\"text-align: left;\"><strong>Thermometric Property</strong></th> <th style=\"text-align: left;\"><strong>Features / Applications</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Liquid-in-glass</strong></td> <td style=\"text-align: left;\">Volume of liquid (Mercury or Alcohol)</td> <td style=\"text-align: left;\">Common for daily use; direct reading.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Resistance Thermometer</strong></td> <td style=\"text-align: left;\">Electrical resistance of a metal wire</td> <td style=\"text-align: left;\">Very accurate; wide range; slow response.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Thermistor</strong></td> <td style=\"text-align: left;\">Electrical resistance of a semiconductor</td> <td style=\"text-align: left;\">Fast response; highly sensitive over a small range.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Infra-red Thermometer</strong></td> <td style=\"text-align: left;\">Infrared radiation emitted by object</td> <td style=\"text-align: left;\">Non-contact; very fast response (e.g., ear thermometer).</td> </tr> </tbody> </table> <h1 id=\"internal-energy-and-heat\">Internal Energy and Heat</h1> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Internal Energy:</strong> The sum of the kinetic energy (due to random motion) and potential energy (due to intermolecular forces) of all particles in an object.</p></li> <li><p><strong>Heat:</strong> The energy transferred from one body to another solely due to a temperature difference. Heat always flows from a hotter object to a colder one.</p></li> </ul> </div> </div> <h1 id=\"heat-capacity-vs-specific-heat-capacity\">Heat Capacity vs Specific Heat Capacity</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Property</strong></th> <th style=\"text-align: left;\"><strong>Heat Capacity, <span class=\"math inline\">\\(C\\)</span></strong></th> <th style=\"text-align: left;\"><strong>Specific Heat Capacity, <span class=\"math inline\">\\(c\\)</span></strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Definition</strong></td> <td style=\"text-align: left;\">Energy required to raise the temperature of <strong>an object</strong> by <span class=\"math inline\">\\(1 ^\\circ\\text{C}\\)</span>.</td> <td style=\"text-align: left;\">Energy required to raise the temperature of <strong>1 kg of a substance</strong> by <span class=\"math inline\">\\(1 ^\\circ\\text{C}\\)</span>.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Formula</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(E = C \\Delta T\\)</span></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(E = m c \\Delta T\\)</span></td> </tr> <tr> <td style=\"text-align: left;\"><strong>Unit</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\text{J } ^\\circ\\text{C}^{-1}\\)</span></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\text{J kg}^{-1} \\ ^\\circ\\text{C}^{-1}\\)</span></td> </tr> </tbody> </table> <h1 id=\"mixing-of-substances\">Mixing of Substances</h1> <p>When two substances at different temperatures are mixed, heat transfers from the hotter substance to the colder one until they reach thermal equilibrium (same final temperature).</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Assuming no heat is lost to the surroundings: <span class=\"math display\">\\[\\begin{align*} \\text{Energy lost by hot object} &amp;= \\text{Energy gained by cold object} \\\\ m_1 c_1 (T_1 - T_f) &amp;= m_2 c_2 (T_f - T_2) \\end{align*}\\]</span></p> <div class=\"center\"> <p>(Where <span class=\"math inline\">\\(T_1\\)</span> is the initial high temp, <span class=\"math inline\">\\(T_2\\)</span> is the initial low temp, and <span class=\"math inline\">\\(T_f\\)</span> is the final mixture temp.)</p> </div> </div> </div> ",
      "1B": "<div class=\"center\"> <p><span><strong>1B Change of State</strong></span></p> </div> <h1 id=\"temperature-variation-during-change-of-state\">Temperature Variation During Change of State</h1> <p>When a substance changes its state (e.g., melting or boiling), energy is absorbed or released, but the <strong>temperature remains constant</strong>.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Solid phase:</strong> Temperature increases as heat is added. Kinetic energy of particles increases.</p></li> <li><p><strong>Melting (Solid to Liquid):</strong> Temperature stays constant at the melting point. Energy is used to overcome intermolecular forces (increasing potential energy, not kinetic).</p></li> <li><p><strong>Boiling (Liquid to Gas):</strong> Temperature stays constant at the boiling point. Energy is used to completely separate the molecules.</p></li> </ul> </div> </div> <h1 id=\"latent-heat-specific-latent-heat\">Latent Heat &amp; Specific Latent Heat</h1> <p><strong>Latent Heat</strong> is the energy transferred during a change of state without a change in temperature.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Specific Latent Heat (<span class=\"math inline\">\\(l\\)</span>) is the energy required to change the state of <strong>1 kg</strong> of a substance without temperature change. Unit: <span class=\"math inline\">\\(\\text{J kg}^{-1}\\)</span>. <span class=\"math display\">\\[E = m l\\]</span></p> </div> </div> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Type</strong></th> <th style=\"text-align: left;\"><strong>Definition</strong></th> <th style=\"text-align: center;\"><strong>Phase Change</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Specific Latent Heat of Fusion (<span class=\"math inline\">\\(l_f\\)</span>)</strong></td> <td style=\"text-align: left;\">Energy to change 1 kg of solid to liquid at melting point.</td> <td style=\"text-align: center;\">Solid <span class=\"math inline\">\\(\\rightleftharpoons\\)</span> Liquid</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Specific Latent Heat of Vaporization (<span class=\"math inline\">\\(l_v\\)</span>)</strong></td> <td style=\"text-align: left;\">Energy to change 1 kg of liquid to gas at boiling point.</td> <td style=\"text-align: center;\">Liquid <span class=\"math inline\">\\(\\rightleftharpoons\\)</span> Gas</td> </tr> </tbody> </table> <h1 id=\"experiment-measuring-specific-latent-heat\">Experiment: Measuring Specific Latent Heat</h1> <p>To measure the specific latent heat of fusion of ice, we use an immersion heater to melt crushed ice.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Setup:</strong> Two identical funnels with crushed ice. One has a heater turned ON (Experimental), the other is turned OFF (Control).</p></li> <li><p><strong>Why a Control?</strong> To account for the ice melted by the heat from the surrounding room temperature.</p></li> <li><p><strong>Calculation:</strong> Let <span class=\"math inline\">\\(m_1\\)</span> be the mass of water collected in the experimental setup, and <span class=\"math inline\">\\(m_2\\)</span> be the mass in the control setup. The mass melted purely by the heater is <span class=\"math inline\">\\(m = m_1 - m_2\\)</span>.</p></li> </ul> <p><span class=\"math display\">\\[P t = (m_1 - m_2) l_f\\]</span></p> <div class=\"center\"> <p>(Where <span class=\"math inline\">\\(P\\)</span> is power of heater, <span class=\"math inline\">\\(t\\)</span> is time.)</p> </div> </div> </div> <h1 id=\"evaporation-and-condensation\">Evaporation and Condensation</h1> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Evaporation is the process where a liquid turns into a gas at temperatures <strong>below its boiling point</strong>. It only occurs at the <strong>surface</strong> of the liquid.</p> <p><strong>Cooling Effect:</strong> Faster-moving particles (higher kinetic energy) escape the surface, leaving behind slower particles. The average kinetic energy drops, so the temperature of the liquid decreases.</p> <p><strong>Factors increasing evaporation rate:</strong></p> <ul> <li><p>Higher temperature</p></li> <li><p>Larger surface area</p></li> <li><p>Presence of wind / air movement</p></li> <li><p>Lower humidity</p></li> </ul> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Condensation is the process where a gas turns into a liquid when it cools down. During condensation, latent heat is <strong>released</strong> to the surroundings.</p> <p>Example: Water droplets forming on the outside of a cold glass of water.</p> </div> </div> ",
      "1C": "<div class=\"center\"> <p><span><strong>1C Transfer Processes</strong></span></p> </div> <h1 id=\"the-three-heat-transfer-processes\">The Three Heat Transfer Processes</h1> <p>Heat always flows from a region of higher temperature to a region of lower temperature. This occurs via three main processes:</p> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Process</strong></th> <th style=\"text-align: left;\"><strong>Mechanism</strong></th> <th style=\"text-align: left;\"><strong>Medium Required?</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Conduction</strong></td> <td style=\"text-align: left;\">Energy is transferred through particle collisions and free electrons (in metals).</td> <td style=\"text-align: left;\">Yes (Mainly Solids)</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Convection</strong></td> <td style=\"text-align: left;\">Hot fluid expands, becomes less dense, and rises. Cold fluid sinks to replace it.</td> <td style=\"text-align: left;\">Yes (Liquids &amp; Gases)</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Radiation</strong></td> <td style=\"text-align: left;\">Energy is transferred via infrared electromagnetic waves.</td> <td style=\"text-align: left;\">No (Can travel in a vacuum)</td> </tr> </tbody> </table> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Good Conductors:</strong> Materials that allow heat to pass through easily. Metals are excellent conductors because they contain free electrons that speed up the transfer of kinetic energy.</p> <ul> <li><p><em>Examples:</em> Copper, Aluminum, Silver, Iron.</p></li> </ul></li> <li><p><strong>Insulators (Poor Conductors):</strong> Materials that do not allow heat to pass through easily. Pockets of trapped air are particularly effective at preventing conduction.</p> <ul> <li><p><em>Examples:</em> Wood, Plastic, Glass, Water, Air, Cotton wool, Expanded polystyrene (Styrofoam).</p></li> </ul></li> </ul> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>The rate at which an object emits or absorbs infrared radiation depends on several factors:</p> <ul> <li><p><strong>Surface Color and Texture:</strong></p> <ul> <li><p><em>Dull, dark/black surfaces</em> are the <strong>best</strong> absorbers and emitters of radiation.</p></li> <li><p><em>Shiny, silvery, or white surfaces</em> are <strong>poor</strong> absorbers and emitters (they are excellent reflectors).</p></li> </ul></li> <li><p><strong>Surface Area:</strong> An object with a larger surface area will emit and absorb radiation at a faster rate.</p></li> <li><p><strong>Temperature (for emission):</strong> The hotter the object is compared to its surroundings, the faster it emits thermal radiation.</p></li> </ul> </div> </div> <h1 id=\"real-life-applications-examples\">Real-Life Applications &amp; Examples</h1> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>A vacuum flask is designed to minimize heat transfer by all three processes to keep drinks hot or cold:</p> <ul> <li><p><strong>Vacuum between double glass walls:</strong> Prevents heat loss by <strong>conduction</strong> and <strong>convection</strong> because both require a medium.</p></li> <li><p><strong>Silvered inner walls:</strong> Shiny surfaces are poor emitters and good reflectors of infrared <strong>radiation</strong>, reflecting heat back into the liquid.</p></li> <li><p><strong>Plastic/Cork stopper:</strong> Plastic is a poor conductor, reducing heat loss by <strong>conduction</strong>. It also seals the flask to stop hot air from escaping via <strong>convection</strong> and evaporation.</p></li> </ul> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Used by marathon runners or in emergencies to prevent hypothermia:</p> <ul> <li><p><strong>Shiny silver surface:</strong> Reflects the body’s thermal <strong>radiation</strong> back to the person.</p></li> <li><p><strong>Trapping air:</strong> When wrapped around the body, it traps a layer of still air. Air is a poor conductor, significantly reducing heat loss by <strong>conduction</strong> and <strong>convection</strong>.</p></li> </ul> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>The cooling coils at the back of refrigerators or air conditioners are deliberately painted <strong>dull black</strong>:</p> <ul> <li><p><strong>Dull black surfaces</strong> are the best <strong>emitters of radiation</strong>. This helps the appliance dissipate unwanted heat to the surroundings as quickly as possible.</p></li> </ul> </div> </div> ",
      "1D": "<div class=\"center\"> <p><span><strong>1D Gas Law</strong></span></p> </div> <h1 id=\"boyles-law\">Boyle’s Law</h1> <p>For a fixed mass of gas at a <strong>constant temperature</strong>, its pressure is inversely proportional to its volume.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[p_1 V_1 = p_2 V_2\\]</span></p> <p><strong>Experiment Setup:</strong> A sealed syringe is connected to a Bourdon gauge (pressure sensor).</p> <ul> <li><p>Push the plunger <strong>slowly</strong> to decrease the volume.</p></li> <li><p><em>Why slowly?</em> To allow heat to escape to the surroundings, ensuring the temperature remains constant.</p></li> <li><p>Result: As volume (<span class=\"math inline\">\\(V\\)</span>) decreases, pressure (<span class=\"math inline\">\\(p\\)</span>) increases.</p></li> </ul> </div> </div> <h1 id=\"pressure-law\">Pressure Law</h1> <p>For a fixed mass of gas at a <strong>constant volume</strong>, its pressure is directly proportional to its absolute temperature.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[\\frac{p_1}{T_1} = \\frac{p_2}{T_2}\\]</span></p> <div class=\"center\"> <p><em>*Note: Temperature (<span class=\"math inline\">\\(T\\)</span>) must be in Kelvin (K).</em></p> </div> <p><strong>Experiment Setup:</strong> A round-bottom flask of fixed volume is submerged in a water bath, connected to a pressure sensor.</p> <ul> <li><p>Heat the water bath gradually and record the pressure and temperature.</p></li> <li><p>Ensure the flask is fully submerged so the gas temperature equals the water temperature.</p></li> <li><p>Result: As absolute temperature (<span class=\"math inline\">\\(T\\)</span>) increases, pressure (<span class=\"math inline\">\\(p\\)</span>) increases linearly.</p></li> </ul> </div> </div> <h1 id=\"charles-law\">Charles’ Law</h1> <p>For a fixed mass of gas at a <strong>constant pressure</strong>, its volume is directly proportional to its absolute temperature.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[\\frac{V_1}{T_1} = \\frac{V_2}{T_2}\\]</span></p> <div class=\"center\"> <p><em>*Note: Temperature (<span class=\"math inline\">\\(T\\)</span>) must be in Kelvin (K).</em></p> </div> <p><strong>Experiment Setup:</strong> A capillary tube containing a trapped air column (sealed by a drop of concentrated sulfuric acid or oil) is placed in a water bath.</p> <ul> <li><p>Heat the water bath. The liquid index moves up as the gas expands.</p></li> <li><p>The pressure remains constant because it is always equal to atmospheric pressure plus the pressure from the liquid index.</p></li> <li><p>Result: As absolute temperature (<span class=\"math inline\">\\(T\\)</span>) increases, volume (<span class=\"math inline\">\\(V\\)</span>, proportional to the length of the air column) increases.</p></li> </ul> </div> </div> <h1 id=\"general-gas-law\">General Gas Law</h1> <p>By combining Boyle’s, Pressure, and Charles’ Laws, we get the General Gas Law for a fixed mass of gas.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}\\]</span></p> <p>The Ideal Gas Equation (using number of moles <span class=\"math inline\">\\(n\\)</span> and universal gas constant <span class=\"math inline\">\\(R\\)</span>): <span class=\"math display\">\\[p V = n R T\\]</span></p> <p><strong>Number of moles (<span class=\"math inline\">\\(n\\)</span>) can be calculated by:</strong></p> <ul> <li><p><span class=\"math inline\">\\(n = \\frac{m}{M}\\)</span> (where <span class=\"math inline\">\\(m\\)</span> is mass in grams, <span class=\"math inline\">\\(M\\)</span> is molar mass in <span class=\"math inline\">\\(\\text{g mol}^{-1}\\)</span>)</p></li> <li><p><span class=\"math inline\">\\(n = \\frac{N}{N_A}\\)</span> (where <span class=\"math inline\">\\(N\\)</span> is total number of molecules, <span class=\"math inline\">\\(N_A\\)</span> is Avogadro’s constant <span class=\"math inline\">\\(6.02 \\times 10^{23} \\text{ mol}^{-1}\\)</span>)</p></li> </ul> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Many students lose marks because they forget to convert units. Always check these before calculating:</p> <ul> <li><p><strong>Temperature (<span class=\"math inline\">\\(T\\)</span>):</strong> MUST be in <strong>Kelvin (K)</strong>. Never use Celsius! <span class=\"math display\">\\[T(K) = T(^\\circ C) + 273\\]</span></p></li> <li><p><strong>Pressure (<span class=\"math inline\">\\(p\\)</span>):</strong> Standard SI unit is <strong>Pascal (Pa)</strong> or <span class=\"math inline\">\\(\\text{N m}^{-2}\\)</span>.<br /> <em>(Note: <span class=\"math inline\">\\(1 \\text{ kPa} = 1000 \\text{ Pa}\\)</span>)</em></p></li> <li><p><strong>Volume (<span class=\"math inline\">\\(V\\)</span>):</strong> Standard SI unit is <strong>Cubic Meters (<span class=\"math inline\">\\(m^3\\)</span>)</strong>.<br /> <em>Conversion: <span class=\"math inline\">\\(1 \\text{ m}^3 = 1000 \\text{ L} = 1,000,000 \\text{ cm}^3\\)</span></em></p></li> </ul> </div> </div> ",
      "1E": "<div class=\"center\"> <p><span><strong>1E Kinetic Theory</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"basic-assumptions-for-ideal-gases\">1. Basic Assumptions for Ideal Gases</h1> <p>Real gases approximate ideal gas behavior at high temperatures and low pressures. The kinetic theory relies on these key assumptions:</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p>A gas consists of a very large number of molecules in <strong>continuous, random motion</strong>.</p></li> <li><p>The volume of the molecules is <strong>negligible</strong> compared to the volume of the container.</p></li> <li><p>There are <strong>no intermolecular forces</strong> acting between molecules, except during collisions.</p></li> <li><p>All collisions (between molecules and with the walls) are <strong>perfectly elastic</strong> (no loss of kinetic energy).</p></li> <li><p>The duration of a collision is <strong>negligible</strong> compared to the time between collisions.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"kinetic-theory-explaining-pressure\">2. Kinetic Theory Explaining Pressure</h1> <p>How does a gas exert pressure on the walls of its container?</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ol> <li><p>Gas molecules constantly <strong>collide</strong> with the container walls and bounce back.</p></li> <li><p>Each collision results in a <strong>change in momentum</strong> (<span class=\"math inline\">\\(\\Delta p\\)</span>) of the molecule.</p></li> <li><p>By Newton’s Second Law, the rate of change of momentum exerts a <strong>force</strong> (<span class=\"math inline\">\\(F = \\frac{\\Delta p}{\\Delta t}\\)</span>) on the wall.</p></li> <li><p>The total average force exerted by all molecules per unit area is the <strong>gas pressure</strong> (<span class=\"math inline\">\\(P = \\frac{F}{A}\\)</span>).</p></li> </ol> </div> </div> <h1 class=\"unnumbered\" id=\"kinetic-theory-equation-rms-speed\">3. Kinetic Theory Equation &amp; RMS Speed</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Concept</strong></th> <th style=\"text-align: left;\"><strong>Formula</strong></th> <th style=\"text-align: left;\"><strong>Explanation</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Kinetic Theory Equation</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\displaystyle P V = \\frac{1}{3} N m \\overline{c^2}\\)</span></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(P\\)</span>: Pressure, <span class=\"math inline\">\\(V\\)</span>: Volume, <span class=\"math inline\">\\(N\\)</span>: Total number of molecules, <span class=\"math inline\">\\(m\\)</span>: Mass of one molecule, <span class=\"math inline\">\\(\\overline{c^2}\\)</span>: Mean square speed.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Root-Mean-Square (r.m.s.) Speed</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\displaystyle c_{rms} = \\sqrt{\\overline{c^2}}\\)</span></td> <td style=\"text-align: left;\">A measure of the typical speed of gas molecules. It is the square root of the mean square speed.</td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"average-kinetic-energy-temperature\">4. Average Kinetic Energy &amp; Temperature</h1> <p>Temperature is a macroscopic measure of the microscopic average kinetic energy of gas molecules.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[KE_{avg} = \\frac{1}{2} m \\overline{c^2} = \\frac{3}{2} \\frac{R}{N_A} T\\]</span></p> <div class=\"center\"> <p><strong><span class=\"math inline\">\\(KE_{avg} \\propto T\\)</span></strong></p> </div> <p><strong>Key Takeaways:</strong></p> <ul> <li><p>The average kinetic energy of a gas molecule is <strong>directly proportional to its absolute temperature (<span class=\"math inline\">\\(T\\)</span>)</strong>.</p></li> <li><p>At the same temperature, molecules of different gases have the <strong>same average kinetic energy</strong>, but heavier molecules will have a <strong>lower r.m.s. speed</strong>.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"explaining-the-three-gas-laws\">5. Explaining the Three Gas Laws</h1> <p>We can use the kinetic theory model to explain macroscopic gas laws.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Boyle’s Law (Constant <span class=\"math inline\">\\(T\\)</span>):</strong> If volume (<span class=\"math inline\">\\(V\\)</span>) decreases, molecules are packed in a smaller space. Since <span class=\"math inline\">\\(T\\)</span> is constant, their speeds are unchanged. They hit the walls more frequently, increasing the collision rate, thus increasing pressure (<span class=\"math inline\">\\(P\\)</span>).</p></li> <li><p><strong>Pressure Law (Constant <span class=\"math inline\">\\(V\\)</span>):</strong> If temperature (<span class=\"math inline\">\\(T\\)</span>) increases, molecules move faster (higher KE). They hit the walls harder and more frequently. Since volume is constant, the increased force over the same area leads to higher pressure (<span class=\"math inline\">\\(P\\)</span>).</p></li> <li><p><strong>Charles’ Law (Constant <span class=\"math inline\">\\(P\\)</span>):</strong> If temperature (<span class=\"math inline\">\\(T\\)</span>) increases, molecules move faster and hit walls harder. To keep the pressure (<span class=\"math inline\">\\(P\\)</span>) constant, the collision frequency must be reduced. This is achieved by expanding the volume (<span class=\"math inline\">\\(V\\)</span>).</p></li> </ul> </div> </div> ",
      "2A": "<div class=\"center\"> <p><span><strong>2A Position and Movement</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"physical-quantities\">1. Physical Quantities</h1> <p>In physics, quantities are classified into two main categories based on whether direction matters.</p> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Scalar</strong></th> <th style=\"text-align: left;\"><strong>Vector</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Magnitude</strong> (= value + unit) only.</td> <td style=\"text-align: left;\"><strong>Magnitude</strong> (= value + unit) + <strong>Direction</strong>.</td> </tr> <tr> <td style=\"text-align: left;\">Examples: temperature (K), time (s), distance (m), volume (<span class=\"math inline\">\\(\\text{m}^3\\)</span>), mass (kg), speed (<span class=\"math inline\">\\(\\text{m s}^{-1}\\)</span>).</td> <td style=\"text-align: left;\">Examples: force (N), displacement (m), velocity (<span class=\"math inline\">\\(\\text{m s}^{-1}\\)</span>), acceleration (<span class=\"math inline\">\\(\\text{m s}^{-2}\\)</span>).</td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"quantities-related-to-motion\">2. Quantities Related to Motion</h1> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Distance (travelled):</strong> Total length of the path actually gone through. (Scalar)</p></li> <li><p><strong>Displacement (<span class=\"math inline\">\\(s\\)</span>):</strong> The straight line distance between the starting point to the ending point. (Vector)</p></li> </ul> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Speed is the rate of change of distance, while velocity is the rate of change of displacement. <span class=\"math display\">\\[v = \\frac{\\Delta s}{\\Delta t}\\]</span></p> <ul> <li><p><strong>Average Velocity:</strong> Total displacement / Total time.</p></li> <li><p><strong>Instantaneous Velocity:</strong> Velocity at a specific short period of time.</p></li> </ul> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Acceleration is the rate of change of velocity. It is a vector quantity. <span class=\"math display\">\\[a = \\frac{\\Delta v}{\\Delta t} = \\frac{v - u}{t}\\]</span></p> <ul> <li><p><strong>Speeding up:</strong> Velocity and acceleration are in the same direction.</p></li> <li><p><strong>Slowing down (Deceleration):</strong> Velocity and acceleration are in opposite directions.</p></li> <li><p><strong>Changing direction:</strong> Even with a constant speed, changing direction means velocity changes, hence there is acceleration.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"equations-of-uniformly-accelerated-motion\">3. Equations of Uniformly Accelerated Motion</h1> <p>When an object moves along a straight line with a constant acceleration (<span class=\"math inline\">\\(a\\)</span>), we can use the four equations of motion.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[\\begin{align*} v &amp;= u + at \\\\ s &amp;= \\frac{1}{2}(u + v)t \\\\ s &amp;= ut + \\frac{1}{2}at^2 \\\\ v^2 &amp;= u^2 + 2as \\end{align*}\\]</span></p> <p><strong>Variables:</strong></p> <ul> <li><p><span class=\"math inline\">\\(s\\)</span> = Displacement</p></li> <li><p><span class=\"math inline\">\\(u\\)</span> = Initial Velocity</p></li> <li><p><span class=\"math inline\">\\(v\\)</span> = Final Velocity</p></li> <li><p><span class=\"math inline\">\\(a\\)</span> = Constant Acceleration</p></li> <li><p><span class=\"math inline\">\\(t\\)</span> = Time taken</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"graphical-representation-of-motion\">4. Graphical Representation of Motion</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Graph Type</strong></th> <th style=\"text-align: left;\"><strong>Slope</strong></th> <th style=\"text-align: left;\"><strong>Area Under Graph</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Displacement-time (s-t)</strong></td> <td style=\"text-align: left;\">Instantaneous Velocity <span class=\"math inline\">\\(\\left(v = \\frac{\\Delta s}{\\Delta t}\\right)\\)</span></td> <td style=\"text-align: left;\">N.A.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Velocity-time (v-t)</strong></td> <td style=\"text-align: left;\">Acceleration <span class=\"math inline\">\\(\\left(a = \\frac{\\Delta v}{\\Delta t}\\right)\\)</span></td> <td style=\"text-align: left;\">Change in Displacement (<span class=\"math inline\">\\(\\Delta s\\)</span>)</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Acceleration-time (a-t)</strong></td> <td style=\"text-align: left;\">N.A.</td> <td style=\"text-align: left;\">Change in Velocity (<span class=\"math inline\">\\(\\Delta v\\)</span>)</td> </tr> </tbody> </table> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>s-t graph:</strong> The slope (velocity) is increasing, resulting in a curve that gets steeper.</p></li> <li><p><strong>v-t graph:</strong> The slope (acceleration) is constant, forming a straight diagonal line.</p></li> <li><p><strong>a-t graph:</strong> The value is constant and positive, forming a horizontal line.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"acceleration-due-to-gravity\">5. Acceleration due to Gravity</h1> <p>A free-falling object is falling under the <strong>sole influence of gravitational force</strong>, meaning air resistance is negligible.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>All free-falling objects fall down with the same acceleration, regardless of their mass. <span class=\"math display\">\\[g = 9.81 \\text{ m s}^{-2}\\]</span></p> <p><strong>Direction:</strong> Always pointing vertically downwards.</p> <ul> <li><p>When projected upwards, acceleration is still <span class=\"math inline\">\\(9.81 \\text{ m s}^{-2}\\)</span> downwards.</p></li> <li><p>At the maximum height, velocity <span class=\"math inline\">\\(v = 0 \\text{ m s}^{-1}\\)</span> momentarily, but acceleration <span class=\"math inline\">\\(a = -g\\)</span>.</p></li> </ul> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>s-t graph:</strong> Parabola opening downwards. Slope is zero at max height.</p></li> <li><p><strong>v-t graph:</strong> Straight line with a constant negative slope (<span class=\"math inline\">\\(-g\\)</span>). Crosses the <span class=\"math inline\">\\(t\\)</span>-axis at max height (<span class=\"math inline\">\\(v=0\\)</span>).</p></li> <li><p><strong>a-t graph:</strong> Horizontal line at constant negative value (<span class=\"math inline\">\\(-g = -9.81 \\text{ m s}^{-2}\\)</span>).</p></li> </ul> </div> </div> ",
      "2B": "<div class=\"center\"> <p><span><strong>2B Newton’s Laws</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"newtons-first-law-of-motion\">1. Newton’s First Law of Motion</h1> <p>An object will remain at rest or travel in uniform velocity unless it is acted by a <strong>net force</strong>.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[F_{net} = 0 \\iff v = \\text{constant}\\]</span></p> <ul> <li><p><strong>Inertia:</strong> The tendency to remain at rest or to move in uniform velocity.</p></li> <li><p><strong>Mass:</strong> Mass is a measure of inertia. An object with a <strong>larger mass</strong> has a <strong>greater inertia</strong>, meaning it has a greater tendency to remain in its initial state of motion.</p></li> <li><p>To keep a body moving with uniform motion, <strong>no net force</strong> is needed. A net force is only needed to <strong>change the velocity</strong> (cause acceleration).</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"newtons-second-law-of-motion\">2. Newton’s Second Law of Motion</h1> <p>Whenever a body experiences a net force, there must be an acceleration. Newton’s Second Law states the relationship between the net force and acceleration.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[F_{net} = ma\\]</span></p> <p><strong>1 Newton (N)</strong> is defined as the force required to give a 1 kg body an acceleration of <span class=\"math inline\">\\(1 \\text{ m s}^{-2}\\)</span>.</p> </div> </div> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Scenario</strong></th> <th style=\"text-align: left;\"><strong>Net Force Equation</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Free fall motion</strong><br /> <span>(Neglecting air resistance)</span></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(W = mg \\implies mg = ma \\implies a = g\\)</span></td> </tr> <tr> <td style=\"text-align: left;\"><strong>Smooth inclined plane</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(W \\sin\\theta = ma \\implies a = g \\sin\\theta\\)</span></td> </tr> <tr> <td style=\"text-align: left;\"><strong>Rough inclined plane</strong><br /> <span>(sliding down)</span></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(W \\sin\\theta - f = ma \\implies a = g \\sin\\theta - \\frac{f}{m}\\)</span></td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"newtons-third-law-of-motion\">3. Newton’s Third Law of Motion</h1> <p>To every action force, there exists an equal in magnitude and opposite in direction reaction force.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[F_{\\text{A on B}} = - F_{\\text{B on A}}\\]</span></p> <ul> <li><p>The two forces are equal in <strong>magnitude</strong>.</p></li> <li><p>The two forces are in <strong>opposite</strong> direction.</p></li> <li><p>The two forces are acting on <strong>two different bodies</strong> (They cannot cancel each other out!).</p></li> <li><p>The two forces are of the <strong>same nature</strong> (e.g., both are gravitational, or both are contact forces).</p></li> <li><p>Action and reaction must occur at the <strong>same time</strong>.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"connected-bodies\">4. Connected Bodies</h1> <p>When two or more bodies are connected together (e.g., by a string), they share the same motion characteristics.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Connected bodies must have the same magnitude of <strong>displacement</strong>, <strong>velocity</strong>, and <strong>acceleration</strong>.</p> <p><strong>Finding the Common Acceleration</strong></p> <p>Treat the entire system as a single combined mass to find the common acceleration first:</p> <p><span class=\"math display\">\\[F_{net} = (m_P + m_Q)a \\implies a = \\frac{F_{net}}{m_P + m_Q}\\]</span></p> <p><strong>Finding Internal Forces (e.g., Tension)</strong></p> <p>After finding the common acceleration <span class=\"math inline\">\\(a\\)</span>, isolate one of the blocks and apply Newton’s Second Law to that specific block.</p> <p>For block P being pulled by tension <span class=\"math inline\">\\(T\\)</span>: <span class=\"math display\">\\[T = m_P a\\]</span></p> <p>For block Q being pulled by force <span class=\"math inline\">\\(F\\)</span> and held back by tension <span class=\"math inline\">\\(T\\)</span>: <span class=\"math display\">\\[F - T = m_Q a\\]</span></p> </div> </div> ",
      "2C": "<div class=\"center\"> <p><span><strong>2C Moment of Force</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"torque-moment-of-a-force\">1. Torque (Moment of a Force)</h1> <p>The turning effect of a force is called its moment or torque.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[\\tau = F \\times d = F \\times r \\sin\\theta\\]</span></p> <ul> <li><p><span class=\"math inline\">\\(\\tau\\)</span>: Moment of force (Unit: N m)</p></li> <li><p><span class=\"math inline\">\\(F\\)</span>: Applied force (Unit: N)</p></li> <li><p><span class=\"math inline\">\\(d\\)</span>: <strong>Perpendicular distance</strong> from the pivot to the line of action of the force</p></li> <li><p><span class=\"math inline\">\\(r\\)</span>: Distance from the pivot to the point of application of the force</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"resultant-torque-principle-of-moments\">2. Resultant Torque &amp; Principle of Moments</h1> <p>When multiple forces act on a body, the resultant torque is the sum of all individual torques, taking direction (clockwise or anticlockwise) into account.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>For an object to be in rotational equilibrium, the sum of clockwise moments about any point must equal the sum of anticlockwise moments about that same point.</p> <p><span class=\"math display\">\\[\\sum \\tau_{\\text{clockwise}} = \\sum \\tau_{\\text{anticlockwise}} \\implies W_2 \\times d_2 = W_1 \\times d_1\\]</span></p> </div> </div> <h1 class=\"unnumbered\" id=\"static-equilibrium\">3. Static Equilibrium</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Condition</strong></th> <th style=\"text-align: left;\"><strong>Mathematical Expression</strong></th> <th style=\"text-align: left;\"><strong>Physical Meaning</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Translational Equilibrium</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\sum F = 0\\)</span></td> <td style=\"text-align: left;\">No net force. The object will not accelerate linearly. (Upward forces = Downward forces, Left = Right).</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Rotational Equilibrium</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\sum \\tau = 0\\)</span></td> <td style=\"text-align: left;\">No net moment. The object will not undergo angular acceleration.</td> </tr> </tbody> </table> <p><em>Note:</em> For an object to be in complete static equilibrium, <strong>both</strong> conditions must be satisfied simultaneously.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> </div> </div> <h1 class=\"unnumbered\" id=\"centre-of-gravity-cg\">4. Centre of Gravity (CG)</h1> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>The Centre of Gravity (CG) is the point through which the entire weight of an object appears to act.</p> <ul> <li><p>For a uniform symmetrical object, the CG is at its geometric centre.</p></li> <li><p>The CG can lie <em>outside</em> the material of the body (e.g., a ring or a hollow pipe).</p></li> <li><p>If an object is suspended freely from a point, its CG will always lie vertically below the point of suspension.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"stability-and-toppling\">5. Stability and Toppling</h1> <p>Whether an object will topple depends on the position of its Centre of Gravity relative to its base of support.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>An object will topple if the vertical line passing through its Centre of Gravity falls <strong>outside</strong> its base of support. This creates a net overturning moment.</p> </div> </div> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Scenario: Object on an Inclined Plane</strong></th> <th style=\"text-align: left;\"><strong>How to Increase Stability</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\">As the angle of the incline increases, the vertical line from the CG moves closer to the edge of the base. Once it passes the pivot edge, the object topples.</td> <td style=\"text-align: left;\"><ul> <li><p><strong>Lower the Centre of Gravity:</strong> Place heavier components at the bottom.</p></li> <li><p><strong>Widen the Base Area:</strong> Increases the angle required for the CG line to fall outside.</p></li> </ul></td> </tr> </tbody> </table> ",
      "2D": "<div class=\"center\"> <p><span><strong>2D Work, Energy and Power</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"work-done\">1. Work Done</h1> <p>Work is done when a force moves an object through a displacement in the direction of the force.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[W = F s \\cos \\theta\\]</span></p> <ul> <li><p><strong>Positive Work (+W):</strong> Force and displacement are in the same direction (e.g., pushing a car). Energy is transferred <strong>to</strong> the object.</p></li> <li><p><strong>Negative Work (-W):</strong> Force and displacement are in opposite directions (e.g., friction). Energy is transferred <strong>away from</strong> the object.</p></li> <li><p><strong>Zero Work:</strong> Force is perpendicular to displacement (<span class=\"math inline\">\\(\\theta = 90^\\circ\\)</span>).</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"mechanical-energy\">2. Mechanical Energy</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Energy Type</strong></th> <th style=\"text-align: left;\"><strong>Definition</strong></th> <th style=\"text-align: left;\"><strong>Formula</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Kinetic Energy (KE)</strong></td> <td style=\"text-align: left;\">Energy possessed by an object due to its motion.<br /> </td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\displaystyle KE = \\frac{1}{2}mv^2\\)</span></td> </tr> <tr> <td style=\"text-align: left;\"><strong>Gravitational Potential Energy (GPE)</strong></td> <td style=\"text-align: left;\">Energy stored due to an object’s height above the ground.<br /> </td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\displaystyle GPE = mgh\\)</span></td> </tr> <tr> <td style=\"text-align: left;\"><strong>Elastic Potential Energy (EPE)</strong></td> <td style=\"text-align: left;\">Energy stored in a stretched or compressed elastic object (e.g., a spring).<br /> </td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\displaystyle EPE = \\frac{1}{2}kx^2\\)</span></td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"conservation-of-mechanical-energy\">3. Conservation of Mechanical Energy</h1> <p>In an isolated system with no external forces (like air resistance or friction) doing work, the total mechanical energy remains constant.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[KE_{initial} + PE_{initial} = KE_{final} + PE_{final}\\]</span></p> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>A swinging pendulum is a perfect example of energy conversion:</p> <ul> <li><p><strong>Highest Point (Maximum Height):</strong> The bob momentarily stops. <span class=\"math inline\">\\(v = 0\\)</span>, so <span class=\"math inline\">\\(KE = 0\\)</span>. The energy is <strong>100% GPE</strong>.</p></li> <li><p><strong>Lowest Point (Equilibrium Position):</strong> The height is zero (reference level). <span class=\"math inline\">\\(h = 0\\)</span>, so <span class=\"math inline\">\\(GPE = 0\\)</span>. The speed is maximum, so energy is <strong>100% KE</strong>.</p></li> <li><p>At any point in between, the total energy is the sum of KE and GPE. Energy continuously transforms between KE and GPE, but the total amount remains constant.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"mechanical-power\">4. Mechanical Power</h1> <p>Power is the rate at which work is done or energy is transferred.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>General formula for power (Unit: Watt, W or <span class=\"math inline\">\\(\\text{J s}^{-1}\\)</span>): <span class=\"math display\">\\[P = \\frac{W}{t} = \\frac{\\Delta E}{t}\\]</span></p> <p>For an object moving at a <strong>constant velocity</strong> (<span class=\"math inline\">\\(v\\)</span>) against a constant force (<span class=\"math inline\">\\(F\\)</span>): <span class=\"math display\">\\[P = F v\\]</span></p> </div> </div> ",
      "2E": "<div class=\"center\"> <p><span><strong>2E Momentum</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"momentum\">1. Momentum</h1> <p>Momentum is a vector quantity defined as the product of an object’s mass and its velocity. It describes the “quantity of motion” an object has.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[p = mv\\]</span></p> <ul> <li><p><strong>Unit:</strong> <span class=\"math inline\">\\(\\text{kg m s}^{-1}\\)</span> or <span class=\"math inline\">\\(\\text{N s}\\)</span></p></li> <li><p><strong>Vector Nature:</strong> The direction of momentum is the same as the direction of velocity.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"impulse-and-newtons-second-law\">2. Impulse and Newton’s Second Law</h1> <p>Impulse is the effect of a force acting over a period of time, which results in a change in momentum.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[\\text{Impulse } (I) = F \\Delta t = \\Delta p = mv - mu\\]</span></p> <p>The area under a Force-time (F-t) graph represents the impulse.</p> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>The net force acting on an object is equal to the rate of change of its momentum. <span class=\"math display\">\\[F = \\frac{mv - mu}{t} = \\frac{\\Delta p}{\\Delta t}\\]</span></p> </div> </div> <h1 class=\"unnumbered\" id=\"conservation-of-momentum\">3. Conservation of Momentum</h1> <p>In a closed system where no external net force acts, the total momentum remains constant before and after an event (like a collision).</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2\\]</span></p> <p><em>Note: Always define a positive direction (e.g., right is positive) before substituting values, as velocity is a vector!</em></p> </div> </div> <h1 class=\"unnumbered\" id=\"types-of-collisions-explosions\">4. Types of Collisions &amp; Explosions</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Event Type</strong></th> <th style=\"text-align: left;\"><strong>Momentum</strong></th> <th style=\"text-align: left;\"><strong>Kinetic Energy</strong></th> <th style=\"text-align: left;\"><strong>Characteristics</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Elastic Collision</strong></td> <td style=\"text-align: left;\">Conserved</td> <td style=\"text-align: left;\">Conserved</td> <td style=\"text-align: left;\">Objects bounce off each other perfectly with no loss of kinetic energy.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Inelastic Collision</strong></td> <td style=\"text-align: left;\">Conserved</td> <td style=\"text-align: left;\"><strong>Not Conserved</strong></td> <td style=\"text-align: left;\">Objects bounce off, but some kinetic energy is lost (converted to heat/sound).</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Perfectly Inelastic Collision</strong></td> <td style=\"text-align: left;\">Conserved</td> <td style=\"text-align: left;\"><strong>Maximum Loss</strong></td> <td style=\"text-align: left;\">Objects stick together and move with a common velocity (<span class=\"math inline\">\\(v\\)</span>).<br /> <span class=\"math inline\">\\(m_1 u_1 + m_2 u_2 = (m_1 + m_2)v\\)</span></td> </tr> <tr> <td style=\"text-align: left;\"><strong>Explosion</strong></td> <td style=\"text-align: left;\">Conserved</td> <td style=\"text-align: left;\"><strong>Increases</strong></td> <td style=\"text-align: left;\">Initial momentum is usually zero. Objects fly apart in opposite directions. Chemical/potential energy converts to KE.<br /> <span class=\"math inline\">\\(0 = m_1 v_1 + m_2 v_2\\)</span></td> </tr> </tbody> </table> ",
      "2F": "<div class=\"center\"> <p><span><strong>2F Projectile Motion</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"definition-of-projectile-motion\">1. Definition of Projectile Motion</h1> <p>Projectile motion is the motion of an object thrown or projected into the air, subject to only the acceleration of gravity.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>The horizontal and vertical motions are completely <strong>independent</strong> of each other!</p> <ul> <li><p><strong>Horizontal (x-axis):</strong> Uniform motion. Velocity is constant (<span class=\"math inline\">\\(a_x = 0\\)</span>).</p></li> <li><p><strong>Vertical (y-axis):</strong> Uniformly accelerated motion (Free fall). Acceleration is due to gravity (<span class=\"math inline\">\\(a_y = g\\)</span>).</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"horizontal-projection\">2. Horizontal Projection</h1> <p>When an object is projected horizontally, its initial vertical velocity is zero (<span class=\"math inline\">\\(u_y = 0\\)</span>). It is essentially a combination of a ball moving uniformly in the horizontal direction and a ball in vertical free fall.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Horizontal Motion (<span class=\"math inline\">\\(a_x = 0\\)</span>)</strong></th> <th style=\"text-align: left;\"><strong>Vertical Motion (<span class=\"math inline\">\\(a_y = g\\)</span> downwards)</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><span class=\"math inline\">\\(v_x = u\\)</span> (Constant)</td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(v_y = gt\\)</span></td> </tr> <tr> <td style=\"text-align: left;\"><span class=\"math inline\">\\(s_x = ut\\)</span></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(s_y = \\frac{1}{2}gt^2\\)</span> (Distance fallen)</td> </tr> </tbody> </table> <p><strong>Magnitude of Velocity at any time <span class=\"math inline\">\\(t\\)</span>:</strong> <span class=\"math display\">\\[v = \\sqrt{v_x^2 + v_y^2}\\]</span></p> </div> </div> <h1 class=\"unnumbered\" id=\"projection-at-an-angle\">3. Projection at an Angle</h1> <p>When a ball is projected with an initial velocity <span class=\"math inline\">\\(u\\)</span> at an angle <span class=\"math inline\">\\(\\theta\\)</span> to the horizontal, we resolve the velocity into two components:</p> <ul> <li><p><span class=\"math inline\">\\(u_x = u \\cos \\theta\\)</span> (Constant throughout the flight)</p></li> <li><p><span class=\"math inline\">\\(u_y = u \\sin \\theta\\)</span> (Changes due to gravity)</p></li> </ul> <div class=\"minipage\"> <div class=\"tcolorbox\"> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Horizontal Motion (<span class=\"math inline\">\\(a_x = 0\\)</span>)</strong></th> <th style=\"text-align: left;\"><strong>Vertical Motion (<span class=\"math inline\">\\(a_y = -g\\)</span> upwards is positive)</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><span class=\"math inline\">\\(v_x = u \\cos \\theta\\)</span> (Constant)</td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(v_y = u \\sin \\theta - gt\\)</span></td> </tr> <tr> <td style=\"text-align: left;\"><span class=\"math inline\">\\(s_x = (u \\cos \\theta) t\\)</span></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(s_y = (u \\sin \\theta) t - \\frac{1}{2}gt^2\\)</span></td> </tr> <tr> <td style=\"text-align: left;\"><span class=\"math inline\">\\(v_y^2 = (u \\sin \\theta)^2 - 2gs_y\\)</span></td> </tr> </tbody> </table> <p><strong>Magnitude of Velocity at any time <span class=\"math inline\">\\(t\\)</span>:</strong> <span class=\"math display\">\\[v = \\sqrt{v_x^2 + v_y^2}\\]</span></p> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><strong>1. Time of Flight (<span class=\"math inline\">\\(T\\)</span>):</strong> The total time the projectile is in the air. <span class=\"math display\">\\[T = \\frac{2u \\sin \\theta}{g}\\]</span></p> <p><strong>2. Maximum Height (<span class=\"math inline\">\\(H\\)</span>):</strong> Reached when vertical velocity <span class=\"math inline\">\\(v_y = 0\\)</span>. <span class=\"math display\">\\[H = \\frac{u^2 \\sin^2 \\theta}{2g}\\]</span></p> <p><strong>3. Horizontal Range (<span class=\"math inline\">\\(R\\)</span>):</strong> The total horizontal distance traveled. <span class=\"math display\">\\[R = \\frac{u^2 \\sin 2\\theta}{g}\\]</span></p> <p><strong>Maximizing Range:</strong><br /> The maximum horizontal range occurs when <span class=\"math inline\">\\(\\sin 2\\theta = 1\\)</span>, which means <span class=\"math inline\">\\(2\\theta = 90^\\circ\\)</span>. Therefore, the optimal angle for the farthest range is <strong><span class=\"math inline\">\\(\\theta = 45^\\circ\\)</span></strong>.</p> </div> </div> <h1 class=\"unnumbered\" id=\"energy-changes-pe-ke\">4. Energy Changes (PE &amp; KE)</h1> <p>Assuming air resistance is negligible, the total mechanical energy is conserved throughout the flight.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[\\text{Total Energy } (E) = KE + PE = \\text{Constant}\\]</span> <span class=\"math display\">\\[\\frac{1}{2}mu^2 = \\frac{1}{2}mv^2 + mgh\\]</span></p> </div> </div> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Position</strong></th> <th style=\"text-align: left;\"><strong>Kinetic Energy (KE)</strong></th> <th style=\"text-align: left;\"><strong>Potential Energy (PE)</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Going Up</strong></td> <td style=\"text-align: left;\">Decreases</td> <td style=\"text-align: left;\">Increases</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Maximum Height</strong></td> <td style=\"text-align: left;\"><strong>Minimum (Not Zero!)</strong><br /> Because <span class=\"math inline\">\\(v_x\\)</span> still exists. <span class=\"math inline\">\\(KE = \\frac{1}{2}m(u \\cos \\theta)^2\\)</span></td> <td style=\"text-align: left;\"><strong>Maximum</strong></td> </tr> <tr> <td style=\"text-align: left;\"><strong>Going Down</strong></td> <td style=\"text-align: left;\">Increases</td> <td style=\"text-align: left;\">Decreases</td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"the-monkey-and-hunter-experiment\">5. The Monkey and Hunter Experiment</h1> <p>A classic physics thought experiment: A hunter aims a dart gun directly at a monkey hanging from a tree branch. The exact moment the gun is fired, the monkey lets go and falls freely. <strong>Will the dart hit the monkey?</strong></p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><strong>The Result</strong><br /> <strong>Yes, the dart will always hit the monkey!</strong> (Assuming the dart reaches the monkey’s horizontal position before hitting the ground).</p> <p><strong>The Physics Explanation</strong><br /> Gravity acts on both the dart and the monkey equally. If there were no gravity, the dart would travel in a straight line and hit the monkey (who would remain stationary in the air). Because of gravity, <strong>both the dart and the monkey fall at the exact same rate (<span class=\"math inline\">\\(\\frac{1}{2}gt^2\\)</span>)</strong> relative to their gravity-free positions. Since they fall by the same vertical distance in the same amount of time, their paths will intersect!</p> </div> </div> ",
      "2G": "<div class=\"center\"> <p><span><strong>2G Circular Motion</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"angular-quantities\">1. Angular Quantities</h1> <p>In circular motion, we use angular quantities to describe how fast an object is rotating.</p> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Quantity</strong></th> <th style=\"text-align: left;\"><strong>Definition</strong></th> <th style=\"text-align: left;\"><strong>Formula / Unit</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Angular Displacement (<span class=\"math inline\">\\(\\theta\\)</span>)</strong></td> <td style=\"text-align: left;\">The angle turned through by an object in circular motion.</td> <td style=\"text-align: left;\">Unit: radian (rad)</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Angular Velocity (<span class=\"math inline\">\\(\\omega\\)</span>)</strong></td> <td style=\"text-align: left;\">Rate of change of angular displacement.</td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\displaystyle \\omega = \\frac{\\Delta \\theta}{\\Delta t}\\)</span><br /> Unit: rad s<span class=\"math inline\">\\(^{-1}\\)</span></td> </tr> <tr> <td style=\"text-align: left;\"><strong>Period (<span class=\"math inline\">\\(T\\)</span>) &amp; Frequency (<span class=\"math inline\">\\(f\\)</span>)</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(T\\)</span>: Time for one complete revolution.<br /> <span class=\"math inline\">\\(f\\)</span>: Number of revolutions per second.</td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\displaystyle T = \\frac{1}{f}\\)</span> <span class=\"math inline\">\\(\\displaystyle \\omega = \\frac{2\\pi}{T} = 2\\pi f\\)</span></td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"relationship-with-linear-quantities\">2. Relationship with Linear Quantities</h1> <p>Even though an object moves in a circle, it still has a linear speed (tangential speed) along the edge of the circle.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <div class=\"minipage\"> <p>If an object moves in a circle of radius <span class=\"math inline\">\\(r\\)</span>:</p> <ul> <li><p><strong>Arc Length (Distance):</strong> <span class=\"math inline\">\\(s = r \\theta\\)</span></p></li> <li><p><strong>Linear Speed:</strong> <span class=\"math inline\">\\(v = r \\omega\\)</span></p></li> </ul> </div> </div> </div> <h1 class=\"unnumbered\" id=\"centripetal-acceleration-force\">3. Centripetal Acceleration &amp; Force</h1> <p>An object moving in a circle is constantly changing direction, which means its velocity is changing. Therefore, it must be accelerating towards the center.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <div class=\"minipage\"> <p><strong>Centripetal Acceleration (<span class=\"math inline\">\\(a\\)</span>)</strong> <span class=\"math display\">\\[a = \\frac{v^2}{r} = r\\omega^2\\]</span></p> <p><strong>Centripetal Force (<span class=\"math inline\">\\(F_c\\)</span>)</strong><br /> According to Newton’s Second Law (<span class=\"math inline\">\\(F = ma\\)</span>), the net force required to keep an object in circular motion is the centripetal force. <span class=\"math display\">\\[F_c = m\\frac{v^2}{r} = mr\\omega^2\\]</span></p> </div> </div> </div> <h1 class=\"unnumbered\" id=\"daily-examples-of-circular-motion\">4. Daily Examples of Circular Motion</h1> <p>In exam questions, you must identify <strong>which force</strong> provides the centripetal force.</p> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Scenario</strong></th> <th style=\"text-align: left;\"><strong>Source of Centripetal Force</strong></th> <th style=\"text-align: left;\"><strong>Key Equations</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>1. Conical Pendulum</strong><br /> <br /> </td> <td style=\"text-align: left;\">Horizontal component of Tension (<span class=\"math inline\">\\(T \\sin \\theta\\)</span>)</td> <td style=\"text-align: left;\"><span> Vertical: <span class=\"math inline\">\\(\\displaystyle T \\cos \\theta = mg\\)</span><br /> Horizontal: <span class=\"math inline\">\\(\\displaystyle T \\sin \\theta = \\frac{mv^2}{r}\\)</span> </span></td> </tr> <tr> <td style=\"text-align: left;\"><strong>2. Skidding of a Car<br /> (Flat Road)</strong><br /> <br /> </td> <td style=\"text-align: left;\">Friction between tires and road (<span class=\"math inline\">\\(f\\)</span>)</td> <td style=\"text-align: left;\"><span> <span class=\"math inline\">\\(\\displaystyle f = \\frac{mv^2}{r}\\)</span><br /> Max speed: <span class=\"math inline\">\\(\\displaystyle v = \\sqrt{\\mu g r}\\)</span> </span></td> </tr> <tr> <td style=\"text-align: left;\"><strong>3. Banking of Road</strong><br /> <br /> </td> <td style=\"text-align: left;\">Horizontal component of Normal Force (<span class=\"math inline\">\\(N \\sin \\theta\\)</span>)</td> <td style=\"text-align: left;\"><span> Vertical: <span class=\"math inline\">\\(\\displaystyle N \\cos \\theta = mg\\)</span><br /> Horizontal: <span class=\"math inline\">\\(\\displaystyle N \\sin \\theta = \\frac{mv^2}{r}\\)</span><br /> <span class=\"math inline\">\\(\\displaystyle \\tan \\theta = \\frac{v^2}{rg}\\)</span> </span></td> </tr> <tr> <td style=\"text-align: left;\"><strong>4. Turning of an Airplane</strong><br /> <br /> </td> <td style=\"text-align: left;\">Horizontal component of Lift Force (<span class=\"math inline\">\\(L \\sin \\theta\\)</span>)</td> <td style=\"text-align: left;\"><span> Vertical: <span class=\"math inline\">\\(\\displaystyle L \\cos \\theta = mg\\)</span><br /> Horizontal: <span class=\"math inline\">\\(\\displaystyle L \\sin \\theta = \\frac{mv^2}{r}\\)</span> </span></td> </tr> </tbody> </table> ",
      "2H": "<div class=\"center\"> <p><span><strong>2G Gravitation</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"newtons-law-of-gravitation\">1. Newton’s Law of Gravitation</h1> <p>Every particle in the universe attracts every other particle with a force that is directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <div class=\"minipage\"> <p><span class=\"math display\">\\[F = G \\frac{m_1 m_2}{r^2}\\]</span></p> <ul> <li><p><span class=\"math inline\">\\(F\\)</span>: Gravitational force (N)</p></li> <li><p><span class=\"math inline\">\\(G\\)</span>: Universal gravitational constant<br /> (<span class=\"math inline\">\\(6.67 \\times 10^{-11} \\text{ N m}^2 \\text{ kg}^{-2}\\)</span>)</p></li> <li><p><span class=\"math inline\">\\(m_1, m_2\\)</span>: Masses of the two objects (kg)</p></li> <li><p><span class=\"math inline\">\\(r\\)</span>: Distance between their centers (m)</p></li> </ul> </div> </div> </div> <h1 class=\"unnumbered\" id=\"gravitational-field-strength\">2. Gravitational Field Strength</h1> <p>Gravitational field strength (<span class=\"math inline\">\\(g\\)</span>) at a point is defined as the gravitational force per unit mass acting on a small test mass placed at that point.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <div class=\"minipage\"> <p><span class=\"math display\">\\[g = \\frac{F}{m} = G \\frac{M}{r^2}\\]</span></p> <p>Note: On the surface of the Earth, <span class=\"math inline\">\\(r\\)</span> is the radius of the Earth, and <span class=\"math inline\">\\(g \\approx 9.81 \\text{ m s}^{-2}\\)</span> (or N kg<span class=\"math inline\">\\(^{-1}\\)</span>).</p> </div> </div> </div> <h1 class=\"unnumbered\" id=\"orbital-motion\">3. Orbital Motion</h1> <p>For a satellite or planet in circular orbit, the gravitational force provides the necessary centripetal force.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <div class=\"minipage\"> <p>Equating Gravitational Force and Centripetal Force: <span class=\"math display\">\\[G \\frac{Mm}{r^2} = m \\frac{v^2}{r}\\]</span></p> <p>Solving for orbital speed (<span class=\"math inline\">\\(v\\)</span>): <span class=\"math display\">\\[v = \\sqrt{\\frac{GM}{r}}\\]</span></p> <p><em>Important:</em> The orbital speed depends only on the mass of the central body (<span class=\"math inline\">\\(M\\)</span>) and the orbital radius (<span class=\"math inline\">\\(r\\)</span>). It is <strong>independent</strong> of the mass of the satellite (<span class=\"math inline\">\\(m\\)</span>).</p> </div> </div> </div> <h1 class=\"unnumbered\" id=\"satellites\">4. Satellites</h1> <p>Satellites are generally classified by their orbits. Two common types tested in HKDSE are Low Earth Orbit (LEO) satellites and Geostationary satellites.</p> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Feature</strong></th> <th style=\"text-align: left;\"><strong>Low Orbit Satellite</strong></th> <th style=\"text-align: left;\"><strong>Geostationary Satellite</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Orbital Radius / Altitude</strong></td> <td style=\"text-align: left;\">Small (Altitude <span class=\"math inline\">\\(\\approx\\)</span> a few hundred km)</td> <td style=\"text-align: left;\">Large (Altitude <span class=\"math inline\">\\(\\approx\\)</span> 36,000 km)</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Period (<span class=\"math inline\">\\(T\\)</span>)</strong></td> <td style=\"text-align: left;\">Short (<span class=\"math inline\">\\(\\approx\\)</span> 90 to 120 minutes)</td> <td style=\"text-align: left;\">Exactly 24 hours (Same as Earth’s rotation)</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Position relative to Earth</strong></td> <td style=\"text-align: left;\">Moves across the sky quickly.</td> <td style=\"text-align: left;\">Appears stationary above the <strong>Equator</strong>.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Common Applications</strong></td> <td style=\"text-align: left;\">Weather observation, spying, mapping.</td> <td style=\"text-align: left;\">Telecommunications, GPS, broadcasting.</td> </tr> </tbody> </table> ",
      "3A": "<div class=\"center\"> <p><span><strong>3A Reflection and Refraction of Light</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"reflection-of-light\">1. Reflection of Light</h1> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Law 1:</strong> The incident ray, the reflected ray, and the normal all lie in the same plane.</p></li> <li><p><strong>Law 2:</strong> The angle of incidence (<span class=\"math inline\">\\(i\\)</span>) is equal to the angle of reflection (<span class=\"math inline\">\\(r\\)</span>).</p></li> </ul> <p><span class=\"math display\">\\[i = r\\]</span></p> </div> </div> <p><strong>Regular vs Diffuse Reflection</strong></p> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Type</strong></th> <th style=\"text-align: left;\"><strong>Surface</strong></th> <th style=\"text-align: left;\"><strong>Characteristics</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Regular Reflection</strong></td> <td style=\"text-align: left;\">Smooth and polished (e.g., mirror)</td> <td style=\"text-align: left;\">Parallel incident rays are reflected as parallel rays. Forms clear images.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Diffuse Reflection</strong></td> <td style=\"text-align: left;\">Rough and uneven (e.g., paper)</td> <td style=\"text-align: left;\">Parallel incident rays are scattered in different directions. No clear image.</td> </tr> </tbody> </table> <div class=\"minipage\"> <div class=\"tcolorbox\"> <div class=\"minipage\"> <p><strong>Properties of a Plane Mirror Image:</strong></p> <ul> <li><p>Virtual (cannot be formed on a screen)</p></li> <li><p>Erect (upright)</p></li> <li><p>Laterally inverted (left and right swapped)</p></li> <li><p>Same size as the object</p></li> <li><p>Image distance equals object distance</p></li> </ul> </div> </div> </div> <h1 class=\"unnumbered\" id=\"refraction-of-light\">2. Refraction of Light</h1> <p>Refraction is the bending of light when it passes from one medium to another with a different optical density, caused by a change in the speed of light.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>For light traveling from medium 1 to medium 2: <span class=\"math display\">\\[n_1 \\sin \\theta_1 = n_2 \\sin \\theta_2\\]</span></p> <ul> <li><p><strong>Less dense to denser medium (e.g., air to glass):</strong> Light bends <em>towards</em> the normal. Speed decreases.</p></li> <li><p><strong>Denser to less dense medium (e.g., water to air):</strong> Light bends <em>away from</em> the normal. Speed increases.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"total-internal-reflection-tir\">3. Total Internal Reflection (TIR)</h1> <p>When light travels from an optically denser medium to a less dense medium, and the angle of incidence exceeds a certain value, all light is reflected back into the denser medium.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ol> <li><p>Light must travel from an <strong>optically denser</strong> medium to an <strong>optically less dense</strong> medium.</p></li> <li><p>The angle of incidence (<span class=\"math inline\">\\(i\\)</span>) must be <strong>greater than the critical angle (<span class=\"math inline\">\\(c\\)</span>)</strong>.</p></li> </ol> <p><strong>Critical Angle Formula</strong> <span class=\"math display\">\\[\\sin c = \\frac{n_2}{n_1}\\]</span></p> </div> </div> ",
      "3B": "<div class=\"center\"> <p><span><strong>3B Lenses</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"types-of-lenses-ray-refraction\">1. Types of Lenses &amp; Ray Refraction</h1> <p>Lenses use refraction to bend light and form images. There are two main types:</p> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Lens Type</strong></th> <th style=\"text-align: left;\"><strong>Shape</strong></th> <th style=\"text-align: left;\"><strong>Effect on Parallel Rays</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Convex Lens<br /> (Converging Lens)</strong></td> <td style=\"text-align: left;\">Thicker in the middle.</td> <td style=\"text-align: left;\">Converges parallel rays to a <strong>real principal focus</strong> (<span class=\"math inline\">\\(F\\)</span>).</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Concave Lens<br /> (Diverging Lens)</strong></td> <td style=\"text-align: left;\">Thinner in the middle.</td> <td style=\"text-align: left;\">Diverges parallel rays. They appear to come from a <strong>virtual principal focus</strong> (<span class=\"math inline\">\\(F\\)</span>).</td> </tr> </tbody> </table> <div class=\"tcolorbox\"> <ul> <li><p><strong>Ray 1 (Parallel Ray):</strong> A ray parallel to the principal axis…<br /> <strong>Convex:</strong> is refracted through the principal focus (<span class=\"math inline\">\\(F\\)</span>) on the other side.<br /> <strong>Concave:</strong> is refracted such that it appears to diverge from the principal focus (<span class=\"math inline\">\\(F\\)</span>) on the same side.</p> </li> <li><p><strong>Ray 2 (Centre Ray):</strong> A ray passing through the optical centre (<span class=\"math inline\">\\(C\\)</span>) travels straight on without deviation for both types of lenses.</p> </li> <li><p><strong>Ray 3 (Focal Ray):</strong><br /> <strong>Convex:</strong> A ray passing through the focus (<span class=\"math inline\">\\(F\\)</span>) is refracted parallel to the principal axis.<br /> <strong>Concave:</strong> A ray heading towards the focus (<span class=\"math inline\">\\(F\\)</span>) on the opposite side is refracted parallel to the principal axis.</p> </li> </ul> </div> <h1 class=\"unnumbered\" id=\"real-vs-virtual-images\">2. Real vs Virtual Images</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Feature</strong></th> <th style=\"text-align: left;\"><strong>Real Image</strong></th> <th style=\"text-align: left;\"><strong>Virtual Image</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Formation</strong></td> <td style=\"text-align: left;\">Formed by <strong>actual intersection</strong> of light rays.</td> <td style=\"text-align: left;\">Formed by <strong>apparent intersection</strong> of extended light rays.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Screen</strong></td> <td style=\"text-align: left;\">Can be <strong>captured on a screen</strong>.</td> <td style=\"text-align: left;\"><strong>Cannot</strong> be captured on a screen.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Orientation</strong></td> <td style=\"text-align: left;\">Always <strong>inverted</strong> (upside down).</td> <td style=\"text-align: left;\">Always <strong>erect</strong> (upright).</td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"how-moving-the-object-affects-the-image\">3. How Moving the Object Affects the Image</h1> <p>Let <span class=\"math inline\">\\(u\\)</span> be the object distance and <span class=\"math inline\">\\(f\\)</span> be the focal length.</p> <div class=\"tcolorbox\"> <p>As the object moves closer to the lens from infinity, the image moves further away and becomes larger.</p> <ul> <li><div class=\"minipage\"> <p><span class=\"math inline\">\\(u\\)</span> at infinity (<span class=\"math inline\">\\(u \\to \\infty\\)</span>): <strong>Real, inverted, point-sized at <span class=\"math inline\">\\(F\\)</span></strong>. (e.g., Telescope objective)</p> </div></li> <li><div class=\"minipage\"> <p><span class=\"math inline\">\\(u &gt; 2f\\)</span>: <strong>Real, inverted, diminished</strong>. (e.g., Camera)</p> </div></li> <li><div class=\"minipage\"> <p><span class=\"math inline\">\\(u = 2f\\)</span>: <strong>Real, inverted, same size</strong>.</p> </div></li> <li><div class=\"minipage\"> <p><span class=\"math inline\">\\(f &lt; u &lt; 2f\\)</span>: <strong>Real, inverted, magnified</strong>. (e.g., Projector)</p> </div></li> <li><div class=\"minipage\"> <p><span class=\"math inline\">\\(u = f\\)</span>: <strong>Image at infinity</strong>.</p> </div></li> <li><div class=\"minipage\"> <p><span class=\"math inline\">\\(u &lt; f\\)</span>: <strong>Virtual, erect, magnified</strong>. (e.g., Magnifying glass)</p> </div></li> </ul> </div> <div class=\"tcolorbox\"> <p>A concave lens <strong>always</strong> forms a virtual, erect, and diminished image on the same side as the object.</p> <ul> <li><div class=\"minipage\"> <p><span class=\"math inline\">\\(u\\)</span> at infinity (<span class=\"math inline\">\\(u \\to \\infty\\)</span>): <strong>Virtual, erect, point-sized at <span class=\"math inline\">\\(F&#39;\\)</span></strong>.</p> </div></li> <li><div class=\"minipage\"> <p>Object at any finite distance (<span class=\"math inline\">\\(u\\)</span>): <strong>Virtual, erect, and diminished</strong>. The image is located <strong>between the object and the lens</strong>.</p> </div></li> </ul> </div> <h1 class=\"unnumbered\" id=\"linear-magnification-of-images\">4. Linear Magnification of Images</h1> <div class=\"tcolorbox\"> <p>The linear magnification (<span class=\"math inline\">\\(m\\)</span>) is defined as the ratio of the image height to the object height: <span class=\"math display\">\\[\\begin{equation*} m = \\frac{h_i}{h_o} = \\frac{v}{u} \\end{equation*}\\]</span> where:</p> <ul> <li><p><span class=\"math inline\">\\(h_i\\)</span>: image height</p></li> <li><p><span class=\"math inline\">\\(h_o\\)</span>: object height</p></li> <li><p><span class=\"math inline\">\\(v\\)</span>: image distance</p></li> <li><p><span class=\"math inline\">\\(u\\)</span>: object distance</p></li> </ul> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Value of <span class=\"math inline\">\\(m\\)</span></strong></th> <th style=\"text-align: left;\"><strong>Meaning</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><span class=\"math inline\">\\(m &lt; 1\\)</span></td> <td style=\"text-align: left;\">Image is <strong>diminished</strong></td> </tr> <tr> <td style=\"text-align: left;\"><span class=\"math inline\">\\(m = 1\\)</span></td> <td style=\"text-align: left;\">Image size is the <strong>same as object size</strong></td> </tr> <tr> <td style=\"text-align: left;\"><span class=\"math inline\">\\(m &gt; 1\\)</span></td> <td style=\"text-align: left;\">Image is <strong>magnified</strong></td> </tr> </tbody> </table> </div> <h1 class=\"unnumbered\" id=\"lens-formula\">5. Lens Formula</h1> <div class=\"tcolorbox\"> <p>The relationship between the object distance (<span class=\"math inline\">\\(u\\)</span>), image distance (<span class=\"math inline\">\\(v\\)</span>), and focal length (<span class=\"math inline\">\\(f\\)</span>) is given by: <span class=\"math display\">\\[\\begin{equation*} \\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f} \\end{equation*}\\]</span></p> <p><strong>The Real-is-Positive Convention:</strong></p> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Variable</strong></th> <th style=\"text-align: left;\"><strong>Sign Convention</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><span class=\"math inline\">\\(u\\)</span></td> <td style=\"text-align: left;\">Always <strong>positive</strong></td> </tr> <tr> <td style=\"text-align: left;\"><span class=\"math inline\">\\(v\\)</span></td> <td style=\"text-align: left;\"><strong>Positive</strong> for a real image; <strong>negative</strong> for a virtual image</td> </tr> <tr> <td style=\"text-align: left;\"><span class=\"math inline\">\\(f\\)</span></td> <td style=\"text-align: left;\"><strong>Positive</strong> for a convex lens; <strong>negative</strong> for a concave lens</td> </tr> </tbody> </table> </div> ",
      "3C": "<div class=\"center\"> <p><span><strong>3C Nature of Waves</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"types-of-waves\">1. Types of Waves</h1> <p>A wave transfers energy from one place to another without transferring matter.</p> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Wave Type</strong></th> <th style=\"text-align: left;\"><strong>Particle Motion</strong></th> <th style=\"text-align: left;\"><strong>Key Features</strong></th> <th style=\"text-align: left;\"><strong>Examples</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Transverse Wave</strong></td> <td style=\"text-align: left;\">Perpendicular (<span class=\"math inline\">\\(\\perp\\)</span>) to the direction of wave travel.</td> <td style=\"text-align: left;\">Has <strong>Crests</strong> (highest points) and <strong>Troughs</strong> (lowest points).</td> <td style=\"text-align: left;\">Water waves, Light (EM waves), waves on a string.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Longitudinal Wave</strong></td> <td style=\"text-align: left;\">Parallel (<span class=\"math inline\">\\(\\parallel\\)</span>) to the direction of wave travel.</td> <td style=\"text-align: left;\">Has <strong>Compressions</strong> and <strong>Rarefactions</strong>.</td> <td style=\"text-align: left;\">Sound waves, P-waves.</td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"basic-wave-properties\">2. Basic Wave Properties</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Property</strong></th> <th style=\"text-align: left;\"><strong>Symbol</strong></th> <th style=\"text-align: left;\"><strong>Definition</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Amplitude</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(A\\)</span> (m)</td> <td style=\"text-align: left;\">The maximum displacement from rest position.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Wavelength</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\lambda\\)</span> (m)</td> <td style=\"text-align: left;\">Distance between two consecutive points in phase.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Period</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(T\\)</span> (s)</td> <td style=\"text-align: left;\">The time taken to produce one complete wave.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Frequency</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(f\\)</span> (Hz)</td> <td style=\"text-align: left;\">The number of complete waves produced per second. <span class=\"math inline\">\\(f = \\frac{1}{T}\\)</span></td> </tr> </tbody> </table> <div class=\"minipage\"> <div class=\"tcolorbox\"> <div class=\"minipage\"> <p>The speed of a wave (<span class=\"math inline\">\\(v\\)</span>) is related to its<br /> frequency and wavelength: <span class=\"math display\">\\[v = f \\lambda\\]</span></p> <ul> <li><p><span class=\"math inline\">\\(v\\)</span> = Wave speed (m s<span class=\"math inline\">\\(^{-1}\\)</span>)</p></li> <li><p><span class=\"math inline\">\\(f\\)</span> = Frequency (Hz)</p></li> <li><p><span class=\"math inline\">\\(\\lambda\\)</span> = Wavelength (m)</p></li> </ul> </div> </div> </div> <h1 class=\"unnumbered\" id=\"mechanical-waves\">3. Mechanical Waves</h1> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p>A mechanical wave requires a medium to travel.</p></li> <li><p>Both sound waves and waves along a spring (or string) are mechanical waves.</p></li> <li><p>The speed <span class=\"math inline\">\\(v\\)</span> of waves along a spring is given by: <span class=\"math display\">\\[v = \\sqrt{\\frac{T}{\\mu}}\\]</span> where <span class=\"math inline\">\\(T\\)</span> is the tension of the spring and <span class=\"math inline\">\\(\\mu\\)</span> is the mass per unit length.</p></li> <li><p>The wave speed of a mechanical wave is independent of its frequency.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"wave-graphs\">4. Wave Graphs</h1> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>This graph shows a “snapshot” of the whole wave at a specific instant in time.</p> <div class=\"minipage\"> <ul> <li><p><strong>x-axis:</strong> Distance from the source (<span class=\"math inline\">\\(d\\)</span>)</p></li> <li><p><strong>y-axis:</strong> Displacement (<span class=\"math inline\">\\(s\\)</span>)</p></li> <li><p><strong>What you can find:</strong> Amplitude (<span class=\"math inline\">\\(A\\)</span>), Wavelength (<span class=\"math inline\">\\(\\lambda\\)</span>)</p></li> </ul> </div> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>This graph tracks the motion of a <strong>single particle</strong> over a period of time.</p> <div class=\"minipage\"> <ul> <li><p><strong>x-axis:</strong> Time (<span class=\"math inline\">\\(t\\)</span>)</p></li> <li><p><strong>y-axis:</strong> Displacement (<span class=\"math inline\">\\(s\\)</span>)</p></li> <li><p><strong>What you can find:</strong> Amplitude (<span class=\"math inline\">\\(A\\)</span>), Period (<span class=\"math inline\">\\(T\\)</span>)</p></li> </ul> </div> </div> </div> ",
      "3D": "<div class=\"center\"> <p><span><strong>3D Wave Phenomena</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"ripple-tank-illustration\">1. Ripple Tank Illustration</h1> <p>A ripple tank is used to study the behavior of water waves in a laboratory. A light source above the tank projects the wave pattern onto a screen below.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Bright fringes:</strong> Act like convex lenses, formed by wave <strong>crests</strong>.</p></li> <li><p><strong>Dark fringes:</strong> Act like concave lenses, formed by wave <strong>troughs</strong>.</p></li> <li><p>The distance between two consecutive bright fringes equals one <strong>wavelength (<span class=\"math inline\">\\(\\lambda\\)</span>)</strong>.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"wave-reflection\">2. Wave Reflection</h1> <p>When a wave hits a barrier, it bounces back. This is called reflection.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <div class=\"minipage\"> <p><span class=\"math display\">\\[\\text{Angle of Incidence } (i) = \\text{Angle of Reflection } (r)\\]</span></p> <p><strong>Key Properties after Reflection:</strong></p> <ul> <li><p>Speed (<span class=\"math inline\">\\(v\\)</span>): <strong>Unchanged</strong></p></li> <li><p>Frequency (<span class=\"math inline\">\\(f\\)</span>): <strong>Unchanged</strong></p></li> <li><p>Wavelength (<span class=\"math inline\">\\(\\lambda\\)</span>): <strong>Unchanged</strong></p></li> </ul> </div> </div> </div> <h1 class=\"unnumbered\" id=\"wave-refraction\">3. Wave Refraction</h1> <p>Refraction occurs when a wave travels from one medium to another, changing its speed and usually its direction. For water waves, this happens when depth changes.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <div class=\"minipage\"> <p><span class=\"math display\">\\[\\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2} = \\frac{\\sin \\theta_1}{\\sin \\theta_2}\\]</span></p> <p>Where subscript 1 represents the incident medium (e.g., Deep Water) and subscript 2 represents the refracting medium (e.g., Shallow Water).</p> </div> </div> </div> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Property</strong></th> <th style=\"text-align: left;\"><strong>Deep Water</strong></th> <th style=\"text-align: left;\"><strong>Shallow Water</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Speed (<span class=\"math inline\">\\(v\\)</span>)</strong></td> <td style=\"text-align: left;\">Faster</td> <td style=\"text-align: left;\">Slower</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Wavelength (<span class=\"math inline\">\\(\\lambda\\)</span>)</strong></td> <td style=\"text-align: left;\">Longer</td> <td style=\"text-align: left;\">Shorter</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Frequency (<span class=\"math inline\">\\(f\\)</span>)</strong></td> </tr> <tr> <td style=\"text-align: left;\"><strong>Direction</strong></td> <td style=\"text-align: left;\">Bends away from normal</td> <td style=\"text-align: left;\">Bends towards normal</td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"wave-diffraction\">4. Wave Diffraction</h1> <p>Diffraction is the spreading out of waves when they pass through a gap or around an obstacle.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>The degree of spreading (diffraction) depends on the relationship between the wavelength (<span class=\"math inline\">\\(\\lambda\\)</span>) and the size of the gap or obstacle (<span class=\"math inline\">\\(a\\)</span>).</p> <ul> <li><p><strong>Gap Size (<span class=\"math inline\">\\(a\\)</span>):</strong> A narrower gap (smaller <span class=\"math inline\">\\(a\\)</span>) leads to a <strong>greater</strong> degree of diffraction.</p></li> <li><p><strong>Wavelength (<span class=\"math inline\">\\(\\lambda\\)</span>):</strong> A longer wavelength (larger <span class=\"math inline\">\\(\\lambda\\)</span>) leads to a <strong>greater</strong> degree of diffraction.</p></li> <li><p>When the gap size is roughly equal to the wavelength (<span class=\"math inline\">\\(a \\approx \\lambda\\)</span>), diffraction is highly noticeable. If the gap is much larger than the wavelength (<span class=\"math inline\">\\(a \\gg \\lambda\\)</span>), diffraction is negligible and the wave travels mostly straight.</p></li> <li><p>Speed, frequency, and wavelength remain <strong>unchanged</strong> during diffraction.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"wave-interference\">5. Wave Interference</h1> <p>When two waves meet, they superpose (add up) to form a new wave. The <strong>basic requirement</strong> for an observable and stable interference pattern is that the waves must come from <strong>coherent sources</strong>.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><strong>Coherent sources</strong> are defined as sources that possess the following properties:</p> <ul> <li><p><strong>Same frequency</strong> (and thus the same wavelength).</p></li> <li><p><strong>Constant phase difference</strong> over time.</p></li> <li><p><strong>Similar amplitude</strong> (for complete destructive interference to occur).</p></li> </ul> </div> </div> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Type</strong></th> <th style=\"text-align: left;\"><strong>Condition</strong></th> <th style=\"text-align: left;\"><strong>Path Difference (<span class=\"math inline\">\\(\\Delta d\\)</span>)</strong></th> <th style=\"text-align: left;\"><strong>Result</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Constructive Interference</strong></td> <td style=\"text-align: left;\">Crest meets Crest OR Trough meets Trough</td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\color{blue} n\\lambda\\)</span><br /> (where <span class=\"math inline\">\\(n = 0, 1, 2\\dots\\)</span>)</td> <td style=\"text-align: left;\">Maximum amplitude (Antinode)</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Destructive Interference</strong></td> <td style=\"text-align: left;\">Crest meets Trough</td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\color{blue} (n + 0.5)\\lambda\\)</span><br /> (where <span class=\"math inline\">\\(n = 0, 1, 2\\dots\\)</span>)</td> <td style=\"text-align: left;\">Minimum/Zero amplitude (Node)</td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"stationary-standing-waves\">6. Stationary (Standing) Waves</h1> <p>A stationary wave is formed by the superposition of two identical waves (same frequency and amplitude) traveling in opposite directions.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Nodes:</strong> Points that remain permanently at rest (zero amplitude) due to complete destructive interference.</p></li> <li><p><strong>Antinodes:</strong> Points that oscillate with maximum amplitude due to constructive interference.</p></li> <li><p>Distance between two consecutive nodes (or antinodes) = <span class=\"math inline\">\\(\\frac{\\lambda}{2}\\)</span>.</p></li> <li><p>Unlike progressive waves, stationary waves <strong>do not transfer energy</strong> from one place to another.</p></li> </ul> </div> </div> ",
      "3E": "<div class=\"center\"> <p><span><strong>3E Light Wave</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"electromagnetic-em-waves\">1. Electromagnetic (EM) Waves</h1> <p>Light is a type of electromagnetic wave. All EM waves are transverse waves that can travel through a vacuum at the speed of light (<span class=\"math inline\">\\(c = 3 \\times 10^8 \\text{ m s}^{-1}\\)</span>).</p> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>EM Wave</strong></th> <th style=\"text-align: left;\"><strong>Wavelength Trend</strong></th> <th style=\"text-align: left;\"><strong>Common Uses</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Radio Waves</strong></td> <td style=\"text-align: left;\">Longest <span class=\"math inline\">\\(\\lambda\\)</span>, Lowest <span class=\"math inline\">\\(f\\)</span></td> <td style=\"text-align: left;\">Broadcasting, communications</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Microwaves</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\downarrow\\)</span></td> <td style=\"text-align: left;\">Radar, cooking, satellite comms</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Infrared (IR)</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\downarrow\\)</span></td> <td style=\"text-align: left;\">Remote controls, thermal imaging</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Visible Light</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\sim 400\\text{ nm} - 700\\text{ nm}\\)</span></td> <td style=\"text-align: left;\">Vision, optical fibres</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Ultraviolet (UV)</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\downarrow\\)</span></td> <td style=\"text-align: left;\">Sterilization, fluorescent tubes</td> </tr> <tr> <td style=\"text-align: left;\"><strong>X-rays</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\downarrow\\)</span></td> <td style=\"text-align: left;\">Medical imaging, security scanning</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Gamma Rays</strong></td> <td style=\"text-align: left;\">Shortest <span class=\"math inline\">\\(\\lambda\\)</span>, Highest <span class=\"math inline\">\\(f\\)</span></td> <td style=\"text-align: left;\">Cancer treatment, sterilization</td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"light-reflection-refraction\">2. Light Reflection &amp; Refraction</h1> <p>Like all waves, light undergoes reflection and refraction.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>When white light passes through a glass prism, it splits into a spectrum of colors (Red, Orange, Yellow, Green, Blue, Indigo, Violet).</p> <ul> <li><p><strong>Reason:</strong> Different colors of light have different speeds in a medium (like glass), meaning the medium has a slightly different refractive index for each color.</p></li> <li><p><strong>Red light:</strong> Travels fastest in glass, bends the <strong>least</strong>.</p></li> <li><p><strong>Violet light:</strong> Travels slowest in glass, bends the <strong>most</strong>.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"light-diffraction\">3. Light Diffraction</h1> <p>Light can diffract (spread out) when passing through narrow slits or around obstacles. However, because the wavelength of visible light is very short (<span class=\"math inline\">\\(400 - 700 \\text{ nm}\\)</span>), the slit must be extremely narrow to observe significant diffraction.</p> <h1 class=\"unnumbered\" id=\"youngs-double-slit-experiment\">4. Young’s Double Slit Experiment</h1> <p>This experiment proves the wave nature of light by demonstrating interference.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>To form a stable interference pattern, the waves must come from <strong>coherent sources</strong>. Two separate light bulbs emit light randomly, meaning their phase difference changes constantly. By using one source and splitting it through two slits, the light emerging from both slits has the <strong>same frequency</strong> and a <strong>constant phase difference</strong>, fulfilling the requirement for coherent sources.</p> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <div class=\"minipage\"> <p><span class=\"math display\">\\[\\Delta y = \\frac{\\lambda D}{a}\\]</span></p> <ul> <li><p><span class=\"math inline\">\\(\\Delta y\\)</span>: Separation between consecutive bright (or dark) fringes</p></li> <li><p><span class=\"math inline\">\\(\\lambda\\)</span>: Wavelength of light</p></li> <li><p><span class=\"math inline\">\\(D\\)</span>: Distance from slits to screen</p></li> <li><p><span class=\"math inline\">\\(a\\)</span>: Slit separation</p></li> </ul> </div> </div> </div> <h1 class=\"unnumbered\" id=\"diffraction-grating\">5. Diffraction Grating</h1> <p>A diffraction grating consists of thousands of parallel, closely spaced slits. It produces an interference pattern that is much sharper and brighter than a double slit.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <div class=\"minipage\"> <p><span class=\"math display\">\\[d \\sin \\theta = n\\lambda\\]</span></p> <ul> <li><p><span class=\"math inline\">\\(d\\)</span>: Grating spacing (distance between adjacent slits, <span class=\"math inline\">\\(d = \\frac{1}{N}\\)</span> where N is lines per mm)</p></li> <li><p><span class=\"math inline\">\\(\\theta\\)</span>: Angle of diffraction</p></li> <li><p><span class=\"math inline\">\\(n\\)</span>: Order of maximum (<span class=\"math inline\">\\(0, 1, 2\\dots\\)</span>)</p></li> <li><p><span class=\"math inline\">\\(\\lambda\\)</span>: Wavelength</p></li> <li><p><strong>Highest Order (<span class=\"math inline\">\\(n_{\\max}\\)</span>):</strong> For finding the highest order, since <span class=\"math inline\">\\(\\sin \\theta \\le 1\\)</span>, use <span class=\"math display\">\\[n_{\\max} \\le \\frac{d}{\\lambda}\\]</span> (round down to integer)</p></li> </ul> </div> </div> </div> ",
      "3F": "<div class=\"center\"> <p><span><strong>3F Sound Wave</strong></span></p> </div> <h1 id=\"basics-of-sound-waves\">Basics of Sound Waves</h1> <p>Sound is a mechanical wave produced by vibrating objects. It travels through a medium by causing the particles of the medium to vibrate.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Longitudinal Wave:</strong> The particles of the medium vibrate parallel to the direction of wave travel, forming <strong>compressions</strong> (high pressure) and <strong>rarefactions</strong> (low pressure).</p></li> <li><p><strong>Requires a Medium:</strong> Sound <strong>cannot</strong> travel through a vacuum. It needs a solid, liquid, or gas to propagate.</p></li> <li><p><strong>Speed of Sound:</strong> Sound travels fastest in solids, slower in liquids, and slowest in gases. (e.g., <span class=\"math inline\">\\(v_{solid} &gt; v_{liquid} &gt; v_{gas}\\)</span>). In air at room temperature, it is about <span class=\"math inline\">\\(340 \\text{ m s}^{-1}\\)</span>.</p></li> </ul> </div> </div> <h1 id=\"sound-vs-light\">Sound vs Light</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Property</strong></th> <th style=\"text-align: left;\"><strong>Sound Wave</strong></th> <th style=\"text-align: left;\"><strong>Light Wave</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Wave Type</strong></td> <td style=\"text-align: left;\">Longitudinal Wave</td> <td style=\"text-align: left;\">Transverse Wave (EM Wave)</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Medium Requirement</strong></td> <td style=\"text-align: left;\">Requires a medium (Cannot travel in vacuum)</td> <td style=\"text-align: left;\">No medium required (Can travel in vacuum)</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Speed in Air</strong></td> <td style=\"text-align: left;\">Approx. <span class=\"math inline\">\\(340 \\text{ m s}^{-1}\\)</span></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(3 \\times 10^8 \\text{ m s}^{-1}\\)</span></td> </tr> <tr> <td style=\"text-align: left;\"><strong>Speed in different media</strong></td> <td style=\"text-align: left;\">Solid <span class=\"math inline\">\\(&gt;\\)</span> Liquid <span class=\"math inline\">\\(&gt;\\)</span> Gas</td> <td style=\"text-align: left;\">Vacuum <span class=\"math inline\">\\(&gt;\\)</span> Gas <span class=\"math inline\">\\(&gt;\\)</span> Liquid <span class=\"math inline\">\\(&gt;\\)</span> Solid</td> </tr> </tbody> </table> <h1 id=\"musical-notes\">Musical Notes</h1> <p>Musical sounds have three main characteristics that distinguish them from one another.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Loudness vs Amplitude:</strong> The loudness of a sound depends on its <strong>amplitude</strong>. A larger amplitude produces a louder sound.</p></li> <li><p><strong>Pitch vs Frequency:</strong> The pitch of a sound depends on its <strong>frequency</strong>. A higher frequency produces a higher pitch (e.g., a squeaky voice).</p></li> <li><p><strong>Sound Quality (Timbre) vs Waveform:</strong> The quality of a sound depends on its <strong>waveform</strong>. This allows us to distinguish between different instruments (like a piano and a violin) playing the same note at the same loudness.</p></li> </ul> </div> </div> <h1 id=\"ultrasound\">Ultrasound</h1> <p>The human ear can typically hear sound frequencies between <strong>20 Hz and 20,000 Hz</strong>.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Ultrasound refers to sound waves with a frequency <strong>higher than 20,000 Hz</strong>. Because the frequency is too high, it is inaudible to humans, though some animals like bats and dolphins can hear and use it.</p> </div> </div> <h1 id=\"applications-of-ultrasound\">Applications of Ultrasound</h1> <p>Because ultrasound has a high frequency and short wavelength, it diffracts less and can be focused into a narrow beam, making it very useful in various fields.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Ships use ultrasound to measure the depth of the ocean or detect submarines/fish. A pulse is sent down, and the time taken for the echo to return is measured.</p> <p><span class=\"math display\">\\[d = \\frac{v \\times t}{2}\\]</span></p> <div class=\"center\"> <p>(Where <span class=\"math inline\">\\(d\\)</span> is depth, <span class=\"math inline\">\\(v\\)</span> is speed of sound in water, and <span class=\"math inline\">\\(t\\)</span> is the total round-trip time.)</p> </div> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Prenatal Scans:</strong> Ultrasound is used to examine fetuses in the womb. It is much safer than X-rays because it does not use ionizing radiation.</p></li> <li><p><strong>Detecting Flaws:</strong> Similar principles are used in industry to detect cracks inside metal pipes or airplane parts without breaking them.</p></li> </ul> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>High-frequency vibrations in a liquid create tiny bubbles that rapidly expand and collapse (cavitation). This process effectively knocks dirt off small or intricate items like jewelry, watches, and spectacles.</p> </div> </div> ",
      "4A": "<div class=\"center\"> <p><span><strong>4A Electrostatics</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"basics-of-charges-attraction-repulsion\">1. Basics of Charges, Attraction &amp; Repulsion</h1> <p>There are two types of electric charges: positive (+) and negative (-). The SI unit of charge is the Coulomb (C).</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Like charges repel:</strong> Positive repels positive, negative repels negative.</p></li> <li><p><strong>Unlike charges attract:</strong> Positive attracts negative.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"charging-processes\">2. Charging Processes</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Process</strong></th> <th style=\"text-align: left;\"><strong>Mechanism</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Friction</strong></td> <td style=\"text-align: left;\">Rubbing two different insulators together transfers electrons from one to the other.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Induction</strong></td> <td style=\"text-align: left;\">Bringing a charged object near a neutral conductor causes charge separation. Grounding it leaves it with a net charge.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Sharing / Contact</strong></td> <td style=\"text-align: left;\">Touching a charged conductor to a neutral one shares the charge between them.</td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"breakdown-of-air-insulation-lightning\">3. Breakdown of Air Insulation &amp; Lightning</h1> <p>Air is normally an insulator. However, under a very strong electric field, air molecules can be ionized, turning air into a conductor.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Spark Discharge:</strong> The sudden flow of charges through ionized air, producing light and heat.</p></li> <li><p><strong>Lightning:</strong> A massive natural spark discharge between clouds or between a cloud and the ground.</p></li> <li><p><strong>Lightning Rods:</strong> Use “point action” (charges concentrate at sharp points) to safely guide lightning to the ground.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"applications-of-electrostatics\">4. Applications of Electrostatics</h1> <p>Electrostatics is widely used in daily life and industry:</p> <ul> <li><p><strong>Photocopiers &amp; Laser Printers:</strong> Use static electricity to attract toner to specific areas on a drum.</p></li> <li><p><strong>Electrostatic Precipitators:</strong> Remove dust and smoke particles from factory chimneys by charging them and attracting them to collecting plates.</p></li> <li><p><strong>Spray Painting:</strong> Paint droplets are given the same charge so they repel each other (fine mist) and are attracted to the grounded object being painted.</p></li> </ul> <h1 class=\"unnumbered\" id=\"coulombs-law\">5. Coulomb’s Law</h1> <p>Calculates the electric force between two point charges.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[F = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Q_1 Q_2}{r^2}\\]</span> <span class=\"math inline\">\\(F\\)</span>: Force (N), <span class=\"math inline\">\\(Q_1, Q_2\\)</span>: Charges (C), <span class=\"math inline\">\\(r\\)</span>: Distance (m), <span class=\"math inline\">\\(\\varepsilon_0\\)</span>: Permittivity of free space.</p> </div> </div> <h1 class=\"unnumbered\" id=\"electric-field-electric-force\">6. Electric Field &amp; Electric Force</h1> <p>An electric field is a region where a charge experiences an electric force.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Defined as the electric force per unit positive charge. <span class=\"math display\">\\[E = \\frac{F}{q}\\]</span> <strong>Direction:</strong> The direction of the force acting on a positive test charge.</p> </div> </div> <h1 class=\"unnumbered\" id=\"electric-field-of-a-point-charge-parallel-plates\">7. Electric Field of a Point Charge &amp; Parallel Plates</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Field Source</strong></th> <th style=\"text-align: center;\"><strong>Formula</strong></th> <th style=\"text-align: left;\"><strong>Characteristics</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Point Charge</strong></td> <td style=\"text-align: center;\"><span class=\"math inline\">\\(\\displaystyle E = \\frac{Q}{4\\pi\\varepsilon_0 r^2}\\)</span></td> <td style=\"text-align: left;\">Radial field. Field strength decreases with the square of the distance.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Parallel Plates</strong></td> <td style=\"text-align: center;\"><span class=\"math inline\">\\(\\displaystyle E = \\frac{V}{d}\\)</span></td> <td style=\"text-align: left;\">Uniform field between the plates (except at the edges). Field lines are parallel and equally spaced.</td> </tr> </tbody> </table> ",
      "4B": "<div class=\"center\"> <p><span><strong>4B Electric Circuit</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"basic-circuit-concepts\">1. Basic Circuit Concepts</h1> <div class=\"center\"> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Concept</strong></th> <th style=\"text-align: left;\"><strong>Definition</strong></th> <th style=\"text-align: left;\"><strong>Formula &amp; Unit</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Current (I)</strong></td> <td style=\"text-align: left;\">Rate of flow of electric charge.</td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\displaystyle I = \\frac{Q}{t}\\)</span><br /> Unit: Ampere (A)</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Potential Difference (V)</strong></td> <td style=\"text-align: left;\">Work done per unit charge to move it between two points.</td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\displaystyle V = \\frac{W}{Q}\\)</span><br /> Unit: Volt (V)</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Electromotive Force (e.m.f., <span class=\"math inline\">\\(\\varepsilon\\)</span>)</strong></td> <td style=\"text-align: left;\">Electrical energy supplied by a source per unit charge.</td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\displaystyle \\varepsilon = \\frac{W}{Q}\\)</span><br /> Unit: Volt (V)</td> </tr> </tbody> </table> </div> <h1 class=\"unnumbered\" id=\"resistance-ohms-law\">2. Resistance &amp; Ohm’s Law</h1> <p>Ohm’s Law states that the current through a conductor is directly proportional to the potential difference across it, provided its temperature remains constant.</p> <div class=\"center\"> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[V = IR\\]</span> Where <span class=\"math inline\">\\(V\\)</span> is voltage (V), <span class=\"math inline\">\\(I\\)</span> is current (A), and <span class=\"math inline\">\\(R\\)</span> is resistance (<span class=\"math inline\">\\(\\Omega\\)</span>).</p> </div> </div> </div> <p>The resistance of a wire depends on its length <span class=\"math inline\">\\(l\\)</span> and cross section area <span class=\"math inline\">\\(A\\)</span>.</p> <div class=\"center\"> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[R = \\rho \\frac{l}{A}\\]</span> Where <span class=\"math inline\">\\(\\rho\\)</span> is the resistivity of the material of the wire.</p> </div> </div> </div> <h1 class=\"unnumbered\" id=\"series-and-parallel-circuits\">3. Series and Parallel Circuits</h1> <div class=\"center\"> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Property</strong></th> <th style=\"text-align: left;\"><strong>Series Circuit</strong></th> <th style=\"text-align: left;\"><strong>Parallel Circuit</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Diagram</strong></td> </tr> <tr> <td style=\"text-align: left;\"><strong>Current (I)</strong></td> <td style=\"text-align: left;\">Same everywhere:<br /> <span class=\"math inline\">\\(I = I_1 = I_2 = \\dots\\)</span></td> <td style=\"text-align: left;\">Sum of branches:<br /> <span class=\"math inline\">\\(I = I_1 + I_2 + \\dots\\)</span></td> </tr> <tr> <td style=\"text-align: left;\"><strong>Voltage (V)</strong></td> <td style=\"text-align: left;\">Sum of components:<br /> <span class=\"math inline\">\\(V = V_1 + V_2 + \\dots\\)</span></td> <td style=\"text-align: left;\">Same across branches:<br /> <span class=\"math inline\">\\(V = V_1 = V_2 = \\dots\\)</span></td> </tr> <tr> <td style=\"text-align: left;\"><strong>Equivalent Resistance (R)</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\displaystyle R_{eq} = R_1 + R_2 + \\dots\\)</span></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\displaystyle \\frac{1}{R_{eq}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots\\)</span></td> </tr> </tbody> </table> </div> <h1 class=\"unnumbered\" id=\"measurement-components\">4. Measurement &amp; Components</h1> <div class=\"center\"> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Ammeter:</strong> Measures current. Must be connected in <strong>series</strong>. An ideal ammeter has <strong>zero</strong> resistance.</p></li> <li><p><strong>Voltmeter:</strong> Measures voltage. Must be connected in <strong>parallel</strong>. An ideal voltmeter has <strong>infinite</strong> resistance.</p></li> </ul> <p><strong>Rheostat</strong></p> <p>A variable resistor used to control current or voltage in a circuit.</p> </div> </div> </div> <h1 class=\"unnumbered\" id=\"potential-divider-short-circuit\">5. Potential Divider &amp; Short Circuit</h1> <div class=\"center\"> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>A circuit that produces an output voltage that is a fraction of its input voltage.</p> <p><span class=\"math display\">\\[V_{out} = V_{in} \\times \\frac{R_1}{R_1 + R_2}\\]</span></p> </div> </div> </div> <div class=\"center\"> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Occurs when a low-resistance path is connected across a component or power supply. Current bypasses the normal load, leading to a massive surge in current which can cause overheating or fire.</p> </div> </div> </div> <h1 class=\"unnumbered\" id=\"ideal-vs-practical-battery\">6. Ideal vs Practical Battery</h1> <p>A practical battery is not perfect; it has an internal resistance (<span class=\"math inline\">\\(r\\)</span>) that uses up some of the energy when current flows.</p> <div class=\"center\"> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[\\varepsilon = V + Ir\\]</span> Or, if connected to an external resistance <span class=\"math inline\">\\(R\\)</span>: <span class=\"math display\">\\[\\varepsilon = I(R + r)\\]</span></p> <ul> <li><p><span class=\"math inline\">\\(\\varepsilon\\)</span>: Electromotive force (e.m.f.)</p></li> <li><p><span class=\"math inline\">\\(V\\)</span>: Terminal voltage (useful voltage available to the circuit)</p></li> <li><p><span class=\"math inline\">\\(Ir\\)</span>: Voltage drop across internal resistance</p></li> </ul> </div> </div> </div> <h1 class=\"unnumbered\" id=\"electrical-power-calculation\">7. Electrical Power Calculation</h1> <p>Electrical power is the rate at which electrical energy is transferred by an electric circuit.</p> <div class=\"center\"> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>The general formula for electrical power (Unit: Watt, W): <span class=\"math display\">\\[P = VI\\]</span> By substituting Ohm’s Law (<span class=\"math inline\">\\(V = IR\\)</span>), we get two more useful forms: <span class=\"math display\">\\[P = I^2R \\quad \\text{and} \\quad P = \\frac{V^2}{R}\\]</span></p> </div> </div> </div> ",
      "4C": "<div class=\"center\"> <p><span><strong>4C Domestic Electricity</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"basics-of-domestic-electricity\">1. Basics of Domestic Electricity</h1> <p>In Hong Kong, the mains supply is <strong>Alternating Current (AC)</strong> with a voltage of <strong>220 V</strong> and a frequency of <strong>50 Hz</strong>.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Rated Voltage:</strong> The normal operating voltage of an appliance.</p></li> <li><p><strong>Rated Power:</strong> The power consumed by the appliance when it operates at its rated voltage.</p></li> </ul> <p>Example: A heater labeled “220 V, 2000 W” will output 2000 W of power <em>only if</em> connected to a 220 V supply.</p> </div> </div> <h1 class=\"unnumbered\" id=\"wires-in-a-mains-cable\">2. Wires in a Mains Cable</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Wire</strong></th> <th style=\"text-align: left;\"><strong>Color Code</strong></th> <th style=\"text-align: left;\"><strong>Function</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Live Wire (L)</strong></td> <td style=\"text-align: left;\">Brown</td> <td style=\"text-align: left;\">Carries current from the supply to the appliance. It is at high voltage (220V).</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Neutral Wire (N)</strong></td> <td style=\"text-align: left;\">Blue</td> <td style=\"text-align: left;\">Provides a return path for the current. It is maintained at around 0V.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Earth Wire (E)</strong></td> <td style=\"text-align: left;\">Yellow &amp; Green</td> <td style=\"text-align: left;\">A safety wire connected to the metal case of the appliance. It carries no current under normal conditions.</td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"safety-devices\">3. Safety Devices</h1> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><strong>Fuses, Circuit Breakers, and Switches MUST ALWAYS be connected to the LIVE WIRE.</strong></p> <p><em>Reason:</em> If installed on the neutral wire, even if the switch is off or the fuse blows, the appliance remains at a high voltage (220V), posing a severe shock hazard!</p> </div> </div> <h1 class=\"unnumbered\" id=\"consumer-unit-ring-circuit\">4. Consumer Unit &amp; Ring Circuit</h1> <p>Electricity enters the house through the mains supply, passes through the kWh meter, and goes to the <strong>Consumer Unit</strong>, which divides the electricity into different parallel circuits (e.g., lighting, sockets, air-conditioners).</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>A special parallel circuit used for mains sockets. The Live, Neutral, and Earth wires form complete loops (rings) starting and ending at the consumer unit.</p> <p><strong>Advantages of a Ring Circuit:</strong></p> <ul> <li><p><strong>Thinner wires can be used:</strong> Current can flow to a socket via two different paths, reducing the current in each path.</p></li> <li><p><strong>Less voltage drop:</strong> The equivalent resistance of the cables is lower.</p></li> <li><p><strong>Easy to add sockets:</strong> New sockets can be easily added anywhere along the ring.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"power-adjustment-cost-of-electricity\">5. Power Adjustment &amp; Cost of Electricity</h1> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>If an appliance is operated at a voltage (<span class=\"math inline\">\\(V_{\\text{actual}}\\)</span>) different from its rated voltage (<span class=\"math inline\">\\(V_{\\text{rated}}\\)</span>), its actual power output changes. Assuming resistance (<span class=\"math inline\">\\(R\\)</span>) remains constant: <span class=\"math display\">\\[P = \\frac{V^2}{R} \\implies P_{\\text{actual}} = \\left( \\frac{V_{\\text{actual}}}{V_{\\text{rated}}} \\right)^2 \\times P_{\\text{rated}}\\]</span></p> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Electricity companies charge based on electrical energy consumed, measured in <strong>kilowatt-hours (kWh)</strong>, commonly known as a “Unit”. <span class=\"math display\">\\[\\text{Energy (kWh)} = \\text{Power (kW)} \\times \\text{Time (hours)}\\]</span> <span class=\"math display\">\\[\\text{Cost} = \\text{Energy (kWh)} \\times \\text{Rate per kWh}\\]</span> <em>Note:</em> <span class=\"math inline\">\\(1 \\text{ kWh} = 1000 \\text{ W} \\times 3600 \\text{ s} = 3.6 \\times 10^6 \\text{ Joules (J)}\\)</span>.</p> </div> </div> ",
      "4D": "<div class=\"center\"> <p><span><strong>4D Magnetic Field</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"basics-of-magnetic-field\">1. Basics of Magnetic Field</h1> <p>A magnetic field is a region where a magnetic material or a moving charge experiences a magnetic force.</p> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Concept</strong></th> <th style=\"text-align: left;\"><strong>Description</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Permanent Magnet</strong></td> <td style=\"text-align: left;\">Retains its magnetism for a long time. Magnetic field lines point from <strong>North (N) to South (S)</strong> outside the magnet.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Magnetic Material</strong></td> <td style=\"text-align: left;\">Materials that can be magnetized or attracted to a magnet (e.g., Iron, Steel, Nickel, Cobalt).</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Earth’s Magnetic Field</strong></td> <td style=\"text-align: left;\">The Earth acts like a giant bar magnet. The geographic North Pole is actually a magnetic <strong>South</strong> pole.</td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"magnetic-field-of-current-carrying-conductors\">2. Magnetic Field of Current-Carrying Conductors</h1> <p>An electric current produces a magnetic field around it. The direction is determined by the <strong>Right-Hand Grip Rule</strong>.</p> <div class=\"center\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Straight Wire:</strong> Magnetic field lines form concentric circles around the wire.</p> <div class=\"minipage\"> <p><strong>Formula:</strong><br /> <span class=\"math display\">\\[B = \\frac{\\mu_0 I}{2 \\pi r}\\]</span></p> <p><span>Where <span class=\"math inline\">\\(r\\)</span> is the radial distance.</span></p> </div> </li> <li><p><strong>Solenoid:</strong> A long coil of wire. The magnetic field inside is strong and uniform. It resembles the field of a bar magnet.</p> <div class=\"minipage\"> <p><strong>Formula:</strong><br /> <span class=\"math display\">\\[B = \\mu_0 n I\\]</span></p> <p><span>Where <span class=\"math inline\">\\(n = \\frac{N}{L}\\)</span> (turns per unit length).</span></p> </div> </li> </ul> <p><strong>Application: Electromagnet</strong><br /> A solenoid with a soft iron core. It can be turned on and off by controlling the current. Used in magnetic cranes, electric bells, and relays.</p> </div> </div> <h1 class=\"unnumbered\" id=\"magnetic-force-on-a-current-carrying-wire\">3. Magnetic Force on a Current-Carrying Wire</h1> <p>When a current-carrying wire is placed in a magnetic field, it experiences a force. The direction is given by <strong>Fleming’s Left-Hand Rule</strong>.</p> <div class=\"center\"> <div class=\"tcolorbox\"> <div class=\"center\"> <table> <tbody> <tr> </tr> <tr> <td style=\"text-align: center;\"><strong>Case 1: <span class=\"math inline\">\\(\\theta = 0^\\circ\\)</span></strong></td> <td style=\"text-align: center;\"><strong>Case 2: <span class=\"math inline\">\\(\\theta\\)</span></strong></td> <td style=\"text-align: center;\"><strong>Case 3: <span class=\"math inline\">\\(\\theta = 90^\\circ\\)</span></strong></td> </tr> </tbody> </table> </div> <p><span class=\"math display\">\\[F = BIl \\sin \\theta\\]</span> Where <span class=\"math inline\">\\(B\\)</span> is magnetic field (Tesla, T), <span class=\"math inline\">\\(I\\)</span> is current (A), <span class=\"math inline\">\\(l\\)</span> is length of wire (m), and <span class=\"math inline\">\\(\\theta\\)</span> is the angle between the wire and the magnetic field.</p> </div> </div> <div class=\"center\"> <div class=\"tcolorbox\"> <div class=\"center\"> <table> <tbody> <tr> </tr> <tr> <td style=\"text-align: center;\"><strong>Same Direction (Attract)</strong></td> <td style=\"text-align: center;\"><strong>Opposite Direction (Repel)</strong></td> </tr> </tbody> </table> </div> <p><strong>Force per unit length:</strong> <span class=\"math display\">\\[\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2 \\pi r}\\]</span> Where <span class=\"math inline\">\\(F/l\\)</span> is the magnetic force per unit length, <span class=\"math inline\">\\(I_1\\)</span> and <span class=\"math inline\">\\(I_2\\)</span> are the currents, and <span class=\"math inline\">\\(r\\)</span> is the separation distance between the wires.</p> </div> </div> <div class=\"center\"> <div class=\"tcolorbox\"> <p>A current-carrying coil in a magnetic field experiences a pair of forces (a couple) that causes it to rotate.</p> <div class=\"minipage\"> <p><strong>Torque Equation:</strong> <span class=\"math display\">\\[\\tau = N I A B \\sin \\theta\\]</span> Where <span class=\"math inline\">\\(\\tau\\)</span> is torque, <span class=\"math inline\">\\(N\\)</span> is number of turns, <span class=\"math inline\">\\(I\\)</span> is current, <span class=\"math inline\">\\(A\\)</span> is area, <span class=\"math inline\">\\(B\\)</span> is magnetic field, and <span class=\"math inline\">\\(\\theta\\)</span> is the angle between the normal to the coil and the magnetic field.</p> <ul> <li><p><strong>Use of Commutator:</strong> A split-ring commutator reverses the direction of current in the coil every half cycle. This ensures the coil continues to rotate in the <strong>same direction</strong>.</p></li> </ul> </div> </div> </div> <h1 class=\"unnumbered\" id=\"magnetic-force-on-a-moving-charge\">4. Magnetic Force on a Moving Charge</h1> <p>A charged particle moving through a magnetic field experiences a force, provided its velocity is not parallel to the field lines.</p> <div class=\"center\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[F = qvB \\sin \\theta\\]</span> Where <span class=\"math inline\">\\(q\\)</span> is the charge (C) and <span class=\"math inline\">\\(v\\)</span> is the velocity (m s<span class=\"math inline\">\\(^{-1}\\)</span>).</p> <p><strong>Circular Motion</strong><br /> If the charge enters the magnetic field perpendicularly (<span class=\"math inline\">\\(\\theta = 90^\\circ\\)</span>), the magnetic force provides the <strong>centripetal force</strong>, causing it to move in a circle.</p> <p><span class=\"math display\">\\[F_B = F_C \\implies qvB = \\frac{mv^2}{r} \\implies r = \\frac{mv}{qB}\\]</span></p> </div> </div> <h1 class=\"unnumbered\" id=\"velocity-selector\">5. Velocity Selector</h1> <p>A device that uses crossed (perpendicular) electric and magnetic fields to select charged particles of a specific velocity.</p> <div class=\"center\"> <div class=\"tcolorbox\"> <p>The electric force (<span class=\"math inline\">\\(F_E = qE\\)</span>) and magnetic force (<span class=\"math inline\">\\(F_B = qvB\\)</span>) act in opposite directions. For a particle to pass through undeflected, the net force must be zero:</p> <p><span class=\"math display\">\\[F_E = F_B \\implies qE = qvB \\implies v = \\frac{E}{B}\\]</span> Only particles with this exact velocity <span class=\"math inline\">\\(v\\)</span> will travel in a straight line.</p> </div> </div> ",
      "4E": "<div class=\"center\"> <p><span><strong>4E Electromagnetic Induction</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"magnetic-flux\">1. Magnetic Flux</h1> <p>Magnetic flux is a measure of the total magnetic field passing through a given area.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[\\Phi = B A \\cos \\theta\\]</span></p> <ul> <li><p><span class=\"math inline\">\\(\\Phi\\)</span>: Magnetic flux in Webers (Wb)</p></li> <li><p><span class=\"math inline\">\\(B\\)</span>: Magnetic field strength in Tesla (T)</p></li> <li><p><span class=\"math inline\">\\(A\\)</span>: Area of the coil in <span class=\"math inline\">\\(m^2\\)</span></p></li> <li><p><span class=\"math inline\">\\(\\theta\\)</span>: Angle of deviation from the maximum flux orientation.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"lenzs-law\">2. Lenz’s Law</h1> <p>Lenz’s Law states that the direction of the induced e.m.f. (and hence induced current) is always such as to <strong>oppose the change</strong> producing it. This is a consequence of the conservation of energy.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Pushing a North pole into a coil:</strong> The end of the coil facing the magnet becomes a North pole to repel the magnet. Work must be done against this repulsion.</p></li> <li><p><strong>Pulling a North pole out of a coil:</strong> The end of the coil facing the magnet becomes a South pole to attract the magnet, opposing its withdrawal.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"faradays-law-wire-cutting\">3. Faraday’s Law &amp; Wire Cutting</h1> <p>Electromagnetic induction occurs when there is a change in magnetic flux linking a circuit, producing an induced e.m.f. (electromotive force).</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[\\varepsilon = -N \\frac{\\Delta \\Phi}{\\Delta t}\\]</span></p> <p>The induced e.m.f. is directly proportional to the rate of change of magnetic flux linkage.</p> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[\\varepsilon = B l v\\]</span></p> <p>Induced e.m.f. when a straight wire of length <span class=\"math inline\">\\(l\\)</span> moves at velocity <span class=\"math inline\">\\(v\\)</span> perpendicularly through a magnetic field <span class=\"math inline\">\\(B\\)</span>. To maintain constant velocity, an external force must be applied to counter the magnetic force: <span class=\"math inline\">\\(F_{\\text{ext}} = F_B = BIl\\)</span>.</p> </div> </div> <h1 class=\"unnumbered\" id=\"generators\">4. Generators</h1> <p>A generator converts mechanical energy into electrical energy by rotating a coil in a magnetic field.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <div class=\"minipage\"> <p>Uses <strong>slip rings</strong> to connect the rotating coil to the external circuit. The output is an alternating current (AC) that varies sinusoidally.</p> <p><strong>Formula for induced e.m.f.:</strong> <span class=\"math display\">\\[\\varepsilon = N A B \\omega \\sin(\\omega t)\\]</span></p> <p>Where <span class=\"math inline\">\\(\\varepsilon\\)</span> is the instantaneous induced e.m.f., <span class=\"math inline\">\\(N\\)</span> is the number of turns in the coil, <span class=\"math inline\">\\(A\\)</span> is the area of the coil, <span class=\"math inline\">\\(B\\)</span> is the magnetic field strength, and <span class=\"math inline\">\\(\\omega\\)</span> is the angular velocity of the coil.</p> <p><em>Note: To make a DC generator, a split-ring commutator is used instead of slip rings, producing a pulsating direct current.</em></p> </div> </div> </div> <h1 class=\"unnumbered\" id=\"eddy-currents-applications\">5. Eddy Currents &amp; Applications</h1> <p>When a solid piece of metal experiences a changing magnetic field, localized circular currents called <strong>eddy currents</strong> are induced within the metal.</p> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Application</strong></th> <th style=\"text-align: left;\"><strong>How it works</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Induction Cooker</strong></td> <td style=\"text-align: left;\">An alternating current in the cooker’s coil produces a rapidly changing magnetic field. This induces large eddy currents in the metal pot above it. The electrical resistance of the pot causes it to heat up rapidly (<span class=\"math inline\">\\(P = I^2R\\)</span>).</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Search Coil</strong></td> <td style=\"text-align: left;\">A small coil used to measure varying magnetic fields. When placed in an AC magnetic field, an e.m.f. is induced in the search coil, which can be measured using a CRO (oscilloscope) or a data logger.</td> </tr> </tbody> </table> ",
      "4F": "<div class=\"center\"> <p><span><strong>4F Alternating Current</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"ac-vs-dc\">1. AC vs DC</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Type</strong></th> <th style=\"text-align: left;\"><strong>Characteristics</strong></th> <th style=\"text-align: left;\"><strong>Examples</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Direct Current (DC)</strong></td> <td style=\"text-align: left;\">Current flows in only <strong>one direction</strong>. The voltage is usually constant over time.</td> <td style=\"text-align: left;\">Batteries, Solar Cells</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Alternating Current (AC)</strong></td> <td style=\"text-align: left;\">Current periodically <strong>reverses its direction</strong>. In HK, the mains supply is sinusoidal AC at 50 Hz.</td> <td style=\"text-align: left;\">Mains electricity, AC Generators</td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"r.m.s.-voltage-and-current\">2. R.M.S. Voltage and Current</h1> <p>The root-mean-square (r.m.s.) value of an AC is the value of the steady DC that would produce the <strong>same heating effect</strong> (power) in a given resistor.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[I_{rms} = \\frac{I_0}{\\sqrt{2}} \\quad \\text{and} \\quad V_{rms} = \\frac{V_0}{\\sqrt{2}}\\]</span></p> <ul> <li><p><span class=\"math inline\">\\(I_0, V_0\\)</span>: Peak current and peak voltage</p></li> <li><p><strong>Average Power:</strong></p></li> </ul> <p><span class=\"math display\">\\[\\bar{P} = V_{rms} I_{rms} = I_{rms}^2 R = \\frac{V_{rms}^2}{R}\\]</span></p> </div> </div> <h1 class=\"unnumbered\" id=\"transformers\">3. Transformers</h1> <p>A transformer changes the voltage of an alternating current using electromagnetic induction. It works with AC, not DC!</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>The ratio of voltages is equal to the ratio of the number of turns in the coils: <span class=\"math display\">\\[\\frac{V_P}{V_S} = \\frac{N_P}{N_S}\\]</span> For an <strong>ideal transformer</strong> (100% efficiency), power input equals power output: <span class=\"math display\">\\[V_P I_P = V_S I_S\\]</span></p> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>In reality, efficiency (<span class=\"math inline\">\\(\\eta\\)</span>) is less than 100% due to energy losses. The efficiency of a non-ideal transformer is given by: <span class=\"math display\">\\[\\eta = \\frac{\\text{Power Output}}{\\text{Power Input}} \\times 100\\% = \\frac{V_S I_S}{V_P I_P} \\times 100\\%\\]</span> The main causes of energy loss include:</p> <ul> <li><p><strong>Joule Heating in Coils:</strong> Heat lost due to the resistance of the copper wires (<span class=\"math inline\">\\(I^2 R\\)</span>).</p></li> <li><p><strong>Eddy Currents in Core:</strong> Changing magnetic fields induce swirling currents in the iron core, causing heating. Reduced by using a laminated core.</p></li> <li><p><strong>Magnetic Loss:</strong> Energy required to repeatedly magnetize and demagnetize the iron core.</p></li> <li><p><strong>Magnetic Flux Leakage:</strong> Not all magnetic flux produced by the primary coil links with the secondary coil.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"long-distance-power-transmission\">4. Long Distance Power Transmission</h1> <p>Electricity is transmitted over long distances at <strong>very high voltages</strong> (e.g., 400 kV) to minimize power loss in the transmission cables.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ol> <li><p>For a given transmitted power <span class=\"math inline\">\\(P = VI\\)</span>, increasing the transmission voltage <span class=\"math inline\">\\(V\\)</span> significantly reduces the current <span class=\"math inline\">\\(I\\)</span>.</p></li> <li><p>The power lost as heat in the cables is given by Joule heating:</p></li> </ol> <p><span class=\"math display\">\\[P_{loss} = I^2 R\\]</span> Since the current <span class=\"math inline\">\\(I\\)</span> is much smaller, the power loss <span class=\"math inline\">\\(I^2 R\\)</span> is drastically reduced.</p> </div> </div> ",
      "5A": "<div class=\"center\"> <p><span><strong>5A Radiation and Radioactivity</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"basics-of-radiation\">1. Basics of Radiation</h1> <p><strong>Nuclear Radiation:</strong> Particles or electromagnetic waves emitted from the unstable nucleus of an atom during radioactive decay.</p> <p><strong>Ionizing Radiation:</strong> Radiation with enough energy to remove electrons from atoms, creating ions.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>GM Tube (Geiger-Müller Tube):</strong> A common device used to detect ionizing radiation. It counts the number of ionizing events.</p></li> <li><p><strong>Background Radiation:</strong> The low-level ionizing radiation present in the environment at all times (e.g., from radon gas, cosmic rays, rocks, and food).</p></li> </ul> <p><em>Note: When measuring the activity of a source, the background count rate must be subtracted from the measured count rate!</em></p> </div> </div> <h1 class=\"unnumbered\" id=\"comparing-types-of-radiation\">2. Comparing Types of Radiation</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Property</strong></th> <th style=\"text-align: left;\"><strong>Alpha (<span class=\"math inline\">\\(\\alpha\\)</span>)</strong></th> <th style=\"text-align: left;\"><strong>Beta (<span class=\"math inline\">\\(\\beta\\)</span>)</strong></th> <th style=\"text-align: left;\"><strong>Gamma (<span class=\"math inline\">\\(\\gamma\\)</span>)</strong></th> <th style=\"text-align: left;\"><strong>X-ray</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Nature</strong></td> <td style=\"text-align: left;\">Helium nucleus (2p, 2n)</td> <td style=\"text-align: left;\">Fast-moving<br /> electron</td> <td style=\"text-align: left;\">High-frequency EM wave</td> <td style=\"text-align: left;\">High-frequency EM wave</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Mass</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\sim\\)</span> 4 u (Heavy)</td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\sim\\)</span> 1/1836 u (Very light)</td> <td style=\"text-align: left;\">0</td> <td style=\"text-align: left;\">0</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Charge</strong></td> <td style=\"text-align: left;\">+2e</td> <td style=\"text-align: left;\">-1e</td> <td style=\"text-align: left;\">0 (Neutral)</td> <td style=\"text-align: left;\">0 (Neutral)</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Speed</strong></td> <td style=\"text-align: left;\"><span class=\"math inline\">\\(\\sim\\)</span> 0.1 c</td> <td style=\"text-align: left;\">Up to <span class=\"math inline\">\\(\\sim\\)</span> 0.9 c</td> <td style=\"text-align: left;\">c (Speed of light)</td> <td style=\"text-align: left;\">c (Speed of light)</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Ionizing Power</strong></td> <td style=\"text-align: left;\"><strong>Very High</strong></td> <td style=\"text-align: left;\">Moderate</td> <td style=\"text-align: left;\"><strong>Low</strong></td> <td style=\"text-align: left;\">Low</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Range in Air</strong></td> <td style=\"text-align: left;\">A few cm</td> <td style=\"text-align: left;\">A few meters</td> <td style=\"text-align: left;\">Infinite (follows inverse square law)</td> <td style=\"text-align: left;\">Infinite</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Penetrating Power</strong></td> <td style=\"text-align: left;\">Stopped by a sheet of paper</td> <td style=\"text-align: left;\">Stopped by <span class=\"math inline\">\\(\\sim\\)</span>5 mm of Aluminium</td> <td style=\"text-align: left;\">Reduced by thick Lead / Concrete</td> <td style=\"text-align: left;\">Reduced by Lead</td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"radioactive-decay-activity\">3. Radioactive Decay &amp; Activity</h1> <p>Radioactive decay is a spontaneous and random process.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Activity (<span class=\"math inline\">\\(A\\)</span>):</strong> The number of disintegrations per second. Unit: Becquerel (Bq).</p></li> <li><p><strong>Decay Constant (<span class=\"math inline\">\\(k\\)</span>):</strong> The probability of decay of a nucleus per unit time.</p></li> </ul> <p><span class=\"math display\">\\[A = k N\\]</span></p> <p>Because the decay rate is proportional to the number of undecayed nuclei (<span class=\"math inline\">\\(N\\)</span>), the decay follows an <strong>exponential law</strong>:</p> <p><span class=\"math display\">\\[N = N_0 e^{-kt} \\quad \\text{and} \\quad A = A_0 e^{-kt}\\]</span></p> <p><span class=\"math inline\">\\(N_0\\)</span> and <span class=\"math inline\">\\(A_0\\)</span> are the initial number of nuclei and initial activity at <span class=\"math inline\">\\(t = 0\\)</span>.</p> </div> </div> <h1 class=\"unnumbered\" id=\"half-life\">4. Half-Life</h1> <p>The <strong>Half-life (<span class=\"math inline\">\\(t_{1/2}\\)</span>)</strong> is the time taken for half of the radioactive nuclei in a sample to decay, or for the activity to fall to half of its initial value.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>By substituting <span class=\"math inline\">\\(N = \\frac{N_0}{2}\\)</span> into the exponential equation when <span class=\"math inline\">\\(t = t_{1/2}\\)</span>, we get:</p> <p><span class=\"math display\">\\[t_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}\\]</span></p> <ul> <li><p>A larger decay constant (<span class=\"math inline\">\\(k\\)</span>) means a shorter half-life (decays faster).</p></li> <li><p>After <span class=\"math inline\">\\(n\\)</span> half-lives, the remaining number of nuclei <span class=\"math inline\">\\(N\\)</span> and activity <span class=\"math inline\">\\(A\\)</span> can be calculated as:</p></li> </ul> <p><span class=\"math display\">\\[N = N_0 \\left(\\frac{1}{2}\\right)^n \\quad \\text{and} \\quad A = A_0 \\left(\\frac{1}{2}\\right)^n\\]</span></p> <ul> <li><p><em>where <span class=\"math inline\">\\(n\\)</span> is the number of half-lives elapsed (<span class=\"math inline\">\\(n = t / t_{1/2}\\)</span>).</em></p></li> </ul> </div> </div> ",
      "5B": "<div class=\"center\"> <p><span><strong>5B Atomic Model</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"basics-of-atomic-model\">1. Basics of Atomic Model</h1> <p>An atom consists of a dense, positively charged nucleus (containing protons and neutrons) surrounded by negatively charged electrons.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[^A_Z X\\]</span></p> <ul> <li><p><strong>Atomic Number (<span class=\"math inline\">\\(Z\\)</span>):</strong> The number of protons in the nucleus. It determines the chemical element.</p></li> <li><p><strong>Mass Number (<span class=\"math inline\">\\(A\\)</span>):</strong> The total number of protons and neutrons (nucleons) in the nucleus.</p></li> <li><p><strong>Neutron Number (<span class=\"math inline\">\\(N\\)</span>):</strong> Calculated by <span class=\"math inline\">\\(N = A - Z\\)</span>.</p></li> </ul> </div> </div> <h1 class=\"unnumbered\" id=\"isotopes-radioactive-isotopes\">2. Isotopes &amp; Radioactive Isotopes</h1> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><strong>Isotopes</strong> are atoms of the same element that have the <strong>same atomic number (<span class=\"math inline\">\\(Z\\)</span>)</strong> but a <strong>different mass number (<span class=\"math inline\">\\(A\\)</span>)</strong>. This means they have the same number of protons but a different number of neutrons.</p> <p><strong>Radioactive Isotopes (Radioisotopes):</strong> Isotopes with unstable nuclei that spontaneously emit radiation (alpha, beta, or gamma) to become more stable.</p> </div> </div> <h1 class=\"unnumbered\" id=\"radioactive-decay-equations\">3. Radioactive Decay Equations</h1> <p>When an unstable nucleus decays, its atomic composition changes according to conservation laws (conservation of mass number and atomic number).</p> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Decay Type</strong></th> <th style=\"text-align: left;\"><strong>Equation</strong></th> <th style=\"text-align: left;\"><strong>Change in Nucleus</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Alpha (<span class=\"math inline\">\\(\\alpha\\)</span>) Decay</strong></td> <td style=\"text-align: left;\"><span class=\"math display\">\\[^A_Z X \\rightarrow ^{A-4}_{Z-2} Y + ^4_2 \\text{He}\\]</span></td> <td style=\"text-align: left;\">Mass number decreases by 4.<br /> Atomic number decreases by 2.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Beta (<span class=\"math inline\">\\(\\beta\\)</span>) Decay</strong></td> <td style=\"text-align: left;\"><span class=\"math display\">\\[^A_Z X \\rightarrow ^{\\ \\ A}_{Z+1} Y + ^{\\ \\ 0}_{-1} e\\]</span></td> <td style=\"text-align: left;\">Mass number remains unchanged.<br /> Atomic number increases by 1.<br /> (A neutron turns into a proton).</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Gamma (<span class=\"math inline\">\\(\\gamma\\)</span>) Decay</strong></td> <td style=\"text-align: left;\"><span class=\"math display\">\\[^A_Z X^* \\rightarrow ^A_Z X + \\gamma\\]</span></td> <td style=\"text-align: left;\">No change in mass or atomic number.<br /> Nucleus loses excess energy.</td> </tr> </tbody> </table> <h1 class=\"unnumbered\" id=\"applications-of-radioactivity\">4. Applications of Radioactivity</h1> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Used to estimate the age of ancient organic materials (e.g., wood, bones). Living organisms maintain a constant ratio of C-14 to C-12. When they die, C-14 decays (beta decay) with a half-life of about 5730 years. By measuring the remaining C-14 activity, the age can be calculated.</p> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Used in factories to monitor the thickness of materials like paper, plastic, or metal sheets. A <strong>Beta (<span class=\"math inline\">\\(\\beta\\)</span>) source</strong> is typically used for paper/aluminium because its penetration changes significantly with slight thickness variations. If the material is too thick, less radiation reaches the detector, and the rollers adjust automatically.</p> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p>Contains a weak <strong>Alpha (<span class=\"math inline\">\\(\\alpha\\)</span>) source</strong> (e.g., Americium-241). The alpha particles ionize the air inside a chamber, creating a small, steady electric current. When smoke enters the chamber, it absorbs the alpha particles, causing the current to drop and triggering the alarm. Alpha is used because it is easily blocked by smoke and has a short range, making it safe.</p> </div> </div> ",
      "5C": "<div class=\"center\"> <p><span><strong>5C Nuclear Energy</strong></span></p> </div> <h1 class=\"unnumbered\" id=\"mass-defect-and-energy-release\">1. Mass Defect and Energy Release</h1> <p>In nuclear reactions, the total mass of the products is always slightly less than the total mass of the reactants. This missing mass is called the <strong>mass defect (<span class=\"math inline\">\\(\\Delta m\\)</span>)</strong>, and it is converted entirely into energy.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <p><span class=\"math display\">\\[E = \\Delta m c^2\\]</span></p> <ul> <li><p><span class=\"math inline\">\\(E\\)</span>: Energy released (in Joules, J)</p></li> <li><p><span class=\"math inline\">\\(\\Delta m\\)</span>: Mass defect (in kg)</p></li> <li><p><span class=\"math inline\">\\(c\\)</span>: Speed of light (<span class=\"math inline\">\\(3 \\times 10^8 \\text{ m s}^{-1}\\)</span>)</p></li> </ul> <p><strong>Atomic Mass Unit &amp; Alternative Calculation</strong></p> <p><strong>Definition:</strong> One atomic mass unit (<span class=\"math inline\">\\(1 \\text{ u}\\)</span>) is defined as exactly one-twelfth (<span class=\"math inline\">\\(\\frac{1}{12}\\)</span>) of the mass of a carbon-12 (<span class=\"math inline\">\\(^{12}\\text{C}\\)</span>) atom.</p> <p>If the mass defect is given in atomic mass units (<span class=\"math inline\">\\(\\text{u}\\)</span>), we can directly convert it to energy in Mega-electronvolts (<span class=\"math inline\">\\(\\text{MeV}\\)</span>): <span class=\"math display\">\\[1 \\text{ u} = 931 \\text{ MeV}\\]</span></p> <p>Therefore, Energy Released <span class=\"math inline\">\\(E = \\Delta m \\text{ (in u)} \\times 931 \\text{ MeV}\\)</span>.</p> </div> </div> <h1 class=\"unnumbered\" id=\"nuclear-fission-vs.-nuclear-fusion\">2. Nuclear Fission vs. Nuclear Fusion</h1> <table> <thead> <tr> <th style=\"text-align: left;\"><strong>Process</strong></th> <th style=\"text-align: left;\"><strong>Definition</strong></th> <th style=\"text-align: left;\"><strong>Key Characteristics</strong></th> </tr> </thead> <tbody> <tr> <td style=\"text-align: left;\"><strong>Nuclear Fission</strong></td> <td style=\"text-align: left;\">A heavy nucleus (e.g., Uranium-235) splits into two lighter nuclei after absorbing a slow-moving neutron.</td> <td style=\"text-align: left;\">Produces extra neutrons, which can trigger a continuous <strong>chain reaction</strong>. Used in current nuclear power plants.</td> </tr> <tr> <td style=\"text-align: left;\"><strong>Nuclear Fusion</strong></td> <td style=\"text-align: left;\">Two light nuclei (e.g., Hydrogen isotopes) combine to form a heavier nucleus.</td> <td style=\"text-align: left;\">Releases much more energy per unit mass than fission. Requires extremely high temperature and pressure (occurs naturally in the Sun).</td> </tr> </tbody> </table> <div class=\"minipage\"> <div class=\"minipage\"> <p><strong>Nuclear Fission</strong><br /> </p> <p><span class=\"math display\">\\[^{235}_{\\phantom{0}92}\\text{U} + ^{1}_{0}\\text{n} \\longrightarrow ^{141}_{\\phantom{0}56}\\text{Ba} + ^{92}_{36}\\text{Kr} + 3 \\, ^{1}_{0}\\text{n}\\]</span></p> </div> <div class=\"minipage\"> <p><strong>Nuclear Fusion</strong><br /> </p> <p><span class=\"math display\">\\[^{2}_{1}\\text{H} + ^{3}_{1}\\text{H} \\longrightarrow ^{4}_{2}\\text{He} + ^{1}_{0}\\text{n}\\]</span></p> </div> </div> <h1 class=\"unnumbered\" id=\"nuclear-power-plants-associated-problems\">3. Nuclear Power Plants &amp; Associated Problems</h1> <p>Nuclear power plants use controlled <strong>nuclear fission</strong> to generate heat. This heat boils water to produce high-pressure steam, which then drives turbines to generate electricity.</p> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Chain Reaction:</strong> When a Uranium-235 nucleus undergoes fission, it releases 2 to 3 secondary neutrons. These neutrons can strike other U-235 nuclei, causing them to split and release even more neutrons. This self-sustaining series of reactions is called a <strong>chain reaction</strong>.</p></li> <li><p><strong>Critical Mass:</strong> In order to sustain a chain reaction, the sample of fissile material must exceed a certain minimum mass known as the <strong>critical mass</strong>. If the mass is subcritical, too many neutrons escape through the surface of the material without causing further fissions, and the reaction dies out.</p></li> <li><p><strong>Controlled Fission in Reactors:</strong> To safely generate power, the chain reaction must be controlled so that exactly one neutron from each fission event triggers a subsequent fission. Reactors use <strong>control rods</strong> (e.g., boron) to absorb excess neutrons and maintain a steady, safe rate of energy production.</p></li> </ul> </div> </div> <div class=\"minipage\"> <div class=\"tcolorbox\"> <ul> <li><p><strong>Radioactive Waste:</strong> The spent fuel rods and by-products are highly radioactive and have very long half-lives. They require safe, long-term storage deep underground to prevent environmental contamination.</p></li> <li><p><strong>Risk of Accidents / Meltdown:</strong> If the cooling system fails, the reactor core can overheat and melt (a meltdown). This can potentially release massive amounts of radioactive materials into the environment (e.g., Chernobyl, Fukushima).</p></li> <li><p><strong>Thermal Pollution:</strong> Discharging large amounts of hot water used for cooling into nearby rivers or oceans can decrease dissolved oxygen levels and harm aquatic ecosystems.</p></li> </ul> </div> </div> "
    }
  },
  "history": {
    "1A": {
      "zh": "安德斯·攝爾修斯（1701–1744），瑞典天文學家與物理學家，出身科學世家。1730 年成為烏普薩拉大學天文學教授。1742 年他提出百分溫標——原始版本以 0° 為水的沸點、100° 為冰點；次年由林奈倒轉為今日通用的攝氏溫標。他亦參與 1736 年法國拉普蘭子午線測量考察，證實牛頓關於地球為兩極扁平橢球體的預測。他對北極光的研究首次將極光現象與地球磁場變化聯繫起來。",
      "en": "Anders Celsius (1701-1744), Swedish astronomer and physicist, became professor of astronomy at Uppsala University in 1730. In 1742 he proposed the centigrade temperature scale — originally inverted, with 0° at boiling and 100° at freezing; Carl Linnaeus reversed it to the modern form the following year. He also took part in the 1736 French Lapland expedition to measure a meridian arc, confirming Newton's prediction that the Earth is an ellipsoid flattened at the poles. His studies of the aurora borealis were the first to link the phenomenon to changes in the Earth's magnetic field."
    },
    "1B": {
      "zh": "詹姆斯·焦耳（1818–1889），英國物理學家，生於索爾福德一個釀酒商家庭。少年時受教於原子論先驅約翰·道耳頓。1841 年他發現焦耳定律（\\(P = I^2R\\)）。1843 年他以著名的槳輪實驗證實熱功當量的存在，推翻熱質說，奠定能量守恆定律的實驗基礎（現代標準值為 4.1868 J/cal）。他亦與克耳文勳爵合作發展絕對溫標。國際單位制中能量的單位「焦耳」(J) 即以他命名。",
      "en": "James Prescott Joule (1818-1889), English physicist, was born in Salford into a wealthy brewing family. As a youth he was tutored by John Dalton, the pioneer of atomic theory. In 1841 he discovered Joule's law (\\(P = I^2R\\)). In 1843 his famous paddle-wheel experiment experimentally established the mechanical equivalent of heat, disproving the caloric theory and laying the foundation for the law of conservation of energy (the modern standard value is 4.1868 J/cal). He also collaborated with Lord Kelvin to develop the absolute temperature scale. The SI unit of energy, the joule (J), is named after him."
    },
    "1C": {
      "zh": "羅伯特·波義耳（1627–1691），愛爾蘭裔自然哲學家，出身科克伯爵家族，被譽為「近代化學之父」。1662 年他發表波義耳定律：在定溫下，定量氣體的壓力與體積成反比（pV = constant），是首條以實驗驗證的氣體定律。他的著作《懷疑的化學家》（1661）批判了亞里士多德的四元素說與煉金術的三要素說，為現代化學元素概念奠定基礎。他是英國皇家學會的創會理事之一。",
      "en": "Robert Boyle (1627-1691), Anglo-Irish natural philosopher born into the Earl of Cork's family, is regarded as the father of modern chemistry. In 1662 he published Boyle's law: at constant temperature, the pressure of a fixed mass of gas is inversely proportional to its volume (pV = constant) — the first experimentally verified gas law. His book \"The Sceptical Chymist\" (1661) rejected Aristotle's four elements and the alchemists' three principles, laying the groundwork for the modern concept of chemical elements. He was a founding council member of the Royal Society."
    },
    "1D": {
      "zh": "路德維希·波茲曼（1844–1906），奧地利理論物理學家，統計力學奠基人之一。他於維也納大學取得博士學位，年僅 25 歲即獲聘為格拉茲大學數學物理學教授。1872 年他提出波茲曼方程；1877 年他給出熵的統計解釋 S = k log W，將熱力學第二定律與微觀狀態的機率聯繫起來——此公式刻在他的墓碑上。波茲曼終其一生為原子論辯護，晚年深受抑鬱困擾，最終於 1906 年自殺。普朗克後來將比例常數命名為波茲曼常數 k。",
      "en": "Ludwig Boltzmann (1844-1906), Austrian theoretical physicist, was one of the founders of statistical mechanics. He became Professor of Mathematical Physics at the University of Graz at just 25. In 1872 he formulated the Boltzmann equation, and in 1877 he gave the statistical definition of entropy as S = k log W, linking the second law of thermodynamics to the probability of microscopic states — this formula is engraved on his tombstone. Boltzmann spent his career defending the reality of atoms against influential critics, a struggle that contributed to severe depression and his suicide in 1906. Max Planck later named the proportionality constant k the Boltzmann constant."
    },
    "2A": {
      "zh": "伽利略·伽利萊（1564–1642），意大利物理學家與天文學家，被譽為「現代科學之父」。他透過斜面實驗發現自由落體距離與時間平方成正比（\\(s \\propto t^2\\)），推翻了亞里士多德「重物先落地」的千年教條。1609 年他改良望遠鏡，發現木星的四大衛星、太陽黑子、金星的盈虧變化，為哥白尼日心說提供了強力證據。他的慣性概念為牛頓第一定律鋪路，而他的實驗方法開創了近代科學研究範式。",
      "en": "Galileo Galilei (1564-1642), Italian physicist and astronomer, is regarded as the father of modern science. Through inclined-plane experiments he discovered that falling distance is proportional to the square of time (\\(s \\propto t^2\\)), overturning Aristotle's thousand-year doctrine. In 1609 he improved the telescope, discovering Jupiter's four largest moons, sunspots, and the phases of Venus — providing powerful evidence for Copernican heliocentrism. His concept of inertia paved the way for Newton's first law, and his experimental method established the paradigm of modern science."
    },
    "2B": {
      "zh": "艾薩克·牛頓（1643–1727），英國物理學家與數學家，史上最具影響力的科學家之一。1687 年他出版《自然哲學的數學原理》（Principia），提出三大運動定律與萬有引力定律，統一了地面與天體的力學。他與萊布尼茲各自獨立創立微積分。在光學方面，他用三棱鏡證明白光是由不同顏色的光組成的。晚年擔任皇家鑄幣局局長及皇家學會會長。力的單位「牛頓」(N) 以他命名。",
      "en": "Isaac Newton (1643-1727), English physicist and mathematician, is one of the most influential scientists in history. In 1687 he published Philosophiae Naturalis Principia Mathematica, setting out his three laws of motion and the law of universal gravitation, which unified terrestrial and celestial mechanics. He co-invented calculus independently of Leibniz. In optics, he used a prism to demonstrate that white light is composed of different colours. In later life he served as Master of the Royal Mint and President of the Royal Society. The SI unit of force, the newton (N), is named after him."
    },
    "2C": {
      "zh": "勒內·笛卡兒（1596–1650），法國哲學家、數學家與物理學家。他創立了直角坐標系，將代數與幾何聯繫起來，奠定了現代解析幾何的基礎——這正是物理學中圖表分析（如運動的 s-t 圖、v-t 圖）的數學根源。在物理學方面，他提出了動量守恆的概念，對牛頓力學的形成產生深遠影響。他的名言「我思故我在」（Cogito ergo sum）確立了理性主義哲學傳統。",
      "en": "René Descartes (1596-1650), French philosopher, mathematician and physicist, invented the Cartesian coordinate system, linking algebra with geometry and laying the foundation of analytic geometry — the mathematical root of graphical analysis in physics, such as s-t and v-t graphs. In physics, he formulated the concept of conservation of momentum, which profoundly influenced Newtonian mechanics. His famous dictum \"Cogito ergo sum\" (I think, therefore I am) established the rationalist philosophical tradition."
    },
    "2D": {
      "zh": "牛頓的萬有引力定律是古典物理學的巔峰成就。在《原理》（1687）中，牛頓揭示了任意兩個質點之間的萬有引力與它們的質量乘積成正比，與距離平方成反比（\\(F = GMm/r^2\\)）。這一定律不僅解釋了蘋果掉落，更精確推導出開普勒的行星運動三定律、潮汐現象和彗星軌道，首次實現了「天上」與「地上」物理定律的統一。",
      "en": "Newton's law of universal gravitation is the crowning achievement of classical physics. In his Principia (1687), Newton revealed that every two point masses attract each other with a force proportional to the product of their masses and inversely proportional to the square of their distance (\\(F = GMm/r^2\\)). This law not only explained why an apple falls, but also precisely derived Kepler's three laws of planetary motion, tidal phenomena, and cometary orbits — the first-ever unification of celestial and terrestrial physics."
    },
    "3A": {
      "zh": "威理博·斯涅耳（1580–1626），荷蘭天文學家與數學家。1621 年他發現光的折射定律——斯涅耳定律（n₁ sin θ₁ = n₂ sin θ₂）——揭示了入射角與折射角之間的正弦比率等於兩介質折射率之比，是幾何光學的基石。他亦是自埃拉托色尼以來首位以大規模三角測量法計算地球周長的測量學家（1615 年），其結果僅比真實值低 3.5%。",
      "en": "Willebrord Snellius (1580-1626), Dutch astronomer and mathematician, discovered the law of refraction in 1621 — Snell's law (n₁ sin θ₁ = n₂ sin θ₂) — revealing that the ratio of the sines of the angles of incidence and refraction equals the ratio of the refractive indices; this law is the cornerstone of geometric optics. He was also the first since Eratosthenes to measure the Earth's circumference using large-scale triangulation (1615), producing a result only 3.5% below the true value."
    },
    "3B": {
      "zh": "克里斯蒂安·惠更斯（1629–1695），荷蘭數學家、物理學家與天文學家，科學革命的核心人物。1655 年他用自製望遠鏡發現了土星最大的衛星——泰坦（Titan），並首次正確解釋土星環的本質。1657 年他發明並專利了擺鐘，堪稱三百年間最精確的計時儀器。他提出了光的波動理論，後來由菲涅耳補充發展為惠更斯-菲涅耳原理。在力學方面，他推導出離心力公式並正確描述了彈性碰撞定律。",
      "en": "Christiaan Huygens (1629-1695), Dutch mathematician, physicist and astronomer, was a central figure of the Scientific Revolution. In 1655 he discovered Saturn's largest moon, Titan, and correctly explained the nature of Saturn's rings. In 1657 he invented and patented the pendulum clock, the most accurate timekeeper for nearly 300 years. He proposed the wave theory of light, later extended by Fresnel into the Huygens-Fresnel principle. In mechanics, he derived the formula for centrifugal force and correctly described the laws of elastic collisions."
    },
    "3C": {
      "zh": "托馬斯·楊（1773–1829），英國博學家，精通物理、生理學、語言學和埃及學。他 14 歲已通曉十餘種語言。1801 年他進行著名的雙縫干涉實驗，證明了光的干涉現象，使惠更斯的波動說得以復興，挑戰了牛頓的微粒說。他亦提出楊氏模量，描述了固體材料的彈性特性，是工程力學的基本概念。在視覺方面，他提出三色視覺理論。他晚年還參與破解了羅塞塔石碑上的古埃及象形文字。",
      "en": "Thomas Young (1773-1829), British polymath, excelled in physics, physiology, linguistics and Egyptology. In 1801 he performed the famous double-slit interference experiment, demonstrating the wave nature of light and reviving Huygens's wave theory against Newton's corpuscular theory. He also introduced Young's modulus, which describes the elastic properties of solid materials — a fundamental concept in engineering mechanics. In vision, he proposed the trichromatic theory of colour perception. He later contributed to deciphering Egyptian hieroglyphs on the Rosetta Stone."
    },
    "4A": {
      "zh": "夏爾·奧古斯丁·庫侖（1736–1806），法國物理學家與軍事工程師。1785 年他利用自製的扭秤精確測量了電荷間的作用力，提出了庫侖定律（\\(F = kQ_1Q_2 / r^2\\)），指出兩個點電荷之間的靜電力與電量乘積成正比、與距離平方成反比。他亦對摩擦力進行了系統研究。電荷的 SI 單位「庫侖」(C) 即以他命名。",
      "en": "Charles-Augustin de Coulomb (1736-1806), French physicist and military engineer, in 1785 used a self-made torsion balance to precisely measure the force between electric charges and formulated Coulomb's law (\\(F = kQ_1Q_2 / r^2\\)), showing that the electrostatic force is proportional to the product of the charges and inversely proportional to the square of their distance. He also systematically studied friction. The SI unit of electric charge, the coulomb (C), is named after him."
    },
    "4B": {
      "zh": "格奧爾格·歐姆（1789–1854），德國物理學家與數學家。他生於鎖匠家庭，父親自學成才並親自教授他與弟弟數學與科學。1827 年他出版《伽伐尼電路的數學研究》，提出歐姆定律（V = IR）。這一發現最初受到冷遇，直到 1841 年才獲英國皇家學會頒發科普利獎章認可。電阻的 SI 單位「歐姆」(Ω) 即以他命名。",
      "en": "Georg Ohm (1789-1854), German physicist and mathematician, was born into a locksmith's family. His father, a self-taught man, personally tutored Georg and his brother in mathematics and science. In 1827 he published \"The Galvanic Circuit Investigated Mathematically\", presenting Ohm's law (V = IR). His discovery was initially coldly received, and recognition came only in 1841 when the Royal Society awarded him the Copley Medal. The SI unit of electrical resistance, the ohm (Ω), is named after him."
    },
    "4C": {
      "zh": "安德烈-瑪麗·安培（1775–1836），法國物理學家與數學家，古典電動力學的創始人之一。1820 年他聽聞厄斯特發現電流能使磁針偏轉，隨即展開實驗，僅一週內便發現了兩平行載流導線之間的相互作用力——安培力定律。他提出了「電動力學」一詞並建立了安培定律。他亦發明了螺線管（solenoid）並預言了電報的發明。電流的 SI 單位「安培」(A) 即以他命名。",
      "en": "André-Marie Ampère (1775-1836), French physicist and mathematician, was one of the founders of classical electrodynamics. In 1820, upon hearing of Ørsted's discovery, Ampère began experiments and within a single week discovered the force between two parallel current-carrying wires — Ampère's force law. He coined the term \"electrodynamics\" and established Ampère's law. He also invented the solenoid and foresaw the electric telegraph. The SI unit of electric current, the ampere (A), is named after him."
    },
    "4D": {
      "zh": "邁克爾·法拉第（1791–1867），英國化學家與物理學家，史上最偉大的實驗科學家之一。他生於貧困鐵匠家庭，14 歲成為書店裝訂學徒並自學科學。1831 年他發現電磁感應——變化的磁場可在導線中產生電流，即法拉第定律（\\(\\varepsilon = -N \\Delta\\Phi / \\Delta t\\)），是人類掌控電力的關鍵突破。他亦發明了電動機的雛形、發現苯、創立電解定律，並提出了「力線」的概念，為麥克斯韋的電磁場理論鋪路。電容的 SI 單位「法拉」(F) 以他命名。",
      "en": "Michael Faraday (1791-1867), English chemist and physicist, was one of history's greatest experimental scientists. Born into a poor blacksmith's family, he became a bookbinder's apprentice at 14 and taught himself science. In 1831 he discovered electromagnetic induction — a changing magnetic field can generate an electric current in a wire — formulated as Faraday's law (\\(\\varepsilon = -N \\Delta\\Phi / \\Delta t\\)). This was the crucial breakthrough enabling humanity to harness electricity. He also invented the first electric motor, discovered benzene, established the laws of electrolysis, and introduced the concept of \"lines of force\" that paved the way for Maxwell's field theory. The SI unit of capacitance, the farad (F), is named after him."
    },
    "5A": {
      "zh": "瑪麗·居禮（1867–1934），波蘭裔法國物理學家與化學家，放射性研究的先驅。她生於華沙，1891 年赴巴黎索邦大學深造。1895 年與皮耶·居禮結婚後合作研究放射性——這個詞亦由她創立。1898 年他們從數噸瀝青鈾礦中分離出兩種新元素：釙（以她的祖國波蘭命名）和鐳。1903 年她與皮耶及貝克勒爾共同獲諾貝爾物理學獎；1911 年她獨獲諾貝爾化學獎，成為首位兩獲諾貝爾獎的科學家。一戰期間她開發了移動式 X 光車協助戰場醫療。她於 1934 年因長期輻射暴露導致的貧血逝世。",
      "en": "Marie Curie (1867-1934), Polish-French physicist and chemist, pioneered radioactivity research. Born in Warsaw, she moved to Paris in 1891 to study at the Sorbonne. After marrying Pierre Curie in 1895, they worked on radioactivity — a term she coined. In 1898 they isolated two new elements from tons of pitchblende: polonium (named after Poland) and radium. In 1903 she shared the Nobel Prize in Physics with Pierre and Henri Becquerel; in 1911 she won the Nobel Prize in Chemistry alone, becoming the first person to win two Nobel Prizes. During WWI she developed mobile X-ray units for battlefield medicine. She died in 1934 from aplastic anaemia caused by long-term radiation exposure."
    },
    "5B": {
      "zh": "亨利·貝克勒爾（1852–1908），法國實驗物理學家，放射性現象的發現者。他生於巴黎科學世家。1896 年他聽聞倫琴發現 X 射線後，研究磷光物質是否會發射類似射線。他將鈾鹽放在用黑紙包裹的照相底片上，因連續陰天將樣品留在抽屜裡——幾天後沖洗底片，意外發現未經陽光照射的鈾鹽同樣使底片感光，這就是自發放射性的發現。1903 年他與居禮夫婦共同獲諾貝爾物理學獎。放射性的 SI 單位「貝克勒爾」(Bq) 以他命名。",
      "en": "Henri Becquerel (1852-1908), French experimental physicist, discovered radioactivity. Born into a Parisian scientific dynasty, in 1896, after hearing of Röntgen's X-rays, he investigated whether phosphorescent materials emit similar rays. He placed uranium salts on photographic plates wrapped in black paper, but due to overcast weather left the samples in a drawer — days later he developed the plates and was astonished to find strong images: the uranium had exposed the plates without any sunlight. This serendipitous discovery earned him the 1903 Nobel Prize in Physics, shared with the Curies. The SI unit of radioactivity, the becquerel (Bq), is named after him."
    },
    "5C": {
      "zh": "阿爾伯特·愛因斯坦（1879–1955），德裔理論物理學家，史上最偉大的科學家之一。1905 年（他的「奇蹟之年」）發表了四篇劃時代論文：光電效應（為量子論奠基）、布朗運動（證實原子存在）、狹義相對論（提出 E = mc²）。1915 年他發表廣義相對論，以時空彎曲重新詮釋引力——1919 年日食觀測證實其預測，使他成為全球知名人物。1921 年獲諾貝爾物理學獎。1933 年納粹上台後他移居美國，在普林斯頓高等研究所度過餘生。",
      "en": "Albert Einstein (1879-1955), German-born theoretical physicist, is one of the greatest scientists in history. In his \"miracle year\" of 1905 he published four revolutionary papers: the photoelectric effect, Brownian motion (confirming atoms), special relativity (introducing E = mc²). In 1915 he published general relativity, reinterpreting gravity as the curvature of spacetime — confirmed by the 1919 solar eclipse, making him world-famous. He won the 1921 Nobel Prize in Physics. After the Nazis came to power in 1933, he emigrated to the US and spent the rest of his career at the Institute for Advanced Study in Princeton."
    },
    "E2A": {
      "zh": "愛因斯坦的光電效應理論是量子力學的奠基之作。1905 年他提出光的能量以離散「量子」（後稱光子）形式傳播，每個光子能量 \\(E = hf\\)。他解釋了為何只有高於某閾值頻率的光才能從金屬表面擊出電子，並導出光電方程式：\\(\\frac{1}{2}mv^2_{max} = hf - \\phi\\)。這首次將量子概念應用於光。愛因斯坦因此獲得 1921 年諾貝爾物理學獎。",
      "en": "Einstein's photoelectric effect theory is a cornerstone of quantum mechanics. In 1905 he proposed that light energy is delivered in discrete \"quanta\" (later called photons), with each photon carrying energy \\(E = hf\\). He explained why only light above a certain threshold frequency can eject electrons from a metal surface, and derived the photoelectric equation: \\(\\frac{1}{2}mv^2_{max} = hf - \\phi\\). This was the first application of quantum concepts to light. Einstein was awarded the 1921 Nobel Prize in Physics for this work."
    },
    "E2B": {
      "zh": "尼爾斯·波耳（1885–1962），丹麥理論物理學家，量子力學最重要的創始人之一。1913 年他發表了「波耳三部曲」，將拉塞福的原子核模型與普朗克的量子理論結合，提出電子在量子化的定態軌道上運行、在能階間跳躍時發射或吸收光子的波耳模型。這一模型成功解釋了氫原子的光譜線系。1922 年獲諾貝爾物理學獎。他創立了哥本哈根理論物理研究所，成為量子力學哥本哈根詮釋的核心人物。",
      "en": "Niels Bohr (1885-1962), Danish theoretical physicist, was one of the founding fathers of quantum mechanics. In 1913 he published his \"Bohr trilogy\", combining Rutherford's nuclear model with Planck's quantum theory, proposing that electrons occupy quantised stationary orbits and emit or absorb photons when jumping between energy levels — the Bohr model. This successfully explained the hydrogen spectral line series. He won the 1922 Nobel Prize in Physics and founded the Institute of Theoretical Physics in Copenhagen, becoming the central figure of the Copenhagen interpretation of quantum mechanics."
    },
    "E2C": {
      "zh": "路易·德布羅意（1892–1987），法國物理學家，波粒二象性的提出者。他出身法國貴族家庭，最初修讀歷史，一戰後轉向物理學。1924 年他在博士論文中提出革命性假設：所有物質粒子都具有波動性質——波長與動量的關係為 λ = h / p。1927 年戴維森和革末的電子繞射實驗證實了電子的波動性。德布羅意於 1929 年獲諾貝爾物理學獎。電子顯微鏡即是物質波概念的實際應用。",
      "en": "Louis de Broglie (1892-1987), French physicist, proposed wave-particle duality of matter. Born into a French aristocratic family, he initially studied history before turning to physics after WWI. In 1924, in his doctoral thesis, he made the revolutionary hypothesis that all matter particles have wave-like properties, with wavelength related to momentum by λ = h / p. In 1927 the electron diffraction experiments of Davisson and Germer confirmed electron wave behaviour. De Broglie won the 1929 Nobel Prize in Physics. The electron microscope is a practical application of the matter-wave concept."
    },
    "E1A": {
      "zh": "約翰尼斯·開普勒（1571–1630），德國天文學家與數學家，以行星運動三大定律聞名。他師從梅斯特林接觸哥白尼日心說。1600 年前往布拉格協助第谷·布拉赫，獲得第谷數十年精確的行星觀測數據。1609 年在《新天文學》中發表第一和第二定律（橢圓軌道定律與面積定律）。1619 年在《世界的和諧》中發表第三定律（\\(T^2 \\propto r^3\\)）。開普勒定律為牛頓萬有引力提供了實證基礎。",
      "en": "Johannes Kepler (1571-1630), German astronomer and mathematician, is famous for his three laws of planetary motion. He studied under Michael Maestlin, who introduced him to Copernican heliocentrism. In 1600 he travelled to Prague to work with Tycho Brahe, gaining access to decades of precise Mars observations. In 1609 he published his first two laws (elliptical orbits and equal areas) in Astronomia Nova. In 1619 he published his third law (\\(T^2 \\propto r^3\\)) in Harmonice Mundi. Kepler's laws provided the empirical foundation for Newton's law of universal gravitation."
    },
    "E1B": {
      "zh": "約瑟夫·斯特凡（1835–1893），奧地利斯洛文尼亞裔物理學家。他於維也納大學任教，曾任物理研究所所長及奧地利科學院副院長。1879 年他從實驗數據歸納出斯特凡定律：黑體輻射總功率與絕對溫度四次方成正比（\\(j^* = \\sigma T^4\\)）。他的學生波茲曼於 1884 年從理論推導出同樣結果，即今日的斯特凡-波茲曼定律。斯特凡以此首次合理估算出太陽表面溫度約為 5430°C。",
      "en": "Josef Stefan (1835-1893), Austrian Slovene physicist, served as Director of the Physical Institute at the University of Vienna and Vice-President of the Vienna Academy of Sciences. In 1879 he deduced Stefan's law from experimental data: the total power radiated from a black body is proportional to the fourth power of its absolute temperature (\\(j^* = \\sigma T^4\\)). His student Boltzmann derived the same result theoretically in 1884, giving the Stefan-Boltzmann law. Stefan used this law to make the first reasonable estimate of the Sun's surface temperature at about 5430°C."
    },
    "E1C": {
      "zh": "克里斯蒂安·多普勒（1803–1853），奧地利數學家與物理學家，生於薩爾茨堡。1842 年他在布拉格發表論文提出多普勒效應：觀測者接收到的波頻率取決於波源與觀測者之間的相對速度。他以雙星顏色變化為例解釋這一效應。1845 年荷蘭科學家白貝羅以聲波實驗驗證了此效應。今天多普勒效應廣泛應用於天文學（紅移）、醫學超聲波和雷達測速。他的學生之一即遺傳學之父孟德爾。",
      "en": "Christian Doppler (1803-1853), Austrian mathematician and physicist, was born in Salzburg. In 1842, while in Prague, he proposed the Doppler effect: the observed frequency of a wave depends on the relative speed of the source and the observer. He used star colours to illustrate the effect. In 1845 the Dutch scientist Buys Ballot experimentally verified it with sound waves. Today the Doppler effect is used in astronomy (redshift), medical ultrasound, and radar speed measurement. One of his students was Gregor Mendel, the father of genetics."
    },
    "E3A": {
      "zh": "約翰·海因里希·朗伯（1728–1777），瑞士數學家與物理學家。在光學方面，他提出了朗伯定律，描述光通過吸收介質時強度的指數衰減（\\(I = I_0 e^{-\\mu x}\\)），以及朗伯餘弦定律。他在光度學、地圖投影和數學證明 π 的無理性方面亦有重要貢獻。朗伯是光度學的奠基人之一。",
      "en": "Johann Heinrich Lambert (1728-1777), Swiss mathematician and physicist, proposed Lambert's law describing the exponential attenuation of light through an absorbing medium (\\(I = I_0 e^{-\\mu x}\\)), and Lambert's cosine law. He also made important contributions to photometry, map projections, and the mathematical proof that π is irrational. Lambert is considered one of the founders of photometry — the science of measuring light."
    },
    "E3B": {
      "zh": "約瑟夫·傅立葉（1768–1830），法國數學家與物理學家。1822 年他出版《熱的解析理論》，提出任何週期函數皆可表示為正弦和餘弦函數的無窮級數——傅立葉級數。他將此方法應用於熱傳導，發展出傅立葉定律（q = −k ∇T）。傅立葉變換是現代信號處理、圖像壓縮（JPEG）、量子力學和光譜學的核心數學工具。",
      "en": "Joseph Fourier (1768-1830), French mathematician and physicist, in 1822 published Théorie analytique de la chaleur, proposing that any periodic function can be expressed as an infinite sum of sines and cosines — the Fourier series. He applied this to heat conduction, developing Fourier's law (q = −k ∇T). The Fourier transform is a core mathematical tool in modern signal processing, image compression (JPEG), quantum mechanics, and spectroscopy."
    },
    "E3C": {
      "zh": "阿爾伯特·貝茲（1885–1968），德國物理學家，風能利用理論的先驅。1919 年他發表了風能領域最重要的理論成果——貝茲極限：任何風力機最多只能從風中提取 59.3%（16/27）的動能，因為風通過轉子後必須保持一定的速度才能離開。貝茲極限是現代風力發電機設計的理論基礎。",
      "en": "Albert Betz (1885-1968), German physicist, was a pioneer of wind energy theory. In 1919 he published the most important theoretical result in wind energy — the Betz limit: no wind turbine can extract more than 59.3% (16/27) of the kinetic energy from the wind, because the air must retain some speed to leave the rotor. The Betz limit is the theoretical foundation of modern wind turbine design."
    },
    "E4A": {
      "zh": "赫爾曼·馮·亥姆霍茲（1821–1894），德國物理學家、生理學家與博學家。1847 年他發表了劃時代論文《論力的守恆》，首次以數學形式系統闡述了能量守恆定律，成為熱力學第一定律的權威表述。在生理學方面，他發明了檢眼鏡並提出了視覺三色理論。在物理學方面，亥姆霍茲自由能（F = U − TS）即以他命名。他的學生包括赫茲和普朗克。",
      "en": "Hermann von Helmholtz (1821-1894), German physicist, physiologist and polymath. In 1847 he published his landmark paper \"On the Conservation of Force\", the first systematic mathematical formulation of the law of conservation of energy, which became the authoritative statement of the first law of thermodynamics. In physiology, he invented the ophthalmoscope and proposed the trichromatic theory of vision. The Helmholtz free energy (F = U − TS) is named after him. His students included Hertz and Planck."
    },
    "E4B": {
      "zh": "亞歷山大·貝爾（1847–1922），蘇格蘭裔發明家與科學家，電話的發明者。他生於愛丁堡，父親與祖父皆為語言治療師。1876 年他獲得電話專利，成功傳輸了第一句語音：「華生先生，請過來，我想見你。」貝爾的研究深深扎根於聲學與波動——他對聽覺機制的研究引導他探索將聲波轉換為電信號的方法。聲音強度的對數單位「分貝」(dB) 以他命名。",
      "en": "Alexander Graham Bell (1847-1922), Scottish-born inventor and scientist, is best known for inventing the telephone. Born in Edinburgh, his father and grandfather were speech therapists, which cultivated his interest in sound. In 1876 he was granted a patent for the telephone and transmitted the first clear sentence: \"Mr. Watson, come here, I want to see you.\" Bell's research was rooted in acoustics and waves — his study of hearing led him to convert sound waves into electrical signals. The logarithmic unit of sound intensity, the decibel (dB), is named after him."
    },
    "E4C": {
      "zh": "威廉·倫琴（1845–1923），德國物理學家，X 射線的發現者。1895 年 11 月 8 日，他在進行陰極射線管實驗時意外發現了一種能穿透黑紙、引起螢光屏發光的未知射線——他命名為「X 射線」。他發現 X 射線能穿透人體組織但被骨骼阻擋，拍攝了著名的「倫琴夫人手骨照片」——醫學影像的開端。1901 年他獲得了史上第一屆諾貝爾物理學獎。",
      "en": "Wilhelm Röntgen (1845-1923), German physicist, discovered X-rays. On 8 November 1895, while experimenting with cathode ray tubes, he accidentally discovered an unknown type of radiation that could penetrate black paper and cause a fluorescent screen to glow — he named them \"X-rays\". He found that X-rays pass through human tissue but are blocked by bones, and took the famous X-ray photograph of his wife's hand — the birth of medical imaging. In 1901 he was awarded the very first Nobel Prize in Physics."
    }
  }
};
