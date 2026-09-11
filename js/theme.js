"use strict";
window.PBA_THEME = {
  "platform": {
    "gameName": "PHYSICS BIZARRE ADVENTURE",
    "gameNameZh": "物理の奇妙冒險",
    "tagline": "Defeat the Stand Users. Master the Universe.",
    "taglineEn": "Let's battle with Scientist Stand Users — Turn knowledge into your Stand.",
    "taglineZh": "以物理知識，擊破科學家替身使者。",
    "taglineDesc": "在限時對決、競速與複習任務中，練熟九大物理領域。",
    "evidenceLine": "9 大領域｜30 位科學家替身｜戰鬥、競速與重點筆記",
    "startBtn": "開始第一場物理對決",
    "startBtnSub": "",
    "windowTitle": "Physics Bizarre Adventure"
  },
  "supabase": {
    "url": "https://rfmzuojgofcmjbestzfn.supabase.co",
    "anonKey": "sb_publishable_tCcDx4x2Dhl98GXb_o4iZg_LyvHi8Es",
    "allowedDomain": "@lstyoungkhl.edu.hk",
    "teachers": ["tkchan@lstyoungkhl.edu.hk"]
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
      "zh": "黃金回旋",
      "desc": "鋼鐵球競速中觸發黃金回旋加成 Get the Golden Spin bonus in a Ball Run"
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
      "golden_spin": "audio/skill/skill_golden spin.mp3"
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
            "en": "What is temperature fundamentally a measure of?",
            "zh": ""
          },
          "options": [
            {
              "en": "Potential energy between molecules",
              "zh": ""
            },
            {
              "en": "Thermal energy content of a body",
              "zh": ""
            },
            {
              "en": "Heat transferred per unit mass",
              "zh": ""
            },
            {
              "en": "Average kinetic energy of molecules in random motion",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which property of a liquid is used in a liquid-in-glass thermometer?",
            "zh": ""
          },
          "options": [
            {
              "en": "Colour change with temperature",
              "zh": ""
            },
            {
              "en": "Electrical resistance",
              "zh": ""
            },
            {
              "en": "Magnetic susceptibility",
              "zh": ""
            },
            {
              "en": "Thermal expansion",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Why are thermocouples faster than liquid-in-glass thermometers?",
            "zh": ""
          },
          "options": [
            {
              "en": "They are cheaper to make",
              "zh": ""
            },
            {
              "en": "They have a small heat capacity and respond quickly",
              "zh": ""
            },
            {
              "en": "They require no electrical power",
              "zh": ""
            },
            {
              "en": "They use a larger sensing element",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Why do metals conduct heat better than non-metals?",
            "zh": ""
          },
          "options": [
            {
              "en": "Metals have higher density",
              "zh": ""
            },
            {
              "en": "Metals have free electrons that transfer energy",
              "zh": ""
            },
            {
              "en": "Metals have closer atomic packing",
              "zh": ""
            },
            {
              "en": "Metals vibrate at higher frequencies",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-2"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a metal spoon feel colder than a wooden spoon at room temperature?",
            "zh": ""
          },
          "options": [
            {
              "en": "The metal has a lower temperature",
              "zh": ""
            },
            {
              "en": "The metal conducts heat away from the hand faster",
              "zh": ""
            },
            {
              "en": "The wood generates its own heat",
              "zh": ""
            },
            {
              "en": "The metal has a higher specific heat capacity",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-2"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the heater in an electric kettle placed at the bottom?",
            "zh": ""
          },
          "options": [
            {
              "en": "To heat water by radiation",
              "zh": ""
            },
            {
              "en": "So hot water rises and sets up convection currents",
              "zh": ""
            },
            {
              "en": "To prevent the kettle tipping over",
              "zh": ""
            },
            {
              "en": "To raise the boiling point by increasing pressure",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-2"
        },
        {
          "title": "",
          "q": {
            "en": "Which surface is the best emitter of infrared radiation?",
            "zh": ""
          },
          "options": [
            {
              "en": "Dull white",
              "zh": ""
            },
            {
              "en": "Dull black",
              "zh": ""
            },
            {
              "en": "Shiny black",
              "zh": ""
            },
            {
              "en": "Shiny silver",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-2"
        },
        {
          "title": "",
          "q": {
            "en": "Which surface is the best absorber of infrared radiation?",
            "zh": ""
          },
          "options": [
            {
              "en": "Dull black",
              "zh": ""
            },
            {
              "en": "Dull white",
              "zh": ""
            },
            {
              "en": "Shiny silver",
              "zh": ""
            },
            {
              "en": "Shiny black",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1A-2"
        },
        {
          "title": "",
          "q": {
            "en": "How does thermal energy from the Sun reach the Earth?",
            "zh": ""
          },
          "options": [
            {
              "en": "By conduction through space",
              "zh": ""
            },
            {
              "en": "By convection currents in space",
              "zh": ""
            },
            {
              "en": "By radiation only",
              "zh": ""
            },
            {
              "en": "By both conduction and radiation",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-2"
        },
        {
          "title": "",
          "q": {
            "en": "Why does the vacuum between the walls of a thermos flask reduce heat transfer?",
            "zh": ""
          },
          "options": [
            {
              "en": "It increases the boiling point of the liquid",
              "zh": ""
            },
            {
              "en": "It reflects infrared radiation",
              "zh": ""
            },
            {
              "en": "It absorbs escaping thermal energy",
              "zh": ""
            },
            {
              "en": "It eliminates both conduction and convection",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-2"
        },
        {
          "title": "",
          "q": {
            "en": "Silvered inner walls of a vacuum flask reduce heat transfer by:",
            "zh": ""
          },
          "options": [
            {
              "en": "Reflecting infrared radiation",
              "zh": ""
            },
            {
              "en": "Preventing convection",
              "zh": ""
            },
            {
              "en": "Eliminating conduction",
              "zh": ""
            },
            {
              "en": "Increasing thermal capacity",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1A-2"
        },
        {
          "title": "",
          "q": {
            "en": "What happens to the molecules of a substance when its temperature increases?",
            "zh": ""
          },
          "options": [
            {
              "en": "Molecules lose kinetic energy",
              "zh": ""
            },
            {
              "en": "Molecules contract in size",
              "zh": ""
            },
            {
              "en": "Molecules become more dense",
              "zh": ""
            },
            {
              "en": "Molecules move faster on average",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "What is an advantage of using alcohol rather than mercury in a thermometer?",
            "zh": ""
          },
          "options": [
            {
              "en": "Alcohol has a higher boiling point",
              "zh": ""
            },
            {
              "en": "Alcohol is safer and can measure lower temperatures",
              "zh": ""
            },
            {
              "en": "Alcohol expands less with temperature",
              "zh": ""
            },
            {
              "en": "Alcohol is not transparent",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The Celsius temperature scale is defined by:",
            "zh": ""
          },
          "options": [
            {
              "en": "The triple point of water only",
              "zh": ""
            },
            {
              "en": "The absolute zero and triple point of water",
              "zh": ""
            },
            {
              "en": "The freezing point of mercury and boiling point of alcohol",
              "zh": ""
            },
            {
              "en": "The melting point of ice and boiling point of water at 1 atm",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which method of heat transfer does NOT require a medium?",
            "zh": ""
          },
          "options": [
            {
              "en": "Convection",
              "zh": ""
            },
            {
              "en": "Radiation",
              "zh": ""
            },
            {
              "en": "Conduction",
              "zh": ""
            },
            {
              "en": "Evaporation",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-2"
        },
        {
          "title": "",
          "q": {
            "en": "What type of heat transfer occurs primarily in solids?",
            "zh": ""
          },
          "options": [
            {
              "en": "Convection",
              "zh": ""
            },
            {
              "en": "Radiation",
              "zh": ""
            },
            {
              "en": "Conduction",
              "zh": ""
            },
            {
              "en": "Evaporation",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-2"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a dull black surface become hotter than a shiny silver surface under sunlight?",
            "zh": ""
          },
          "options": [
            {
              "en": "It has a larger surface area",
              "zh": ""
            },
            {
              "en": "It has a lower temperature initially",
              "zh": ""
            },
            {
              "en": "It reflects more light",
              "zh": ""
            },
            {
              "en": "It is a better absorber of radiation",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-2"
        },
        {
          "title": "",
          "q": {
            "en": "In convection heat transfer occurs through:",
            "zh": ""
          },
          "options": [
            {
              "en": "Electromagnetic waves",
              "zh": ""
            },
            {
              "en": "Movement of the fluid itself (bulk motion of molecules)",
              "zh": ""
            },
            {
              "en": "Direct molecular collisions in a stationary medium",
              "zh": ""
            },
            {
              "en": "Vacuum",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-2"
        },
        {
          "title": "",
          "q": {
            "en": "Which colour surface is the best reflector of infrared radiation?",
            "zh": ""
          },
          "options": [
            {
              "en": "Dull black",
              "zh": ""
            },
            {
              "en": "Shiny silver",
              "zh": ""
            },
            {
              "en": "Dull white",
              "zh": ""
            },
            {
              "en": "Shiny black",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-2"
        },
        {
          "title": "",
          "q": {
            "en": "What causes land breezes at night?",
            "zh": ""
          },
          "options": [
            {
              "en": "Land heats up faster than water",
              "zh": ""
            },
            {
              "en": "The Sun heats the land evenly",
              "zh": ""
            },
            {
              "en": "Land has a higher specific heat capacity than water",
              "zh": ""
            },
            {
              "en": "Water remains warmer than land so air rises over water and descends over land",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-2"
        },
        {
          "title": "",
          "q": {
            "en": "The relationship between Kelvin temperature \\(T\\) and Celsius temperature \\(\\theta\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(T = \\theta\\)",
              "zh": ""
            },
            {
              "en": "\\(T = 273 - \\theta\\)",
              "zh": ""
            },
            {
              "en": "\\(T = \\theta + 273\\)",
              "zh": ""
            },
            {
              "en": "\\(T = \\theta - 273\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Absolute zero (0 K) corresponds to a Celsius temperature of approximately:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(-100^\\circ\\text{C}\\)",
              "zh": ""
            },
            {
              "en": "\\(273^\\circ\\text{C}\\)",
              "zh": ""
            },
            {
              "en": "\\(-273^\\circ\\text{C}\\)",
              "zh": ""
            },
            {
              "en": "\\(0^\\circ\\text{C}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The resistance \\(R\\) of a resistance thermometer varies with temperature \\(\\theta\\) (over its operating range) as:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(R \\propto \\frac{1}{\\theta}\\)",
              "zh": ""
            },
            {
              "en": "\\(R \\propto \\theta\\)",
              "zh": ""
            },
            {
              "en": "\\(R \\propto \\theta^2\\)",
              "zh": ""
            },
            {
              "en": "\\(R\\) is independent of \\(\\theta\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The column length \\(l\\) in a liquid-in-glass thermometer varies with temperature \\(\\theta\\) as:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(l \\propto \\frac{1}{\\theta}\\)",
              "zh": ""
            },
            {
              "en": "\\(l \\propto \\theta^2\\)",
              "zh": ""
            },
            {
              "en": "\\(l \\propto \\theta\\)",
              "zh": ""
            },
            {
              "en": "\\(l\\) is independent of \\(\\theta\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "To measure the temperature of a liquid, a thermometer is left in the liquid until its reading stops changing. This ensures the thermometer and the liquid",
            "zh": ""
          },
          "options": [
            {
              "en": "reach the same temperature",
              "zh": ""
            },
            {
              "en": "have the same mass",
              "zh": ""
            },
            {
              "en": "reach the same volume",
              "zh": ""
            },
            {
              "en": "stop losing heat",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "On the Celsius scale, the two fixed points are defined using the ice point and the steam point of",
            "zh": ""
          },
          "options": [
            {
              "en": "mercury",
              "zh": ""
            },
            {
              "en": "pure water",
              "zh": ""
            },
            {
              "en": "alcohol",
              "zh": ""
            },
            {
              "en": "salt water",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A room temperature of \\(25\\text{ °C}\\) is equal to",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(248\\text{ K}\\)",
              "zh": ""
            },
            {
              "en": "\\(323\\text{ K}\\)",
              "zh": ""
            },
            {
              "en": "\\(298\\text{ K}\\)",
              "zh": ""
            },
            {
              "en": "\\(273\\text{ K}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The narrow bore of a liquid-in-glass thermometer is needed to make",
            "zh": ""
          },
          "options": [
            {
              "en": "the liquid expand more quickly",
              "zh": ""
            },
            {
              "en": "the thermometer easier to hold",
              "zh": ""
            },
            {
              "en": "the liquid freeze more slowly",
              "zh": ""
            },
            {
              "en": "the expansion of the liquid visible",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A clinical thermometer keeps its reading after removal because of a narrow part called the",
            "zh": ""
          },
          "options": [
            {
              "en": "bulb",
              "zh": ""
            },
            {
              "en": "stem",
              "zh": ""
            },
            {
              "en": "constriction",
              "zh": ""
            },
            {
              "en": "scale",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Wearing light-coloured clothes in summer helps us feel cooler because light colours are",
            "zh": ""
          },
          "options": [
            {
              "en": "better conductors of heat",
              "zh": ""
            },
            {
              "en": "good reflectors of thermal radiation",
              "zh": ""
            },
            {
              "en": "better emitters of radiation",
              "zh": ""
            },
            {
              "en": "good absorbers of radiation",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-2"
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
            "en": "What is heat in physics?",
            "zh": ""
          },
          "options": [
            {
              "en": "Energy required to raise temperature by 1°C",
              "zh": ""
            },
            {
              "en": "Total internal energy of a body",
              "zh": ""
            },
            {
              "en": "The average molecular kinetic energy alone",
              "zh": ""
            },
            {
              "en": "Energy transferred due to a temperature difference",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "What constitutes the internal energy of a body?",
            "zh": ""
          },
          "options": [
            {
              "en": "Kinetic energy of the body as a whole",
              "zh": ""
            },
            {
              "en": "Molecular kinetic energy only",
              "zh": ""
            },
            {
              "en": "Molecular kinetic energy + molecular potential energy",
              "zh": ""
            },
            {
              "en": "Intermolecular potential energy only",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Why do coastal areas have milder climates than inland areas?",
            "zh": ""
          },
          "options": [
            {
              "en": "Water is a poor thermal conductor",
              "zh": ""
            },
            {
              "en": "Evaporation removes all energy from the air",
              "zh": ""
            },
            {
              "en": "Coastal areas receive less infrared radiation",
              "zh": ""
            },
            {
              "en": "Water has a high specific heat capacity",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "During boiling at constant pressure the temperature of the liquid:",
            "zh": ""
          },
          "options": [
            {
              "en": "Remains constant",
              "zh": ""
            },
            {
              "en": "Decreases slightly",
              "zh": ""
            },
            {
              "en": "Increases steadily",
              "zh": ""
            },
            {
              "en": "Fluctuates randomly",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-2"
        },
        {
          "title": "",
          "q": {
            "en": "During melting at a constant temperature latent heat is used to:",
            "zh": ""
          },
          "options": [
            {
              "en": "Increase molecular speeds",
              "zh": ""
            },
            {
              "en": "Expand the substance against atmospheric pressure",
              "zh": ""
            },
            {
              "en": "Overcome intermolecular forces",
              "zh": ""
            },
            {
              "en": "Break covalent bonds within molecules",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a steam burn at 100°C cause more damage than boiling water at 100°C?",
            "zh": ""
          },
          "options": [
            {
              "en": "Latent heat is released when steam condenses on skin",
              "zh": ""
            },
            {
              "en": "Steam is actually hotter",
              "zh": ""
            },
            {
              "en": "Steam molecules move slower than water molecules",
              "zh": ""
            },
            {
              "en": "Steam has a higher specific heat capacity",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Which factor does NOT increase the rate of evaporation?",
            "zh": ""
          },
          "options": [
            {
              "en": "Larger exposed surface area",
              "zh": ""
            },
            {
              "en": "Airflow across the surface",
              "zh": ""
            },
            {
              "en": "Higher liquid temperature",
              "zh": ""
            },
            {
              "en": "Greater depth of the liquid",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Why does rubbing alcohol feel cool when applied to skin?",
            "zh": ""
          },
          "options": [
            {
              "en": "It is stored at below room temperature",
              "zh": ""
            },
            {
              "en": "It absorbs latent heat from the skin as it evaporates",
              "zh": ""
            },
            {
              "en": "It destroys heat-sensing nerves in the skin",
              "zh": ""
            },
            {
              "en": "Its molecules condense and release cold",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-2"
        },
        {
          "title": "",
          "q": {
            "en": "When does heat transfer stop between a hot metal block and cold water?",
            "zh": ""
          },
          "options": [
            {
              "en": "When the metal loses all its thermal energy",
              "zh": ""
            },
            {
              "en": "When the water starts to evaporate",
              "zh": ""
            },
            {
              "en": "When both reach the same temperature",
              "zh": ""
            },
            {
              "en": "When both have the same internal energy",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The specific heat capacity of a substance is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Energy to raise 1 kg of the substance by 1°C",
              "zh": ""
            },
            {
              "en": "Energy to melt 1 kg of the substance",
              "zh": ""
            },
            {
              "en": "Total internal energy of 1 kg of the substance",
              "zh": ""
            },
            {
              "en": "Energy to change the substance state at constant temperature",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which has a higher specific heat capacity?",
            "zh": ""
          },
          "options": [
            {
              "en": "Iron",
              "zh": ""
            },
            {
              "en": "Copper",
              "zh": ""
            },
            {
              "en": "Lead",
              "zh": ""
            },
            {
              "en": "Water",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Latent heat refers to energy transferred:",
            "zh": ""
          },
          "options": [
            {
              "en": "Only when temperature changes",
              "zh": ""
            },
            {
              "en": "At constant temperature during a change of state",
              "zh": ""
            },
            {
              "en": "When a gas expands isothermally",
              "zh": ""
            },
            {
              "en": "Only during chemical reactions",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-2"
        },
        {
          "title": "",
          "q": {
            "en": "What is the cooling effect of evaporation due to?",
            "zh": ""
          },
          "options": [
            {
              "en": "Cold air mixing with the liquid",
              "zh": ""
            },
            {
              "en": "The liquid absorbs cold from the surroundings",
              "zh": ""
            },
            {
              "en": "The surface area decreases during evaporation",
              "zh": ""
            },
            {
              "en": "The most energetic molecules escape leaving less energetic ones behind",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-2"
        },
        {
          "title": "",
          "q": {
            "en": "When water freezes at 0°C it:",
            "zh": ""
          },
          "options": [
            {
              "en": "Releases latent heat to the surroundings",
              "zh": ""
            },
            {
              "en": "Neither absorbs nor releases energy",
              "zh": ""
            },
            {
              "en": "Absorbs latent heat from the surroundings",
              "zh": ""
            },
            {
              "en": "Increases its temperature",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Which statement about internal energy is correct?",
            "zh": ""
          },
          "options": [
            {
              "en": "It depends on temperature only",
              "zh": ""
            },
            {
              "en": "It is the same for all substances at the same temperature",
              "zh": ""
            },
            {
              "en": "It depends on mass temperature and state",
              "zh": ""
            },
            {
              "en": "It equals the kinetic energy of the body as a whole",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Heat capacity of an object is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Energy to raise 1 kg of the substance by 1°C",
              "zh": ""
            },
            {
              "en": "Energy to raise the temperature of the whole object by 1°C",
              "zh": ""
            },
            {
              "en": "Energy to melt the whole object",
              "zh": ""
            },
            {
              "en": "Energy to vaporize the whole object",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "An increase in temperature of a solid means its molecules have:",
            "zh": ""
          },
          "options": [
            {
              "en": "Increased only potential energy",
              "zh": ""
            },
            {
              "en": "Increased only kinetic energy",
              "zh": ""
            },
            {
              "en": "Decreased total energy",
              "zh": ""
            },
            {
              "en": "No change in energy",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Latent heat of vaporization involves:",
            "zh": ""
          },
          "options": [
            {
              "en": "An increase in the average kinetic energy of molecules",
              "zh": ""
            },
            {
              "en": "An increase in the intermolecular potential energy (molecules separated)",
              "zh": ""
            },
            {
              "en": "A decrease in temperature",
              "zh": ""
            },
            {
              "en": "Breaking of covalent bonds",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-2"
        },
        {
          "title": "",
          "q": {
            "en": "When a hot metal block is placed in cold water the final temperature depends on:",
            "zh": ""
          },
          "options": [
            {
              "en": "The shape of the container only",
              "zh": ""
            },
            {
              "en": "Only the metal's mass",
              "zh": ""
            },
            {
              "en": "Only the water's volume",
              "zh": ""
            },
            {
              "en": "Mass and specific heat capacities of both substances",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The specific latent heat of a substance is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Energy to raise 1 kg by 1°C",
              "zh": ""
            },
            {
              "en": "Energy per unit mass to change state at constant temperature",
              "zh": ""
            },
            {
              "en": "Total internal energy of 1 kg",
              "zh": ""
            },
            {
              "en": "Heat capacity divided by mass",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The heat energy \\(E\\) required to raise the temperature of a substance of mass \\(m\\) by \\(\\Delta T\\) is given by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(E = \\frac{m\\Delta T}{c}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{c\\Delta T}{m}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{mc}{\\Delta T}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = mc\\Delta T\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The energy needed to melt a solid of mass \\(m\\) at its melting point is given by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(E = \\frac{m}{l_f}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = mc\\Delta T\\)",
              "zh": ""
            },
            {
              "en": "\\(E = ml_f\\)",
              "zh": ""
            },
            {
              "en": "\\(E = ml_v\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The energy needed to vaporize a liquid of mass \\(m\\) at its boiling point is given by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(E = \\frac{m}{l_v}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = mc\\Delta T\\)",
              "zh": ""
            },
            {
              "en": "\\(E = ml_v\\)",
              "zh": ""
            },
            {
              "en": "\\(E = ml_f\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-2"
        },
        {
          "title": "",
          "q": {
            "en": "When hot and cold water are mixed in a well-insulated container, the heat lost by the hot water:",
            "zh": ""
          },
          "options": [
            {
              "en": "is independent of the heat gained",
              "zh": ""
            },
            {
              "en": "is less than the heat gained by the cold water",
              "zh": ""
            },
            {
              "en": "is greater than the heat gained by the cold water",
              "zh": ""
            },
            {
              "en": "equals the heat gained by the cold water",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The electrical energy \\(E\\) delivered by a device of power \\(P\\) in time \\(t\\) is given by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(E = Pt\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{t}{P}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{P}{t}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = P + t\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Two beakers of water, one hot and one cold, are mixed in an insulated container. Which quantity of the hot water equals that gained by the cold water?",
            "zh": ""
          },
          "options": [
            {
              "en": "The temperature change",
              "zh": ""
            },
            {
              "en": "The mass transferred",
              "zh": ""
            },
            {
              "en": "The thermal energy lost",
              "zh": ""
            },
            {
              "en": "The volume change",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "A substance with a large specific heat capacity needs a lot of energy to raise its temperature. This makes it useful as a",
            "zh": ""
          },
          "options": [
            {
              "en": "conductor",
              "zh": ""
            },
            {
              "en": "insulator",
              "zh": ""
            },
            {
              "en": "fuel",
              "zh": ""
            },
            {
              "en": "coolant",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The melting point of a substance is the temperature at which it changes from",
            "zh": ""
          },
          "options": [
            {
              "en": "a solid to a liquid",
              "zh": ""
            },
            {
              "en": "a liquid to a gas",
              "zh": ""
            },
            {
              "en": "a gas to a solid",
              "zh": ""
            },
            {
              "en": "a liquid to a solid",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Which process absorbs energy from the surroundings?",
            "zh": ""
          },
          "options": [
            {
              "en": "Freezing",
              "zh": ""
            },
            {
              "en": "Evaporation",
              "zh": ""
            },
            {
              "en": "Condensation",
              "zh": ""
            },
            {
              "en": "Solidification",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1B-2"
        },
        {
          "title": "",
          "q": {
            "en": "When the humidity of the air around a puddle of water increases, the rate of evaporation of the puddle",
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
              "en": "decreases",
              "zh": ""
            },
            {
              "en": "becomes zero",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1B-2"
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
            "en": "The graph of pressure P versus 1/V for an ideal gas at constant temperature is:",
            "zh": ""
          },
          "options": [
            {
              "en": "A curve",
              "zh": ""
            },
            {
              "en": "A horizontal line",
              "zh": ""
            },
            {
              "en": "A straight line with negative slope",
              "zh": ""
            },
            {
              "en": "A straight line through the origin",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "A graph of volume V against temperature T (in C) extrapolates to zero volume at:",
            "zh": ""
          },
          "options": [
            {
              "en": "-273°C",
              "zh": ""
            },
            {
              "en": "0°C",
              "zh": ""
            },
            {
              "en": "100°C",
              "zh": ""
            },
            {
              "en": "+273°C",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "What happens to the air inside an open plastic bottle when it is heated?",
            "zh": ""
          },
          "options": [
            {
              "en": "The density of the air inside increases",
              "zh": ""
            },
            {
              "en": "The bottle expands greatly",
              "zh": ""
            },
            {
              "en": "The pressure inside increases significantly",
              "zh": ""
            },
            {
              "en": "Some of the air escapes",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "A real gas behaves most like an ideal gas at:",
            "zh": ""
          },
          "options": [
            {
              "en": "Low pressure and high temperature",
              "zh": ""
            },
            {
              "en": "High pressure and low temperature",
              "zh": ""
            },
            {
              "en": "High pressure and high temperature",
              "zh": ""
            },
            {
              "en": "Low pressure and low temperature",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Boyle's law (fixed mass, constant temperature): the pressure \\(p\\) and volume \\(V\\) are related by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(p \\propto V\\)",
              "zh": ""
            },
            {
              "en": "\\(V \\propto T\\)",
              "zh": ""
            },
            {
              "en": "\\(p \\propto \\frac{1}{V}\\)",
              "zh": ""
            },
            {
              "en": "\\(p \\propto T\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "When the temperature of a gas increases at constant pressure its volume:",
            "zh": ""
          },
          "options": [
            {
              "en": "Decreases",
              "zh": ""
            },
            {
              "en": "Increases",
              "zh": ""
            },
            {
              "en": "Becomes zero",
              "zh": ""
            },
            {
              "en": "Stays the same",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "What does the \"n\" represent in \\(pV = nRT\\)?",
            "zh": ""
          },
          "options": [
            {
              "en": "Number of atoms",
              "zh": ""
            },
            {
              "en": "Number of molecules per unit volume",
              "zh": ""
            },
            {
              "en": "Mass of molecules",
              "zh": ""
            },
            {
              "en": "Number of moles of gas molecules",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "At constant temperature if the volume of an ideal gas is halved the pressure:",
            "zh": ""
          },
          "options": [
            {
              "en": "Doubles",
              "zh": ""
            },
            {
              "en": "Stays the same",
              "zh": ""
            },
            {
              "en": "Halves",
              "zh": ""
            },
            {
              "en": "Quarters",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which gas law relates pressure and temperature at constant volume?",
            "zh": ""
          },
          "options": [
            {
              "en": "Boyle's law",
              "zh": ""
            },
            {
              "en": "Pressure law",
              "zh": ""
            },
            {
              "en": "Charles' law",
              "zh": ""
            },
            {
              "en": "Newton's law",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Charles' law (fixed mass, constant pressure): the volume \\(V\\) is related to temperature by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(V \\propto \\frac{1}{T}\\)",
              "zh": ""
            },
            {
              "en": "\\(V \\propto \\frac{1}{p}\\)",
              "zh": ""
            },
            {
              "en": "\\(V \\propto \\theta\\)",
              "zh": ""
            },
            {
              "en": "\\(V \\propto T\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The universal gas constant R has the same value for:",
            "zh": ""
          },
          "options": [
            {
              "en": "Only Hydrogen",
              "zh": ""
            },
            {
              "en": "Only Helium",
              "zh": ""
            },
            {
              "en": "All ideal gases",
              "zh": ""
            },
            {
              "en": "Only gases at high pressure",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Pressure law (fixed mass, constant volume): the pressure \\(p\\) is related to temperature by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(p \\propto \\frac{1}{T}\\)",
              "zh": ""
            },
            {
              "en": "\\(p = V\\)",
              "zh": ""
            },
            {
              "en": "\\(p \\not\\propto T\\)",
              "zh": ""
            },
            {
              "en": "\\(p \\propto T\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The combined gas law \\(pV/T = \\text{constant}\\) is derived from:",
            "zh": ""
          },
          "options": [
            {
              "en": "Only Charles' law",
              "zh": ""
            },
            {
              "en": "All three Gas laws",
              "zh": ""
            },
            {
              "en": "Only Boyle's law",
              "zh": ""
            },
            {
              "en": "the ideal gas equation directly",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "An ideal gas at constant temperature expands to twice its original volume. Its pressure:",
            "zh": ""
          },
          "options": [
            {
              "en": "Doubles",
              "zh": ""
            },
            {
              "en": "Stays the same",
              "zh": ""
            },
            {
              "en": "Halves",
              "zh": ""
            },
            {
              "en": "Becomes zero",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The ideal gas equation for \\(n\\) moles at pressure \\(p\\), volume \\(V\\) and temperature \\(T\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(pV = \\frac{nR}{T}\\)",
              "zh": ""
            },
            {
              "en": "\\(pV = nRT\\)",
              "zh": ""
            },
            {
              "en": "\\(VT = npR\\)",
              "zh": ""
            },
            {
              "en": "\\(pT = nRV\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1C-1"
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
            "en": "For two different gases at the same temperature their molecules have:",
            "zh": ""
          },
          "options": [
            {
              "en": "The same average kinetic energy",
              "zh": ""
            },
            {
              "en": "Different average kinetic energies",
              "zh": ""
            },
            {
              "en": "The same average speed",
              "zh": ""
            },
            {
              "en": "The same momentum",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1D-1"
        },
        {
          "title": "",
          "q": {
            "en": "At the same temperature helium atoms move faster than oxygen molecules because:",
            "zh": ""
          },
          "options": [
            {
              "en": "Helium atoms collide more often",
              "zh": ""
            },
            {
              "en": "Helium atoms have smaller mass",
              "zh": ""
            },
            {
              "en": "Helium gas has higher pressure",
              "zh": ""
            },
            {
              "en": "Oxygen molecules are diatomic",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1D-1"
        },
        {
          "title": "",
          "q": {
            "en": "At constant temperature when the volume of an ideal gas is halved the pressure doubles because:",
            "zh": ""
          },
          "options": [
            {
              "en": "Molecules move twice as fast",
              "zh": ""
            },
            {
              "en": "Each collision imparts twice as much force",
              "zh": ""
            },
            {
              "en": "The frequency of wall collisions doubles",
              "zh": ""
            },
            {
              "en": "Intermolecular forces increase",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1D-1"
        },
        {
          "title": "",
          "q": {
            "en": "At absolute zero the molecular motion of an ideal gas can be described as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Molecules still vibrate vigorously",
              "zh": ""
            },
            {
              "en": "Molecules condense into a solid state",
              "zh": ""
            },
            {
              "en": "Molecules disintegrate into subatomic particles",
              "zh": ""
            },
            {
              "en": "Molecular kinetic energy approaches zero",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1D-1"
        },
        {
          "title": "",
          "q": {
            "en": "In the kinetic model of an ideal gas the collisions between gas molecules and the container walls are assumed to be:",
            "zh": ""
          },
          "options": [
            {
              "en": "Perfectly inelastic",
              "zh": ""
            },
            {
              "en": "Perfectly elastic",
              "zh": ""
            },
            {
              "en": "Partially inelastic",
              "zh": ""
            },
            {
              "en": "Completely random and non-uniform",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1D-1"
        },
        {
          "title": "",
          "q": {
            "en": "According to kinetic theory increasing the temperature of a gas causes molecules to move:",
            "zh": ""
          },
          "options": [
            {
              "en": "In a more orderly pattern",
              "zh": ""
            },
            {
              "en": "Faster on average",
              "zh": ""
            },
            {
              "en": "With unchanged speed",
              "zh": ""
            },
            {
              "en": "Slower on average",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The average kinetic energy of gas molecules depends only on:",
            "zh": ""
          },
          "options": [
            {
              "en": "The pressure of the gas",
              "zh": ""
            },
            {
              "en": "The volume of the gas",
              "zh": ""
            },
            {
              "en": "The temperature of the gas",
              "zh": ""
            },
            {
              "en": "The mass of the gas molecules",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1D-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which property is explained by the kinetic theory?",
            "zh": ""
          },
          "options": [
            {
              "en": "Gas pressure",
              "zh": ""
            },
            {
              "en": "Gas temperature",
              "zh": ""
            },
            {
              "en": "Gas volume",
              "zh": ""
            },
            {
              "en": "Gas mass",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The pressure \\(p\\) of an ideal gas is related to the root-mean-square speed \\(c_{\\text{rms}}\\) of its molecules by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(p \\propto \\frac{1}{c_{\\text{rms}}^{2}}\\)",
              "zh": ""
            },
            {
              "en": "\\(p \\propto c_{\\text{rms}}\\)",
              "zh": ""
            },
            {
              "en": "\\(p \\propto c_{\\text{rms}}^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(p \\propto \\sqrt{c_{\\text{rms}}}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1D-1"
        },
        {
          "title": "",
          "q": {
            "en": "In the kinetic model of an ideal gas the volume of the individual gas molecules is assumed to be:",
            "zh": ""
          },
          "options": [
            {
              "en": "Equal to the container volume",
              "zh": ""
            },
            {
              "en": "Negligible compared to the container volume",
              "zh": ""
            },
            {
              "en": "Half the container volume",
              "zh": ""
            },
            {
              "en": "The same as for a liquid",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1D-1"
        },
        {
          "title": "",
          "q": {
            "en": "In the kinetic model of an ideal gas intermolecular forces between molecules are assumed to be:",
            "zh": ""
          },
          "options": [
            {
              "en": "Negligible except during collisions",
              "zh": ""
            },
            {
              "en": "Strongly attractive",
              "zh": ""
            },
            {
              "en": "Strongly repulsive",
              "zh": ""
            },
            {
              "en": "Always present even during collisions",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The number of moles \\(n\\) of a substance containing \\(N\\) particles is related to the Avogadro constant \\(N_A\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(n = N + N_A\\)",
              "zh": ""
            },
            {
              "en": "\\(n = \\frac{N}{N_A}\\)",
              "zh": ""
            },
            {
              "en": "\\(n = \\frac{N_A}{N}\\)",
              "zh": ""
            },
            {
              "en": "\\(n = NN_A\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The average kinetic energy of the molecules of an ideal gas increases with its:",
            "zh": ""
          },
          "options": [
            {
              "en": "pressure only",
              "zh": ""
            },
            {
              "en": "molecular mass",
              "zh": ""
            },
            {
              "en": "volume only",
              "zh": ""
            },
            {
              "en": "absolute temperature",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The root-mean-square speed \\(c_{\\text{rms}}\\) of gas molecules is related to the absolute temperature \\(T\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(c_{\\text{rms}} \\propto \\sqrt{T}\\)",
              "zh": ""
            },
            {
              "en": "\\(c_{\\text{rms}} \\propto T\\)",
              "zh": ""
            },
            {
              "en": "\\(c_{\\text{rms}} \\propto \\frac{1}{\\sqrt{T}}\\)",
              "zh": ""
            },
            {
              "en": "\\(c_{\\text{rms}} \\propto T^2\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The number of moles \\(n\\) in a gas of mass \\(m\\) and molar mass \\(M\\) is given by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(n = \\frac{M}{m}\\)",
              "zh": ""
            },
            {
              "en": "\\(n = m + M\\)",
              "zh": ""
            },
            {
              "en": "\\(n = \\frac{m}{M}\\)",
              "zh": ""
            },
            {
              "en": "\\(n = mM\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1D-1"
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
            "en": "On a velocity-time graph the gradient represents:",
            "zh": ""
          },
          "options": [
            {
              "en": "Displacement",
              "zh": ""
            },
            {
              "en": "Impulse",
              "zh": ""
            },
            {
              "en": "Velocity",
              "zh": ""
            },
            {
              "en": "Acceleration",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The area under a velocity-time graph represents:",
            "zh": ""
          },
          "options": [
            {
              "en": "Acceleration",
              "zh": ""
            },
            {
              "en": "Force",
              "zh": ""
            },
            {
              "en": "Displacement",
              "zh": ""
            },
            {
              "en": "Work done",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Speed is a scalar quantity because it has:",
            "zh": ""
          },
          "options": [
            {
              "en": "Magnitude only",
              "zh": ""
            },
            {
              "en": "Magnitude and direction",
              "zh": ""
            },
            {
              "en": "Direction only",
              "zh": ""
            },
            {
              "en": "No numerical value",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Velocity is a vector quantity because it has:",
            "zh": ""
          },
          "options": [
            {
              "en": "Magnitude only",
              "zh": ""
            },
            {
              "en": "Both magnitude and direction",
              "zh": ""
            },
            {
              "en": "Neither magnitude nor direction",
              "zh": ""
            },
            {
              "en": "No direction",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The acceleration of a free-falling object near Earth's surface neglecting air resistance is approximately:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(0\\text{ m s}^{-2}\\)",
              "zh": ""
            },
            {
              "en": "\\(5\\text{ m s}^{-2}\\)",
              "zh": ""
            },
            {
              "en": "\\(9.81\\text{ m s}^{-2}\\)",
              "zh": ""
            },
            {
              "en": "\\(19.6\\text{ m s}^{-2}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "On an acceleration-time graph a horizontal line above the time axis indicates:",
            "zh": ""
          },
          "options": [
            {
              "en": "Zero acceleration",
              "zh": ""
            },
            {
              "en": "Constant negative acceleration",
              "zh": ""
            },
            {
              "en": "Increasing acceleration",
              "zh": ""
            },
            {
              "en": "Constant positive acceleration",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The gradient of a displacement-time graph gives:",
            "zh": ""
          },
          "options": [
            {
              "en": "Acceleration",
              "zh": ""
            },
            {
              "en": "Velocity",
              "zh": ""
            },
            {
              "en": "Displacement",
              "zh": ""
            },
            {
              "en": "Time",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "In a vacuum two objects of different masses dropped from the same height:",
            "zh": ""
          },
          "options": [
            {
              "en": "The heavier one lands first",
              "zh": ""
            },
            {
              "en": "The lighter one lands first",
              "zh": ""
            },
            {
              "en": "Both land at the same time",
              "zh": ""
            },
            {
              "en": "Mass has no effect but air resistance does",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Average speed is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Total displacement divided by total time",
              "zh": ""
            },
            {
              "en": "Total distance divided by total time",
              "zh": ""
            },
            {
              "en": "Change in velocity divided by time",
              "zh": ""
            },
            {
              "en": "Final velocity minus initial velocity",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Instantaneous speed is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Speed at a particular instant in time",
              "zh": ""
            },
            {
              "en": "Total distance divided by total time",
              "zh": ""
            },
            {
              "en": "Change in speed divided by time",
              "zh": ""
            },
            {
              "en": "Average speed over a long time interval",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The stopping distance of a car is the sum of:",
            "zh": ""
          },
          "options": [
            {
              "en": "Reaction time and speed",
              "zh": ""
            },
            {
              "en": "Thinking distance and braking distance",
              "zh": ""
            },
            {
              "en": "Acceleration and deceleration",
              "zh": ""
            },
            {
              "en": "Speed and velocity",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A curved line with increasing gradient on a displacement-time graph indicates:",
            "zh": ""
          },
          "options": [
            {
              "en": "Object is at rest",
              "zh": ""
            },
            {
              "en": "Constant velocity",
              "zh": ""
            },
            {
              "en": "Decreasing velocity (deceleration)",
              "zh": ""
            },
            {
              "en": "Increasing velocity (acceleration)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "For motion with constant acceleration \\(a\\), the final velocity \\(v\\) after time \\(t\\), starting from initial velocity \\(u\\), is given by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(v = u - at\\)",
              "zh": ""
            },
            {
              "en": "\\(v = ut + \\frac{1}{2}at^2\\)",
              "zh": ""
            },
            {
              "en": "\\(v = u + at\\)",
              "zh": ""
            },
            {
              "en": "\\(v = u + \\frac{1}{2}at^2\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Starting from rest with constant acceleration \\(a\\), the displacement \\(s\\) after time \\(t\\) is given by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(s = at^2\\)",
              "zh": ""
            },
            {
              "en": "\\(s = at\\)",
              "zh": ""
            },
            {
              "en": "\\(s = \\frac{1}{2}at^2\\)",
              "zh": ""
            },
            {
              "en": "\\(s = \\frac{1}{2}at\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "For constant deceleration, the braking distance \\(s\\) when braking to rest from speed \\(v\\) is related to \\(v\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(s \\propto \\frac{1}{v}\\)",
              "zh": ""
            },
            {
              "en": "\\(s \\propto \\sqrt{v}\\)",
              "zh": ""
            },
            {
              "en": "\\(s \\propto v^2\\)",
              "zh": ""
            },
            {
              "en": "\\(s \\propto v\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2A-1"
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
            "en": "When an object moves at constant velocity the net force acting on it is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Greater than friction",
              "zh": ""
            },
            {
              "en": "Equal to its weight",
              "zh": ""
            },
            {
              "en": "Equal to zero",
              "zh": ""
            },
            {
              "en": "Less than friction",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "What is the reaction force to the Earth pulling down on a book resting on a table?",
            "zh": ""
          },
          "options": [
            {
              "en": "The book pulling up on the Earth",
              "zh": ""
            },
            {
              "en": "The book pushing down on the table",
              "zh": ""
            },
            {
              "en": "The Earth pushing up on the table",
              "zh": ""
            },
            {
              "en": "The table pushing up on the book",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "When does a person feel heavier on a scale?",
            "zh": ""
          },
          "options": [
            {
              "en": "Moving upward at constant velocity",
              "zh": ""
            },
            {
              "en": "Moving upward and decelerating",
              "zh": ""
            },
            {
              "en": "Moving upward and accelerating",
              "zh": ""
            },
            {
              "en": "Moving downward at constant speed",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The direction of friction on a person's shoes when running forward without slipping is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Vertically upward",
              "zh": ""
            },
            {
              "en": "Backward",
              "zh": ""
            },
            {
              "en": "Forward",
              "zh": ""
            },
            {
              "en": "Downward",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "A vehicle stopping with constant deceleration: the stopping time \\(t\\) is related to the initial speed \\(v_{0}\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(t \\propto \\sqrt{v_{0}}\\)",
              "zh": ""
            },
            {
              "en": "\\(t \\propto v_{0}^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(t \\propto v_{0}\\)",
              "zh": ""
            },
            {
              "en": "\\(t \\not\\propto v_{0}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Why is a door handle placed far from the hinges?",
            "zh": ""
          },
          "options": [
            {
              "en": "To reduce friction at the hinges",
              "zh": ""
            },
            {
              "en": "To increase the force needed",
              "zh": ""
            },
            {
              "en": "To keep the center of gravity near the hinges",
              "zh": ""
            },
            {
              "en": "To maximize the moment arm and minimize the required force",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-2"
        },
        {
          "title": "",
          "q": {
            "en": "For a rigid body in static equilibrium the sum of moments about any point must be:",
            "zh": ""
          },
          "options": [
            {
              "en": "Equal to the total weight",
              "zh": ""
            },
            {
              "en": "Equal to the total upward force",
              "zh": ""
            },
            {
              "en": "Zero",
              "zh": ""
            },
            {
              "en": "Equal to the total downward force",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a lower center of gravity increase a vehicle's stability?",
            "zh": ""
          },
          "options": [
            {
              "en": "It reduces the total mass",
              "zh": ""
            },
            {
              "en": "It eliminates the normal reaction force",
              "zh": ""
            },
            {
              "en": "It increases the normal force on the top",
              "zh": ""
            },
            {
              "en": "It allows a greater tilt before the center of gravity moves outside the wheelbase",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Newton's first law states that an object remains at rest or in uniform motion unless:",
            "zh": ""
          },
          "options": [
            {
              "en": "It is very massive",
              "zh": ""
            },
            {
              "en": "A net external force acts on it",
              "zh": ""
            },
            {
              "en": "Friction is present",
              "zh": ""
            },
            {
              "en": "Gravity is acting on it",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Newton's second law can be expressed as:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(F = mv\\)",
              "zh": ""
            },
            {
              "en": "\\(F = m/v\\)",
              "zh": ""
            },
            {
              "en": "\\(F = ma\\)",
              "zh": ""
            },
            {
              "en": "\\(F = mg\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Mass and weight differ in that:",
            "zh": ""
          },
          "options": [
            {
              "en": "Weight is measured in kg and mass in N",
              "zh": ""
            },
            {
              "en": "Mass is a force and weight is not",
              "zh": ""
            },
            {
              "en": "Mass varies with location but weight does not",
              "zh": ""
            },
            {
              "en": "Weight depends on gravity but mass does not",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Action and reaction forces in Newton's third law:",
            "zh": ""
          },
          "options": [
            {
              "en": "Always act on the same object",
              "zh": ""
            },
            {
              "en": "Always have the same direction",
              "zh": ""
            },
            {
              "en": "Are always of different magnitudes",
              "zh": ""
            },
            {
              "en": "Always act on different objects",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The moment of a force about a pivot is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Force times distance from pivot",
              "zh": ""
            },
            {
              "en": "Force times perpendicular distance from pivot",
              "zh": ""
            },
            {
              "en": "Force divided by distance from pivot",
              "zh": ""
            },
            {
              "en": "Weight times lever arm",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Inertia is the tendency of an object to:",
            "zh": ""
          },
          "options": [
            {
              "en": "Accelerate without any force",
              "zh": ""
            },
            {
              "en": "Change its state of motion easily",
              "zh": ""
            },
            {
              "en": "Always move at constant speed",
              "zh": ""
            },
            {
              "en": "Resist any change in its state of motion",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "A couple is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Two equal forces acting in the same direction",
              "zh": ""
            },
            {
              "en": "A single force and a pivot",
              "zh": ""
            },
            {
              "en": "Two equal parallel forces acting in opposite directions",
              "zh": ""
            },
            {
              "en": "Two unequal forces acting at different points",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The center of gravity of a uniform regular object is at its:",
            "zh": ""
          },
          "options": [
            {
              "en": "Surface",
              "zh": ""
            },
            {
              "en": "Geometric center",
              "zh": ""
            },
            {
              "en": "Bottom edge",
              "zh": ""
            },
            {
              "en": "Top surface",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The normal reaction force from a surface acts:",
            "zh": ""
          },
          "options": [
            {
              "en": "Parallel to the surface",
              "zh": ""
            },
            {
              "en": "In the direction of motion",
              "zh": ""
            },
            {
              "en": "Perpendicular to the surface",
              "zh": ""
            },
            {
              "en": "In the direction of weight",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Friction is a force that:",
            "zh": ""
          },
          "options": [
            {
              "en": "Always opposes motion or the tendency of motion",
              "zh": ""
            },
            {
              "en": "Acts only on stationary objects",
              "zh": ""
            },
            {
              "en": "Always aids motion",
              "zh": ""
            },
            {
              "en": "Is independent of the nature of the surfaces",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The net force \\(F\\) on an object is related to its mass \\(m\\) and acceleration \\(a\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(F = \\frac{a}{m}\\)",
              "zh": ""
            },
            {
              "en": "\\(F = \\frac{m}{a}\\)",
              "zh": ""
            },
            {
              "en": "\\(F = ma^2\\)",
              "zh": ""
            },
            {
              "en": "\\(F = ma\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The weight \\(W\\) of an object is related to its mass \\(m\\) and the gravitational field strength \\(g\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(W = mg^2\\)",
              "zh": ""
            },
            {
              "en": "\\(W = \\frac{m}{g}\\)",
              "zh": ""
            },
            {
              "en": "\\(W = \\frac{g}{m}\\)",
              "zh": ""
            },
            {
              "en": "\\(W = mg\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The moment of a force about a pivot is given by:",
            "zh": ""
          },
          "options": [
            {
              "en": "force \\(\\times\\) distance squared",
              "zh": ""
            },
            {
              "en": "force \\(\\div\\) perpendicular distance",
              "zh": ""
            },
            {
              "en": "force \\(\\times\\) perpendicular distance from the pivot",
              "zh": ""
            },
            {
              "en": "perpendicular distance \\(\\div\\) force",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-2"
        },
        {
          "title": "",
          "q": {
            "en": "When a constant net force acts on a body, its acceleration:",
            "zh": ""
          },
          "options": [
            {
              "en": "depends only on its velocity",
              "zh": ""
            },
            {
              "en": "is independent of its mass",
              "zh": ""
            },
            {
              "en": "is inversely proportional to its mass",
              "zh": ""
            },
            {
              "en": "is directly proportional to its mass",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "For an object in equilibrium under the action of moments, the principle of moments states:",
            "zh": ""
          },
          "options": [
            {
              "en": "moments are always equal to forces",
              "zh": ""
            },
            {
              "en": "the sum of all forces is always zero",
              "zh": ""
            },
            {
              "en": "the sum of clockwise moments equals the sum of anticlockwise moments",
              "zh": ""
            },
            {
              "en": "the larger force always produces the larger moment",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The moment of a force about a pivot is calculated from the force and",
            "zh": ""
          },
          "options": [
            {
              "en": "the mass of the object",
              "zh": ""
            },
            {
              "en": "the length of the whole object",
              "zh": ""
            },
            {
              "en": "the speed of the object",
              "zh": ""
            },
            {
              "en": "the perpendicular distance from the pivot",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-2"
        },
        {
          "title": "",
          "q": {
            "en": "A spanner with a longer handle makes it easier to loosen a tight nut because it",
            "zh": ""
          },
          "options": [
            {
              "en": "increases the perpendicular distance of the force",
              "zh": ""
            },
            {
              "en": "increases the applied force",
              "zh": ""
            },
            {
              "en": "reduces the weight of the spanner",
              "zh": ""
            },
            {
              "en": "increases the friction on the nut",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2B-2"
        },
        {
          "title": "",
          "q": {
            "en": "A see-saw is balanced when the moments about its pivot are",
            "zh": ""
          },
          "options": [
            {
              "en": "in the same direction",
              "zh": ""
            },
            {
              "en": "equal in opposite directions",
              "zh": ""
            },
            {
              "en": "both zero",
              "zh": ""
            },
            {
              "en": "unequal but opposite",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Which unit is used to measure the moment of a force?",
            "zh": ""
          },
          "options": [
            {
              "en": "joule",
              "zh": ""
            },
            {
              "en": "watt",
              "zh": ""
            },
            {
              "en": "newton metre",
              "zh": ""
            },
            {
              "en": "pascal",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-2"
        },
        {
          "title": "",
          "q": {
            "en": "To open a door with the least effort, the force should be applied",
            "zh": ""
          },
          "options": [
            {
              "en": "near the hinges",
              "zh": ""
            },
            {
              "en": "at the middle of the door",
              "zh": ""
            },
            {
              "en": "along the top edge of the door",
              "zh": ""
            },
            {
              "en": "far from the hinges",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2B-2"
        },
        {
          "title": "",
          "q": {
            "en": "A uniform metre rule balances at its centre because its weight acts through its",
            "zh": ""
          },
          "options": [
            {
              "en": "centre of gravity",
              "zh": ""
            },
            {
              "en": "end",
              "zh": ""
            },
            {
              "en": "edge",
              "zh": ""
            },
            {
              "en": "upper surface",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2B-2"
        },
        {
          "title": "",
          "q": {
            "en": "When a body is in equilibrium, the sum of the clockwise moments about any point",
            "zh": ""
          },
          "options": [
            {
              "en": "exceeds the anticlockwise moments",
              "zh": ""
            },
            {
              "en": "equals the sum of the anticlockwise moments",
              "zh": ""
            },
            {
              "en": "is less than the anticlockwise moments",
              "zh": ""
            },
            {
              "en": "is always zero",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2B-2"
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
            "en": "Which force does zero work in an ideal pendulum swing?",
            "zh": ""
          },
          "options": [
            {
              "en": "Net force on the bob",
              "zh": ""
            },
            {
              "en": "Weight of the bob",
              "zh": ""
            },
            {
              "en": "Air resistance",
              "zh": ""
            },
            {
              "en": "Tension in the string",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "When air resistance is present during a fall:",
            "zh": ""
          },
          "options": [
            {
              "en": "Gravitational PE lost equals KE gained",
              "zh": ""
            },
            {
              "en": "Gravitational PE lost is greater than KE gained",
              "zh": ""
            },
            {
              "en": "Gravitational PE lost is less than KE gained",
              "zh": ""
            },
            {
              "en": "KE gained equals zero",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Work done is defined as the product of force and:",
            "zh": ""
          },
          "options": [
            {
              "en": "Time",
              "zh": ""
            },
            {
              "en": "Acceleration",
              "zh": ""
            },
            {
              "en": "Velocity",
              "zh": ""
            },
            {
              "en": "Distance moved in the direction of the force",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Gravitational potential energy is energy stored in an object due to its:",
            "zh": ""
          },
          "options": [
            {
              "en": "Speed",
              "zh": ""
            },
            {
              "en": "Position in a gravitational field",
              "zh": ""
            },
            {
              "en": "Temperature",
              "zh": ""
            },
            {
              "en": "Mass only",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Kinetic energy is the energy an object possesses due to its:",
            "zh": ""
          },
          "options": [
            {
              "en": "Height",
              "zh": ""
            },
            {
              "en": "Mass only",
              "zh": ""
            },
            {
              "en": "Temperature",
              "zh": ""
            },
            {
              "en": "Motion",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "In a perfectly inelastic collision which quantity is always conserved?",
            "zh": ""
          },
          "options": [
            {
              "en": "Kinetic energy only",
              "zh": ""
            },
            {
              "en": "Neither kinetic energy nor momentum",
              "zh": ""
            },
            {
              "en": "Momentum only",
              "zh": ""
            },
            {
              "en": "Both kinetic energy and momentum",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "The law of conservation of energy states that energy can neither be:",
            "zh": ""
          },
          "options": [
            {
              "en": "Stored nor released",
              "zh": ""
            },
            {
              "en": "Seen nor touched",
              "zh": ""
            },
            {
              "en": "Measured nor calculated",
              "zh": ""
            },
            {
              "en": "Created nor destroyed",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The area under a force-time graph represents:",
            "zh": ""
          },
          "options": [
            {
              "en": "Change in momentum (impulse)",
              "zh": ""
            },
            {
              "en": "Work done",
              "zh": ""
            },
            {
              "en": "Kinetic energy",
              "zh": ""
            },
            {
              "en": "Acceleration",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "At the top of a projectile's trajectory neglecting air resistance:",
            "zh": ""
          },
          "options": [
            {
              "en": "Velocity is zero and acceleration is zero",
              "zh": ""
            },
            {
              "en": "Vertical velocity is zero but horizontal velocity remains",
              "zh": ""
            },
            {
              "en": "Both horizontal and vertical velocities are zero",
              "zh": ""
            },
            {
              "en": "Acceleration becomes zero",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-3"
        },
        {
          "title": "",
          "q": {
            "en": "How does air resistance affect a projectile?",
            "zh": ""
          },
          "options": [
            {
              "en": "Lower maximum height and shorter range",
              "zh": ""
            },
            {
              "en": "Higher maximum height and longer range",
              "zh": ""
            },
            {
              "en": "Longer range with same maximum height",
              "zh": ""
            },
            {
              "en": "No effect on trajectory",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-3"
        },
        {
          "title": "",
          "q": {
            "en": "The impulse experienced by an object equals:",
            "zh": ""
          },
          "options": [
            {
              "en": "Its change in kinetic energy",
              "zh": ""
            },
            {
              "en": "Its change in velocity",
              "zh": ""
            },
            {
              "en": "Its change in momentum",
              "zh": ""
            },
            {
              "en": "The work done on it",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "Projectile motion can be analyzed by separating it into:",
            "zh": ""
          },
          "options": [
            {
              "en": "Upward motion and downward motion",
              "zh": ""
            },
            {
              "en": "Horizontal (constant velocity) and vertical (constant acceleration) components",
              "zh": ""
            },
            {
              "en": "Before and after the highest point",
              "zh": ""
            },
            {
              "en": "Fast and slow portions of the path",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-3"
        },
        {
          "title": "",
          "q": {
            "en": "Power is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Velocity times time",
              "zh": ""
            },
            {
              "en": "Work divided by distance",
              "zh": ""
            },
            {
              "en": "Force times distance",
              "zh": ""
            },
            {
              "en": "Energy transferred or work done per unit time",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "When a moving object doubles its speed its kinetic energy becomes:",
            "zh": ""
          },
          "options": [
            {
              "en": "Half",
              "zh": ""
            },
            {
              "en": "Four times",
              "zh": ""
            },
            {
              "en": "Double",
              "zh": ""
            },
            {
              "en": "Unchanged",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Momentum is defined as the product of:",
            "zh": ""
          },
          "options": [
            {
              "en": "Force and time",
              "zh": ""
            },
            {
              "en": "Mass and acceleration",
              "zh": ""
            },
            {
              "en": "Mass and velocity",
              "zh": ""
            },
            {
              "en": "Force and distance",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "In an elastic collision:",
            "zh": ""
          },
          "options": [
            {
              "en": "Neither momentum nor kinetic energy is conserved",
              "zh": ""
            },
            {
              "en": "Only kinetic energy is conserved",
              "zh": ""
            },
            {
              "en": "Only momentum is conserved",
              "zh": ""
            },
            {
              "en": "Both momentum and kinetic energy are conserved",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "The work done by a force is zero when the force is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Parallel to displacement",
              "zh": ""
            },
            {
              "en": "At 45° to displacement",
              "zh": ""
            },
            {
              "en": "Opposite to displacement",
              "zh": ""
            },
            {
              "en": "Perpendicular to displacement",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "When friction is present in a mechanical system total mechanical energy:",
            "zh": ""
          },
          "options": [
            {
              "en": "Is conserved",
              "zh": ""
            },
            {
              "en": "Increases",
              "zh": ""
            },
            {
              "en": "Is not conserved (some is converted to thermal energy)",
              "zh": ""
            },
            {
              "en": "Remains constant but KE changes",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "In an explosion the two fragments fly apart in:",
            "zh": ""
          },
          "options": [
            {
              "en": "The same direction",
              "zh": ""
            },
            {
              "en": "Opposite directions with equal magnitude of momentum",
              "zh": ""
            },
            {
              "en": "Random directions",
              "zh": ""
            },
            {
              "en": "The direction of the heavier fragment only",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "An elastic collision is one in which:",
            "zh": ""
          },
          "options": [
            {
              "en": "Both momentum and kinetic energy are conserved",
              "zh": ""
            },
            {
              "en": "Objects stick together after the collision",
              "zh": ""
            },
            {
              "en": "Only momentum is conserved but KE is not",
              "zh": ""
            },
            {
              "en": "Only kinetic energy is conserved but momentum is not",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "The maximum horizontal range of a projectile on level ground (no air resistance) is achieved at a launch angle of:",
            "zh": ""
          },
          "options": [
            {
              "en": "45°",
              "zh": ""
            },
            {
              "en": "60°",
              "zh": ""
            },
            {
              "en": "30°",
              "zh": ""
            },
            {
              "en": "90°",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-3"
        },
        {
          "title": "",
          "q": {
            "en": "The kinetic energy \\(E_k\\) of an object of mass \\(m\\) moving at speed \\(v\\) is given by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(E_k = mv^2\\)",
              "zh": ""
            },
            {
              "en": "\\(E_k = \\frac{1}{2}mv\\)",
              "zh": ""
            },
            {
              "en": "\\(E_k = \\frac{1}{2}m^2v\\)",
              "zh": ""
            },
            {
              "en": "\\(E_k = \\frac{1}{2}mv^2\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The gravitational potential energy gained by an object of mass \\(m\\) raised through a height \\(h\\) in a gravitational field \\(g\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(E_p = mgh\\)",
              "zh": ""
            },
            {
              "en": "\\(E_p = \\frac{m}{gh}\\)",
              "zh": ""
            },
            {
              "en": "\\(E_p = \\frac{mgh}{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(E_p = mgh^2\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The work done by a constant force \\(F\\) moving an object through distance \\(d\\) in the direction of the force is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(W = \\frac{d}{F}\\)",
              "zh": ""
            },
            {
              "en": "\\(W = F + d\\)",
              "zh": ""
            },
            {
              "en": "\\(W = Fd\\)",
              "zh": ""
            },
            {
              "en": "\\(W = \\frac{F}{d}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The momentum \\(p\\) of an object of mass \\(m\\) moving at velocity \\(v\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(p = \\frac{1}{2}mv\\)",
              "zh": ""
            },
            {
              "en": "\\(p = \\frac{m}{v}\\)",
              "zh": ""
            },
            {
              "en": "\\(p = mv^2\\)",
              "zh": ""
            },
            {
              "en": "\\(p = mv\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "The average power \\(P\\) of a device is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(P = Wt\\)",
              "zh": ""
            },
            {
              "en": "\\(P = \\frac{W}{t}\\)",
              "zh": ""
            },
            {
              "en": "\\(P = W + t\\)",
              "zh": ""
            },
            {
              "en": "\\(P = \\frac{t}{W}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "A machine lifts a load at a constant speed. The work done on the load is equal to the",
            "zh": ""
          },
          "options": [
            {
              "en": "mass of the load times the time taken",
              "zh": ""
            },
            {
              "en": "force times the speed",
              "zh": ""
            },
            {
              "en": "weight of the load times the height raised",
              "zh": ""
            },
            {
              "en": "power times the distance",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The unit of momentum is",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(N\\text{ s}^{-1}\\)",
              "zh": ""
            },
            {
              "en": "\\(kg\\text{ m}^{-1}\\text{ s}^{-1}\\)",
              "zh": ""
            },
            {
              "en": "\\(J\\text{ s}^{-1}\\)",
              "zh": ""
            },
            {
              "en": "\\(kg\\text{ m s}^{-1}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "A force acting on a body over a period of time changes the body's",
            "zh": ""
          },
          "options": [
            {
              "en": "momentum",
              "zh": ""
            },
            {
              "en": "mass",
              "zh": ""
            },
            {
              "en": "weight",
              "zh": ""
            },
            {
              "en": "density",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "In a collision, the total momentum of the two colliding bodies is conserved provided that",
            "zh": ""
          },
          "options": [
            {
              "en": "the collision is elastic",
              "zh": ""
            },
            {
              "en": "no external force acts on them",
              "zh": ""
            },
            {
              "en": "the bodies have equal mass",
              "zh": ""
            },
            {
              "en": "the bodies stick together",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "A moving object collides with and sticks to a stationary object. Compared with the moving object before the collision, the combined object afterwards has",
            "zh": ""
          },
          "options": [
            {
              "en": "more momentum",
              "zh": ""
            },
            {
              "en": "less momentum",
              "zh": ""
            },
            {
              "en": "the same momentum",
              "zh": ""
            },
            {
              "en": "zero momentum",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following is conserved in ALL types of collision?",
            "zh": ""
          },
          "options": [
            {
              "en": "Kinetic energy",
              "zh": ""
            },
            {
              "en": "Speed",
              "zh": ""
            },
            {
              "en": "Potential energy",
              "zh": ""
            },
            {
              "en": "Momentum",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "To reduce the impact force on a driver in a crash, cars are designed with crumple zones that",
            "zh": ""
          },
          "options": [
            {
              "en": "increase the stopping time",
              "zh": ""
            },
            {
              "en": "decrease the stopping time",
              "zh": ""
            },
            {
              "en": "increase the change in momentum",
              "zh": ""
            },
            {
              "en": "decrease the mass",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "A stationary object explodes into two fragments. The two fragments move apart with",
            "zh": ""
          },
          "options": [
            {
              "en": "equal speed in the same direction",
              "zh": ""
            },
            {
              "en": "equal momentum in opposite directions",
              "zh": ""
            },
            {
              "en": "equal kinetic energy",
              "zh": ""
            },
            {
              "en": "equal mass",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-2"
        },
        {
          "title": "",
          "q": {
            "en": "A ball is thrown horizontally from a cliff. Neglecting air resistance, its horizontal velocity",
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
              "en": "stays constant",
              "zh": ""
            },
            {
              "en": "becomes zero",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-3"
        },
        {
          "title": "",
          "q": {
            "en": "The path followed by a projectile in the absence of air resistance is a",
            "zh": ""
          },
          "options": [
            {
              "en": "circle",
              "zh": ""
            },
            {
              "en": "straight line",
              "zh": ""
            },
            {
              "en": "hyperbola",
              "zh": ""
            },
            {
              "en": "parabola",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-3"
        },
        {
          "title": "",
          "q": {
            "en": "For a projectile, the vertical motion is affected by",
            "zh": ""
          },
          "options": [
            {
              "en": "gravity only",
              "zh": ""
            },
            {
              "en": "air resistance only",
              "zh": ""
            },
            {
              "en": "neither gravity nor air resistance",
              "zh": ""
            },
            {
              "en": "gravity and horizontal speed",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-3"
        },
        {
          "title": "",
          "q": {
            "en": "Two balls are dropped from the same height, one is released and the other is thrown horizontally. Neglecting air resistance, they hit the ground",
            "zh": ""
          },
          "options": [
            {
              "en": "at different times depending on mass",
              "zh": ""
            },
            {
              "en": "at the same time",
              "zh": ""
            },
            {
              "en": "the thrown one first",
              "zh": ""
            },
            {
              "en": "the released one first",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-3"
        },
        {
          "title": "",
          "q": {
            "en": "A projectile is launched at an angle above the horizontal. At the highest point of its flight, its vertical velocity is",
            "zh": ""
          },
          "options": [
            {
              "en": "at its maximum",
              "zh": ""
            },
            {
              "en": "equal to the horizontal velocity",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "negative",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-3"
        },
        {
          "title": "",
          "q": {
            "en": "Neglecting air resistance, the horizontal acceleration of a projectile is",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(9.81\\text{ m s}^{-2}\\)",
              "zh": ""
            },
            {
              "en": "constant but not zero",
              "zh": ""
            },
            {
              "en": "decreasing",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-3"
        },
        {
          "title": "",
          "q": {
            "en": "Increasing the launch angle of a projectile from \\(30^\\circ\\) to \\(60^\\circ\\) (with the same speed) makes the time of flight",
            "zh": ""
          },
          "options": [
            {
              "en": "longer",
              "zh": ""
            },
            {
              "en": "shorter",
              "zh": ""
            },
            {
              "en": "the same",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-3"
        },
        {
          "title": "",
          "q": {
            "en": "A stone is thrown vertically upwards. Neglecting air resistance, the time to reach the highest point",
            "zh": ""
          },
          "options": [
            {
              "en": "is greater than the time to fall back",
              "zh": ""
            },
            {
              "en": "equals the time to fall back",
              "zh": ""
            },
            {
              "en": "is less than the time to fall back",
              "zh": ""
            },
            {
              "en": "depends on the mass",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2C-3"
        },
        {
          "title": "",
          "q": {
            "en": "For maximum horizontal range on level ground (neglecting air resistance), a projectile should be launched at",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(0^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(90^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(45^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(60^\\circ\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2C-3"
        },
        {
          "title": "",
          "q": {
            "en": "A ball is projected upwards at an angle. During its flight, its horizontal velocity",
            "zh": ""
          },
          "options": [
            {
              "en": "decreases then increases",
              "zh": ""
            },
            {
              "en": "increases then decreases",
              "zh": ""
            },
            {
              "en": "is always zero",
              "zh": ""
            },
            {
              "en": "stays constant",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2C-3"
        },
        {
          "title": "",
          "q": {
            "en": "The vertical acceleration of a projectile in flight (neglecting air resistance) is",
            "zh": ""
          },
          "options": [
            {
              "en": "always equal to g downwards",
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
              "en": "changing with height",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2C-3"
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
            "en": "In uniform circular motion the velocity vector:",
            "zh": ""
          },
          "options": [
            {
              "en": "Is constant in both magnitude and direction",
              "zh": ""
            },
            {
              "en": "Changes only in magnitude",
              "zh": ""
            },
            {
              "en": "Changes only in direction",
              "zh": ""
            },
            {
              "en": "Is zero throughout",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The direction of centripetal acceleration in uniform circular motion is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Tangential to the circle",
              "zh": ""
            },
            {
              "en": "Radially outward",
              "zh": ""
            },
            {
              "en": "Radially inward (toward the center)",
              "zh": ""
            },
            {
              "en": "Opposite to the direction of motion",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "Uniform circular motion: the centripetal force \\(F\\) is related to the speed \\(v\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(F \\propto v\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto \\sqrt{v}\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto v^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto \\frac{1}{v}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "What provides the centripetal force for an Earth satellite in circular orbit?",
            "zh": ""
          },
          "options": [
            {
              "en": "Its thrusters",
              "zh": ""
            },
            {
              "en": "Earth's gravitational pull",
              "zh": ""
            },
            {
              "en": "Earth's magnetic field",
              "zh": ""
            },
            {
              "en": "Atmospheric drag",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-2"
        },
        {
          "title": "",
          "q": {
            "en": "For a given speed doubling the radius of a circular path makes the centripetal acceleration:",
            "zh": ""
          },
          "options": [
            {
              "en": "Halve",
              "zh": ""
            },
            {
              "en": "A quarter",
              "zh": ""
            },
            {
              "en": "Four times",
              "zh": ""
            },
            {
              "en": "Double",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The gravitational force \\(F\\) between two point masses is related to their separation \\(r\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(F \\propto \\frac{1}{r}\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto \\frac{1}{r^{3}}\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto r\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto \\frac{1}{r^{2}}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-2"
        },
        {
          "title": "",
          "q": {
            "en": "If both the mass and radius of a planet double the surface gravity becomes:",
            "zh": ""
          },
          "options": [
            {
              "en": "Double",
              "zh": ""
            },
            {
              "en": "Unchanged",
              "zh": ""
            },
            {
              "en": "Four times",
              "zh": ""
            },
            {
              "en": "Halve",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-2"
        },
        {
          "title": "",
          "q": {
            "en": "The orbital speed of a satellite in a circular orbit depends on:",
            "zh": ""
          },
          "options": [
            {
              "en": "Satellite mass only",
              "zh": ""
            },
            {
              "en": "Central body mass and orbital radius",
              "zh": ""
            },
            {
              "en": "Satellite mass and orbital radius",
              "zh": ""
            },
            {
              "en": "Central body mass only",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-2"
        },
        {
          "title": "",
          "q": {
            "en": "Newton's law of universal gravitation: the force \\(F\\) is proportional to:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(F \\propto \\frac{m_{1}m_{2}}{r}\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto \\frac{m_{1} + m_{2}}{r}\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto \\frac{m_{1}m_{2}}{r^{2}}\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto \\frac{r^{2}}{m_{1}m_{2}}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-2"
        },
        {
          "title": "",
          "q": {
            "en": "For a conical pendulum what provides the centripetal force?",
            "zh": ""
          },
          "options": [
            {
              "en": "The tension in the string alone",
              "zh": ""
            },
            {
              "en": "The resultant of tension and weight",
              "zh": ""
            },
            {
              "en": "The weight of the bob",
              "zh": ""
            },
            {
              "en": "The horizontal component of the tension",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "On a frictionless banked curve the centripetal force comes from:",
            "zh": ""
          },
          "options": [
            {
              "en": "Normal force only",
              "zh": ""
            },
            {
              "en": "Weight only",
              "zh": ""
            },
            {
              "en": "Horizontal component of the normal force",
              "zh": ""
            },
            {
              "en": "Static friction",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "In uniform circular motion, if the speed is kept constant but the radius is doubled, the period of revolution:",
            "zh": ""
          },
          "options": [
            {
              "en": "Halves",
              "zh": ""
            },
            {
              "en": "Doubles",
              "zh": ""
            },
            {
              "en": "Stays the same",
              "zh": ""
            },
            {
              "en": "Quarters",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "An object moving in uniform circular motion has constant:",
            "zh": ""
          },
          "options": [
            {
              "en": "Velocity",
              "zh": ""
            },
            {
              "en": "Speed",
              "zh": ""
            },
            {
              "en": "Acceleration",
              "zh": ""
            },
            {
              "en": "Net force direction",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The period of a satellite in circular orbit:",
            "zh": ""
          },
          "options": [
            {
              "en": "Depends only on satellite mass",
              "zh": ""
            },
            {
              "en": "Decreases with orbital radius",
              "zh": ""
            },
            {
              "en": "Is independent of orbital radius",
              "zh": ""
            },
            {
              "en": "Increases with orbital radius",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-2"
        },
        {
          "title": "",
          "q": {
            "en": "Weightlessness in an orbiting spacecraft occurs because:",
            "zh": ""
          },
          "options": [
            {
              "en": "There is no gravity in space",
              "zh": ""
            },
            {
              "en": "The spacecraft counteracts gravity",
              "zh": ""
            },
            {
              "en": "They are beyond Earth's gravity",
              "zh": ""
            },
            {
              "en": "The spacecraft and astronaut are both in free fall",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-2"
        },
        {
          "title": "",
          "q": {
            "en": "Angular velocity omega is measured in:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\text{ m s}\\)^{-1}",
              "zh": ""
            },
            {
              "en": "Hz",
              "zh": ""
            },
            {
              "en": "\\(\\text{ m s}\\)^{-2}",
              "zh": ""
            },
            {
              "en": "\\(\\text{ rad s}\\)^{-1}",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The linear speed v of an object in circular motion is related to angular velocity and radius r by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(v = \\omega/r\\)",
              "zh": ""
            },
            {
              "en": "\\(v = \\omega r\\)",
              "zh": ""
            },
            {
              "en": "\\(v = \\omega r^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(v = \\omega + r\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The period T of an object in uniform circular motion is the time for:",
            "zh": ""
          },
          "options": [
            {
              "en": "The object to stop",
              "zh": ""
            },
            {
              "en": "Half a revolution",
              "zh": ""
            },
            {
              "en": "One complete revolution",
              "zh": ""
            },
            {
              "en": "The speed to double",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "A geostationary satellite appears stationary because its orbital period equals:",
            "zh": ""
          },
          "options": [
            {
              "en": "1 hour",
              "zh": ""
            },
            {
              "en": "12 hours",
              "zh": ""
            },
            {
              "en": "24 hours (Earth's rotation period)",
              "zh": ""
            },
            {
              "en": "365 days",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-2"
        },
        {
          "title": "",
          "q": {
            "en": "Gravitational field strength g is measured in:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\text{ kg N}^{-1}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\text{ N kg}^{-1}\\) (equivalent to \\(\\text{ m s}^{-2}\\))",
              "zh": ""
            },
            {
              "en": "\\(\\text{ N m}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\text{ kg m}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-2"
        },
        {
          "title": "",
          "q": {
            "en": "The centripetal acceleration \\(a\\) of uniform circular motion is related to the speed \\(v\\) and radius \\(r\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(a = vr\\)",
              "zh": ""
            },
            {
              "en": "\\(a = \\frac{v}{r}\\)",
              "zh": ""
            },
            {
              "en": "\\(a = \\frac{r}{v^2}\\)",
              "zh": ""
            },
            {
              "en": "\\(a = \\frac{v^2}{r}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The centripetal force \\(F\\) on an object of mass \\(m\\) moving at speed \\(v\\) in a circle of radius \\(r\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(F = \\frac{mv^2}{r}\\)",
              "zh": ""
            },
            {
              "en": "\\(F = mvr\\)",
              "zh": ""
            },
            {
              "en": "\\(F = \\frac{mr}{v^2}\\)",
              "zh": ""
            },
            {
              "en": "\\(F = \\frac{mv}{r}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The angular speed \\(\\omega\\) of an object completing one revolution in period \\(T\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\omega = \\frac{1}{2\\pi T}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\omega = \\frac{2\\pi}{T}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\omega = \\frac{T}{2\\pi}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\omega = 2\\pi T\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The linear speed \\(v\\) of a point at radius \\(r\\) rotating with angular speed \\(\\omega\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(v = \\frac{r}{\\omega}\\)",
              "zh": ""
            },
            {
              "en": "\\(v = \\frac{\\omega}{r}\\)",
              "zh": ""
            },
            {
              "en": "\\(v = \\omega r\\)",
              "zh": ""
            },
            {
              "en": "\\(v = \\omega r^2\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The gravitational field strength \\(g\\) at distance \\(r\\) from the centre of a mass \\(M\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(g = \\frac{GM}{r}\\)",
              "zh": ""
            },
            {
              "en": "\\(g = \\frac{r^2}{GM}\\)",
              "zh": ""
            },
            {
              "en": "\\(g = GMr^2\\)",
              "zh": ""
            },
            {
              "en": "\\(g = \\frac{GM}{r^2}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-2"
        },
        {
          "title": "",
          "q": {
            "en": "The gravitational force between two objects increases when",
            "zh": ""
          },
          "options": [
            {
              "en": "their separation increases",
              "zh": ""
            },
            {
              "en": "their separation decreases",
              "zh": ""
            },
            {
              "en": "one mass decreases",
              "zh": ""
            },
            {
              "en": "both are in water",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-2"
        },
        {
          "title": "",
          "q": {
            "en": "An astronaut in a spacecraft orbiting Earth appears weightless because the astronaut and spacecraft are",
            "zh": ""
          },
          "options": [
            {
              "en": "beyond the Earth's gravity",
              "zh": ""
            },
            {
              "en": "moving at constant speed",
              "zh": ""
            },
            {
              "en": "both in free fall together",
              "zh": ""
            },
            {
              "en": "in a vacuum",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2D-2"
        },
        {
          "title": "",
          "q": {
            "en": "The gravitational field strength on the surface of a planet depends on its mass and",
            "zh": ""
          },
          "options": [
            {
              "en": "temperature",
              "zh": ""
            },
            {
              "en": "rotation speed",
              "zh": ""
            },
            {
              "en": "distance from the Sun",
              "zh": ""
            },
            {
              "en": "radius",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2D-2"
        },
        {
          "title": "",
          "q": {
            "en": "If the distance between two masses is doubled, the gravitational force between them becomes",
            "zh": ""
          },
          "options": [
            {
              "en": "one quarter as large",
              "zh": ""
            },
            {
              "en": "twice as large",
              "zh": ""
            },
            {
              "en": "half as large",
              "zh": ""
            },
            {
              "en": "four times as large",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2D-2"
        },
        {
          "title": "",
          "q": {
            "en": "The weight of an object on the Moon is smaller than on Earth because the Moon has a",
            "zh": ""
          },
          "options": [
            {
              "en": "smaller radius",
              "zh": ""
            },
            {
              "en": "smaller gravitational field strength",
              "zh": ""
            },
            {
              "en": "lower temperature",
              "zh": ""
            },
            {
              "en": "thinner atmosphere",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2D-2"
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
            "en": "When light reflects from a smooth surface the angle of incidence equals:",
            "zh": ""
          },
          "options": [
            {
              "en": "Zero",
              "zh": ""
            },
            {
              "en": "Half the angle of reflection",
              "zh": ""
            },
            {
              "en": "Twice the angle of reflection",
              "zh": ""
            },
            {
              "en": "The angle of reflection",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A plane mirror forms an image that is always:",
            "zh": ""
          },
          "options": [
            {
              "en": "Real and inverted",
              "zh": ""
            },
            {
              "en": "Virtual and upright",
              "zh": ""
            },
            {
              "en": "Real and upright",
              "zh": ""
            },
            {
              "en": "Real and magnified",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "To see a full-length image of yourself in a plane mirror you need a mirror that is at least:",
            "zh": ""
          },
          "options": [
            {
              "en": "Half your height",
              "zh": ""
            },
            {
              "en": "Twice your height",
              "zh": ""
            },
            {
              "en": "Your full height",
              "zh": ""
            },
            {
              "en": "Independent of your distance from the mirror",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "When light travels from air into glass its:",
            "zh": ""
          },
          "options": [
            {
              "en": "Speed increases and it bends toward the normal",
              "zh": ""
            },
            {
              "en": "Speed decreases and it bends toward the normal",
              "zh": ""
            },
            {
              "en": "Speed increases and it bends away from the normal",
              "zh": ""
            },
            {
              "en": "Speed decreases and it bends away from the normal",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "Total internal reflection can occur when light travels from:",
            "zh": ""
          },
          "options": [
            {
              "en": "Air to glass",
              "zh": ""
            },
            {
              "en": "A vacuum to any medium at any angle",
              "zh": ""
            },
            {
              "en": "Air to water at a small angle",
              "zh": ""
            },
            {
              "en": "Glass to air",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "A converging lens is also called a:",
            "zh": ""
          },
          "options": [
            {
              "en": "Convex lens",
              "zh": ""
            },
            {
              "en": "Diverging lens",
              "zh": ""
            },
            {
              "en": "Concave lens",
              "zh": ""
            },
            {
              "en": "Planar lens",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-3"
        },
        {
          "title": "",
          "q": {
            "en": "A diverging lens always produces an image that is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Virtual upright and diminished",
              "zh": ""
            },
            {
              "en": "Real and magnified",
              "zh": ""
            },
            {
              "en": "Virtual upright and magnified",
              "zh": ""
            },
            {
              "en": "Real and inverted",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-3"
        },
        {
          "title": "",
          "q": {
            "en": "When an object is placed between the focal point and a converging lens the image is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Real inverted and diminished",
              "zh": ""
            },
            {
              "en": "Real upright and magnified",
              "zh": ""
            },
            {
              "en": "Virtual upright and magnified",
              "zh": ""
            },
            {
              "en": "No image is formed",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-3"
        },
        {
          "title": "",
          "q": {
            "en": "The unit of refractive index is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\text{ m s}\\)^{-1}",
              "zh": ""
            },
            {
              "en": "Lumen",
              "zh": ""
            },
            {
              "en": "Dioptre",
              "zh": ""
            },
            {
              "en": "No unit (dimensionless)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "Snell's law relates the angles of incidence and refraction to:",
            "zh": ""
          },
          "options": [
            {
              "en": "The speeds of light in the two media",
              "zh": ""
            },
            {
              "en": "The brightness of light",
              "zh": ""
            },
            {
              "en": "The frequencies of light",
              "zh": ""
            },
            {
              "en": "The wavelengths of light",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "The critical angle is the angle of incidence for which the angle of refraction is:",
            "zh": ""
          },
          "options": [
            {
              "en": "45°",
              "zh": ""
            },
            {
              "en": "0°",
              "zh": ""
            },
            {
              "en": "90°",
              "zh": ""
            },
            {
              "en": "180°",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "When light passes through a prism white light splits into colours because:",
            "zh": ""
          },
          "options": [
            {
              "en": "Different colours have different speeds in glass",
              "zh": ""
            },
            {
              "en": "Different colours have different wavelengths in vacuum",
              "zh": ""
            },
            {
              "en": "The prism absorbs some colours",
              "zh": ""
            },
            {
              "en": "Light reflects inside the prism",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "If half of a converging lens is covered the image becomes:",
            "zh": ""
          },
          "options": [
            {
              "en": "Top half missing",
              "zh": ""
            },
            {
              "en": "Bottom half missing",
              "zh": ""
            },
            {
              "en": "Full image but dimmer",
              "zh": ""
            },
            {
              "en": "Completely blurred",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-3"
        },
        {
          "title": "",
          "q": {
            "en": "A magnifying glass is a converging lens with the object placed:",
            "zh": ""
          },
          "options": [
            {
              "en": "Inside the focal length F",
              "zh": ""
            },
            {
              "en": "Beyond 2F",
              "zh": ""
            },
            {
              "en": "Between F and 2F",
              "zh": ""
            },
            {
              "en": "At 2F",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-3"
        },
        {
          "title": "",
          "q": {
            "en": "The focal length of a lens is the distance from the lens to:",
            "zh": ""
          },
          "options": [
            {
              "en": "The object",
              "zh": ""
            },
            {
              "en": "The image",
              "zh": ""
            },
            {
              "en": "The principal focus",
              "zh": ""
            },
            {
              "en": "The optical center",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-3"
        },
        {
          "title": "",
          "q": {
            "en": "A real image is one that can be:",
            "zh": ""
          },
          "options": [
            {
              "en": "Never formed by a converging lens",
              "zh": ""
            },
            {
              "en": "Seen only by looking into the lens",
              "zh": ""
            },
            {
              "en": "Seen only as a virtual image behind the lens",
              "zh": ""
            },
            {
              "en": "Projected onto a screen",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The image formed by a plane mirror is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Real and in front of the mirror",
              "zh": ""
            },
            {
              "en": "Not visible to the naked eye",
              "zh": ""
            },
            {
              "en": "Virtual and appears to be behind the mirror",
              "zh": ""
            },
            {
              "en": "Real and appears the same distance behind the mirror",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "When an object is placed at the center of curvature (2F) of a converging lens the image is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Virtual upright and magnified",
              "zh": ""
            },
            {
              "en": "Real inverted and same size as the object",
              "zh": ""
            },
            {
              "en": "Real inverted and diminished",
              "zh": ""
            },
            {
              "en": "Virtual inverted and magnified",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-3"
        },
        {
          "title": "",
          "q": {
            "en": "A mirage is caused by:",
            "zh": ""
          },
          "options": [
            {
              "en": "Reflection of light by water",
              "zh": ""
            },
            {
              "en": "Refraction of light through air layers of different temperatures",
              "zh": ""
            },
            {
              "en": "Diffraction of light by dust particles",
              "zh": ""
            },
            {
              "en": "Polarization of sunlight",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "When light travels from glass to air at an angle greater than the critical angle:",
            "zh": ""
          },
          "options": [
            {
              "en": "It undergoes total internal reflection",
              "zh": ""
            },
            {
              "en": "It passes through unchanged",
              "zh": ""
            },
            {
              "en": "It is completely absorbed",
              "zh": ""
            },
            {
              "en": "It refracts into the air",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "Snell's law gives the refractive index \\(n\\) of a medium in terms of the angle of incidence \\(i\\) and angle of refraction \\(r\\) as:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(n = \\frac{i}{r}\\)",
              "zh": ""
            },
            {
              "en": "\\(n = \\frac{\\sin r}{\\sin i}\\)",
              "zh": ""
            },
            {
              "en": "\\(n = \\sin i \\times \\sin r\\)",
              "zh": ""
            },
            {
              "en": "\\(n = \\frac{\\sin i}{\\sin r}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "The refractive index \\(n\\) of a medium is related to the speed of light in vacuum \\(c\\) and its speed in the medium \\(v\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(n = c - v\\)",
              "zh": ""
            },
            {
              "en": "\\(n = \\frac{c}{v}\\)",
              "zh": ""
            },
            {
              "en": "\\(n = cv\\)",
              "zh": ""
            },
            {
              "en": "\\(n = \\frac{v}{c}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "The lens equation relating focal length \\(f\\), object distance \\(u\\) and image distance \\(v\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(f = u + v\\)",
              "zh": ""
            },
            {
              "en": "\\(f = uv\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{f} = \\frac{1}{u} - \\frac{1}{v}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-3"
        },
        {
          "title": "",
          "q": {
            "en": "The magnification \\(m\\) of an image formed by a lens is given by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(m = \\frac{u}{v}\\)",
              "zh": ""
            },
            {
              "en": "\\(m = u - v\\)",
              "zh": ""
            },
            {
              "en": "\\(m = \\frac{v}{u}\\)",
              "zh": ""
            },
            {
              "en": "\\(m = uv\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-3"
        },
        {
          "title": "",
          "q": {
            "en": "The critical angle \\(C\\) of a medium of refractive index \\(n\\) is given by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\sin C = n\\)",
              "zh": ""
            },
            {
              "en": "\\(\\sin C = \\frac{1}{n}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\sin C = \\frac{n}{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\cos C = \\frac{1}{n}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "A ray of light hits a plane mirror at an angle of incidence of \\(30^\\circ\\). The angle of reflection is",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(60^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(90^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(30^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(15^\\circ\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The magnification of the image formed by a plane mirror is",
            "zh": ""
          },
          "options": [
            {
              "en": "less than 1",
              "zh": ""
            },
            {
              "en": "greater than 1",
              "zh": ""
            },
            {
              "en": "negative",
              "zh": ""
            },
            {
              "en": "equal to 1",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A person stands \\(2\\text{ m}\\) in front of a plane mirror. The distance between the person and the image is",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(4\\text{ m}\\)",
              "zh": ""
            },
            {
              "en": "\\(2\\text{ m}\\)",
              "zh": ""
            },
            {
              "en": "\\(1\\text{ m}\\)",
              "zh": ""
            },
            {
              "en": "\\(8\\text{ m}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A plane mirror forms an image that is the same size as the object because the object and image are",
            "zh": ""
          },
          "options": [
            {
              "en": "on the same side of the mirror",
              "zh": ""
            },
            {
              "en": "at equal distances from the mirror",
              "zh": ""
            },
            {
              "en": "both real",
              "zh": ""
            },
            {
              "en": "both inverted",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The word AMBULANCE is written backwards on the front of an ambulance so that drivers can read it correctly",
            "zh": ""
          },
          "options": [
            {
              "en": "from behind",
              "zh": ""
            },
            {
              "en": "at night",
              "zh": ""
            },
            {
              "en": "in their rear-view mirror",
              "zh": ""
            },
            {
              "en": "from far away",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "When you raise your right hand in front of a plane mirror, the image appears to raise its",
            "zh": ""
          },
          "options": [
            {
              "en": "right hand",
              "zh": ""
            },
            {
              "en": "both hands",
              "zh": ""
            },
            {
              "en": "neither hand",
              "zh": ""
            },
            {
              "en": "left hand",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The angle of incidence is measured between the incident ray and the",
            "zh": ""
          },
          "options": [
            {
              "en": "normal",
              "zh": ""
            },
            {
              "en": "mirror surface",
              "zh": ""
            },
            {
              "en": "reflected ray",
              "zh": ""
            },
            {
              "en": "horizontal",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A light ray strikes a mirror perpendicularly. The angle of reflection is",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(90^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(0^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(45^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(180^\\circ\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Compared with a rough surface, a smooth surface produces a clearer image because it reflects light",
            "zh": ""
          },
          "options": [
            {
              "en": "irregularly",
              "zh": ""
            },
            {
              "en": "without changing direction",
              "zh": ""
            },
            {
              "en": "regularly",
              "zh": ""
            },
            {
              "en": "with no reflection",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A periscope uses two plane mirrors to let a person see over an obstacle. Each mirror turns the light through",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(45^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(180^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(360^\\circ\\)",
              "zh": ""
            },
            {
              "en": "\\(90^\\circ\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A straw in a glass of water appears bent at the water surface because light is",
            "zh": ""
          },
          "options": [
            {
              "en": "refracted at the surface",
              "zh": ""
            },
            {
              "en": "reflected at the surface",
              "zh": ""
            },
            {
              "en": "absorbed by the water",
              "zh": ""
            },
            {
              "en": "scattered by the glass",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "When light passes from air into water, its speed",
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
              "en": "stays the same",
              "zh": ""
            },
            {
              "en": "becomes zero",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "The refractive index of a medium is the ratio of the speed of light in vacuum to the speed of light in the medium. It is always",
            "zh": ""
          },
          "options": [
            {
              "en": "less than 1",
              "zh": ""
            },
            {
              "en": "equal to 0",
              "zh": ""
            },
            {
              "en": "equal to 1 or greater",
              "zh": ""
            },
            {
              "en": "less than 0",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "A light ray passes from air into glass at an angle. The ray bends towards the normal because light travels",
            "zh": ""
          },
          "options": [
            {
              "en": "faster in glass",
              "zh": ""
            },
            {
              "en": "at the same speed in glass",
              "zh": ""
            },
            {
              "en": "only in glass",
              "zh": ""
            },
            {
              "en": "slower in glass",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-2"
        },
        {
          "title": "",
          "q": {
            "en": "A convex lens is thicker at the",
            "zh": ""
          },
          "options": [
            {
              "en": "centre than at the edge",
              "zh": ""
            },
            {
              "en": "edge than at the centre",
              "zh": ""
            },
            {
              "en": "top than at the bottom",
              "zh": ""
            },
            {
              "en": "left than at the right",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-3"
        },
        {
          "title": "",
          "q": {
            "en": "A camera uses a convex lens to form a real image that is",
            "zh": ""
          },
          "options": [
            {
              "en": "magnified and upright",
              "zh": ""
            },
            {
              "en": "diminished and inverted",
              "zh": ""
            },
            {
              "en": "magnified and inverted",
              "zh": ""
            },
            {
              "en": "diminished and upright",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-3"
        },
        {
          "title": "",
          "q": {
            "en": "When a distant object is viewed through a convex lens used as a magnifying glass, the object must be placed",
            "zh": ""
          },
          "options": [
            {
              "en": "at the focal point",
              "zh": ""
            },
            {
              "en": "beyond twice the focal length",
              "zh": ""
            },
            {
              "en": "inside the focal length",
              "zh": ""
            },
            {
              "en": "at infinity",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3A-3"
        },
        {
          "title": "",
          "q": {
            "en": "A concave lens always produces an image that is",
            "zh": ""
          },
          "options": [
            {
              "en": "real and magnified",
              "zh": ""
            },
            {
              "en": "real and diminished",
              "zh": ""
            },
            {
              "en": "virtual and magnified",
              "zh": ""
            },
            {
              "en": "virtual and diminished",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3A-3"
        },
        {
          "title": "",
          "q": {
            "en": "Which lens can be used to correct short-sightedness?",
            "zh": ""
          },
          "options": [
            {
              "en": "A concave lens",
              "zh": ""
            },
            {
              "en": "A convex lens",
              "zh": ""
            },
            {
              "en": "A plane lens",
              "zh": ""
            },
            {
              "en": "Any thick lens",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3A-3"
        },
        {
          "title": "",
          "q": {
            "en": "The distance from a lens to its principal focus is called the",
            "zh": ""
          },
          "options": [
            {
              "en": "image distance",
              "zh": ""
            },
            {
              "en": "focal length",
              "zh": ""
            },
            {
              "en": "object distance",
              "zh": ""
            },
            {
              "en": "aperture",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3A-3"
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
            "en": "A transverse wave is one in which particle oscillations are:",
            "zh": ""
          },
          "options": [
            {
              "en": "Parallel to the direction of wave travel",
              "zh": ""
            },
            {
              "en": "Only longitudinal",
              "zh": ""
            },
            {
              "en": "Perpendicular to the direction of wave travel",
              "zh": ""
            },
            {
              "en": "In a circular motion",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "A longitudinal wave is one in which particle oscillations are:",
            "zh": ""
          },
          "options": [
            {
              "en": "Perpendicular to the direction of wave travel",
              "zh": ""
            },
            {
              "en": "Parallel to the direction of wave travel",
              "zh": ""
            },
            {
              "en": "In a circular motion",
              "zh": ""
            },
            {
              "en": "Only transverse",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Waves transfer:",
            "zh": ""
          },
          "options": [
            {
              "en": "Neither matter nor energy",
              "zh": ""
            },
            {
              "en": "Matter without transferring energy",
              "zh": ""
            },
            {
              "en": "Both matter and energy",
              "zh": ""
            },
            {
              "en": "Energy without transferring matter",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Diffraction is most noticeable when the wavelength is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Approximately equal to the opening size",
              "zh": ""
            },
            {
              "en": "Much smaller than the opening size",
              "zh": ""
            },
            {
              "en": "Much larger than the frequency",
              "zh": ""
            },
            {
              "en": "Irrelevant to the opening size",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Constructive interference occurs when the path difference between two waves is:",
            "zh": ""
          },
          "options": [
            {
              "en": "An odd number of half-wavelengths",
              "zh": ""
            },
            {
              "en": "Random",
              "zh": ""
            },
            {
              "en": "A quarter wavelength",
              "zh": ""
            },
            {
              "en": "An integer number of wavelengths",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Destructive interference occurs when the path difference is:",
            "zh": ""
          },
          "options": [
            {
              "en": "An integer number of wavelengths",
              "zh": ""
            },
            {
              "en": "An odd number of half-wavelengths",
              "zh": ""
            },
            {
              "en": "One wavelength",
              "zh": ""
            },
            {
              "en": "Zero",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Two waves are coherent if they have:",
            "zh": ""
          },
          "options": [
            {
              "en": "The same wavelength",
              "zh": ""
            },
            {
              "en": "The same frequency and a constant phase difference",
              "zh": ""
            },
            {
              "en": "The same amplitude",
              "zh": ""
            },
            {
              "en": "The same speed only",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-2"
        },
        {
          "title": "",
          "q": {
            "en": "A wave pulse reflecting from a fixed end becomes:",
            "zh": ""
          },
          "options": [
            {
              "en": "Inverted (180° phase change)",
              "zh": ""
            },
            {
              "en": "Upright (same orientation)",
              "zh": ""
            },
            {
              "en": "Absorbed",
              "zh": ""
            },
            {
              "en": "Faster",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3B-2"
        },
        {
          "title": "",
          "q": {
            "en": "A standing wave is formed when two waves of the same frequency travel in:",
            "zh": ""
          },
          "options": [
            {
              "en": "The same direction",
              "zh": ""
            },
            {
              "en": "Random directions",
              "zh": ""
            },
            {
              "en": "Perpendicular directions",
              "zh": ""
            },
            {
              "en": "Opposite directions",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The distance between two adjacent nodes in a standing wave is:",
            "zh": ""
          },
          "options": [
            {
              "en": "One wavelength",
              "zh": ""
            },
            {
              "en": "Half a wavelength",
              "zh": ""
            },
            {
              "en": "One quarter of a wavelength",
              "zh": ""
            },
            {
              "en": "Two wavelengths",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-2"
        },
        {
          "title": "",
          "q": {
            "en": "When water waves enter shallower water they:",
            "zh": ""
          },
          "options": [
            {
              "en": "Speed up and bend away from normal",
              "zh": ""
            },
            {
              "en": "Keep the same wavelength but change frequency",
              "zh": ""
            },
            {
              "en": "Slow down and bend toward normal",
              "zh": ""
            },
            {
              "en": "Keep the same speed but change wavelength",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Only transverse waves can be:",
            "zh": ""
          },
          "options": [
            {
              "en": "Reflected",
              "zh": ""
            },
            {
              "en": "Refracted",
              "zh": ""
            },
            {
              "en": "Polarized",
              "zh": ""
            },
            {
              "en": "Diffracted",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The frequency of a wave is determined by:",
            "zh": ""
          },
          "options": [
            {
              "en": "The medium",
              "zh": ""
            },
            {
              "en": "The wavelength",
              "zh": ""
            },
            {
              "en": "The source of the wave",
              "zh": ""
            },
            {
              "en": "The amplitude",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The period of a wave is:",
            "zh": ""
          },
          "options": [
            {
              "en": "The reciprocal of the frequency",
              "zh": ""
            },
            {
              "en": "The reciprocal of the wavelength",
              "zh": ""
            },
            {
              "en": "Equal to the amplitude",
              "zh": ""
            },
            {
              "en": "Half the wavelength",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Nodal lines in a two-source interference pattern are locations where:",
            "zh": ""
          },
          "options": [
            {
              "en": "Waves arrive in phase producing maximum amplitude",
              "zh": ""
            },
            {
              "en": "Waves arrive out of phase producing zero amplitude",
              "zh": ""
            },
            {
              "en": "Waves are refracted",
              "zh": ""
            },
            {
              "en": "Waves increase in speed",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The amplitude of a wave is defined as the maximum:",
            "zh": ""
          },
          "options": [
            {
              "en": "Speed of particles",
              "zh": ""
            },
            {
              "en": "Displacement of particles from their equilibrium position",
              "zh": ""
            },
            {
              "en": "Frequency of oscillation",
              "zh": ""
            },
            {
              "en": "Wavelength of the wave",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The wavelength of a wave is the distance between:",
            "zh": ""
          },
          "options": [
            {
              "en": "A crest and a trough",
              "zh": ""
            },
            {
              "en": "A node and an antinode",
              "zh": ""
            },
            {
              "en": "Two consecutive points with the same phase (e.g. two consecutive crests)",
              "zh": ""
            },
            {
              "en": "Two particles at maximum displacement",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The wave equation relating speed v frequency f and wavelength is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(v = f\\lambda\\)",
              "zh": ""
            },
            {
              "en": "\\(v = f + \\lambda\\)",
              "zh": ""
            },
            {
              "en": "\\(v = f/\\lambda\\)",
              "zh": ""
            },
            {
              "en": "\\(v = \\lambda/f\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The principle of superposition states that when two waves overlap the total displacement is:",
            "zh": ""
          },
          "options": [
            {
              "en": "The sum of their individual displacements",
              "zh": ""
            },
            {
              "en": "The difference of their wavelengths",
              "zh": ""
            },
            {
              "en": "The average of their amplitudes",
              "zh": ""
            },
            {
              "en": "The product of their frequencies",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3B-2"
        },
        {
          "title": "",
          "q": {
            "en": "When two waves are 180° out of phase their interference is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Always constructive",
              "zh": ""
            },
            {
              "en": "Always destructive (if amplitudes are equal they cancel)",
              "zh": ""
            },
            {
              "en": "Neither constructive nor destructive",
              "zh": ""
            },
            {
              "en": "Impossible",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The frequency \\(f\\) of a wave is related to its period \\(T\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(f = T^2\\)",
              "zh": ""
            },
            {
              "en": "\\(f = T\\)",
              "zh": ""
            },
            {
              "en": "\\(f = 2T\\)",
              "zh": ""
            },
            {
              "en": "\\(f = \\frac{1}{T}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The speed \\(v\\) of a wave is related to its frequency \\(f\\) and wavelength \\(\\lambda\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(v = \\frac{\\lambda}{f}\\)",
              "zh": ""
            },
            {
              "en": "\\(v = f + \\lambda\\)",
              "zh": ""
            },
            {
              "en": "\\(v = \\frac{f}{\\lambda}\\)",
              "zh": ""
            },
            {
              "en": "\\(v = f\\lambda\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "As a wave enters a medium where it travels more slowly, its wavelength:",
            "zh": ""
          },
          "options": [
            {
              "en": "doubles",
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
              "en": "stays the same",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "A wave has a period \\(T\\). The number of complete cycles passing a point per second is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{2}{T}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{T}\\)",
              "zh": ""
            },
            {
              "en": "\\(T\\)",
              "zh": ""
            },
            {
              "en": "\\(T^2\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Water waves slow down when they reach shallow water. The quantity that stays constant as they change speed is the:",
            "zh": ""
          },
          "options": [
            {
              "en": "frequency",
              "zh": ""
            },
            {
              "en": "wave speed",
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
          "answer": 0,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "A wave transfers energy from one place to another without transferring",
            "zh": ""
          },
          "options": [
            {
              "en": "frequency",
              "zh": ""
            },
            {
              "en": "speed",
              "zh": ""
            },
            {
              "en": "matter",
              "zh": ""
            },
            {
              "en": "wavelength",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The frequency of a wave is the number of complete waves passing a point in",
            "zh": ""
          },
          "options": [
            {
              "en": "one metre",
              "zh": ""
            },
            {
              "en": "one wavelength",
              "zh": ""
            },
            {
              "en": "one period",
              "zh": ""
            },
            {
              "en": "one second",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Sound waves spread out when they pass through a doorway. This is an example of",
            "zh": ""
          },
          "options": [
            {
              "en": "diffraction",
              "zh": ""
            },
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
            }
          ],
          "answer": 0,
          "topic": "3B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Two loudspeakers playing the same note can produce loud and quiet regions due to",
            "zh": ""
          },
          "options": [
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
            },
            {
              "en": "reflection",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Water waves pass through a gap that is wider than the wavelength. The amount of diffraction is",
            "zh": ""
          },
          "options": [
            {
              "en": "large",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "small",
              "zh": ""
            },
            {
              "en": "maximum",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3B-2"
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
            "en": "All electromagnetic waves in a vacuum travel at:",
            "zh": ""
          },
          "options": [
            {
              "en": "Different speeds depending on frequency",
              "zh": ""
            },
            {
              "en": "The same speed c (approximately \\(3.0 \\times 10^{8} \\text{ m s\\)^{-1})",
              "zh": ""
            },
            {
              "en": "Zero speed",
              "zh": ""
            },
            {
              "en": "Variable speed depending on amplitude",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following correctly orders types of EM radiation from shortest to longest wavelength?",
            "zh": ""
          },
          "options": [
            {
              "en": "X-ray UV Visible Infrared Radio Microwave",
              "zh": ""
            },
            {
              "en": "Radio Microwave Infrared Visible UV X-ray",
              "zh": ""
            },
            {
              "en": "Gamma X-ray UV Visible Infrared Microwave Radio",
              "zh": ""
            },
            {
              "en": "UV X-ray Gamma Visible Radio Microwave",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Light demonstrates its wave nature through:",
            "zh": ""
          },
          "options": [
            {
              "en": "The photoelectric effect",
              "zh": ""
            },
            {
              "en": "Interference and diffraction",
              "zh": ""
            },
            {
              "en": "Compton scattering",
              "zh": ""
            },
            {
              "en": "Blackbody radiation",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Sound waves are examples of:",
            "zh": ""
          },
          "options": [
            {
              "en": "Transverse waves",
              "zh": ""
            },
            {
              "en": "Longitudinal waves",
              "zh": ""
            },
            {
              "en": "Electromagnetic waves",
              "zh": ""
            },
            {
              "en": "Surface waves",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-2"
        },
        {
          "title": "",
          "q": {
            "en": "In Young's double slit experiment the central fringe is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Dark",
              "zh": ""
            },
            {
              "en": "Coloured (red at centre)",
              "zh": ""
            },
            {
              "en": "Bright",
              "zh": ""
            },
            {
              "en": "Missing",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "In a diffraction grating pattern increasing the number of slits makes bright fringes:",
            "zh": ""
          },
          "options": [
            {
              "en": "Narrower sharper and brighter",
              "zh": ""
            },
            {
              "en": "Disappear",
              "zh": ""
            },
            {
              "en": "Unchanged in appearance",
              "zh": ""
            },
            {
              "en": "Wider and dimmer",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which colour of visible light diffracts the most through a diffraction grating?",
            "zh": ""
          },
          "options": [
            {
              "en": "Violet",
              "zh": ""
            },
            {
              "en": "Blue",
              "zh": ""
            },
            {
              "en": "Red",
              "zh": ""
            },
            {
              "en": "Green",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The wavelength of visible light ranges approximately from:",
            "zh": ""
          },
          "options": [
            {
              "en": "1000 nm to 2000 nm",
              "zh": ""
            },
            {
              "en": "1 mm to 1 m",
              "zh": ""
            },
            {
              "en": "100 nm to 200 nm",
              "zh": ""
            },
            {
              "en": "400 nm to 700 nm",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "For a diffraction grating the maximum diffraction order is limited by:",
            "zh": ""
          },
          "options": [
            {
              "en": "The brightness of the light",
              "zh": ""
            },
            {
              "en": "Sin \\(\\theta\\) cannot exceed 1",
              "zh": ""
            },
            {
              "en": "The slit spacing",
              "zh": ""
            },
            {
              "en": "The slit width",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Sound cannot travel through:",
            "zh": ""
          },
          "options": [
            {
              "en": "Air",
              "zh": ""
            },
            {
              "en": "Water",
              "zh": ""
            },
            {
              "en": "Vacuum",
              "zh": ""
            },
            {
              "en": "Steel",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-2"
        },
        {
          "title": "",
          "q": {
            "en": "The pitch of a sound is determined by its:",
            "zh": ""
          },
          "options": [
            {
              "en": "Amplitude",
              "zh": ""
            },
            {
              "en": "Frequency",
              "zh": ""
            },
            {
              "en": "Wavelength",
              "zh": ""
            },
            {
              "en": "Speed",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-2"
        },
        {
          "title": "",
          "q": {
            "en": "The loudness of a sound is related to its:",
            "zh": ""
          },
          "options": [
            {
              "en": "Amplitude",
              "zh": ""
            },
            {
              "en": "Frequency",
              "zh": ""
            },
            {
              "en": "Wavelength",
              "zh": ""
            },
            {
              "en": "Speed",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3C-2"
        },
        {
          "title": "",
          "q": {
            "en": "Noise is different from a musical note mainly because:",
            "zh": ""
          },
          "options": [
            {
              "en": "Noise has higher frequency",
              "zh": ""
            },
            {
              "en": "Noise does not have a well-defined frequency (irregular waveform)",
              "zh": ""
            },
            {
              "en": "Noise travels slower",
              "zh": ""
            },
            {
              "en": "Noise is always louder",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-2"
        },
        {
          "title": "",
          "q": {
            "en": "Infrared radiation is primarily associated with:",
            "zh": ""
          },
          "options": [
            {
              "en": "Ionizing atoms",
              "zh": ""
            },
            {
              "en": "Heat transfer",
              "zh": ""
            },
            {
              "en": "Chemical reactions",
              "zh": ""
            },
            {
              "en": "Radio communication",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Ultraviolet radiation can cause:",
            "zh": ""
          },
          "options": [
            {
              "en": "Radio interference",
              "zh": ""
            },
            {
              "en": "Magnetic field changes",
              "zh": ""
            },
            {
              "en": "Increased conductivity in metals",
              "zh": ""
            },
            {
              "en": "Sunburn and skin cancer",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "In Young's double-slit experiment increasing the slit separation a results in:",
            "zh": ""
          },
          "options": [
            {
              "en": "Wider fringe spacing",
              "zh": ""
            },
            {
              "en": "Narrower fringe spacing",
              "zh": ""
            },
            {
              "en": "No change in fringe spacing",
              "zh": ""
            },
            {
              "en": "More bright fringes",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The speed of sound in air at room temperature is approximately:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(3 \\times 10^{8} \\text{ m s\\)^{-1}",
              "zh": ""
            },
            {
              "en": "\\(3000 \\(\\text{ km h}\\)\\)^{-1} only",
              "zh": ""
            },
            {
              "en": "\\(1 \\(\\text{ m s}\\)\\)^{-1}",
              "zh": ""
            },
            {
              "en": "\\(340 \\(\\text{ m s}\\)\\)^{-1}",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-2"
        },
        {
          "title": "",
          "q": {
            "en": "In Young's double-slit experiment, the fringe spacing \\(x\\) is related to the wavelength \\(\\lambda\\), slit separation \\(a\\) and screen distance \\(D\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(x = \\frac{\\lambda D}{a}\\)",
              "zh": ""
            },
            {
              "en": "\\(x = \\frac{aD}{\\lambda}\\)",
              "zh": ""
            },
            {
              "en": "\\(x = \\frac{\\lambda a}{D}\\)",
              "zh": ""
            },
            {
              "en": "\\(x = \\lambda aD\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "In Young's double-slit experiment, the fringe spacing \\(x\\) varies with the wavelength \\(\\lambda\\) as:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(x \\propto \\frac{1}{\\lambda}\\)",
              "zh": ""
            },
            {
              "en": "\\(x \\propto \\frac{1}{\\lambda^2}\\)",
              "zh": ""
            },
            {
              "en": "\\(x \\propto \\lambda^2\\)",
              "zh": ""
            },
            {
              "en": "\\(x \\propto \\lambda\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "For a diffraction grating of slit separation \\(d\\), the condition for a bright fringe of order \\(n\\) and wavelength \\(\\lambda\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(d = n\\lambda\\sin\\theta\\)",
              "zh": ""
            },
            {
              "en": "\\(\\sin\\theta = n\\lambda d\\)",
              "zh": ""
            },
            {
              "en": "\\(d\\sin\\theta = n\\lambda\\)",
              "zh": ""
            },
            {
              "en": "\\(d\\cos\\theta = n\\lambda\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The greatest possible diffraction order \\(n_{\\max}\\) for a grating of slit separation \\(d\\) and wavelength \\(\\lambda\\) is the largest integer \\(n\\) satisfying:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(n \\le d\\lambda\\)",
              "zh": ""
            },
            {
              "en": "\\(n\\lambda \\ge d\\)",
              "zh": ""
            },
            {
              "en": "\\(n\\lambda \\le d\\)",
              "zh": ""
            },
            {
              "en": "\\(n \\le \\lambda\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The speed of sound in air depends on the:",
            "zh": ""
          },
          "options": [
            {
              "en": "loudness of the sound",
              "zh": ""
            },
            {
              "en": "pitch of the sound",
              "zh": ""
            },
            {
              "en": "amplitude of the wave",
              "zh": ""
            },
            {
              "en": "medium and its temperature",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-2"
        },
        {
          "title": "",
          "q": {
            "en": "Sound travels fastest in",
            "zh": ""
          },
          "options": [
            {
              "en": "a vacuum",
              "zh": ""
            },
            {
              "en": "air",
              "zh": ""
            },
            {
              "en": "water",
              "zh": ""
            },
            {
              "en": "steel",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-2"
        },
        {
          "title": "",
          "q": {
            "en": "A sound with a higher pitch has a higher",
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
          "answer": 0,
          "topic": "3C-2"
        },
        {
          "title": "",
          "q": {
            "en": "The loudness of a sound increases when its",
            "zh": ""
          },
          "options": [
            {
              "en": "frequency increases",
              "zh": ""
            },
            {
              "en": "amplitude increases",
              "zh": ""
            },
            {
              "en": "wavelength increases",
              "zh": ""
            },
            {
              "en": "speed increases",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-2"
        },
        {
          "title": "",
          "q": {
            "en": "Sound cannot travel through a vacuum because it is",
            "zh": ""
          },
          "options": [
            {
              "en": "a transverse wave",
              "zh": ""
            },
            {
              "en": "an electromagnetic wave",
              "zh": ""
            },
            {
              "en": "a wave that needs a medium",
              "zh": ""
            },
            {
              "en": "a very slow wave",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-2"
        },
        {
          "title": "",
          "q": {
            "en": "Ultrasound has a frequency that is",
            "zh": ""
          },
          "options": [
            {
              "en": "below \\(20\\text{ Hz}\\)",
              "zh": ""
            },
            {
              "en": "between \\(20\\text{ Hz}\\) and \\(20\\,000\\text{ Hz}\\)",
              "zh": ""
            },
            {
              "en": "exactly \\(20\\text{ Hz}\\)",
              "zh": ""
            },
            {
              "en": "above \\(20\\,000\\text{ Hz}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3C-2"
        },
        {
          "title": "",
          "q": {
            "en": "The human ear can normally hear sounds with frequencies between about",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(20\\text{ Hz}\\) and \\(20\\,000\\text{ Hz}\\)",
              "zh": ""
            },
            {
              "en": "\\(1\\text{ Hz}\\) and \\(10\\text{ Hz}\\)",
              "zh": ""
            },
            {
              "en": "\\(20\\,000\\text{ Hz}\\) and \\(40\\,000\\text{ Hz}\\)",
              "zh": ""
            },
            {
              "en": "\\(0\\text{ Hz}\\) and \\(20\\text{ Hz}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3C-2"
        },
        {
          "title": "",
          "q": {
            "en": "An echo is produced when sound is",
            "zh": ""
          },
          "options": [
            {
              "en": "refracted",
              "zh": ""
            },
            {
              "en": "reflected",
              "zh": ""
            },
            {
              "en": "diffracted",
              "zh": ""
            },
            {
              "en": "absorbed",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3C-2"
        },
        {
          "title": "",
          "q": {
            "en": "Bats use ultrasound to locate objects by",
            "zh": ""
          },
          "options": [
            {
              "en": "seeing the objects",
              "zh": ""
            },
            {
              "en": "smelling the objects",
              "zh": ""
            },
            {
              "en": "detecting the echo of the sound",
              "zh": ""
            },
            {
              "en": "feeling vibrations",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3C-2"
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
            "en": "There are two types of electric charge called:",
            "zh": ""
          },
          "options": [
            {
              "en": "North and South",
              "zh": ""
            },
            {
              "en": "East and West",
              "zh": ""
            },
            {
              "en": "Positive and negative",
              "zh": ""
            },
            {
              "en": "Alpha and beta",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Like charges:",
            "zh": ""
          },
          "options": [
            {
              "en": "Attract each other",
              "zh": ""
            },
            {
              "en": "Have no force between them",
              "zh": ""
            },
            {
              "en": "Repel each other",
              "zh": ""
            },
            {
              "en": "Neutralize each other",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Unlike charges:",
            "zh": ""
          },
          "options": [
            {
              "en": "Attract each other",
              "zh": ""
            },
            {
              "en": "Have no force between them",
              "zh": ""
            },
            {
              "en": "Repel each other",
              "zh": ""
            },
            {
              "en": "Annihilate each other",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Coulomb's law: the electrostatic force \\(F\\) between two point charges is inversely proportional to:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(F \\propto \\frac{1}{r}\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto \\frac{1}{\\sqrt{r}}\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto \\frac{1}{r^{3}}\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto \\frac{1}{r^{2}}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "If the distance between two point charges is doubled the electrostatic force becomes:",
            "zh": ""
          },
          "options": [
            {
              "en": "One quarter",
              "zh": ""
            },
            {
              "en": "One half",
              "zh": ""
            },
            {
              "en": "One eighth",
              "zh": ""
            },
            {
              "en": "Twice as large",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Electric field lines by convention point from:",
            "zh": ""
          },
          "options": [
            {
              "en": "East to West",
              "zh": ""
            },
            {
              "en": "Negative to positive",
              "zh": ""
            },
            {
              "en": "Positive to negative",
              "zh": ""
            },
            {
              "en": "High potential to low potential only",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which statement about electric field lines is FALSE?",
            "zh": ""
          },
          "options": [
            {
              "en": "They start on positive charges and end on negative charges",
              "zh": ""
            },
            {
              "en": "Field lines can intersect each other",
              "zh": ""
            },
            {
              "en": "Their density indicates field strength",
              "zh": ""
            },
            {
              "en": "They are perpendicular to conductor surfaces at equilibrium",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "When a positively charged rod is brought near an isolated neutral metal sphere the sphere is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Attracted to the rod",
              "zh": ""
            },
            {
              "en": "Repelled by the rod",
              "zh": ""
            },
            {
              "en": "Unaffected",
              "zh": ""
            },
            {
              "en": "Heated by the rod",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The electric field inside a charged conductor at electrostatic equilibrium is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Maximum at the center",
              "zh": ""
            },
            {
              "en": "Uniform and nonzero",
              "zh": ""
            },
            {
              "en": "Zero",
              "zh": ""
            },
            {
              "en": "Equal to the surface field",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "When a neutral metal sphere is charged by induction using a positive rod and then earthed the sphere acquires a net:",
            "zh": ""
          },
          "options": [
            {
              "en": "Zero charge",
              "zh": ""
            },
            {
              "en": "Positive charge",
              "zh": ""
            },
            {
              "en": "Negative charge",
              "zh": ""
            },
            {
              "en": "Alternating charge",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "An electron moving horizontally into a region of downward uniform electric field will experience a force directed:",
            "zh": ""
          },
          "options": [
            {
              "en": "Upward",
              "zh": ""
            },
            {
              "en": "Downward",
              "zh": ""
            },
            {
              "en": "Horizontally",
              "zh": ""
            },
            {
              "en": "Zero (no force)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The SI unit of electric charge is the:",
            "zh": ""
          },
          "options": [
            {
              "en": "Volt (V)",
              "zh": ""
            },
            {
              "en": "Ohm (Ω)",
              "zh": ""
            },
            {
              "en": "Ampere (A)",
              "zh": ""
            },
            {
              "en": "Coulomb (C)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Electric potential difference between two points is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Current per unit area",
              "zh": ""
            },
            {
              "en": "Force per unit charge",
              "zh": ""
            },
            {
              "en": "Charge per unit time",
              "zh": ""
            },
            {
              "en": "Energy transferred per unit charge",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The electric field strength \\(E\\) at a point is defined as the force \\(F\\) acting per unit charge \\(Q\\):",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(E = \\frac{F}{Q^2}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{F}{Q}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{Q}{F}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = FQ\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The electric current \\(I\\) is defined as the rate of flow of charge \\(Q\\) in time \\(t\\):",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(I = Qt\\)",
              "zh": ""
            },
            {
              "en": "\\(I = \\frac{Q}{t}\\)",
              "zh": ""
            },
            {
              "en": "\\(I = \\frac{t}{Q}\\)",
              "zh": ""
            },
            {
              "en": "\\(I = \\frac{Q}{t^2}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4A-1"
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
            "en": "Electric current is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Energy transferred per unit time",
              "zh": ""
            },
            {
              "en": "Rate of flow of electric charge",
              "zh": ""
            },
            {
              "en": "Voltage per unit resistance",
              "zh": ""
            },
            {
              "en": "Power per unit charge",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The conventional direction of electric current is the direction of flow of:",
            "zh": ""
          },
          "options": [
            {
              "en": "Electrons",
              "zh": ""
            },
            {
              "en": "Positive charges",
              "zh": ""
            },
            {
              "en": "Negative ions",
              "zh": ""
            },
            {
              "en": "Neutrons",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The SI unit of resistance is the:",
            "zh": ""
          },
          "options": [
            {
              "en": "Ohm (Ω)",
              "zh": ""
            },
            {
              "en": "Volt (V)",
              "zh": ""
            },
            {
              "en": "Watt (W)",
              "zh": ""
            },
            {
              "en": "Ampere (A)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "When identical resistors are connected in series their total resistance:",
            "zh": ""
          },
          "options": [
            {
              "en": "Decreases",
              "zh": ""
            },
            {
              "en": "Becomes zero",
              "zh": ""
            },
            {
              "en": "Stays the same",
              "zh": ""
            },
            {
              "en": "Increases",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Electromotive force (e.m.f.) is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "The voltage across a resistor",
              "zh": ""
            },
            {
              "en": "Energy supplied by the source per unit charge",
              "zh": ""
            },
            {
              "en": "Energy lost in the circuit",
              "zh": ""
            },
            {
              "en": "The current flowing in the circuit",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "As a load resistance increases the terminal voltage of a battery:",
            "zh": ""
          },
          "options": [
            {
              "en": "Stays the same",
              "zh": ""
            },
            {
              "en": "Decreases",
              "zh": ""
            },
            {
              "en": "Becomes zero",
              "zh": ""
            },
            {
              "en": "Increases",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Why are switches and fuses placed in the live wire?",
            "zh": ""
          },
          "options": [
            {
              "en": "To disconnect the appliance from high voltage when open or blown",
              "zh": ""
            },
            {
              "en": "To reduce power consumption",
              "zh": ""
            },
            {
              "en": "The live wire is easier to access",
              "zh": ""
            },
            {
              "en": "The live wire carries more current",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following appliances does NOT require an earth wire?",
            "zh": ""
          },
          "options": [
            {
              "en": "A metal-cased electric heater",
              "zh": ""
            },
            {
              "en": "A double-insulated hand-held hairdryer",
              "zh": ""
            },
            {
              "en": "An electric kettle with a metal body",
              "zh": ""
            },
            {
              "en": "An electric oven with a metal casing",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Ring main circuits are preferred over radial circuits because:",
            "zh": ""
          },
          "options": [
            {
              "en": "They use fewer cables",
              "zh": ""
            },
            {
              "en": "Two paths allow thinner cables to carry the same current",
              "zh": ""
            },
            {
              "en": "They prevent short circuits",
              "zh": ""
            },
            {
              "en": "They double the voltage",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Electrical energy consumed by an appliance depends on:",
            "zh": ""
          },
          "options": [
            {
              "en": "Voltage only",
              "zh": ""
            },
            {
              "en": "Resistance of the wires",
              "zh": ""
            },
            {
              "en": "Power rating and time of use",
              "zh": ""
            },
            {
              "en": "Current only",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-2"
        },
        {
          "title": "",
          "q": {
            "en": "When more light shines on an LDR (light-dependent resistor) its resistance:",
            "zh": ""
          },
          "options": [
            {
              "en": "Increases",
              "zh": ""
            },
            {
              "en": "Decreases",
              "zh": ""
            },
            {
              "en": "Stays the same",
              "zh": ""
            },
            {
              "en": "Becomes infinite",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "In a circuit a voltmeter should be connected in:",
            "zh": ""
          },
          "options": [
            {
              "en": "Parallel with the component",
              "zh": ""
            },
            {
              "en": "Series with the component",
              "zh": ""
            },
            {
              "en": "Any configuration",
              "zh": ""
            },
            {
              "en": "Either series or parallel",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "An ammeter should be connected in:",
            "zh": ""
          },
          "options": [
            {
              "en": "Outside the circuit entirely",
              "zh": ""
            },
            {
              "en": "Parallel with the circuit element",
              "zh": ""
            },
            {
              "en": "Any configuration",
              "zh": ""
            },
            {
              "en": "Series with the circuit element",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "When a battery is short-circuited the current is limited only by:",
            "zh": ""
          },
          "options": [
            {
              "en": "The internal resistance of the battery",
              "zh": ""
            },
            {
              "en": "The external load resistance",
              "zh": ""
            },
            {
              "en": "The length of the wires",
              "zh": ""
            },
            {
              "en": "The ambient temperature",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The power rating of an electrical appliance indicates:",
            "zh": ""
          },
          "options": [
            {
              "en": "The current through it",
              "zh": ""
            },
            {
              "en": "The rate at which it consumes electrical energy under normal operation",
              "zh": ""
            },
            {
              "en": "The voltage across it",
              "zh": ""
            },
            {
              "en": "Its internal resistance",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-2"
        },
        {
          "title": "",
          "q": {
            "en": "A fuse melts when the current through it:",
            "zh": ""
          },
          "options": [
            {
              "en": "Drops to zero",
              "zh": ""
            },
            {
              "en": "Exceeds the fuse's rated value",
              "zh": ""
            },
            {
              "en": "Equals exactly the rated value",
              "zh": ""
            },
            {
              "en": "Is constant for a long time",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Ohm's law relates the voltage \\(V\\), current \\(I\\) and resistance \\(R\\) of a conductor by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(V = IR\\)",
              "zh": ""
            },
            {
              "en": "\\(V = \\frac{I}{R}\\)",
              "zh": ""
            },
            {
              "en": "\\(V = \\frac{R}{I}\\)",
              "zh": ""
            },
            {
              "en": "\\(V = IR^2\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The electrical power \\(P\\) delivered at a voltage \\(V\\) and current \\(I\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(P = \\frac{I}{V}\\)",
              "zh": ""
            },
            {
              "en": "\\(P = \\frac{V}{I}\\)",
              "zh": ""
            },
            {
              "en": "\\(P = V + I\\)",
              "zh": ""
            },
            {
              "en": "\\(P = VI\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The power dissipated in a resistor of resistance \\(R\\) carrying current \\(I\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(P = \\frac{I}{R}\\)",
              "zh": ""
            },
            {
              "en": "\\(P = IR\\)",
              "zh": ""
            },
            {
              "en": "\\(P = I^2R\\)",
              "zh": ""
            },
            {
              "en": "\\(P = \\frac{I^2}{R}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Two resistors connected in series: the equivalent resistance is:",
            "zh": ""
          },
          "options": [
            {
              "en": "the product of the resistances",
              "zh": ""
            },
            {
              "en": "the reciprocal of the sum of the resistances",
              "zh": ""
            },
            {
              "en": "less than either resistance",
              "zh": ""
            },
            {
              "en": "the sum of the individual resistances",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Two resistors connected in parallel: the equivalent resistance is:",
            "zh": ""
          },
          "options": [
            {
              "en": "equal to the larger resistance",
              "zh": ""
            },
            {
              "en": "greater than the largest resistance",
              "zh": ""
            },
            {
              "en": "less than the smallest individual resistance",
              "zh": ""
            },
            {
              "en": "the sum of the resistances",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The earth wire of an appliance is connected to its",
            "zh": ""
          },
          "options": [
            {
              "en": "live wire",
              "zh": ""
            },
            {
              "en": "neutral wire",
              "zh": ""
            },
            {
              "en": "fuse",
              "zh": ""
            },
            {
              "en": "metal case",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-2"
        },
        {
          "title": "",
          "q": {
            "en": "A fuse is connected to the live wire so that when it blows, the appliance",
            "zh": ""
          },
          "options": [
            {
              "en": "is isolated from the high voltage",
              "zh": ""
            },
            {
              "en": "loses its earth connection",
              "zh": ""
            },
            {
              "en": "draws more current",
              "zh": ""
            },
            {
              "en": "gets hotter",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The mains supply in Hong Kong has a voltage of",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(110\\text{ V}\\)",
              "zh": ""
            },
            {
              "en": "\\(220\\text{ V}\\)",
              "zh": ""
            },
            {
              "en": "\\(380\\text{ V}\\)",
              "zh": ""
            },
            {
              "en": "\\(12\\text{ V}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The unit used by electricity companies to charge for energy is the",
            "zh": ""
          },
          "options": [
            {
              "en": "watt",
              "zh": ""
            },
            {
              "en": "ampere",
              "zh": ""
            },
            {
              "en": "kilowatt-hour",
              "zh": ""
            },
            {
              "en": "volt",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-2"
        },
        {
          "title": "",
          "q": {
            "en": "Appliances with a plastic casing often do not need an earth wire because plastic is",
            "zh": ""
          },
          "options": [
            {
              "en": "a good conductor",
              "zh": ""
            },
            {
              "en": "magnetic",
              "zh": ""
            },
            {
              "en": "a semiconductor",
              "zh": ""
            },
            {
              "en": "an insulator",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The live wire of a mains circuit is usually coloured",
            "zh": ""
          },
          "options": [
            {
              "en": "brown",
              "zh": ""
            },
            {
              "en": "blue",
              "zh": ""
            },
            {
              "en": "green and yellow",
              "zh": ""
            },
            {
              "en": "black",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The neutral wire of a mains circuit is usually coloured",
            "zh": ""
          },
          "options": [
            {
              "en": "brown",
              "zh": ""
            },
            {
              "en": "blue",
              "zh": ""
            },
            {
              "en": "green and yellow",
              "zh": ""
            },
            {
              "en": "red",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The rating of a fuse in a plug should be",
            "zh": ""
          },
          "options": [
            {
              "en": "much higher than the normal operating current",
              "zh": ""
            },
            {
              "en": "much lower than the normal operating current",
              "zh": ""
            },
            {
              "en": "just above the normal operating current",
              "zh": ""
            },
            {
              "en": "equal to the mains voltage",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4B-2"
        },
        {
          "title": "",
          "q": {
            "en": "The electrical energy used by an appliance can be found by multiplying its power by",
            "zh": ""
          },
          "options": [
            {
              "en": "the current",
              "zh": ""
            },
            {
              "en": "the voltage",
              "zh": ""
            },
            {
              "en": "its resistance",
              "zh": ""
            },
            {
              "en": "the time it is used",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4B-2"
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
            "en": "The magnetic field lines around a straight current-carrying wire form:",
            "zh": ""
          },
          "options": [
            {
              "en": "Straight radial lines",
              "zh": ""
            },
            {
              "en": "Parallel lines along the wire",
              "zh": ""
            },
            {
              "en": "Spiral patterns",
              "zh": ""
            },
            {
              "en": "Concentric circles around the wire",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The direction of the magnetic field around a straight wire can be determined using:",
            "zh": ""
          },
          "options": [
            {
              "en": "Fleming's left-hand rule",
              "zh": ""
            },
            {
              "en": "The right-hand grip rule",
              "zh": ""
            },
            {
              "en": "Lenz's law",
              "zh": ""
            },
            {
              "en": "Faraday's law",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The magnetic field inside a long current-carrying solenoid is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Uniform and parallel to the axis",
              "zh": ""
            },
            {
              "en": "Radially outward",
              "zh": ""
            },
            {
              "en": "Zero",
              "zh": ""
            },
            {
              "en": "Circular around the turns",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The strength of a solenoid's magnetic field is increased by:",
            "zh": ""
          },
          "options": [
            {
              "en": "Using a copper core instead of iron",
              "zh": ""
            },
            {
              "en": "Increasing the number of turns per unit length",
              "zh": ""
            },
            {
              "en": "Decreasing the current",
              "zh": ""
            },
            {
              "en": "Stretching the solenoid",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Two parallel wires carrying currents in opposite directions:",
            "zh": ""
          },
          "options": [
            {
              "en": "Attract each other",
              "zh": ""
            },
            {
              "en": "Produce no magnetic field",
              "zh": ""
            },
            {
              "en": "No force acts between them",
              "zh": ""
            },
            {
              "en": "Repel each other",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-2"
        },
        {
          "title": "",
          "q": {
            "en": "The magnetic force on a current-carrying wire is zero when the wire is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Perpendicular to the magnetic field",
              "zh": ""
            },
            {
              "en": "At 45° to the magnetic field",
              "zh": ""
            },
            {
              "en": "Any orientation with current flowing",
              "zh": ""
            },
            {
              "en": "Parallel to the magnetic field",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-2"
        },
        {
          "title": "",
          "q": {
            "en": "Fleming's left-hand rule is used to determine the direction of:",
            "zh": ""
          },
          "options": [
            {
              "en": "Magnetic force on a current-carrying conductor",
              "zh": ""
            },
            {
              "en": "Induced e.m.f.",
              "zh": ""
            },
            {
              "en": "Induced current",
              "zh": ""
            },
            {
              "en": "Magnetic field direction",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-2"
        },
        {
          "title": "",
          "q": {
            "en": "A charged particle moving perpendicular to a uniform magnetic field follows:",
            "zh": ""
          },
          "options": [
            {
              "en": "A straight path",
              "zh": ""
            },
            {
              "en": "A circular path",
              "zh": ""
            },
            {
              "en": "A parabolic path",
              "zh": ""
            },
            {
              "en": "An elliptical path",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-2"
        },
        {
          "title": "",
          "q": {
            "en": "In a uniform perpendicular magnetic field the speed of a charged particle is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Fluctuating",
              "zh": ""
            },
            {
              "en": "Constant",
              "zh": ""
            },
            {
              "en": "Continuously decreasing",
              "zh": ""
            },
            {
              "en": "Continuously increasing",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-2"
        },
        {
          "title": "",
          "q": {
            "en": "The magnetic force on a moving charge in a magnetic field is zero when the charge moves:",
            "zh": ""
          },
          "options": [
            {
              "en": "Perpendicular to the field",
              "zh": ""
            },
            {
              "en": "At 45° to the field",
              "zh": ""
            },
            {
              "en": "Parallel to the field",
              "zh": ""
            },
            {
              "en": "In any direction in a uniform field",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4C-2"
        },
        {
          "title": "",
          "q": {
            "en": "Electrostatic and magnetic forces differ in that:",
            "zh": ""
          },
          "options": [
            {
              "en": "Magnetic force always does work",
              "zh": ""
            },
            {
              "en": "Both act on stationary and moving charges",
              "zh": ""
            },
            {
              "en": "Both do work on charges",
              "zh": ""
            },
            {
              "en": "Electrostatic acts on both stationary and moving charges but magnetic acts only on moving charges",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The unit of magnetic flux density is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Weber (Wb)",
              "zh": ""
            },
            {
              "en": "Tesla (T)",
              "zh": ""
            },
            {
              "en": "Henry (H)",
              "zh": ""
            },
            {
              "en": "Farad (F)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "A compass needle aligns with a magnetic field because:",
            "zh": ""
          },
          "options": [
            {
              "en": "It interacts with gravity",
              "zh": ""
            },
            {
              "en": "It is electrically charged",
              "zh": ""
            },
            {
              "en": "It contains a current-carrying coil",
              "zh": ""
            },
            {
              "en": "It is a small permanent magnet with its own north and south poles",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The right-hand grip rule for a solenoid states that the curled fingers indicate:",
            "zh": ""
          },
          "options": [
            {
              "en": "Current direction",
              "zh": ""
            },
            {
              "en": "Magnetic field direction",
              "zh": ""
            },
            {
              "en": "Force direction",
              "zh": ""
            },
            {
              "en": "Voltage polarity",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Increasing current through a solenoid while keeping turns constant:",
            "zh": ""
          },
          "options": [
            {
              "en": "Decreases the magnetic field strength",
              "zh": ""
            },
            {
              "en": "Keeps magnetic field strength unchanged",
              "zh": ""
            },
            {
              "en": "Increases magnetic field strength",
              "zh": ""
            },
            {
              "en": "Reverses the field direction",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "An electromagnet consists of a:",
            "zh": ""
          },
          "options": [
            {
              "en": "Permanent magnet with a soft iron core",
              "zh": ""
            },
            {
              "en": "Current-carrying coil wound around a soft iron core",
              "zh": ""
            },
            {
              "en": "Copper rod only",
              "zh": ""
            },
            {
              "en": "Plastic rod wrapped with wire",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "A DC motor converts:",
            "zh": ""
          },
          "options": [
            {
              "en": "Mechanical energy to electrical energy",
              "zh": ""
            },
            {
              "en": "Electrical energy to mechanical energy",
              "zh": ""
            },
            {
              "en": "Heat energy to electrical energy",
              "zh": ""
            },
            {
              "en": "Light energy to mechanical energy",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-2"
        },
        {
          "title": "",
          "q": {
            "en": "The split-ring commutator in a DC motor reverses the current direction every half-cycle so that:",
            "zh": ""
          },
          "options": [
            {
              "en": "The motor stops",
              "zh": ""
            },
            {
              "en": "The coil does not rotate",
              "zh": ""
            },
            {
              "en": "The magnetic field reverses",
              "zh": ""
            },
            {
              "en": "The torque on the coil always acts in the same direction of rotation",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-2"
        },
        {
          "title": "",
          "q": {
            "en": "Which rule determines the direction of force on a current-carrying conductor in a magnetic field?",
            "zh": ""
          },
          "options": [
            {
              "en": "Right-hand grip rule",
              "zh": ""
            },
            {
              "en": "Fleming's left-hand rule",
              "zh": ""
            },
            {
              "en": "Lenz's law",
              "zh": ""
            },
            {
              "en": "Faraday's law",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-2"
        },
        {
          "title": "",
          "q": {
            "en": "Magnetic field lines always form:",
            "zh": ""
          },
          "options": [
            {
              "en": "Closed loops (north to south outside south to north inside a magnet)",
              "zh": ""
            },
            {
              "en": "Radial lines outward only",
              "zh": ""
            },
            {
              "en": "Straight lines only",
              "zh": ""
            },
            {
              "en": "Concentric squares",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The magnetic force \\(F\\) on a wire of length \\(l\\) carrying current \\(I\\) perpendicular to a magnetic field \\(B\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(F = \\frac{BI}{l}\\)",
              "zh": ""
            },
            {
              "en": "\\(F = BIl\\)",
              "zh": ""
            },
            {
              "en": "\\(F = \\frac{BIl}{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(F = BIl^2\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-2"
        },
        {
          "title": "",
          "q": {
            "en": "The magnetic force \\(F\\) on a charge \\(Q\\) moving at speed \\(v\\) perpendicular to a magnetic field \\(B\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(F = \\frac{BQ}{v}\\)",
              "zh": ""
            },
            {
              "en": "\\(F = BQv\\)",
              "zh": ""
            },
            {
              "en": "\\(F = \\frac{Bv}{Q}\\)",
              "zh": ""
            },
            {
              "en": "\\(F = BQv^2\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-2"
        },
        {
          "title": "",
          "q": {
            "en": "The magnetic flux density \\(B\\) at distance \\(r\\) from a long straight wire carrying current \\(I\\) varies as:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(B \\propto \\frac{I}{r^2}\\)",
              "zh": ""
            },
            {
              "en": "\\(B \\propto Ir\\)",
              "zh": ""
            },
            {
              "en": "\\(B \\propto \\frac{1}{Ir}\\)",
              "zh": ""
            },
            {
              "en": "\\(B \\propto \\frac{I}{r}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The magnetic flux density \\(B\\) inside a long solenoid with \\(n\\) turns per unit length carrying current \\(I\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(B = \\frac{\\mu_0 I}{n}\\)",
              "zh": ""
            },
            {
              "en": "\\(B = \\mu_0 nI\\)",
              "zh": ""
            },
            {
              "en": "\\(B = \\mu_0 n^2 I\\)",
              "zh": ""
            },
            {
              "en": "\\(B = \\frac{\\mu_0 n}{I}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The radius \\(r\\) of the circular path of a particle of mass \\(m\\), charge \\(Q\\) and speed \\(v\\) moving perpendicular to a magnetic field \\(B\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(r = \\frac{mQ}{vB}\\)",
              "zh": ""
            },
            {
              "en": "\\(r = \\frac{mv}{QB}\\)",
              "zh": ""
            },
            {
              "en": "\\(r = \\frac{QB}{mv}\\)",
              "zh": ""
            },
            {
              "en": "\\(r = \\frac{mv^2}{QB}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-2"
        },
        {
          "title": "",
          "q": {
            "en": "A magnet has two poles called the",
            "zh": ""
          },
          "options": [
            {
              "en": "north and south poles",
              "zh": ""
            },
            {
              "en": "east and west poles",
              "zh": ""
            },
            {
              "en": "live and neutral poles",
              "zh": ""
            },
            {
              "en": "positive and negative poles",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The region around a magnet where a magnetic force can be felt is called its",
            "zh": ""
          },
          "options": [
            {
              "en": "electric field",
              "zh": ""
            },
            {
              "en": "magnetic field",
              "zh": ""
            },
            {
              "en": "force field",
              "zh": ""
            },
            {
              "en": "energy field",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "A current-carrying wire placed in a magnetic field experiences a force. The direction of this force can be found using",
            "zh": ""
          },
          "options": [
            {
              "en": "the right-hand grip rule",
              "zh": ""
            },
            {
              "en": "Ohm's law",
              "zh": ""
            },
            {
              "en": "Fleming's left-hand rule",
              "zh": ""
            },
            {
              "en": "Lenz's law",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4C-2"
        },
        {
          "title": "",
          "q": {
            "en": "In an electric motor, the split-ring commutator is used to",
            "zh": ""
          },
          "options": [
            {
              "en": "increase the magnetic field",
              "zh": ""
            },
            {
              "en": "reduce friction",
              "zh": ""
            },
            {
              "en": "store energy",
              "zh": ""
            },
            {
              "en": "reverse the current every half turn",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4C-2"
        },
        {
          "title": "",
          "q": {
            "en": "Two straight parallel wires carrying currents in the same direction",
            "zh": ""
          },
          "options": [
            {
              "en": "attract each other",
              "zh": ""
            },
            {
              "en": "repel each other",
              "zh": ""
            },
            {
              "en": "have no effect on each other",
              "zh": ""
            },
            {
              "en": "melt",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4C-2"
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
            "en": "Electromagnetic induction occurs when:",
            "zh": ""
          },
          "options": [
            {
              "en": "A conductor moves parallel to a magnetic field",
              "zh": ""
            },
            {
              "en": "There is a change in magnetic flux through a circuit",
              "zh": ""
            },
            {
              "en": "A steady current flows in a wire",
              "zh": ""
            },
            {
              "en": "The circuit resistance is constant",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "Lenz's law states that the direction of the induced current:",
            "zh": ""
          },
          "options": [
            {
              "en": "Is random",
              "zh": ""
            },
            {
              "en": "Opposes the change in magnetic flux that produced it",
              "zh": ""
            },
            {
              "en": "Supports the change that produced it",
              "zh": ""
            },
            {
              "en": "Is always clockwise",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "Faraday's law: the induced e.m.f. \\(\\varepsilon\\) is proportional to:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\varepsilon \\propto \\Phi\\)",
              "zh": ""
            },
            {
              "en": "\\(\\varepsilon \\propto Q\\)",
              "zh": ""
            },
            {
              "en": "\\(\\varepsilon \\propto \\frac{\\Delta \\Phi}{\\Delta t}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\varepsilon \\propto R\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The SI unit of magnetic flux is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Tesla (T)",
              "zh": ""
            },
            {
              "en": "Weber (Wb)",
              "zh": ""
            },
            {
              "en": "Henry (H)",
              "zh": ""
            },
            {
              "en": "Volt (V)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "A transformer works on the principle of:",
            "zh": ""
          },
          "options": [
            {
              "en": "Electromagnetic induction",
              "zh": ""
            },
            {
              "en": "Ampere's law",
              "zh": ""
            },
            {
              "en": "Coulomb's law",
              "zh": ""
            },
            {
              "en": "Ohm's law",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4D-2"
        },
        {
          "title": "",
          "q": {
            "en": "A step-up transformer has:",
            "zh": ""
          },
          "options": [
            {
              "en": "More primary turns than secondary turns",
              "zh": ""
            },
            {
              "en": "Fewer primary turns than secondary turns",
              "zh": ""
            },
            {
              "en": "Equal turns on both coils",
              "zh": ""
            },
            {
              "en": "No core",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-2"
        },
        {
          "title": "",
          "q": {
            "en": "When DC voltage is applied to the primary of a transformer:",
            "zh": ""
          },
          "options": [
            {
              "en": "The secondary voltage is higher",
              "zh": ""
            },
            {
              "en": "The secondary output is zero in steady state",
              "zh": ""
            },
            {
              "en": "The secondary voltage fluctuates",
              "zh": ""
            },
            {
              "en": "The transformer burns out",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-2"
        },
        {
          "title": "",
          "q": {
            "en": "Why are transformer cores laminated?",
            "zh": ""
          },
          "options": [
            {
              "en": "To reduce the primary coil resistance",
              "zh": ""
            },
            {
              "en": "To reduce eddy current losses",
              "zh": ""
            },
            {
              "en": "To increase magnetic flux leakage",
              "zh": ""
            },
            {
              "en": "To increase the weight",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-2"
        },
        {
          "title": "",
          "q": {
            "en": "Why is electrical power transmitted at high voltage?",
            "zh": ""
          },
          "options": [
            {
              "en": "To reduce cable resistance",
              "zh": ""
            },
            {
              "en": "To convert AC to DC",
              "zh": ""
            },
            {
              "en": "To increase energy propagation speed",
              "zh": ""
            },
            {
              "en": "To reduce current and therefore reduce I square R losses",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-2"
        },
        {
          "title": "",
          "q": {
            "en": "In an ideal transformer when the secondary voltage is stepped up the secondary current:",
            "zh": ""
          },
          "options": [
            {
              "en": "Is higher than the primary current",
              "zh": ""
            },
            {
              "en": "Equals the primary current",
              "zh": ""
            },
            {
              "en": "Cannot be determined",
              "zh": ""
            },
            {
              "en": "Is lower than the primary current",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-2"
        },
        {
          "title": "",
          "q": {
            "en": "The heating power \\(P\\) in a resistor is proportional to:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(P \\propto I^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(P \\propto I\\)",
              "zh": ""
            },
            {
              "en": "\\(P \\propto V\\)",
              "zh": ""
            },
            {
              "en": "\\(P \\propto \\frac{1}{I}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following is NOT a typical energy loss mechanism in a transformer?",
            "zh": ""
          },
          "options": [
            {
              "en": "Hysteresis losses",
              "zh": ""
            },
            {
              "en": "Electrostatic discharge between coils",
              "zh": ""
            },
            {
              "en": "Eddy currents in the core",
              "zh": ""
            },
            {
              "en": "Copper losses (I square R)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-2"
        },
        {
          "title": "",
          "q": {
            "en": "An AC generator is also called:",
            "zh": ""
          },
          "options": [
            {
              "en": "A motor",
              "zh": ""
            },
            {
              "en": "A transformer",
              "zh": ""
            },
            {
              "en": "An alternator",
              "zh": ""
            },
            {
              "en": "A rectifier",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "Motional e.m.f. is induced across a conductor when it moves:",
            "zh": ""
          },
          "options": [
            {
              "en": "Parallel to the magnetic field",
              "zh": ""
            },
            {
              "en": "At any angle inside a uniform field with no flux change",
              "zh": ""
            },
            {
              "en": "Perpendicular to the magnetic field",
              "zh": ""
            },
            {
              "en": "Outside the magnetic field",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "Lenz's law is a consequence of:",
            "zh": ""
          },
          "options": [
            {
              "en": "Newton's second law",
              "zh": ""
            },
            {
              "en": "Conservation of charge",
              "zh": ""
            },
            {
              "en": "Conservation of energy",
              "zh": ""
            },
            {
              "en": "Conservation of mass",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The magnitude of induced emf in a coil increases when:",
            "zh": ""
          },
          "options": [
            {
              "en": "The coil is stationary in a uniform magnetic field",
              "zh": ""
            },
            {
              "en": "The coil has fewer turns",
              "zh": ""
            },
            {
              "en": "The resistance of the coil increases",
              "zh": ""
            },
            {
              "en": "The rate of change of magnetic flux through the coil increases",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The main difference between AC and DC is that AC:",
            "zh": ""
          },
          "options": [
            {
              "en": "Always flows in one direction",
              "zh": ""
            },
            {
              "en": "Periodically reverses its direction of flow",
              "zh": ""
            },
            {
              "en": "Has a constant magnitude at all times",
              "zh": ""
            },
            {
              "en": "Cannot be used in any circuit",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The RMS (root mean square) value of an alternating current is:",
            "zh": ""
          },
          "options": [
            {
              "en": "The equivalent DC value that produces the same heating effect",
              "zh": ""
            },
            {
              "en": "The average value over a full cycle",
              "zh": ""
            },
            {
              "en": "Zero at all times",
              "zh": ""
            },
            {
              "en": "The peak value",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4D-2"
        },
        {
          "title": "",
          "q": {
            "en": "Eddy currents are induced currents that circulate within:",
            "zh": ""
          },
          "options": [
            {
              "en": "The bulk of a conducting material when it experiences changing magnetic flux",
              "zh": ""
            },
            {
              "en": "Thin wires only",
              "zh": ""
            },
            {
              "en": "Air gaps",
              "zh": ""
            },
            {
              "en": "Insulating materials",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The mains AC frequency in Hong Kong is:",
            "zh": ""
          },
          "options": [
            {
              "en": "50 Hz",
              "zh": ""
            },
            {
              "en": "10 Hz",
              "zh": ""
            },
            {
              "en": "100 Hz",
              "zh": ""
            },
            {
              "en": "200 Hz",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4D-2"
        },
        {
          "title": "",
          "q": {
            "en": "Faraday's law: the magnitude of the induced e.m.f. \\(\\varepsilon\\) in a coil of \\(N\\) turns when the magnetic flux changes by \\(\\Delta\\Phi\\) in time \\(\\Delta t\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\varepsilon = N\\frac{\\Delta t}{\\Delta\\Phi}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\varepsilon = N\\frac{\\Delta\\Phi}{\\Delta t}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\varepsilon = N\\Phi\\Delta t\\)",
              "zh": ""
            },
            {
              "en": "\\(\\varepsilon = \\frac{\\Delta\\Phi}{N\\Delta t}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "For an ideal transformer, the relationship between the primary and secondary voltages (\\(V_p, V_s\\)) and number of turns (\\(N_p, N_s\\)) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(V_p V_s = N_p N_s\\)",
              "zh": ""
            },
            {
              "en": "\\(V_p = V_s\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{V_p}{V_s} = \\frac{N_s}{N_p}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{V_p}{V_s} = \\frac{N_p}{N_s}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-2"
        },
        {
          "title": "",
          "q": {
            "en": "The motional e.m.f. induced across a conductor of length \\(l\\) moving at speed \\(v\\) perpendicular to a magnetic field \\(B\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\varepsilon = Bl^2 v\\)",
              "zh": ""
            },
            {
              "en": "\\(\\varepsilon = \\frac{Bl}{v}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\varepsilon = \\frac{Bv}{l}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\varepsilon = Blv\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "The power lost in a transmission cable of resistance \\(R\\) carrying current \\(I\\) is proportional to:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(I\\)",
              "zh": ""
            },
            {
              "en": "\\(I^2\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{I}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\sqrt{I}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-2"
        },
        {
          "title": "",
          "q": {
            "en": "The r.m.s. value of an alternating voltage of peak value \\(V_0\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(V_0\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{V_0}{\\sqrt{2}}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{V_0}{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(V_0\\sqrt{2}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-2"
        },
        {
          "title": "",
          "q": {
            "en": "An electric current is induced in a coil when there is a change in the",
            "zh": ""
          },
          "options": [
            {
              "en": "temperature of the coil",
              "zh": ""
            },
            {
              "en": "magnetic flux through the coil",
              "zh": ""
            },
            {
              "en": "length of the coil",
              "zh": ""
            },
            {
              "en": "colour of the coil",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "A generator converts mechanical energy into",
            "zh": ""
          },
          "options": [
            {
              "en": "heat energy",
              "zh": ""
            },
            {
              "en": "light energy",
              "zh": ""
            },
            {
              "en": "electrical energy",
              "zh": ""
            },
            {
              "en": "sound energy",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-1"
        },
        {
          "title": "",
          "q": {
            "en": "A transformer that increases the voltage is called a",
            "zh": ""
          },
          "options": [
            {
              "en": "step-down transformer",
              "zh": ""
            },
            {
              "en": "rectifier",
              "zh": ""
            },
            {
              "en": "inverter",
              "zh": ""
            },
            {
              "en": "step-up transformer",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4D-2"
        },
        {
          "title": "",
          "q": {
            "en": "Electricity is transmitted at high voltage in order to",
            "zh": ""
          },
          "options": [
            {
              "en": "reduce the current in the cables",
              "zh": ""
            },
            {
              "en": "increase the current in the cables",
              "zh": ""
            },
            {
              "en": "reduce the resistance of the cables",
              "zh": ""
            },
            {
              "en": "increase the power loss",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4D-2"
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
              "en": "alternating current",
              "zh": ""
            },
            {
              "en": "a battery",
              "zh": ""
            },
            {
              "en": "a steady magnetic field",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4D-2"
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
            "en": "What is the defining property of ionizing radiation?",
            "zh": ""
          },
          "options": [
            {
              "en": "It is always electromagnetic",
              "zh": ""
            },
            {
              "en": "It always consists of positively charged particles",
              "zh": ""
            },
            {
              "en": "It has enough photon energy to remove electrons from atoms",
              "zh": ""
            },
            {
              "en": "It travels slower than light",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Rank alpha beta and gamma radiation by decreasing ionizing power (most to least):",
            "zh": ""
          },
          "options": [
            {
              "en": "Gamma then Beta then Alpha",
              "zh": ""
            },
            {
              "en": "Alpha then Beta then Gamma",
              "zh": ""
            },
            {
              "en": "Beta then Alpha then Gamma",
              "zh": ""
            },
            {
              "en": "Alpha then Gamma then Beta",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which type of radiation has the greatest penetrating power?",
            "zh": ""
          },
          "options": [
            {
              "en": "Alpha",
              "zh": ""
            },
            {
              "en": "Beta",
              "zh": ""
            },
            {
              "en": "Gamma",
              "zh": ""
            },
            {
              "en": "All three have equal penetrating power",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5A-1"
        },
        {
          "title": "",
          "q": {
            "en": "In an electric field alpha particles are deflected:",
            "zh": ""
          },
          "options": [
            {
              "en": "Upward (opposite to field direction)",
              "zh": ""
            },
            {
              "en": "In the direction of the field",
              "zh": ""
            },
            {
              "en": "Toward the negative plate",
              "zh": ""
            },
            {
              "en": "Toward the positive plate",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which electromagnetic radiation can ionize atoms?",
            "zh": ""
          },
          "options": [
            {
              "en": "Ultraviolet radiation (far UV)",
              "zh": ""
            },
            {
              "en": "Radio waves",
              "zh": ""
            },
            {
              "en": "Infrared radiation",
              "zh": ""
            },
            {
              "en": "Microwaves",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5A-1"
        },
        {
          "title": "",
          "q": {
            "en": "How does a Geiger-Muller tube detect radiation?",
            "zh": ""
          },
          "options": [
            {
              "en": "Thermionic emission from a heated filament",
              "zh": ""
            },
            {
              "en": "Ionization of low-pressure gas producing detectable current pulses",
              "zh": ""
            },
            {
              "en": "Total internal reflection of sparks",
              "zh": ""
            },
            {
              "en": "Radiation-induced magnetism moving a pointer",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The principles for reducing external radiation exposure are:",
            "zh": ""
          },
          "options": [
            {
              "en": "Use non-conducting gloves and increase time",
              "zh": ""
            },
            {
              "en": "Increase source strength decrease distance and use shielding",
              "zh": ""
            },
            {
              "en": "Minimize exposure time maximize distance and use shielding",
              "zh": ""
            },
            {
              "en": "Work in the dark and use insulating clothes",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Alpha particles are:",
            "zh": ""
          },
          "options": [
            {
              "en": "Helium nuclei",
              "zh": ""
            },
            {
              "en": "Electrons",
              "zh": ""
            },
            {
              "en": "High-energy photons",
              "zh": ""
            },
            {
              "en": "Neutrons",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Beta particles are:",
            "zh": ""
          },
          "options": [
            {
              "en": "Helium nuclei",
              "zh": ""
            },
            {
              "en": "Fast-moving electrons or positrons",
              "zh": ""
            },
            {
              "en": "High-energy photons",
              "zh": ""
            },
            {
              "en": "Protons",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Gamma rays are:",
            "zh": ""
          },
          "options": [
            {
              "en": "Helium nuclei",
              "zh": ""
            },
            {
              "en": "Electrons",
              "zh": ""
            },
            {
              "en": "High-energy electromagnetic photons",
              "zh": ""
            },
            {
              "en": "Neutrons",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which radiation is NOT deflected by electric or magnetic fields?",
            "zh": ""
          },
          "options": [
            {
              "en": "Alpha",
              "zh": ""
            },
            {
              "en": "Beta",
              "zh": ""
            },
            {
              "en": "All are equally deflected",
              "zh": ""
            },
            {
              "en": "Gamma",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which radiation has the shortest range in air?",
            "zh": ""
          },
          "options": [
            {
              "en": "Beta",
              "zh": ""
            },
            {
              "en": "Alpha",
              "zh": ""
            },
            {
              "en": "Gamma",
              "zh": ""
            },
            {
              "en": "All have the same range",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Background radiation comes from:",
            "zh": ""
          },
          "options": [
            {
              "en": "Human-made sources only",
              "zh": ""
            },
            {
              "en": "Natural sources only",
              "zh": ""
            },
            {
              "en": "Both natural and artificial sources",
              "zh": ""
            },
            {
              "en": "Outer space only",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Cloud chamber tracks show alpha particles as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Thick straight tracks",
              "zh": ""
            },
            {
              "en": "Thin faint tracks",
              "zh": ""
            },
            {
              "en": "Zigzag tracks",
              "zh": ""
            },
            {
              "en": "No tracks at all",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5A-1"
        },
        {
          "title": "",
          "q": {
            "en": "In a magnetic field charged particles are deflected because:",
            "zh": ""
          },
          "options": [
            {
              "en": "The magnetic force acts perpendicular to their velocity",
              "zh": ""
            },
            {
              "en": "Gravity is stronger",
              "zh": ""
            },
            {
              "en": "They lose mass",
              "zh": ""
            },
            {
              "en": "They become neutral",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5A-1"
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
            "en": "After one half-life the fraction of original radioactive nuclei remaining is:",
            "zh": ""
          },
          "options": [
            {
              "en": "One half",
              "zh": ""
            },
            {
              "en": "Three quarters",
              "zh": ""
            },
            {
              "en": "One quarter",
              "zh": ""
            },
            {
              "en": "One eighth",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5B-1"
        },
        {
          "title": "",
          "q": {
            "en": "If the decay constant of a radioactive substance triples the half-life:",
            "zh": ""
          },
          "options": [
            {
              "en": "Triples",
              "zh": ""
            },
            {
              "en": "Doubles",
              "zh": ""
            },
            {
              "en": "Stays the same",
              "zh": ""
            },
            {
              "en": "Becomes one-third",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The activity of a radioactive sample:",
            "zh": ""
          },
          "options": [
            {
              "en": "Remains constant",
              "zh": ""
            },
            {
              "en": "Decreases linearly over time",
              "zh": ""
            },
            {
              "en": "Decreases exponentially over time",
              "zh": ""
            },
            {
              "en": "Increases exponentially over time",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The half-life of a radioactive isotope is defined as the time for:",
            "zh": ""
          },
          "options": [
            {
              "en": "The sample to completely disappear",
              "zh": ""
            },
            {
              "en": "The temperature to drop by half",
              "zh": ""
            },
            {
              "en": "The mass to halve",
              "zh": ""
            },
            {
              "en": "Half of the radioactive nuclei to decay",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5B-1"
        },
        {
          "title": "",
          "q": {
            "en": "An alpha particle is identical to:",
            "zh": ""
          },
          "options": [
            {
              "en": "A hydrogen nucleus",
              "zh": ""
            },
            {
              "en": "A helium nucleus",
              "zh": ""
            },
            {
              "en": "A carbon nucleus",
              "zh": ""
            },
            {
              "en": "A lithium nucleus",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The penetrating power of beta particles compared to alpha particles is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Greater",
              "zh": ""
            },
            {
              "en": "Zero",
              "zh": ""
            },
            {
              "en": "Equal",
              "zh": ""
            },
            {
              "en": "Weaker",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Nuclei with too many neutrons relative to protons tend to undergo:",
            "zh": ""
          },
          "options": [
            {
              "en": "Beta-minus decay",
              "zh": ""
            },
            {
              "en": "Alpha decay",
              "zh": ""
            },
            {
              "en": "Gamma decay",
              "zh": ""
            },
            {
              "en": "Nuclear fission",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The majority of alpha particles in Rutherford's scattering experiment passed through gold foil with little deflection. This showed that:",
            "zh": ""
          },
          "options": [
            {
              "en": "Atoms are mostly empty space",
              "zh": ""
            },
            {
              "en": "Gold atoms are very large",
              "zh": ""
            },
            {
              "en": "Electrons orbit in fixed shells",
              "zh": ""
            },
            {
              "en": "The nucleus is very dense",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5B-1"
        },
        {
          "title": "",
          "q": {
            "en": "In terms of atomic notation Z is the:",
            "zh": ""
          },
          "options": [
            {
              "en": "Atomic mass number",
              "zh": ""
            },
            {
              "en": "Atomic number (number of protons)",
              "zh": ""
            },
            {
              "en": "Number of neutrons",
              "zh": ""
            },
            {
              "en": "Number of electrons plus protons",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The SI unit of radioactivity (activity) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Curie (Ci)",
              "zh": ""
            },
            {
              "en": "Becquerel (Bq)",
              "zh": ""
            },
            {
              "en": "Gray (Gy)",
              "zh": ""
            },
            {
              "en": "Sievert (Sv)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Radioactive iodine-131 is used medically as a tracer to study the:",
            "zh": ""
          },
          "options": [
            {
              "en": "Lungs",
              "zh": ""
            },
            {
              "en": "Liver",
              "zh": ""
            },
            {
              "en": "Thyroid gland",
              "zh": ""
            },
            {
              "en": "Heart",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The half-life \\(t_{1/2}\\) of a radioactive substance is related to its decay constant \\(k\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(t_{1/2} = \\frac{\\ln 2}{k}\\)",
              "zh": ""
            },
            {
              "en": "\\(t_{1/2} = \\frac{1}{k}\\)",
              "zh": ""
            },
            {
              "en": "\\(t_{1/2} = k\\ln 2\\)",
              "zh": ""
            },
            {
              "en": "\\(t_{1/2} = \\frac{k}{\\ln 2}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The number of undecayed nuclei \\(N\\) remaining after \\(n\\) half-lives, starting from \\(N_0\\), is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(N = \\frac{N_0}{n}\\)",
              "zh": ""
            },
            {
              "en": "\\(N = N_0\\left(\\frac{1}{2}\\right)^{1/n}\\)",
              "zh": ""
            },
            {
              "en": "\\(N = N_0\\left(\\frac{1}{2}\\right)^n\\)",
              "zh": ""
            },
            {
              "en": "\\(N = N_0(2)^n\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The activity \\(A\\) of a radioactive sample is related to the number of undecayed nuclei \\(N\\) and the decay constant \\(k\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(A = \\frac{k}{N}\\)",
              "zh": ""
            },
            {
              "en": "\\(A = kN\\)",
              "zh": ""
            },
            {
              "en": "\\(A = k + N\\)",
              "zh": ""
            },
            {
              "en": "\\(A = \\frac{N}{k}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The activity \\(A\\) of a radioactive sample after \\(n\\) half-lives is related to the initial activity \\(A_0\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(A = \\frac{A_0}{n}\\)",
              "zh": ""
            },
            {
              "en": "\\(A = A_0\\left(\\frac{1}{2}\\right)^n\\)",
              "zh": ""
            },
            {
              "en": "\\(A = A_0(2)^n\\)",
              "zh": ""
            },
            {
              "en": "\\(A = A_0\\left(\\frac{1}{2}\\right)^{1/n}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5B-1"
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
            "en": "In a nuclear reaction the mass of the products is slightly less than the mass of the reactants because:",
            "zh": ""
          },
          "options": [
            {
              "en": "Conservation of mass is always exact",
              "zh": ""
            },
            {
              "en": "Energy was absorbed",
              "zh": ""
            },
            {
              "en": "The reaction was incomplete",
              "zh": ""
            },
            {
              "en": "Some mass is converted into energy (\\(E = mc^{2}\\))",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which nucleus has the highest binding energy per nucleon?",
            "zh": ""
          },
          "options": [
            {
              "en": "Hydrogen-2",
              "zh": ""
            },
            {
              "en": "Uranium-235",
              "zh": ""
            },
            {
              "en": "Helium-4",
              "zh": ""
            },
            {
              "en": "Iron-56",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Nuclear fission is the process of:",
            "zh": ""
          },
          "options": [
            {
              "en": "Combining light nuclei",
              "zh": ""
            },
            {
              "en": "Spontaneous electron emission",
              "zh": ""
            },
            {
              "en": "Gamma ray emission",
              "zh": ""
            },
            {
              "en": "Splitting a heavy nucleus into lighter nuclei",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "5C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Nuclear fusion is the process of:",
            "zh": ""
          },
          "options": [
            {
              "en": "Splitting a heavy nucleus",
              "zh": ""
            },
            {
              "en": "Emitting an alpha particle",
              "zh": ""
            },
            {
              "en": "Combining light nuclei to form a heavier nucleus",
              "zh": ""
            },
            {
              "en": "Neutron capture by a nucleus",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5C-1"
        },
        {
          "title": "",
          "q": {
            "en": "In nuclear fusion, light nuclei combine to form a heavier nucleus because:",
            "zh": ""
          },
          "options": [
            {
              "en": "Products have lower binding energy per nucleon",
              "zh": ""
            },
            {
              "en": "Nucleons are destroyed in the process",
              "zh": ""
            },
            {
              "en": "Products have higher binding energy per nucleon, releasing energy",
              "zh": ""
            },
            {
              "en": "Electrons are released to trigger the reaction",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5C-1"
        },
        {
          "title": "",
          "q": {
            "en": "What particle released in nuclear fission can trigger further fission events in a chain reaction?",
            "zh": ""
          },
          "options": [
            {
              "en": "Gamma rays",
              "zh": ""
            },
            {
              "en": "Beta particles",
              "zh": ""
            },
            {
              "en": "Neutrons",
              "zh": ""
            },
            {
              "en": "Alpha particles",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The energy source of the Sun is primarily:",
            "zh": ""
          },
          "options": [
            {
              "en": "Nuclear fusion",
              "zh": ""
            },
            {
              "en": "Chemical combustion",
              "zh": ""
            },
            {
              "en": "Nuclear fission",
              "zh": ""
            },
            {
              "en": "Gravitational contraction",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Einstein's mass-energy equivalence is expressed as:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(E = mc^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = mc\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{1}{2}mv^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = mgh\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5C-1"
        },
        {
          "title": "",
          "q": {
            "en": "In the equation \\(\\Delta E = \\Delta m c^{2}\\), c represents:",
            "zh": ""
          },
          "options": [
            {
              "en": "The specific heat capacity",
              "zh": ""
            },
            {
              "en": "The speed of light in a vacuum",
              "zh": ""
            },
            {
              "en": "The charge of an electron",
              "zh": ""
            },
            {
              "en": "The Coulomb constant",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Subcriticality in a nuclear reactor means:",
            "zh": ""
          },
          "options": [
            {
              "en": "The chain reaction is decreasing (dying out)",
              "zh": ""
            },
            {
              "en": "The reactor is at full power",
              "zh": ""
            },
            {
              "en": "The chain reaction is self-sustaining",
              "zh": ""
            },
            {
              "en": "The moderator has been removed",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5C-1"
        },
        {
          "title": "",
          "q": {
            "en": "A major challenge with nuclear fission power plants is:",
            "zh": ""
          },
          "options": [
            {
              "en": "They require no fuel",
              "zh": ""
            },
            {
              "en": "They produce too little energy",
              "zh": ""
            },
            {
              "en": "Safe long-term disposal of radioactive waste",
              "zh": ""
            },
            {
              "en": "They operate without any shielding",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The fuel most commonly used in nuclear fission reactors is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Hydrogen-2",
              "zh": ""
            },
            {
              "en": "Uranium-235",
              "zh": ""
            },
            {
              "en": "Iron-56",
              "zh": ""
            },
            {
              "en": "Helium-4",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The energy released when a mass defect of \\(\\Delta m\\) u occurs in a nuclear reaction is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\Delta E = 931\\Delta m\\ \\text{MeV}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\Delta E = (931 + \\Delta m)\\ \\text{MeV}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\Delta E = 931\\Delta m^2\\ \\text{MeV}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\Delta E = \\frac{931}{\\Delta m}\\ \\text{MeV}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "5C-1"
        },
        {
          "title": "",
          "q": {
            "en": "In a nuclear fission reaction, the total mass of the products is:",
            "zh": ""
          },
          "options": [
            {
              "en": "greater than the total mass of the reactants",
              "zh": ""
            },
            {
              "en": "unrelated to the mass of the reactants",
              "zh": ""
            },
            {
              "en": "slightly less than the total mass of the reactants",
              "zh": ""
            },
            {
              "en": "equal to the total mass of the reactants",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "5C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The binding energy of a nucleus:",
            "zh": ""
          },
          "options": [
            {
              "en": "is zero for stable nuclei",
              "zh": ""
            },
            {
              "en": "is released when the nucleus is formed from its nucleons",
              "zh": ""
            },
            {
              "en": "equals the mass of the nucleus",
              "zh": ""
            },
            {
              "en": "is the energy needed to ionize the nucleus",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "5C-1"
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
            "en": "The photoelectric effect provides evidence that light behaves as:",
            "zh": ""
          },
          "options": [
            {
              "en": "A stream of particles (photons)",
              "zh": ""
            },
            {
              "en": "A longitudinal wave",
              "zh": ""
            },
            {
              "en": "A mechanical wave",
              "zh": ""
            },
            {
              "en": "A continuous wave only",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "If the frequency of incident light is below the threshold frequency of a metal:",
            "zh": ""
          },
          "options": [
            {
              "en": "The work function decreases",
              "zh": ""
            },
            {
              "en": "More electrons are emitted",
              "zh": ""
            },
            {
              "en": "Electrons are emitted with higher kinetic energy",
              "zh": ""
            },
            {
              "en": "No photoelectrons are emitted regardless of intensity",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Increasing the intensity (brightness) of light above the threshold frequency increases:",
            "zh": ""
          },
          "options": [
            {
              "en": "The maximum kinetic energy of emitted electrons",
              "zh": ""
            },
            {
              "en": "The number of photoelectrons emitted per second",
              "zh": ""
            },
            {
              "en": "The work function of the metal",
              "zh": ""
            },
            {
              "en": "The threshold frequency",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The stopping potential in a photoelectric experiment measures:",
            "zh": ""
          },
          "options": [
            {
              "en": "The maximum kinetic energy of the emitted electrons",
              "zh": ""
            },
            {
              "en": "The frequency of the incident light",
              "zh": ""
            },
            {
              "en": "The intensity of the incident light",
              "zh": ""
            },
            {
              "en": "The work function of the metal",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "If the wavelength of incident light is halved (frequency doubled) for a given metal above threshold the maximum KE of photoelectrons:",
            "zh": ""
          },
          "options": [
            {
              "en": "Stays the same",
              "zh": ""
            },
            {
              "en": "Becomes equal to the work function",
              "zh": ""
            },
            {
              "en": "Decreases to zero",
              "zh": ""
            },
            {
              "en": "Increases",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The threshold frequency f0 of a metal relates to the work function \\(\\phi\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\phi = h/f_{0}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\phi = mv\\)",
              "zh": ""
            },
            {
              "en": "\\(\\phi = \\frac{1}{2}mv^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\phi = hf_{0}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "In the photoelectric effect, electrons are emitted from a metal surface:",
            "zh": ""
          },
          "options": [
            {
              "en": "Only after a measurable time delay from illumination",
              "zh": ""
            },
            {
              "en": "Only when the light intensity exceeds a certain value regardless of frequency",
              "zh": ""
            },
            {
              "en": "At a rate independent of the light intensity",
              "zh": ""
            },
            {
              "en": "Immediately when the incident light frequency exceeds the threshold frequency",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "In the photoelectric equation \\(KE_{\\text{max}} = hf - \\phi\\), the term \\(hf\\) represents:",
            "zh": ""
          },
          "options": [
            {
              "en": "Work function of the metal",
              "zh": ""
            },
            {
              "en": "Stopping potential",
              "zh": ""
            },
            {
              "en": "Kinetic energy of an emitted electron",
              "zh": ""
            },
            {
              "en": "Energy of a single incident photon",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A brighter light source of the same frequency produces:",
            "zh": ""
          },
          "options": [
            {
              "en": "More photoelectrons with the same maximum KE",
              "zh": ""
            },
            {
              "en": "Photoelectrons with higher KE",
              "zh": ""
            },
            {
              "en": "No change in photoelectric current",
              "zh": ""
            },
            {
              "en": "Fewer photoelectrons with higher KE",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The photoelectric effect demonstrates that energy in light is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Quantized (packets of energy hf)",
              "zh": ""
            },
            {
              "en": "Purely kinetic",
              "zh": ""
            },
            {
              "en": "Continuous",
              "zh": ""
            },
            {
              "en": "Electric in nature",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A photon has momentum given by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(p = h/\\lambda\\)",
              "zh": ""
            },
            {
              "en": "\\(p = hf\\)",
              "zh": ""
            },
            {
              "en": "\\(p = mc^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(p = mv\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "In the photoelectric equation \\(KE_{\\text{max}} = hf - \\phi\\), if the incident frequency \\(f\\) equals the threshold frequency \\(f_0\\), then \\(KE_{\\text{max}}\\) equals:",
            "zh": ""
          },
          "options": [
            {
              "en": "h",
              "zh": ""
            },
            {
              "en": "\\(\\phi\\)",
              "zh": ""
            },
            {
              "en": "Zero",
              "zh": ""
            },
            {
              "en": "hf",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The energy \\(E\\) of a photon is related to its frequency \\(f\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\(E = hf\\)\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{f}{h}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\(E = hf\\)^2\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{h}{f}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The energy \\(E\\) of a photon of wavelength \\(\\lambda\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(E = \\frac{\\lambda}{hc}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{hc}{\\lambda}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = hc\\lambda\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{h\\lambda}{c}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2A-1"
        },
        {
          "title": "",
          "q": {
            "en": "In the photoelectric effect, the maximum kinetic energy of the emitted electrons is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(KE_{\\max} = hf + \\phi\\)",
              "zh": ""
            },
            {
              "en": "\\(KE_{\\max} = \\phi - hf\\)",
              "zh": ""
            },
            {
              "en": "\\(KE_{\\max} = hf - \\phi\\)",
              "zh": ""
            },
            {
              "en": "\\(KE_{\\max} = hf\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2A-1"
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
            "en": "According to Bohr's model electrons can only occupy:",
            "zh": ""
          },
          "options": [
            {
              "en": "Any orbit at any radius",
              "zh": ""
            },
            {
              "en": "Certain allowed orbits (quantized energy levels)",
              "zh": ""
            },
            {
              "en": "The lowest possible orbit always",
              "zh": ""
            },
            {
              "en": "Random positions around the nucleus",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "In Bohr's model a photon is emitted when an electron:",
            "zh": ""
          },
          "options": [
            {
              "en": "Moves from a higher to a lower energy level",
              "zh": ""
            },
            {
              "en": "Moves to a higher energy level",
              "zh": ""
            },
            {
              "en": "Remains in the same orbit",
              "zh": ""
            },
            {
              "en": "Leaves the atom completely",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Line emission spectra provide evidence that:",
            "zh": ""
          },
          "options": [
            {
              "en": "Electrons in atoms occupy discrete quantized energy levels",
              "zh": ""
            },
            {
              "en": "Light is a longitudinal wave",
              "zh": ""
            },
            {
              "en": "Atoms have no internal structure",
              "zh": ""
            },
            {
              "en": "Electrons orbit continuously without changing energy",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The ionization energy of a hydrogen atom in its ground state is approximately:",
            "zh": ""
          },
          "options": [
            {
              "en": "1.5 eV",
              "zh": ""
            },
            {
              "en": "10.2 eV",
              "zh": ""
            },
            {
              "en": "13.6 eV",
              "zh": ""
            },
            {
              "en": "0 eV",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "As the principal quantum number n increases the energy levels in hydrogen:",
            "zh": ""
          },
          "options": [
            {
              "en": "Become closer together",
              "zh": ""
            },
            {
              "en": "Become farther apart",
              "zh": ""
            },
            {
              "en": "Stay equally spaced",
              "zh": ""
            },
            {
              "en": "Disappear",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "A continuous spectrum is produced by:",
            "zh": ""
          },
          "options": [
            {
              "en": "A hot low-density gas",
              "zh": ""
            },
            {
              "en": "A hot dense solid or liquid",
              "zh": ""
            },
            {
              "en": "A cool low-density gas",
              "zh": ""
            },
            {
              "en": "A single isolated atom",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Rutherford's model of the atom could NOT explain:",
            "zh": ""
          },
          "options": [
            {
              "en": "The existence of the nucleus",
              "zh": ""
            },
            {
              "en": "The positive charge of the nucleus",
              "zh": ""
            },
            {
              "en": "The discrete line spectra of atoms",
              "zh": ""
            },
            {
              "en": "Alpha particle deflection",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "In Bohr's model the ground state refers to:",
            "zh": ""
          },
          "options": [
            {
              "en": "The ionized state",
              "zh": ""
            },
            {
              "en": "The highest energy level",
              "zh": ""
            },
            {
              "en": "The lowest energy level (\\(n = 1\\))",
              "zh": ""
            },
            {
              "en": "An excited state",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "An absorption spectrum appears as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Dark lines on a continuous background",
              "zh": ""
            },
            {
              "en": "Bright lines on a dark background",
              "zh": ""
            },
            {
              "en": "A uniform band of colours",
              "zh": ""
            },
            {
              "en": "A series of bright patches",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which source produces a line emission spectrum?",
            "zh": ""
          },
          "options": [
            {
              "en": "A hot solid filament",
              "zh": ""
            },
            {
              "en": "The Sun's photosphere",
              "zh": ""
            },
            {
              "en": "A hot low-pressure gas discharge tube",
              "zh": ""
            },
            {
              "en": "Molten iron",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The energy of an emitted photon when an electron transitions from level a to level b is given by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(E_b - E_a\\)",
              "zh": ""
            },
            {
              "en": "\\(E_a + E_b\\)",
              "zh": ""
            },
            {
              "en": "\\(E_a - E_b\\)",
              "zh": ""
            },
            {
              "en": "\\(h/E_a\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "In Bohr's model of the hydrogen atom, when an electron moves from n = 3 to n = 2, the atom:",
            "zh": ""
          },
          "options": [
            {
              "en": "Absorbs a photon",
              "zh": ""
            },
            {
              "en": "Emits a photon",
              "zh": ""
            },
            {
              "en": "Neither absorbs nor emits energy",
              "zh": ""
            },
            {
              "en": "Becomes ionized",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "According to Bohr's model, the allowed electron orbits are those with quantized:",
            "zh": ""
          },
          "options": [
            {
              "en": "Mass",
              "zh": ""
            },
            {
              "en": "Speed",
              "zh": ""
            },
            {
              "en": "Angular momentum",
              "zh": ""
            },
            {
              "en": "Electric charge",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Ionization differs from excitation because the electron:",
            "zh": ""
          },
          "options": [
            {
              "en": "Becomes completely free from the atom",
              "zh": ""
            },
            {
              "en": "Emits a photon",
              "zh": ""
            },
            {
              "en": "Remains in the ground state",
              "zh": ""
            },
            {
              "en": "Moves only to n=2",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2B-1"
        },
        {
          "title": "",
          "q": {
            "en": "As the principal quantum number \\(n\\) of the electron in a hydrogen atom increases, the spacing between adjacent energy levels:",
            "zh": ""
          },
          "options": [
            {
              "en": "stays constant",
              "zh": ""
            },
            {
              "en": "becomes positive",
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
          "answer": 2,
          "topic": "E2B-1"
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
            "en": "The de Broglie wavelength \\(\\lambda\\) of a particle is inversely proportional to its:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\lambda \\propto q\\)",
              "zh": ""
            },
            {
              "en": "\\(\\lambda \\propto \\frac{1}{p}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\lambda \\propto a\\)",
              "zh": ""
            },
            {
              "en": "\\(\\lambda \\propto \\frac{1}{E_{k}}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which phenomenon provides evidence for the wave nature of electrons?",
            "zh": ""
          },
          "options": [
            {
              "en": "Photoelectric effect",
              "zh": ""
            },
            {
              "en": "Field emission",
              "zh": ""
            },
            {
              "en": "Electron diffraction",
              "zh": ""
            },
            {
              "en": "Compton scattering",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Scanning tunneling microscopes (STM) operate based on:",
            "zh": ""
          },
          "options": [
            {
              "en": "Total internal reflection",
              "zh": ""
            },
            {
              "en": "Photoelectric emission",
              "zh": ""
            },
            {
              "en": "Electrons tunneling through a vacuum gap",
              "zh": ""
            },
            {
              "en": "Alpha particle scattering",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "One nanometer (1 nm) equals:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(10^{-3}\\) m",
              "zh": ""
            },
            {
              "en": "\\(10^{-9}\\) m",
              "zh": ""
            },
            {
              "en": "\\(10^{-12}\\) m",
              "zh": ""
            },
            {
              "en": "\\(10^{-6}\\) m",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "A nanoparticle is typically defined as a particle with dimensions in the range of:",
            "zh": ""
          },
          "options": [
            {
              "en": "100 nm to 1 micron",
              "zh": ""
            },
            {
              "en": "1 mm to 1 cm",
              "zh": ""
            },
            {
              "en": "1 micron to 1 mm",
              "zh": ""
            },
            {
              "en": "1 nm to 100 nm",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Nanotubes are cylindrical nanostructures made of:",
            "zh": ""
          },
          "options": [
            {
              "en": "Silicon atoms",
              "zh": ""
            },
            {
              "en": "Gold atoms",
              "zh": ""
            },
            {
              "en": "Carbon atoms",
              "zh": ""
            },
            {
              "en": "Oxygen atoms",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Carbon nanotubes have potential applications in:",
            "zh": ""
          },
          "options": [
            {
              "en": "Strong lightweight materials electronics and drug delivery",
              "zh": ""
            },
            {
              "en": "Generating electricity from heat",
              "zh": ""
            },
            {
              "en": "Cooking food only",
              "zh": ""
            },
            {
              "en": "Producing nuclear energy",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Quantum dots are semiconductor nanoparticles that:",
            "zh": ""
          },
          "options": [
            {
              "en": "Always emit the same colour regardless of size",
              "zh": ""
            },
            {
              "en": "Are used for structural support only",
              "zh": ""
            },
            {
              "en": "Emit different colours depending on their size (quantum confinement)",
              "zh": ""
            },
            {
              "en": "Only absorb light",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Atomic Force Microscopy (AFM) uses:",
            "zh": ""
          },
          "options": [
            {
              "en": "A very fine probe tip to feel the surface of a sample (like a record player needle)",
              "zh": ""
            },
            {
              "en": "X-rays",
              "zh": ""
            },
            {
              "en": "Sound waves",
              "zh": ""
            },
            {
              "en": "Electron beams",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Nanoparticles of titanium dioxide are used in sunscreens because they:",
            "zh": ""
          },
          "options": [
            {
              "en": "Reflect visible light only",
              "zh": ""
            },
            {
              "en": "Absorb infrared radiation",
              "zh": ""
            },
            {
              "en": "Absorb and scatter UV radiation without appearing white on the skin",
              "zh": ""
            },
            {
              "en": "Emit visible light",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The de Broglie wavelength \\(\\lambda\\) of a particle of momentum \\(p\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\lambda = hp\\)",
              "zh": ""
            },
            {
              "en": "\\(\\lambda = \\frac{p}{h}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\lambda = \\frac{h}{p^2}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\lambda = \\frac{h}{p}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "As the wavelength of an electron increases, its momentum:",
            "zh": ""
          },
          "options": [
            {
              "en": "doubles",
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
              "en": "stays the same",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The Rayleigh criterion: the minimum resolvable angle \\(\\theta\\) of a circular aperture of diameter \\(d\\) for wavelength \\(\\lambda\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\theta = \\frac{\\lambda}{1.22d}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\theta = \\frac{0.61\\lambda}{d}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\theta = \\frac{1.22\\lambda}{d}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\theta = \\frac{1.22d}{\\lambda}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The de Broglie wavelength of an electron accelerated through a potential difference \\(V\\) is proportional to:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{1}{V^2}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{\\sqrt{V}}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{1}{V}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\sqrt{V}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E2C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The kinetic energy of an electron of momentum \\(p\\) and mass \\(m_e\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(KE = \\frac{p^2}{m_e}\\)",
              "zh": ""
            },
            {
              "en": "\\(KE = \\frac{2m_e}{p^2}\\)",
              "zh": ""
            },
            {
              "en": "\\(KE = \\frac{p}{2m_e}\\)",
              "zh": ""
            },
            {
              "en": "\\(KE = \\frac{p^2}{2m_e}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E2C-1"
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
            "en": "Kepler's first law states that planets move in:",
            "zh": ""
          },
          "options": [
            {
              "en": "Elliptical orbits with the Sun at one focus",
              "zh": ""
            },
            {
              "en": "Straight lines",
              "zh": ""
            },
            {
              "en": "Parabolic paths",
              "zh": ""
            },
            {
              "en": "Perfect circles with the Sun at the center",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Kepler's third law: the orbital period \\(T\\) and the semi-major axis \\(a\\) are related by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(T^{2} \\propto a\\)",
              "zh": ""
            },
            {
              "en": "\\(T^{2} \\propto a^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(T^{2} \\propto a^{3}\\)",
              "zh": ""
            },
            {
              "en": "\\(T^{2} \\propto v\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "What provides the centripetal force keeping a satellite in orbit around Earth?",
            "zh": ""
          },
          "options": [
            {
              "en": "Atmospheric drag",
              "zh": ""
            },
            {
              "en": "Earth's magnetic field",
              "zh": ""
            },
            {
              "en": "Satellite thrusters",
              "zh": ""
            },
            {
              "en": "Earth's gravitational pull",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Geostationary satellites remain fixed above a point on Earth's:",
            "zh": ""
          },
          "options": [
            {
              "en": "North or South Pole",
              "zh": ""
            },
            {
              "en": "Prime Meridian",
              "zh": ""
            },
            {
              "en": "Tropic of Cancer",
              "zh": ""
            },
            {
              "en": "Equator",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Why do astronauts on the ISS feel weightless?",
            "zh": ""
          },
          "options": [
            {
              "en": "The ISS rotates to cancel gravity",
              "zh": ""
            },
            {
              "en": "There is no gravity in space",
              "zh": ""
            },
            {
              "en": "They are beyond Earth's gravity",
              "zh": ""
            },
            {
              "en": "They and the ISS are both in free fall together",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Newton's law of universal gravitation: the force \\(F\\) depends on the distance \\(r\\) as:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(F \\propto \\frac{1}{r}\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto \\frac{1}{r^{3}}\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto \\frac{1}{r^{2}}\\)",
              "zh": ""
            },
            {
              "en": "\\(F \\propto r\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The gravitational field strength at a point is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Energy per unit mass",
              "zh": ""
            },
            {
              "en": "Force per unit mass on a small test mass",
              "zh": ""
            },
            {
              "en": "Force per unit charge",
              "zh": ""
            },
            {
              "en": "Mass per unit volume",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Geostationary satellites have an orbital period of:",
            "zh": ""
          },
          "options": [
            {
              "en": "24 hours",
              "zh": ""
            },
            {
              "en": "1 hour",
              "zh": ""
            },
            {
              "en": "12 hours",
              "zh": ""
            },
            {
              "en": "365 days",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Heliocentric model of the solar system places:",
            "zh": ""
          },
          "options": [
            {
              "en": "Earth at the center",
              "zh": ""
            },
            {
              "en": "The Moon at the center",
              "zh": ""
            },
            {
              "en": "The Sun at the center",
              "zh": ""
            },
            {
              "en": "Jupiter at the center",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Geocentric model of the universe places:",
            "zh": ""
          },
          "options": [
            {
              "en": "The Sun at the center",
              "zh": ""
            },
            {
              "en": "The Milky Way at the center",
              "zh": ""
            },
            {
              "en": "The Moon at the center",
              "zh": ""
            },
            {
              "en": "Earth at the center",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Galileo's telescopic observations provided evidence supporting:",
            "zh": ""
          },
          "options": [
            {
              "en": "The geocentric model",
              "zh": ""
            },
            {
              "en": "The heliocentric model",
              "zh": ""
            },
            {
              "en": "The flat Earth theory",
              "zh": ""
            },
            {
              "en": "Newton's laws of motion",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The orbital period of a satellite depends on:",
            "zh": ""
          },
          "options": [
            {
              "en": "Satellite mass only",
              "zh": ""
            },
            {
              "en": "Central body mass only",
              "zh": ""
            },
            {
              "en": "Central body mass and orbital radius",
              "zh": ""
            },
            {
              "en": "Satellite radius",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A satellite in a low Earth orbit travels:",
            "zh": ""
          },
          "options": [
            {
              "en": "Slower than a geostationary satellite",
              "zh": ""
            },
            {
              "en": "At the same speed as a geostationary satellite",
              "zh": ""
            },
            {
              "en": "Faster than a geostationary satellite",
              "zh": ""
            },
            {
              "en": "At the same speed as a car",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The gravitational field strength \\(g\\) at a distance \\(r\\) from the centre of a planet of mass \\(M\\) varies as:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(g \\propto \\frac{1}{r^2}\\)",
              "zh": ""
            },
            {
              "en": "\\(g \\propto \\frac{1}{r}\\)",
              "zh": ""
            },
            {
              "en": "\\(g \\propto r^2\\)",
              "zh": ""
            },
            {
              "en": "\\(g \\propto r\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The orbital speed \\(v\\) of a satellite in a circular orbit of radius \\(r\\) around a mass \\(M\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(v = \\frac{\\sqrt{GM}}{r}\\)",
              "zh": ""
            },
            {
              "en": "\\(v = \\frac{GM}{r}\\)",
              "zh": ""
            },
            {
              "en": "\\(v = \\sqrt{\\frac{GM}{r}}\\)",
              "zh": ""
            },
            {
              "en": "\\(v = \\sqrt{GMr}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1A-1"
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
            "en": "Stellar parallax is used to measure:",
            "zh": ""
          },
          "options": [
            {
              "en": "Distance to nearby stars",
              "zh": ""
            },
            {
              "en": "Luminosity of a star",
              "zh": ""
            },
            {
              "en": "Surface temperature of a star",
              "zh": ""
            },
            {
              "en": "Chemical composition of a star",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The unit parsec (pc) is a unit of:",
            "zh": ""
          },
          "options": [
            {
              "en": "Distance",
              "zh": ""
            },
            {
              "en": "Time",
              "zh": ""
            },
            {
              "en": "Mass",
              "zh": ""
            },
            {
              "en": "Brightness",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The absolute magnitude of a star is its apparent magnitude if placed at:",
            "zh": ""
          },
          "options": [
            {
              "en": "10 parsecs",
              "zh": ""
            },
            {
              "en": "1 AU",
              "zh": ""
            },
            {
              "en": "1 light-year",
              "zh": ""
            },
            {
              "en": "100 parsecs",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The apparent magnitude scale is such that a difference of 5 magnitudes corresponds to a brightness ratio of:",
            "zh": ""
          },
          "options": [
            {
              "en": "5",
              "zh": ""
            },
            {
              "en": "10",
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
          "answer": 2,
          "topic": "E1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "A Hertzsprung-Russell (H-R) diagram plots:",
            "zh": ""
          },
          "options": [
            {
              "en": "Luminosity vs. surface temperature of stars",
              "zh": ""
            },
            {
              "en": "Distance vs. brightness of stars",
              "zh": ""
            },
            {
              "en": "Mass vs. age of stars",
              "zh": ""
            },
            {
              "en": "Radius vs. gravitational field strength of stars",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The spectral class sequence from hottest to coolest is:",
            "zh": ""
          },
          "options": [
            {
              "en": "O B A F G K M",
              "zh": ""
            },
            {
              "en": "G K M F A B O",
              "zh": ""
            },
            {
              "en": "A B C D E F G",
              "zh": ""
            },
            {
              "en": "M K G F A B O",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "A light-year is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "The brightness of the Sun",
              "zh": ""
            },
            {
              "en": "The time light takes to reach Earth from the Sun",
              "zh": ""
            },
            {
              "en": "The orbital period of Earth",
              "zh": ""
            },
            {
              "en": "The distance light travels in one Earth year",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Astronomical Unit (AU) is defined as the average distance between:",
            "zh": ""
          },
          "options": [
            {
              "en": "Earth and the Moon",
              "zh": ""
            },
            {
              "en": "The Sun and the nearest star",
              "zh": ""
            },
            {
              "en": "Earth and the Sun",
              "zh": ""
            },
            {
              "en": "The Milky Way and Andromeda",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The colour of a star indicates its:",
            "zh": ""
          },
          "options": [
            {
              "en": "Mass",
              "zh": ""
            },
            {
              "en": "Surface temperature",
              "zh": ""
            },
            {
              "en": "Distance",
              "zh": ""
            },
            {
              "en": "Age",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Main sequence stars generate energy by:",
            "zh": ""
          },
          "options": [
            {
              "en": "Nuclear fission",
              "zh": ""
            },
            {
              "en": "Nuclear fusion of hydrogen into helium",
              "zh": ""
            },
            {
              "en": "Chemical burning",
              "zh": ""
            },
            {
              "en": "Gravitational contraction",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Cosmic Microwave Background radiation is evidence for:",
            "zh": ""
          },
          "options": [
            {
              "en": "The existence of dark matter",
              "zh": ""
            },
            {
              "en": "Nuclear fusion in stars",
              "zh": ""
            },
            {
              "en": "The Big Bang theory",
              "zh": ""
            },
            {
              "en": "The formation of black holes",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Parallax measurements use the apparent shift of a nearby star against background stars as Earth:",
            "zh": ""
          },
          "options": [
            {
              "en": "Rotates on its axis",
              "zh": ""
            },
            {
              "en": "Precesses on its axis",
              "zh": ""
            },
            {
              "en": "Moves through the galaxy",
              "zh": ""
            },
            {
              "en": "Orbits the Sun",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "On the H-R diagram most stars (including the Sun) lie along the:",
            "zh": ""
          },
          "options": [
            {
              "en": "Main sequence",
              "zh": ""
            },
            {
              "en": "Red giant region",
              "zh": ""
            },
            {
              "en": "Supergiant region",
              "zh": ""
            },
            {
              "en": "White dwarf region",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The Universe contains billions of galaxies each containing:",
            "zh": ""
          },
          "options": [
            {
              "en": "Only one star",
              "zh": ""
            },
            {
              "en": "Only dust",
              "zh": ""
            },
            {
              "en": "Only planets",
              "zh": ""
            },
            {
              "en": "Billions of stars",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Wien's displacement law: the peak wavelength \\(\\lambda_{\\max}\\) of a blackbody is related to its temperature \\(T\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\lambda_{\\max} \\propto T^2\\)",
              "zh": ""
            },
            {
              "en": "\\(\\lambda_{\\max} \\propto \\frac{1}{T}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\lambda_{\\max} \\propto T\\)",
              "zh": ""
            },
            {
              "en": "\\(\\lambda_{\\max} \\propto \\frac{1}{T^2}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1B-1"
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
            "en": "The Doppler effect describes the change in observed frequency due to:",
            "zh": ""
          },
          "options": [
            {
              "en": "The temperature of the source",
              "zh": ""
            },
            {
              "en": "Relative motion between source and observer",
              "zh": ""
            },
            {
              "en": "The brightness of the source",
              "zh": ""
            },
            {
              "en": "The size of the source",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "What does the redshift observed from distant galaxies indicate?",
            "zh": ""
          },
          "options": [
            {
              "en": "Galaxies are cooling down",
              "zh": ""
            },
            {
              "en": "Galaxies are moving toward us",
              "zh": ""
            },
            {
              "en": "Galaxies are moving away from us",
              "zh": ""
            },
            {
              "en": "Galaxies are shrinking",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Hubble's law: the recession speed \\(v\\) of a galaxy is proportional to its:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(v \\propto d\\)",
              "zh": ""
            },
            {
              "en": "\\(v \\propto L\\)",
              "zh": ""
            },
            {
              "en": "\\(v \\propto m\\)",
              "zh": ""
            },
            {
              "en": "\\(v \\propto R\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "If a galaxy is moving toward Earth the observed spectrum would be:",
            "zh": ""
          },
          "options": [
            {
              "en": "Blueshifted",
              "zh": ""
            },
            {
              "en": "Redshifted",
              "zh": ""
            },
            {
              "en": "No shift observed",
              "zh": ""
            },
            {
              "en": "Invisible",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The expansion of the universe was first evidenced by:",
            "zh": ""
          },
          "options": [
            {
              "en": "Measuring the redshift of distant galaxies",
              "zh": ""
            },
            {
              "en": "Observing black holes",
              "zh": ""
            },
            {
              "en": "Counting the number of planets",
              "zh": ""
            },
            {
              "en": "Studying the Moon's orbit",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Blueshift occurs when a light source moves:",
            "zh": ""
          },
          "options": [
            {
              "en": "Perpendicular to the observer",
              "zh": ""
            },
            {
              "en": "In a circular path around the observer",
              "zh": ""
            },
            {
              "en": "Away from the observer",
              "zh": ""
            },
            {
              "en": "Toward the observer",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The Big Bang theory describes the universe as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Static and unchanging",
              "zh": ""
            },
            {
              "en": "Expanding from an initially hot dense state",
              "zh": ""
            },
            {
              "en": "Cyclically expanding and contracting",
              "zh": ""
            },
            {
              "en": "Being pulled by a central black hole",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The redshift of a galaxy is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Frequency minus wavelength",
              "zh": ""
            },
            {
              "en": "Wavelength times speed of light",
              "zh": ""
            },
            {
              "en": "Change in wavelength divided by original wavelength",
              "zh": ""
            },
            {
              "en": "Original wavelength divided by change in wavelength",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "In astronomy the Doppler effect is used to measure:",
            "zh": ""
          },
          "options": [
            {
              "en": "Luminosity only",
              "zh": ""
            },
            {
              "en": "Star temperature only",
              "zh": ""
            },
            {
              "en": "Absolute magnitude",
              "zh": ""
            },
            {
              "en": "Radial velocity of celestial objects",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Binary star systems can be detected using:",
            "zh": ""
          },
          "options": [
            {
              "en": "Changes in brightness only",
              "zh": ""
            },
            {
              "en": "Periodic Doppler shifts in spectral lines",
              "zh": ""
            },
            {
              "en": "Stellar parallax only",
              "zh": ""
            },
            {
              "en": "Colour changes only",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The recession of distant galaxies implies that the universe is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Static",
              "zh": ""
            },
            {
              "en": "Contracting",
              "zh": ""
            },
            {
              "en": "Expanding",
              "zh": ""
            },
            {
              "en": "Oscillating",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Dark energy is hypothesized to explain:",
            "zh": ""
          },
          "options": [
            {
              "en": "The existence of dark matter",
              "zh": ""
            },
            {
              "en": "The slowing down of universal expansion",
              "zh": ""
            },
            {
              "en": "The formation of black holes",
              "zh": ""
            },
            {
              "en": "The accelerating expansion of the universe",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Galaxy rotation curves that don't match the visible mass distribution provide evidence for:",
            "zh": ""
          },
          "options": [
            {
              "en": "Dark energy",
              "zh": ""
            },
            {
              "en": "Neutron stars",
              "zh": ""
            },
            {
              "en": "Dark matter",
              "zh": ""
            },
            {
              "en": "Black holes",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The cosmic microwave background radiation has a temperature of approximately:",
            "zh": ""
          },
          "options": [
            {
              "en": "0 K",
              "zh": ""
            },
            {
              "en": "2.7 K",
              "zh": ""
            },
            {
              "en": "300 K",
              "zh": ""
            },
            {
              "en": "5000 K",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E1C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Hubble's law: the distance \\(d\\) to a galaxy receding at velocity \\(v\\) is given by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(d = \\frac{H_0}{v}\\)",
              "zh": ""
            },
            {
              "en": "\\(d = \\frac{v}{H_0^2}\\)",
              "zh": ""
            },
            {
              "en": "\\(d = vH_0\\)",
              "zh": ""
            },
            {
              "en": "\\(d = \\frac{v}{H_0}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E1C-1"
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
            "en": "The SI unit of luminous flux is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Lumen (lm)",
              "zh": ""
            },
            {
              "en": "Candela (cd)",
              "zh": ""
            },
            {
              "en": "Lux (lx)",
              "zh": ""
            },
            {
              "en": "Watt (W)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The unit of illuminance is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\text{ lm W}^{-1}\\)",
              "zh": ""
            },
            {
              "en": "Joule (J)",
              "zh": ""
            },
            {
              "en": "\\(\\text{ W m}^{-2}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\text{ lm m}^{-2}\\) (lux)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The illuminance \\(E\\) from a point source is related to the distance \\(d\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(E \\propto d\\)",
              "zh": ""
            },
            {
              "en": "\\(E \\propto d^{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(E \\not\\propto d\\)",
              "zh": ""
            },
            {
              "en": "\\(E \\propto \\frac{1}{d^{2}}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Light output that is visible to the human eye is measured in:",
            "zh": ""
          },
          "options": [
            {
              "en": "Watts",
              "zh": ""
            },
            {
              "en": "Lux",
              "zh": ""
            },
            {
              "en": "Lumens",
              "zh": ""
            },
            {
              "en": "Amperes",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Candela (cd) is the SI base unit of:",
            "zh": ""
          },
          "options": [
            {
              "en": "Illuminance",
              "zh": ""
            },
            {
              "en": "Luminous intensity",
              "zh": ""
            },
            {
              "en": "Luminous flux",
              "zh": ""
            },
            {
              "en": "Luminous efficacy",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "An induction cooker heats a pan by:",
            "zh": ""
          },
          "options": [
            {
              "en": "Direct heat conduction from a hot plate",
              "zh": ""
            },
            {
              "en": "Microwaves absorbed by the pan",
              "zh": ""
            },
            {
              "en": "Eddy currents induced in the ferromagnetic pan base",
              "zh": ""
            },
            {
              "en": "Infrared radiation from a heating element",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The final energy efficiency of an appliance is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Input power divided by output power",
              "zh": ""
            },
            {
              "en": "Operating cost divided by time",
              "zh": ""
            },
            {
              "en": "Useful output energy divided by input energy",
              "zh": ""
            },
            {
              "en": "Total energy consumed",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "When the distance from a point light source doubles the illuminance becomes:",
            "zh": ""
          },
          "options": [
            {
              "en": "One quarter",
              "zh": ""
            },
            {
              "en": "Half",
              "zh": ""
            },
            {
              "en": "One eighth",
              "zh": ""
            },
            {
              "en": "Double",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A halogen lamp is a type of incandescent lamp that:",
            "zh": ""
          },
          "options": [
            {
              "en": "Uses no filament",
              "zh": ""
            },
            {
              "en": "Uses LEDs",
              "zh": ""
            },
            {
              "en": "Contains halogen gas to recycle evaporated tungsten back onto the filament",
              "zh": ""
            },
            {
              "en": "Operates without electricity",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The tungsten filament in a bulb operates at a high temperature because:",
            "zh": ""
          },
          "options": [
            {
              "en": "Tungsten has a low melting point",
              "zh": ""
            },
            {
              "en": "Tungsten has a very high melting point (about 3422°C)",
              "zh": ""
            },
            {
              "en": "It is a poor conductor",
              "zh": ""
            },
            {
              "en": "It has a low resistance",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The illuminance \\(E\\) on a surface is the luminous flux \\(\\Phi\\) per unit area \\(A\\):",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(E = \\frac{\\Phi}{A}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{A}{\\Phi}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\Phi A\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{\\Phi}{A^2}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The illuminance from a point source emitting total luminous flux \\(\\Phi\\) at distance \\(r\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(E = \\frac{\\Phi}{4\\pi r}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{\\Phi}{4\\pi r^2}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{\\Phi}{4\\pi r^3}\\)",
              "zh": ""
            },
            {
              "en": "\\(E = \\frac{4\\pi r^2}{\\Phi}\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The luminous efficacy \\(\\eta\\) of a lamp is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\eta = \\frac{\\Phi}{P^2}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\eta = \\Phi P\\)",
              "zh": ""
            },
            {
              "en": "\\(\\eta = \\frac{\\Phi}{P}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\eta = \\frac{P}{\\Phi}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A lamp with a higher luminous efficacy:",
            "zh": ""
          },
          "options": [
            {
              "en": "produces less light for the same power",
              "zh": ""
            },
            {
              "en": "is always dimmer",
              "zh": ""
            },
            {
              "en": "produces more luminous flux per watt of power",
              "zh": ""
            },
            {
              "en": "uses more power for the same light",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The efficiency of an appliance is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{\\text{total input power}}{\\text{useful output power}} \\times 100\\%\\)",
              "zh": ""
            },
            {
              "en": "\\(\\text{useful output power} + \\text{input power}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{\\text{useful output power}}{\\text{total input power}} \\times 100\\%\\)",
              "zh": ""
            },
            {
              "en": "\\(\\text{useful output power} - \\text{input power}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3A-1"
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
            "en": "The rate of heat conduction \\(\\frac{Q}{t}\\) through a slab is inversely proportional to its:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{Q}{t} \\propto A\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{Q}{t} \\propto \\frac{1}{d}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{Q}{t} \\propto k\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{Q}{t} \\propto \\Delta T\\)",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "A material with a high thermal U-value is a:",
            "zh": ""
          },
          "options": [
            {
              "en": "Good insulator",
              "zh": ""
            },
            {
              "en": "Good conductor of heat",
              "zh": ""
            },
            {
              "en": "Perfect vacuum",
              "zh": ""
            },
            {
              "en": "Strong structural material",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which of the following reduces the OTTV of a building?",
            "zh": ""
          },
          "options": [
            {
              "en": "Larger windows on west-facing walls",
              "zh": ""
            },
            {
              "en": "Applying solar control films on windows",
              "zh": ""
            },
            {
              "en": "Decreasing wall insulation",
              "zh": ""
            },
            {
              "en": "Using darker external wall colours",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "A hybrid vehicle uses both:",
            "zh": ""
          },
          "options": [
            {
              "en": "Diesel and petrol engines",
              "zh": ""
            },
            {
              "en": "A conventional engine and an electric motor",
              "zh": ""
            },
            {
              "en": "Battery and hydrogen fuel cell",
              "zh": ""
            },
            {
              "en": "Solar and wind power",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Heat pumps can transfer heat from a cooler place to a warmer place by:",
            "zh": ""
          },
          "options": [
            {
              "en": "Violating the second law of thermodynamics",
              "zh": ""
            },
            {
              "en": "Using gravity only",
              "zh": ""
            },
            {
              "en": "Using mechanical work to drive the heat transfer",
              "zh": ""
            },
            {
              "en": "Operating without any energy input",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The Energy Efficiency Labelling Scheme (EELS) in Hong Kong classifies appliances into:",
            "zh": ""
          },
          "options": [
            {
              "en": "3 grades",
              "zh": ""
            },
            {
              "en": "20 grades",
              "zh": ""
            },
            {
              "en": "5 grades",
              "zh": ""
            },
            {
              "en": "10 grades",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "On an energy label Grade 1 indicates:",
            "zh": ""
          },
          "options": [
            {
              "en": "The least efficient appliance",
              "zh": ""
            },
            {
              "en": "Average efficiency",
              "zh": ""
            },
            {
              "en": "No efficiency information given",
              "zh": ""
            },
            {
              "en": "The most efficient appliance",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Conduction in building materials follows \\(Q/t = kA(T_{\\text{hot}} - T_{\\text{cold}})/d\\). What does d represent?",
            "zh": ""
          },
          "options": [
            {
              "en": "The thermal conductivity",
              "zh": ""
            },
            {
              "en": "The density of the material",
              "zh": ""
            },
            {
              "en": "The thickness of the material",
              "zh": ""
            },
            {
              "en": "The temperature difference",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Thermal insulation materials have:",
            "zh": ""
          },
          "options": [
            {
              "en": "Low U-values",
              "zh": ""
            },
            {
              "en": "High U-values",
              "zh": ""
            },
            {
              "en": "Zero mass",
              "zh": ""
            },
            {
              "en": "High density",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The R-value is a measure of thermal resistance; a higher R-value means:",
            "zh": ""
          },
          "options": [
            {
              "en": "Better heat conduction",
              "zh": ""
            },
            {
              "en": "The material is denser",
              "zh": ""
            },
            {
              "en": "The material is thinner",
              "zh": ""
            },
            {
              "en": "Better thermal insulation",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Regenerative braking in electric and hybrid vehicles recovers energy that would otherwise be lost as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Light",
              "zh": ""
            },
            {
              "en": "Heat during braking",
              "zh": ""
            },
            {
              "en": "Sound",
              "zh": ""
            },
            {
              "en": "Vibration",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Good building orientation for passive solar design in Hong Kong involves:",
            "zh": ""
          },
          "options": [
            {
              "en": "Black-painted walls",
              "zh": ""
            },
            {
              "en": "Large west-facing windows for afternoon sun",
              "zh": ""
            },
            {
              "en": "No windows at all",
              "zh": ""
            },
            {
              "en": "Adequate shading on south and west facades",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The coefficient of performance (COP) of a refrigerator is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(COP = \\frac{Q_c}{W}\\)",
              "zh": ""
            },
            {
              "en": "\\(COP = \\frac{Q_c}{W^2}\\)",
              "zh": ""
            },
            {
              "en": "\\(COP = \\frac{W}{Q_c}\\)",
              "zh": ""
            },
            {
              "en": "\\(COP = Q_cW\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The rate of heat conduction through a slab of thermal conductivity \\(k\\), area \\(A\\), thickness \\(d\\) and temperature difference \\(\\Delta T\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\frac{Q}{t} = \\frac{d}{kA\\Delta T}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{Q}{t} = \\frac{k\\Delta T}{Ad}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{Q}{t} = \\frac{kA\\Delta T}{d}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\frac{Q}{t} = \\frac{kAd}{\\Delta T}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The U-value of a building material is related to its thermal conductivity \\(k\\) and thickness \\(d\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(U = \\frac{d}{k}\\)",
              "zh": ""
            },
            {
              "en": "\\(U = kd\\)",
              "zh": ""
            },
            {
              "en": "\\(U = \\frac{k}{d}\\)",
              "zh": ""
            },
            {
              "en": "\\(U = \\frac{k}{d^2}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3B-1"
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
            "en": "The power \\(P\\) of a wind turbine is proportional to wind speed raised to the power \\(n\\). \\(n =\\):",
            "zh": ""
          },
          "options": [
            {
              "en": "4",
              "zh": ""
            },
            {
              "en": "2",
              "zh": ""
            },
            {
              "en": "1",
              "zh": ""
            },
            {
              "en": "3",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The Betz limit states that the maximum theoretical efficiency of a wind turbine is approximately:",
            "zh": ""
          },
          "options": [
            {
              "en": "59%",
              "zh": ""
            },
            {
              "en": "10%",
              "zh": ""
            },
            {
              "en": "33%",
              "zh": ""
            },
            {
              "en": "99%",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Typical efficiency of commercial silicon solar panels is approximately:",
            "zh": ""
          },
          "options": [
            {
              "en": "1-5%",
              "zh": ""
            },
            {
              "en": "50-60%",
              "zh": ""
            },
            {
              "en": "15-25%",
              "zh": ""
            },
            {
              "en": "90-100%",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which type of energy source is classified as renewable?",
            "zh": ""
          },
          "options": [
            {
              "en": "Coal",
              "zh": ""
            },
            {
              "en": "Natural gas",
              "zh": ""
            },
            {
              "en": "Solar energy",
              "zh": ""
            },
            {
              "en": "Nuclear fission",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "A control rod in a fission reactor typically contains a material that:",
            "zh": ""
          },
          "options": [
            {
              "en": "Generates steam",
              "zh": ""
            },
            {
              "en": "Speeds up neutrons",
              "zh": ""
            },
            {
              "en": "Reflects gamma rays",
              "zh": ""
            },
            {
              "en": "Absorbs neutrons",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The carbon footprint of a renewable energy source during operation is typically:",
            "zh": ""
          },
          "options": [
            {
              "en": "Close to zero or very low",
              "zh": ""
            },
            {
              "en": "Much higher than fossil fuels",
              "zh": ""
            },
            {
              "en": "The same as fossil fuels",
              "zh": ""
            },
            {
              "en": "Higher than nuclear power",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Wave power converts the energy of:",
            "zh": ""
          },
          "options": [
            {
              "en": "Sunlight into heat",
              "zh": ""
            },
            {
              "en": "Ocean waves (wind-driven) into electricity",
              "zh": ""
            },
            {
              "en": "Geothermal heat into electricity",
              "zh": ""
            },
            {
              "en": "Tides into electricity",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Burning fossil fuels releases CO2 which contributes to:",
            "zh": ""
          },
          "options": [
            {
              "en": "Ozone layer depletion",
              "zh": ""
            },
            {
              "en": "The enhanced greenhouse effect and global warming",
              "zh": ""
            },
            {
              "en": "Acid rain only",
              "zh": ""
            },
            {
              "en": "Radioactive contamination",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "A smart grid is an electricity network that:",
            "zh": ""
          },
          "options": [
            {
              "en": "Uses only one power source",
              "zh": ""
            },
            {
              "en": "Uses digital technology to monitor and manage two-way electricity flow",
              "zh": ""
            },
            {
              "en": "Has no storage capability",
              "zh": ""
            },
            {
              "en": "Only uses coal power",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "One major challenge of solar and wind energy is:",
            "zh": ""
          },
          "options": [
            {
              "en": "They produce too much energy",
              "zh": ""
            },
            {
              "en": "They are too expensive to install",
              "zh": ""
            },
            {
              "en": "They produce CO2",
              "zh": ""
            },
            {
              "en": "Their intermittent nature (they depend on weather and time of day)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The power \\(P\\) of a hydroelectric plant in which mass \\(m\\) of water falls through height \\(h\\) in time \\(t\\) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(P = \\frac{mh}{gt}\\)",
              "zh": ""
            },
            {
              "en": "\\(P = \\frac{mgt}{h}\\)",
              "zh": ""
            },
            {
              "en": "\\(P = mght\\)",
              "zh": ""
            },
            {
              "en": "\\(P = \\frac{mgh}{t}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The power output of a wind turbine is proportional to the wind speed raised to the power:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(3\\)",
              "zh": ""
            },
            {
              "en": "\\(2\\)",
              "zh": ""
            },
            {
              "en": "\\(-3\\)",
              "zh": ""
            },
            {
              "en": "\\(1\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The output power of a solar panel is related to the incident solar intensity \\(I\\), panel area \\(A\\) and efficiency \\(\\eta\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(P = \\frac{IA}{\\eta}\\)",
              "zh": ""
            },
            {
              "en": "\\(P = \\frac{I\\eta}{A}\\)",
              "zh": ""
            },
            {
              "en": "\\(P = \\frac{A\\eta}{I}\\)",
              "zh": ""
            },
            {
              "en": "\\(P = IA\\eta\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The binding energy per nucleon of a nucleus is a measure of its:",
            "zh": ""
          },
          "options": [
            {
              "en": "electric charge",
              "zh": ""
            },
            {
              "en": "mass number",
              "zh": ""
            },
            {
              "en": "radioactivity",
              "zh": ""
            },
            {
              "en": "stability",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E3C-1"
        },
        {
          "title": "",
          "q": {
            "en": "If the wind speed at a wind turbine doubles, the power output becomes about:",
            "zh": ""
          },
          "options": [
            {
              "en": "4 times the original",
              "zh": ""
            },
            {
              "en": "8 times the original",
              "zh": ""
            },
            {
              "en": "2 times the original",
              "zh": ""
            },
            {
              "en": "16 times the original",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E3C-1"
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
            "en": "Which type of lens corrects myopia (short-sightedness)?",
            "zh": ""
          },
          "options": [
            {
              "en": "Concave (diverging) lens",
              "zh": ""
            },
            {
              "en": "Cylindrical lens",
              "zh": ""
            },
            {
              "en": "Bifocal lens",
              "zh": ""
            },
            {
              "en": "Convex (converging) lens",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which lens corrects hypermetropia (long-sightedness)?",
            "zh": ""
          },
          "options": [
            {
              "en": "Concave (diverging) lens",
              "zh": ""
            },
            {
              "en": "Bifocal lens",
              "zh": ""
            },
            {
              "en": "Convex (converging) lens",
              "zh": ""
            },
            {
              "en": "Cylindrical lens",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The power of a lens in dioptres (D) is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(1/f\\)",
              "zh": ""
            },
            {
              "en": "Focal length in metres",
              "zh": ""
            },
            {
              "en": "Focal length squared in metres",
              "zh": ""
            },
            {
              "en": "Distance from object to lens",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "In endoscopy light is guided through optical fibres by:",
            "zh": ""
          },
          "options": [
            {
              "en": "Dispersion",
              "zh": ""
            },
            {
              "en": "Total internal reflection",
              "zh": ""
            },
            {
              "en": "Diffraction",
              "zh": ""
            },
            {
              "en": "Polarization",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The unit of lens power is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Decibel (dB)",
              "zh": ""
            },
            {
              "en": "Lumen (lm)",
              "zh": ""
            },
            {
              "en": "Dioptre (D)",
              "zh": ""
            },
            {
              "en": "Lux (lx)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Rods in the retina are responsible for:",
            "zh": ""
          },
          "options": [
            {
              "en": "Focusing on near objects",
              "zh": ""
            },
            {
              "en": "Colour vision in bright light",
              "zh": ""
            },
            {
              "en": "Detecting fine detail",
              "zh": ""
            },
            {
              "en": "Vision in dim light (black and white)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The far point of a normal eye is:",
            "zh": ""
          },
          "options": [
            {
              "en": "At 25 cm",
              "zh": ""
            },
            {
              "en": "At 100 cm",
              "zh": ""
            },
            {
              "en": "At infinity",
              "zh": ""
            },
            {
              "en": "At 10 cm",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "In a normal eye the image is focused on the:",
            "zh": ""
          },
          "options": [
            {
              "en": "Cornea",
              "zh": ""
            },
            {
              "en": "Pupil",
              "zh": ""
            },
            {
              "en": "Retina",
              "zh": ""
            },
            {
              "en": "Optic nerve",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The blind spot in the eye is where:",
            "zh": ""
          },
          "options": [
            {
              "en": "Rods are most dense",
              "zh": ""
            },
            {
              "en": "The optic nerve leaves the retina (no photoreceptors)",
              "zh": ""
            },
            {
              "en": "The lens focuses light",
              "zh": ""
            },
            {
              "en": "Cones are most dense",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "Binocular vision (using two eyes) provides:",
            "zh": ""
          },
          "options": [
            {
              "en": "Only a wider field of view",
              "zh": ""
            },
            {
              "en": "Only colour vision",
              "zh": ""
            },
            {
              "en": "Depth perception (stereopsis)",
              "zh": ""
            },
            {
              "en": "Protection from bright light",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "The power \\(P\\) of a lens of focal length \\(f\\) (in metres) is:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(P = f\\)",
              "zh": ""
            },
            {
              "en": "\\(P = \\frac{f}{2}\\)",
              "zh": ""
            },
            {
              "en": "\\(P = \\frac{1}{f}\\)",
              "zh": ""
            },
            {
              "en": "\\(P = \\frac{1}{f^2}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A converging lens has positive power, while a diverging lens has:",
            "zh": ""
          },
          "options": [
            {
              "en": "infinite power",
              "zh": ""
            },
            {
              "en": "negative power",
              "zh": ""
            },
            {
              "en": "zero power",
              "zh": ""
            },
            {
              "en": "positive power",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "When two thin lenses are placed in contact, the total power is:",
            "zh": ""
          },
          "options": [
            {
              "en": "the product of the individual powers",
              "zh": ""
            },
            {
              "en": "the difference of the individual powers",
              "zh": ""
            },
            {
              "en": "the sum of the individual powers",
              "zh": ""
            },
            {
              "en": "the average of the individual powers",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "To reduce the minimum resolvable angle of the eye (improve its resolution), the pupil should be:",
            "zh": ""
          },
          "options": [
            {
              "en": "larger",
              "zh": ""
            },
            {
              "en": "removed",
              "zh": ""
            },
            {
              "en": "smaller",
              "zh": ""
            },
            {
              "en": "kept the same size",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4A-1"
        },
        {
          "title": "",
          "q": {
            "en": "A myopic (short-sighted) eye is corrected with:",
            "zh": ""
          },
          "options": [
            {
              "en": "a prism",
              "zh": ""
            },
            {
              "en": "a diverging lens",
              "zh": ""
            },
            {
              "en": "no lens",
              "zh": ""
            },
            {
              "en": "a converging lens",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4A-1"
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
            "en": "The unit of sound intensity level is:",
            "zh": ""
          },
          "options": [
            {
              "en": "Hertz (Hz)",
              "zh": ""
            },
            {
              "en": "Pascal (Pa)",
              "zh": ""
            },
            {
              "en": "Decibel (dB)",
              "zh": ""
            },
            {
              "en": "Watt (W)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "A tenfold increase in sound intensity corresponds to an increase in sound intensity level of:",
            "zh": ""
          },
          "options": [
            {
              "en": "3 dB",
              "zh": ""
            },
            {
              "en": "20 dB",
              "zh": ""
            },
            {
              "en": "6 dB",
              "zh": ""
            },
            {
              "en": "10 dB",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which frequencies typically deteriorate first with age-related hearing loss?",
            "zh": ""
          },
          "options": [
            {
              "en": "Low-frequency sounds (under 500 Hz)",
              "zh": ""
            },
            {
              "en": "High-frequency sounds (over 10000 Hz)",
              "zh": ""
            },
            {
              "en": "Mid-frequency speech sounds",
              "zh": ""
            },
            {
              "en": "Infrasound",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Noise-induced hearing loss is commonly caused by:",
            "zh": ""
          },
          "options": [
            {
              "en": "Prolonged exposure to high-intensity sounds",
              "zh": ""
            },
            {
              "en": "Short exposure to low-frequency sounds",
              "zh": ""
            },
            {
              "en": "Prolonged exposure to very quiet sounds",
              "zh": ""
            },
            {
              "en": "Lack of ear cleaning",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The eardrum (tympanic membrane) converts sound waves into:",
            "zh": ""
          },
          "options": [
            {
              "en": "Electrical signals",
              "zh": ""
            },
            {
              "en": "Mechanical vibrations",
              "zh": ""
            },
            {
              "en": "Chemical signals",
              "zh": ""
            },
            {
              "en": "Light pulses",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Ultrasound refers to sound waves with frequency:",
            "zh": ""
          },
          "options": [
            {
              "en": "Below 20 Hz",
              "zh": ""
            },
            {
              "en": "Between 20 Hz and 20 kHz",
              "zh": ""
            },
            {
              "en": "Above 20 kHz",
              "zh": ""
            },
            {
              "en": "Exactly 1 kHz",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Infrasound refers to sound waves with frequency:",
            "zh": ""
          },
          "options": [
            {
              "en": "Between 20 Hz and 20 kHz",
              "zh": ""
            },
            {
              "en": "Above 20 kHz",
              "zh": ""
            },
            {
              "en": "Below 20 Hz",
              "zh": ""
            },
            {
              "en": "Exactly 1000 Hz",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The pitch of a sound is primarily determined by its:",
            "zh": ""
          },
          "options": [
            {
              "en": "Amplitude",
              "zh": ""
            },
            {
              "en": "Speed",
              "zh": ""
            },
            {
              "en": "Frequency",
              "zh": ""
            },
            {
              "en": "Wavelength",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The loudness of a sound is related to its:",
            "zh": ""
          },
          "options": [
            {
              "en": "Frequency",
              "zh": ""
            },
            {
              "en": "Speed",
              "zh": ""
            },
            {
              "en": "Wavelength",
              "zh": ""
            },
            {
              "en": "Amplitude",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Which part of the ear converts sound waves into mechanical vibrations?",
            "zh": ""
          },
          "options": [
            {
              "en": "Cochlea",
              "zh": ""
            },
            {
              "en": "Pinna",
              "zh": ""
            },
            {
              "en": "Auditory nerve",
              "zh": ""
            },
            {
              "en": "Eardrum (tympanic membrane)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Prolonged exposure to noise levels above approximately 85 dB can cause:",
            "zh": ""
          },
          "options": [
            {
              "en": "Improved hearing",
              "zh": ""
            },
            {
              "en": "Temporary deafness that always recovers",
              "zh": ""
            },
            {
              "en": "Permanent hearing damage",
              "zh": ""
            },
            {
              "en": "No effect",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "The sound intensity level \\(L\\) in decibels is defined as:",
            "zh": ""
          },
          "options": [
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
            },
            {
              "en": "\\(L = 10\\frac{I}{I_0}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "If the sound intensity is increased by a factor of 100, the sound intensity level increases by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(20\\ \\text{dB}\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\ \\text{dB}\\)",
              "zh": ""
            },
            {
              "en": "\\(3\\ \\text{dB}\\)",
              "zh": ""
            },
            {
              "en": "\\(100\\ \\text{dB}\\)",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Two identical sound sources together produce a sound level that is:",
            "zh": ""
          },
          "options": [
            {
              "en": "about \\(3\\ \\text{dB}\\) higher than one source",
              "zh": ""
            },
            {
              "en": "twice the level of one source",
              "zh": ""
            },
            {
              "en": "\\(10\\ \\text{dB}\\) higher than one source",
              "zh": ""
            },
            {
              "en": "the same as one source",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4B-1"
        },
        {
          "title": "",
          "q": {
            "en": "Sound intensity is measured in:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(\\text{W}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\text{dB}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\text{Hz}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\text{W m}^{-2}\\)",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4B-1"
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
            "en": "After passing through one half-value thickness, the intensity of an X-ray beam becomes:",
            "zh": ""
          },
          "options": [
            {
              "en": "an eighth of its initial value",
              "zh": ""
            },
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
            }
          ],
          "answer": 1,
          "topic": "E4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Ultrasound reflection at tissue boundaries occurs mainly due to differences in:",
            "zh": ""
          },
          "options": [
            {
              "en": "Temperature of tissues",
              "zh": ""
            },
            {
              "en": "Radioactivity of tissues",
              "zh": ""
            },
            {
              "en": "Acoustic impedance (Z) between tissues",
              "zh": ""
            },
            {
              "en": "Specific heat capacity of tissues",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Acoustic impedance Z of a medium is defined as:",
            "zh": ""
          },
          "options": [
            {
              "en": "Z = density divided by speed of sound",
              "zh": ""
            },
            {
              "en": "Z = density times speed of sound",
              "zh": ""
            },
            {
              "en": "Z = speed of sound divided by density",
              "zh": ""
            },
            {
              "en": "Z = density + speed of sound",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The attenuation of ultrasound in tissue:",
            "zh": ""
          },
          "options": [
            {
              "en": "Increases with increasing ultrasound frequency",
              "zh": ""
            },
            {
              "en": "Decreases with increasing ultrasound frequency",
              "zh": ""
            },
            {
              "en": "Is independent of frequency",
              "zh": ""
            },
            {
              "en": "Is highest at very low frequencies",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "An A-scan in ultrasound displays:",
            "zh": ""
          },
          "options": [
            {
              "en": "A 2D cross-sectional image",
              "zh": ""
            },
            {
              "en": "A graph of echo amplitude versus time (depth)",
              "zh": ""
            },
            {
              "en": "A 3D volumetric image",
              "zh": ""
            },
            {
              "en": "A real-time video of the organ",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "X-rays and gamma rays are both:",
            "zh": ""
          },
          "options": [
            {
              "en": "Charged particles",
              "zh": ""
            },
            {
              "en": "Alpha radiation",
              "zh": ""
            },
            {
              "en": "Ionizing electromagnetic radiation",
              "zh": ""
            },
            {
              "en": "Non-ionizing radiation",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The linear attenuation coefficient \\(\\mu\\) of a material depends on:",
            "zh": ""
          },
          "options": [
            {
              "en": "Only the colour of the material",
              "zh": ""
            },
            {
              "en": "Only the thickness of the material",
              "zh": ""
            },
            {
              "en": "Only the speed of X-rays",
              "zh": ""
            },
            {
              "en": "The material's density and the X-ray energy",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Doppler ultrasound can be used to measure:",
            "zh": ""
          },
          "options": [
            {
              "en": "Temperature of tissues",
              "zh": ""
            },
            {
              "en": "Blood flow velocity (by detecting frequency shift of reflected ultrasound)",
              "zh": ""
            },
            {
              "en": "Bone density",
              "zh": ""
            },
            {
              "en": "Lung capacity",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "E4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Medical endoscopes use bundles of optical fibres each transmitting:",
            "zh": ""
          },
          "options": [
            {
              "en": "A small portion of the image via total internal reflection",
              "zh": ""
            },
            {
              "en": "Radio signals",
              "zh": ""
            },
            {
              "en": "Sound waves",
              "zh": ""
            },
            {
              "en": "Electrical signals",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "Ultrasound image resolution improves with:",
            "zh": ""
          },
          "options": [
            {
              "en": "Increasing frequency (shorter wavelength gives finer detail)",
              "zh": ""
            },
            {
              "en": "Decreasing frequency",
              "zh": ""
            },
            {
              "en": "Larger transducer size only",
              "zh": ""
            },
            {
              "en": "No coupling gel",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The half-value thickness (HVL) of a material is related to its linear attenuation coefficient \\(\\mu\\) by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(HVL = \\frac{\\mu}{\\ln 2}\\)",
              "zh": ""
            },
            {
              "en": "\\(HVL = \\mu\\ln 2\\)",
              "zh": ""
            },
            {
              "en": "\\(HVL = \\frac{\\ln 2}{\\mu}\\)",
              "zh": ""
            },
            {
              "en": "\\(HVL = \\frac{1}{\\mu}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The intensity \\(I\\) of an X-ray beam after passing through thickness \\(x\\) is related to the initial intensity \\(I_0\\) and the HVL by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(I = I_0\\left(\\frac{1}{2}\\right)^{HVL/x}\\)",
              "zh": ""
            },
            {
              "en": "\\(I = I_0\\frac{x}{HVL}\\)",
              "zh": ""
            },
            {
              "en": "\\(I = I_0\\left(\\frac{1}{2}\\right)^{x/HVL}\\)",
              "zh": ""
            },
            {
              "en": "\\(I = I_0(2)^{x/HVL}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "A material with a larger linear attenuation coefficient \\(\\mu\\):",
            "zh": ""
          },
          "options": [
            {
              "en": "attenuates X-rays less strongly",
              "zh": ""
            },
            {
              "en": "emits more X-rays",
              "zh": ""
            },
            {
              "en": "has no effect on X-rays",
              "zh": ""
            },
            {
              "en": "attenuates X-rays more strongly",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "E4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "The acoustic impedance \\(Z\\) of a medium is related to its density \\(\\rho\\) and the speed of sound \\(c\\) in it by:",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(Z = \\frac{c}{\\rho}\\)",
              "zh": ""
            },
            {
              "en": "\\(Z = \\rho c^2\\)",
              "zh": ""
            },
            {
              "en": "\\(Z = \\rho c\\)",
              "zh": ""
            },
            {
              "en": "\\(Z = \\frac{\\rho}{c}\\)",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "E4C-1"
        },
        {
          "title": "",
          "q": {
            "en": "After two half-value thicknesses, the fraction of the original X-ray intensity remaining is:",
            "zh": ""
          },
          "options": [
            {
              "en": "one quarter",
              "zh": ""
            },
            {
              "en": "unchanged",
              "zh": ""
            },
            {
              "en": "one eighth",
              "zh": ""
            },
            {
              "en": "one half",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "E4C-1"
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
