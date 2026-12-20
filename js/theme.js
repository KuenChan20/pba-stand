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
    "ballRunOnline": true,
    "pbrWorkerUrl": "https://pba-room.kuenchanphy.workers.dev"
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
              "en": "heat stored in a body",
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
            "en": "A small cup of hot tea is compared with a large pool of cool water. Which statement can be true?",
            "zh": ""
          },
          "options": [
            {
              "en": "The hotter tea must contain more internal energy.",
              "zh": ""
            },
            {
              "en": "The cooler pool can contain more internal energy.",
              "zh": ""
            },
            {
              "en": "Internal energy depends only on temperature.",
              "zh": ""
            },
            {
              "en": "The pool has no internal energy until it boils.",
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
            "en": "Which pair of fixed points defines the Celsius scale?",
            "zh": ""
          },
          "options": [
            {
              "en": "melting ice and boiling water",
              "zh": ""
            },
            {
              "en": "freezing salt water and melting wax",
              "zh": ""
            },
            {
              "en": "boiling oil and melting lead",
              "zh": ""
            },
            {
              "en": "room temperature and body temperature",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1A-1",
          "qid": "1A-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Heat flows from a very hot spark to a large warm metal block. What determines this direction?",
            "zh": ""
          },
          "options": [
            {
              "en": "Which body stores more internal energy?",
              "zh": ""
            },
            {
              "en": "Which body has the larger mass?",
              "zh": ""
            },
            {
              "en": "Which body has the larger heat capacity?",
              "zh": ""
            },
            {
              "en": "Which body has the higher temperature?",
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
              "en": "have the same volume as the liquid",
              "zh": ""
            },
            {
              "en": "have stopped losing heat, so the reading cannot change",
              "zh": ""
            },
            {
              "en": "have the same mass, so their readings agree",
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
              "en": "average molecular kinetic energy",
              "zh": ""
            },
            {
              "en": "total mass of the two objects",
              "zh": ""
            },
            {
              "en": "total internal energy of the two objects",
              "zh": ""
            },
            {
              "en": "total heat content of the two objects",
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
            "en": "What happens at absolute zero on the Kelvin scale?",
            "zh": ""
          },
          "options": [
            {
              "en": "Water freezes under standard pressure at that temperature.",
              "zh": ""
            },
            {
              "en": "Celsius temperature reading is -100 at that point.",
              "zh": ""
            },
            {
              "en": "Real gases liquefy there rather than at other temperatures.",
              "zh": ""
            },
            {
              "en": "Extrapolated ideal-gas volume becomes zero at constant pressure.",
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
              "en": "Water freezes at 0 °C, so nothing can be colder.",
              "zh": ""
            },
            {
              "en": "Molecules still have random kinetic energy at 0 °C.",
              "zh": ""
            },
            {
              "en": "The Celsius scale starts at absolute zero.",
              "zh": ""
            },
            {
              "en": "Temperature cannot be measured below the ice point.",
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
              "en": "A shiny silver surface",
              "zh": ""
            },
            {
              "en": "A dull black surface",
              "zh": ""
            },
            {
              "en": "A shiny black surface",
              "zh": ""
            },
            {
              "en": "A dull white surface",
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
              "en": "prevent convection currents in the gap",
              "zh": ""
            },
            {
              "en": "stop conduction through the glass walls",
              "zh": ""
            },
            {
              "en": "reflect infrared radiation back towards the contents",
              "zh": ""
            },
            {
              "en": "increase the heat capacity of the liquid",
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
              "en": "better conductors of heat",
              "zh": ""
            },
            {
              "en": "good absorbers of radiation",
              "zh": ""
            },
            {
              "en": "better emitters of radiation than dark cloth",
              "zh": ""
            },
            {
              "en": "good reflectors of thermal radiation",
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
              "en": "evaporation of the liquid inside the flask",
              "zh": ""
            },
            {
              "en": "conduction and convection across the gap",
              "zh": ""
            },
            {
              "en": "radiation only; conduction and convection can still cross",
              "zh": ""
            },
            {
              "en": "convection only; conduction through the walls still occurs",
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
              "en": "air rises over the warmer sea",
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
            "en": "Why do metals conduct heat well?",
            "zh": ""
          },
          "options": [
            {
              "en": "Their atoms move freely through the metal.",
              "zh": ""
            },
            {
              "en": "Free electrons transfer energy rapidly through the metal.",
              "zh": ""
            },
            {
              "en": "Metal surfaces always reflect thermal radiation.",
              "zh": ""
            },
            {
              "en": "Metal particles vibrate without colliding.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1A-2",
          "qid": "1A-q33"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a black can cool faster than an identical white can of hot water?",
            "zh": ""
          },
          "options": [
            {
              "en": "Its heat capacity is smaller.",
              "zh": ""
            },
            {
              "en": "It conducts heat more slowly.",
              "zh": ""
            },
            {
              "en": "It emits radiation more effectively.",
              "zh": ""
            },
            {
              "en": "It absorbs more radiation while cooling.",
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
              "en": "insulation",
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
              "en": "plastic melts more easily than metal",
              "zh": ""
            },
            {
              "en": "metal conducts heat well; plastic conducts poorly, protecting hands",
              "zh": ""
            },
            {
              "en": "metal cannot get hot; plastic stores all the heat",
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
            "en": "Why may a cold thermometer read too low in a small volume of warm liquid?",
            "zh": ""
          },
          "options": [
            {
              "en": "It never reaches thermal equilibrium with the liquid.",
              "zh": ""
            },
            {
              "en": "Temperature falls whenever an instrument is inserted.",
              "zh": ""
            },
            {
              "en": "The liquid cools by losing heat to it.",
              "zh": ""
            },
            {
              "en": "It radiates heat into the warm liquid.",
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
            "en": "For a gas, a higher temperature means its molecules have",
            "zh": ""
          },
          "options": [
            {
              "en": "greater average kinetic energy",
              "zh": ""
            },
            {
              "en": "smaller average kinetic energy",
              "zh": ""
            },
            {
              "en": "no kinetic energy at all",
              "zh": ""
            },
            {
              "en": "kinetic energy in one direction only",
              "zh": ""
            }
          ],
          "answer": 0,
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
              "en": "depends only on the thermometer's mass, rather than on temperature",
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
              "en": "Both describe same energy stored inside a body.",
              "zh": ""
            },
            {
              "en": "Heat is energy transferred; internal energy is stored energy.",
              "zh": ""
            },
            {
              "en": "Internal energy depends only on the temperature of a body.",
              "zh": ""
            },
            {
              "en": "Hotter bodies store more heat than cooler bodies.",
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
              "en": "equal lengths may not match equal temperature rises",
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
            "en": "Metal and wood at the same temperature feel different because they",
            "zh": ""
          },
          "options": [
            {
              "en": "are at different temperatures.",
              "zh": ""
            },
            {
              "en": "radiate no thermal energy.",
              "zh": ""
            },
            {
              "en": "transfer heat between skin and object at different rates.",
              "zh": ""
            },
            {
              "en": "have no internal energy.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1A-1",
          "qid": "1A-q47"
        },
        {
          "title": "",
          "q": {
            "en": "How are the Celsius and Kelvin temperature scales related?",
            "zh": ""
          },
          "options": [
            {
              "en": "0 °C is absolute zero.",
              "zh": ""
            },
            {
              "en": "Equal steps, but different zeros.",
              "zh": ""
            },
            {
              "en": "Doubling a Celsius temperature doubles the Kelvin temperature.",
              "zh": ""
            },
            {
              "en": "Kelvin temperatures cannot be used in gas laws.",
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
      "id": "1E",
      "file": "img/scientists/1E_black.webp",
      "zone": "1",
      "chineseName": "布萊克",
      "englishName": "Joseph Black",
      "standNameZh": "物態變化",
      "standNameEn": "Change of States",
      "formula": "Q = ml",
      "life": "1728 – 1799",
      "stats": {
        "power": 62,
        "speed": 45,
        "range": 40,
        "intel": 88
      },
      "bio": {
        "zh": "『物態變化』—— 布萊克發現物質熔解或沸騰時溫度維持不變，但仍會吸收大量潛熱。他的替身能鎖定相變溫度，將能量隱藏於分子排列之中。",
        "en": "『Change of States』— Black discovered latent heat: temperature stays constant during melting or boiling while energy is absorbed. His Stand locks phase-change temperatures."
      },
      "concepts": [
        {
          "name": {
            "zh": "比潛熱",
            "en": "Specific Latent Heat"
          },
          "formula": "Q = ml",
          "desc": {
            "zh": "單位質量物質在固定溫度下改變物態所需吸收或釋放的能量。",
            "en": "Energy absorbed or released per unit mass during a change of state at constant temperature."
          }
        },
        {
          "name": {
            "zh": "熔解與汽化",
            "en": "Fusion and Vaporization"
          },
          "desc": {
            "zh": "熔解吸熱打斷固體鍵結；汽化吸熱克服液體分子間引力。",
            "en": "Melting breaks solid bonds; vaporization separates liquid molecules against intermolecular forces."
          }
        },
        {
          "name": {
            "zh": "蒸發與沸騰",
            "en": "Evaporation and Boiling"
          },
          "desc": {
            "zh": "蒸發在任何溫度於液面發生；沸騰只在沸點於液體內部發生。",
            "en": "Evaporation occurs at any temperature at the surface; boiling occurs throughout the liquid at the boiling point."
          }
        }
      ],
      "questions": [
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
          "topic": "1E-1",
          "qid": "1E-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Latent heat is energy transferred",
            "zh": ""
          },
          "options": [
            {
              "en": "only during chemical reactions, not melting or boiling",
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
              "en": "only when the temperature of a body changes",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1E-1",
          "qid": "1E-q2"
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
          "topic": "1E-1",
          "qid": "1E-q3"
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
          "topic": "1E-1",
          "qid": "1E-q4"
        },
        {
          "title": "",
          "q": {
            "en": "Ice and water are both at 0 °C. Water has more internal energy because",
            "zh": ""
          },
          "options": [
            {
              "en": "its molecules have more potential energy after melting.",
              "zh": ""
            },
            {
              "en": "its molecules move faster on average.",
              "zh": ""
            },
            {
              "en": "water is always hotter than ice.",
              "zh": ""
            },
            {
              "en": "ice molecules have stopped moving completely.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "1E-1",
          "qid": "1E-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Evaporation differs from boiling because evaporation",
            "zh": ""
          },
          "options": [
            {
              "en": "occurs only at one fixed temperature",
              "zh": ""
            },
            {
              "en": "occurs at any temperature, from the surface",
              "zh": ""
            },
            {
              "en": "needs no energy below the boiling point",
              "zh": ""
            },
            {
              "en": "increases the liquid's temperature as molecules leave",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1E-1",
          "qid": "1E-q6"
        },
        {
          "title": "",
          "q": {
            "en": "When pure water freezes at 0 °C,",
            "zh": ""
          },
          "options": [
            {
              "en": "it absorbs latent heat and its temperature falls",
              "zh": ""
            },
            {
              "en": "it releases latent heat and its temperature rises",
              "zh": ""
            },
            {
              "en": "it releases latent heat while its temperature stays constant",
              "zh": ""
            },
            {
              "en": "no energy is transferred, as the temperature is constant",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1E-1",
          "qid": "1E-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Why is water's specific latent heat of vaporisation far larger than that of fusion?",
            "zh": ""
          },
          "options": [
            {
              "en": "Boiling at higher temperatures needs more kinetic energy.",
              "zh": ""
            },
            {
              "en": "Vapour molecules have zero potential energy, unlike liquid ones.",
              "zh": ""
            },
            {
              "en": "Melting creates more molecules, reducing energy needed.",
              "zh": ""
            },
            {
              "en": "Vaporisation separates molecules against attractions far more.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1E-1",
          "qid": "1E-q8"
        },
        {
          "title": "",
          "q": {
            "en": "When a liquid evaporates, the remaining liquid becomes cooler because",
            "zh": ""
          },
          "options": [
            {
              "en": "faster molecules escape, lowering average kinetic energy",
              "zh": ""
            },
            {
              "en": "slower molecules escape, lowering average kinetic energy",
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
          "topic": "1E-1",
          "qid": "1E-q9"
        },
        {
          "title": "",
          "q": {
            "en": "Why does food cook faster in a pressure cooker?",
            "zh": ""
          },
          "options": [
            {
              "en": "Higher pressure lowers water's boiling point, so it boils sooner.",
              "zh": ""
            },
            {
              "en": "Higher pressure raises water's boiling point, so food gets hotter.",
              "zh": ""
            },
            {
              "en": "Pressure supplies latent heat directly to food.",
              "zh": ""
            },
            {
              "en": "Water cannot boil, so food steams dry.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "1E-1",
          "qid": "1E-q10"
        },
        {
          "title": "",
          "q": {
            "en": "Condensation of steam on a cold surface releases energy. This energy comes from",
            "zh": ""
          },
          "options": [
            {
              "en": "an increase in molecular kinetic energy as liquid forms",
              "zh": ""
            },
            {
              "en": "The cold surface creates the energy released when steam condenses.",
              "zh": ""
            },
            {
              "en": "a decrease in molecular potential energy as molecules draw closer",
              "zh": ""
            },
            {
              "en": "chemical reactions inside the steam",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1E-1",
          "qid": "1E-q11"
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
          "topic": "1E-1",
          "qid": "1E-q12"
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
          "topic": "1E-1",
          "qid": "1E-q13"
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
          "topic": "1E-1",
          "qid": "1E-q14"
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
          "topic": "1E-1",
          "qid": "1E-q15"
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
          "topic": "1E-1",
          "qid": "1E-q16"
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
          "topic": "1E-1",
          "qid": "1E-q17"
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
          "topic": "1E-1",
          "qid": "1E-q18"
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
              "en": "it absorbs latent heat from the surroundings",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "1E-1",
          "qid": "1E-q19"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a pure substance's temperature stay constant during state change?",
            "zh": ""
          },
          "options": [
            {
              "en": "Supplied energy raises molecules' average kinetic energy.",
              "zh": ""
            },
            {
              "en": "Supplied energy raises temperature despite constant thermometer reading.",
              "zh": ""
            },
            {
              "en": "Supplied energy changes molecules' potential energy during rearrangement.",
              "zh": ""
            },
            {
              "en": "Supplied energy reduces substance mass during state change.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "1E-1",
          "qid": "1E-q20"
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
              "en": "the average kinetic energy of the molecules",
              "zh": ""
            },
            {
              "en": "the total internal energy of the body",
              "zh": ""
            },
            {
              "en": "the energy to raise the temperature by 1 °C",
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
            "en": "In the electrical method for specific heat capacity, the heater energy supplied equals",
            "zh": ""
          },
          "options": [
            {
              "en": "the temperature rise multiplied by the mass only.",
              "zh": ""
            },
            {
              "en": "the specific heat capacity multiplied by temperature rise.",
              "zh": ""
            },
            {
              "en": "the heater mass multiplied by its temperature.",
              "zh": ""
            },
            {
              "en": "the heater power multiplied by time switched on.",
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
              "en": "vaporise it completely (latent heat)",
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
              "en": "melt it completely (latent heat)",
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
            "en": "Some heat escapes during a specific-heat-capacity experiment. How is calculated c affected?",
            "zh": ""
          },
          "options": [
            {
              "en": "It is too small; temperature rise is overestimated.",
              "zh": ""
            },
            {
              "en": "It is too large; temperature rise is underestimated.",
              "zh": ""
            },
            {
              "en": "It is unchanged; heat loss cancels out.",
              "zh": ""
            },
            {
              "en": "It is too large; mass becomes smaller.",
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
              "en": "any heating, including melting and boiling",
              "zh": ""
            },
            {
              "en": "only electrical heating, never fuel heating",
              "zh": ""
            },
            {
              "en": "temperature change without change of state",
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
            "en": "Equal masses of 80 °C and 20 °C water mix in an insulated cup. What is the final temperature?",
            "zh": ""
          },
          "options": [
            {
              "en": "50 °C for any equal-mass liquids.",
              "zh": ""
            },
            {
              "en": "80 °C because hot water dominates.",
              "zh": ""
            },
            {
              "en": "20 °C because cold water absorbs all heat.",
              "zh": ""
            },
            {
              "en": "50 °C only if specific heat capacities match.",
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
              "en": "keep the temperature uniform throughout the liquid",
              "zh": ""
            },
            {
              "en": "make the liquid gain heat faster from the heater",
              "zh": ""
            },
            {
              "en": "reduce the specific heat capacity of the liquid",
              "zh": ""
            },
            {
              "en": "stop all heat loss to the surroundings",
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
            "en": "Internal energy rises at constant volume without state change. What change accompanies this?",
            "zh": ""
          },
          "options": [
            {
              "en": "Average molecular kinetic energy decreases only.",
              "zh": ""
            },
            {
              "en": "The average molecular kinetic energy increases.",
              "zh": ""
            },
            {
              "en": "Heat leaves, so internal energy falls.",
              "zh": ""
            },
            {
              "en": "Work done by the body exceeds heat supplied.",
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
            "en": "Specific heat capacity is material-dependent; how is heat capacity different?",
            "zh": ""
          },
          "options": [
            {
              "en": "It is identical for objects of one material.",
              "zh": ""
            },
            {
              "en": "It is smaller than specific heat capacity values.",
              "zh": ""
            },
            {
              "en": "It depends on the object, including its mass.",
              "zh": ""
            },
            {
              "en": "It does not affect energy needed for warming.",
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
            "en": "A hot metal block is placed in cold water. Ignoring heat loss to air,",
            "zh": ""
          },
          "options": [
            {
              "en": "the water's temperature rise equals the metal's fall",
              "zh": ""
            },
            {
              "en": "metal and water have equal specific heat capacities",
              "zh": ""
            },
            {
              "en": "neither substance undergoes a temperature change",
              "zh": ""
            },
            {
              "en": "heat lost by metal equals heat gained by water",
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
            "en": "If a calorimeter's heat capacity is ignored, the calculated specific heat capacity is",
            "zh": ""
          },
          "options": [
            {
              "en": "too large, because calorimeter heating is attributed to the liquid",
              "zh": ""
            },
            {
              "en": "too small, because the calorimeter supplies extra energy",
              "zh": ""
            },
            {
              "en": "unchanged, because the calorimeter absorbs no energy",
              "zh": ""
            },
            {
              "en": "too small, because the temperature rise is overestimated",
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
              "en": "high boiling point",
              "zh": ""
            },
            {
              "en": "low density",
              "zh": ""
            },
            {
              "en": "high specific heat capacity",
              "zh": ""
            },
            {
              "en": "high latent heat only",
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
            "en": "Water has a specific heat capacity of 4200 J/(kg °C), meaning",
            "zh": ""
          },
          "options": [
            {
              "en": "4200 kg needs 1 J per 1 °C rise.",
              "zh": ""
            },
            {
              "en": "1 kg needs 1 J per 4200 °C rise.",
              "zh": ""
            },
            {
              "en": "1 kg needs 4200 J per 1 °C rise.",
              "zh": ""
            },
            {
              "en": "1 g needs 4200 J per 1 °C rise.",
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
            "en": "Why may concrete feel warmer than air on a sunny evening?",
            "zh": ""
          },
          "options": [
            {
              "en": "Concrete's low specific heat capacity limits stored energy.",
              "zh": ""
            },
            {
              "en": "Concrete stores much thermal energy and cools slowly.",
              "zh": ""
            },
            {
              "en": "Air has effectively infinite specific heat capacity outdoors.",
              "zh": ""
            },
            {
              "en": "Concrete exchanges almost no heat with surrounding air.",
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
            "en": "The internal energy of a body is the total of its molecules'",
            "zh": ""
          },
          "options": [
            {
              "en": "kinetic energy only",
              "zh": ""
            },
            {
              "en": "potential energy only",
              "zh": ""
            },
            {
              "en": "kinetic and potential energies",
              "zh": ""
            },
            {
              "en": "energy due to whole-body motion",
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
            "en": "For equal masses, a substance with a high specific heat capacity needs",
            "zh": ""
          },
          "options": [
            {
              "en": "little energy for the same temperature rise",
              "zh": ""
            },
            {
              "en": "no energy to change temperature",
              "zh": ""
            },
            {
              "en": "energy only when it melts",
              "zh": ""
            },
            {
              "en": "much energy for the same temperature rise",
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
            "en": "How does fixed-mass ideal-gas volume change at constant pressure from 27 °C to 54 °C?",
            "zh": ""
          },
          "options": [
            {
              "en": "It rises under twofold: 300 K to 327 K.",
              "zh": ""
            },
            {
              "en": "It doubles, since the Celsius temperature doubles.",
              "zh": ""
            },
            {
              "en": "It halves because the pressure remains constant.",
              "zh": ""
            },
            {
              "en": "It stays unchanged because Kelvin temperatures matter.",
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
            "en": "At constant temperature, why does reducing a gas's volume raise its pressure?",
            "zh": ""
          },
          "options": [
            {
              "en": "They move faster on average at the same temperature.",
              "zh": ""
            },
            {
              "en": "They hit the container walls more often.",
              "zh": ""
            },
            {
              "en": "They stop colliding with the container walls.",
              "zh": ""
            },
            {
              "en": "The sealed gas loses some of its mass.",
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
            "en": "Why is absolute temperature used in pV = nRT?",
            "zh": ""
          },
          "options": [
            {
              "en": "Celsius temperatures are always negative.",
              "zh": ""
            },
            {
              "en": "Kelvin values are twice Celsius values.",
              "zh": ""
            },
            {
              "en": "R applies only to water vapour.",
              "zh": ""
            },
            {
              "en": "pV is proportional to absolute temperature.",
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
            "en": "Why would an ideal gas in a rigid container exert no pressure at absolute zero?",
            "zh": ""
          },
          "options": [
            {
              "en": "Molecules would stick to walls, ending collisions.",
              "zh": ""
            },
            {
              "en": "Molecules would stop moving and hitting walls.",
              "zh": ""
            },
            {
              "en": "The container volume would shrink to zero.",
              "zh": ""
            },
            {
              "en": "The solidified gas would push outwards more strongly.",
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
            "en": "For a fixed mass at constant volume, what graph shows ideal pressure against absolute temperature?",
            "zh": ""
          },
          "options": [
            {
              "en": "A line meeting the pressure axis above zero.",
              "zh": ""
            },
            {
              "en": "A curve flattening at high temperature.",
              "zh": ""
            },
            {
              "en": "A straight line through the origin.",
              "zh": ""
            },
            {
              "en": "A straight line through the origin in Celsius only.",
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
            "en": "For a fixed amount of ideal gas, internal energy depends mainly on its",
            "zh": ""
          },
          "options": [
            {
              "en": "volume.",
              "zh": ""
            },
            {
              "en": "pressure.",
              "zh": ""
            },
            {
              "en": "density.",
              "zh": ""
            },
            {
              "en": "temperature.",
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
            "en": "At fixed pressure, volume-temperature graphs extrapolate to −273 °C. What does this suggest?",
            "zh": ""
          },
          "options": [
            {
              "en": "Gases cease to exist below 0 °C.",
              "zh": ""
            },
            {
              "en": "A lowest temperature exists; ideal-gas volume would reach zero.",
              "zh": ""
            },
            {
              "en": "Volume is proportional to Celsius temperature itself.",
              "zh": ""
            },
            {
              "en": "Pressure becomes infinite there for every real gas.",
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
            "en": "A free piston traps gas at atmospheric pressure. When the gas is heated,",
            "zh": ""
          },
          "options": [
            {
              "en": "pressure rises while volume stays fixed.",
              "zh": ""
            },
            {
              "en": "volume falls because molecules escape outside.",
              "zh": ""
            },
            {
              "en": "volume rises while pressure stays nearly constant.",
              "zh": ""
            },
            {
              "en": "volume and pressure both stay fixed.",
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
              "en": "mass of gas is changing",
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
            "en": "For a fixed amount of gas at constant pressure, volume is",
            "zh": ""
          },
          "options": [
            {
              "en": "inversely proportional to absolute temperature.",
              "zh": ""
            },
            {
              "en": "proportional to Celsius temperature.",
              "zh": ""
            },
            {
              "en": "proportional to absolute temperature.",
              "zh": ""
            },
            {
              "en": "independent of absolute temperature.",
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
            "en": "For a fixed amount of gas at constant volume, pressure is",
            "zh": ""
          },
          "options": [
            {
              "en": "inversely proportional to absolute temperature.",
              "zh": ""
            },
            {
              "en": "proportional to absolute temperature.",
              "zh": ""
            },
            {
              "en": "proportional to Celsius temperature.",
              "zh": ""
            },
            {
              "en": "independent of absolute temperature.",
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
              "en": "the gas is at high pressure, where attractions are strong",
              "zh": ""
            },
            {
              "en": "the gas is ideal and T is absolute temperature",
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
            "en": "A sealed rigid air can is heated. Why does pressure rise?",
            "zh": ""
          },
          "options": [
            {
              "en": "Molecules move faster, hitting walls more often and harder.",
              "zh": ""
            },
            {
              "en": "The can expands, giving molecules more room to move.",
              "zh": ""
            },
            {
              "en": "Heating creates extra air molecules inside the can.",
              "zh": ""
            },
            {
              "en": "Each air molecule becomes heavier when heated.",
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
            "en": "For a fixed amount of gas at constant temperature, pressure and volume are",
            "zh": ""
          },
          "options": [
            {
              "en": "directly proportional.",
              "zh": ""
            },
            {
              "en": "inversely proportional.",
              "zh": ""
            },
            {
              "en": "always equal.",
              "zh": ""
            },
            {
              "en": "both constant.",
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
              "en": "molecules vibrating in place, rather than hitting the walls",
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
              "en": "so the gas loses no energy to the walls",
              "zh": ""
            },
            {
              "en": "so that molecules gradually lose energy and pressure falls",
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
              "en": "Intermolecular forces dominate the pressure.",
              "zh": ""
            },
            {
              "en": "Molecules move straight at constant speed.",
              "zh": ""
            },
            {
              "en": "Gas molecules never collide with each other.",
              "zh": ""
            },
            {
              "en": "Gravity between molecules provides the gas pressure.",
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
            "en": "Why is gas pressure on a wall higher when molecular speeds are greater?",
            "zh": ""
          },
          "options": [
            {
              "en": "Faster molecules stick to walls, raising the pressure.",
              "zh": ""
            },
            {
              "en": "The wall area grows with molecular speed.",
              "zh": ""
            },
            {
              "en": "Collisions are more frequent and change momentum more.",
              "zh": ""
            },
            {
              "en": "Temperature falls as molecular speed rises.",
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
              "en": "Air molecules stay at rest until the smoke arrives.",
              "zh": ""
            },
            {
              "en": "Smoke particles heat the air by radiation only.",
              "zh": ""
            },
            {
              "en": "Pressure is caused by gravity alone, unrelated to molecular collisions.",
              "zh": ""
            },
            {
              "en": "invisible air molecules bombard the particles from random directions",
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
              "en": "Average velocity is zero, but average speed is not.",
              "zh": ""
            },
            {
              "en": "Average velocity and average speed are both zero.",
              "zh": ""
            },
            {
              "en": "Average speed is zero, as half the molecules move backwards.",
              "zh": ""
            },
            {
              "en": "All molecules move with exactly the same velocity.",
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
              "en": "stays the same",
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
              "en": "larger volume, giving molecules more room to speed up",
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
              "en": "higher pressure, which pushes the molecules faster",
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
            "en": "A container's volume is reduced while molecular speeds stay unchanged. Why does pressure rise?",
            "zh": ""
          },
          "options": [
            {
              "en": "The temperature must rise when volume is reduced.",
              "zh": ""
            },
            {
              "en": "Molecules hit walls more often over shorter distances.",
              "zh": ""
            },
            {
              "en": "Each molecule gains mass during compression.",
              "zh": ""
            },
            {
              "en": "Intermolecular attractions switch off completely as volume falls.",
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
            "en": "A journey has several stages at different speeds. Its average speed equals",
            "zh": ""
          },
          "options": [
            {
              "en": "total displacement divided by total time.",
              "zh": ""
            },
            {
              "en": "highest speed divided by total time.",
              "zh": ""
            },
            {
              "en": "total distance divided by total time.",
              "zh": ""
            },
            {
              "en": "total distance multiplied by total time.",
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
            "en": "A car travels from A to B at 20 m s⁻¹ and returns at 30 m s⁻¹. Its average speed is",
            "zh": ""
          },
          "options": [
            {
              "en": "the mean of 20 and 30, i.e. 25 m s⁻¹",
              "zh": ""
            },
            {
              "en": "zero, because average velocity is zero on return",
              "zh": ""
            },
            {
              "en": "30 m s⁻¹, the larger of the two speeds",
              "zh": ""
            },
            {
              "en": "total distance ÷ total time, below 25 m s⁻¹",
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
              "en": "The velocity is constant while falling",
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
            "en": "A body moves with a non-zero constant velocity. Which quantity is zero?",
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
              "en": "always equal, even on a curved path",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "always smaller for any real path",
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
            "en": "Why can displacement be negative but distance travelled cannot?",
            "zh": ""
          },
          "options": [
            {
              "en": "Both are vectors, so both can be negative.",
              "zh": ""
            },
            {
              "en": "Distance is smaller than displacement on any path.",
              "zh": ""
            },
            {
              "en": "Distance is a scalar; displacement sign shows direction.",
              "zh": ""
            },
            {
              "en": "Negative distance means returning to the start.",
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
              "en": "less than friction",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "greater than friction",
              "zh": ""
            },
            {
              "en": "equal to its weight",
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
            "en": "Why does a standing passenger lean forward when the bus brakes suddenly?",
            "zh": ""
          },
          "options": [
            {
              "en": "Braking applies a forward force to the passenger.",
              "zh": ""
            },
            {
              "en": "Inertia keeps the passenger moving as bus slows.",
              "zh": ""
            },
            {
              "en": "Gravity briefly reverses direction during sudden braking.",
              "zh": ""
            },
            {
              "en": "Newton's third law stops acting during braking.",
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
            "en": "In a lift accelerating upward, a passenger's apparent weight is",
            "zh": ""
          },
          "options": [
            {
              "en": "less than true weight during upward acceleration.",
              "zh": ""
            },
            {
              "en": "equal to mg regardless of lift acceleration.",
              "zh": ""
            },
            {
              "en": "greater than true weight, needing larger upward push.",
              "zh": ""
            },
            {
              "en": "zero throughout the upward acceleration of the lift.",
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
              "en": "a forward force acting on the water",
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
            "en": "A box on a rough floor is pulled horizontally. Why does it remain at rest?",
            "zh": ""
          },
          "options": [
            {
              "en": "Friction balances the pull.",
              "zh": ""
            },
            {
              "en": "The pull cancels its weight.",
              "zh": ""
            },
            {
              "en": "No forces act on it.",
              "zh": ""
            },
            {
              "en": "Friction acts in the pull's direction.",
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
              "en": "Apparent weight larger than mg; falling lift presses harder",
              "zh": ""
            },
            {
              "en": "Apparent weight stays mg, as on the ground",
              "zh": ""
            },
            {
              "en": "About zero; passenger and lift fall at g together",
              "zh": ""
            },
            {
              "en": "Apparent weight directed upward in free fall",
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
              "en": "The wall exerts no force back",
              "zh": ""
            },
            {
              "en": "Your mass becomes infinite when you push",
              "zh": ""
            },
            {
              "en": "Newton's second law does not apply to people",
              "zh": ""
            },
            {
              "en": "the wall pushes back; floor forces balance you",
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
            "en": "Friction on a block sliding over a surface acts",
            "zh": ""
          },
          "options": [
            {
              "en": "along the relative sliding of the surfaces.",
              "zh": ""
            },
            {
              "en": "opposite to the relative sliding of the surfaces.",
              "zh": ""
            },
            {
              "en": "vertically upward from the surface.",
              "zh": ""
            },
            {
              "en": "only when the surfaces are at rest.",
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
              "en": "density of the insulating material",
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
            "en": "A block of mass m is pulled with tension T against friction f. What is the acceleration magnitude?",
            "zh": ""
          },
          "options": [
            {
              "en": "T/m, ignoring friction force.",
              "zh": ""
            },
            {
              "en": "(T + f)/m, treating friction as helping pull.",
              "zh": ""
            },
            {
              "en": "(T - f)/m, using resultant force.",
              "zh": ""
            },
            {
              "en": "f/T, ratio of forces, not acceleration.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2B-1",
          "qid": "2B-q20"
        }
      ]
    },
    {
      "id": "2E",
      "file": "img/scientists/2E_archimedes.webp",
      "zone": "2",
      "chineseName": "阿基米德",
      "englishName": "Archimedes",
      "standNameZh": "槓桿定律",
      "standNameEn": "Lever Principle",
      "formula": "\\tau = Fd\\sin\\theta",
      "life": "287 – 212 BC",
      "stats": {
        "power": 72,
        "speed": 42,
        "range": 55,
        "intel": 95
      },
      "bio": {
        "zh": "『槓桿定律』——「給我一個支點，我能撬動整個地球。」阿基米德揭示力矩與轉動平衡的法則，他的替身能以極小施力扭轉巨大物體的命運。",
        "en": "『Lever Principle』—\"Give me a place to stand, and I shall move the Earth.\" Archimedes mastered torque and rotational equilibrium."
      },
      "concepts": [
        {
          "name": {
            "zh": "力矩",
            "en": "Moment of a Force"
          },
          "formula": "\\tau = F d_{\\perp}",
          "desc": {
            "zh": "力對支點產生的轉動效應，等於力乘以力臂（垂直距離）。",
            "en": "Turning effect of a force equal to force times perpendicular distance from the pivot."
          }
        },
        {
          "name": {
            "zh": "力矩原理",
            "en": "Principle of Moments"
          },
          "desc": {
            "zh": "系統平衡時，順時針總力矩等於逆時針總力矩。",
            "en": "In equilibrium, total clockwise moment equals total anticlockwise moment."
          }
        },
        {
          "name": {
            "zh": "重心與穩定度",
            "en": "Centre of Gravity"
          },
          "desc": {
            "zh": "重心越低、支撐面越寬，物體越穩定。",
            "en": "A lower centre of gravity and wider base increase stability."
          }
        }
      ],
      "questions": [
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
          "topic": "2E-1",
          "qid": "2E-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a longer spanner loosen a tight nut more easily?",
            "zh": ""
          },
          "options": [
            {
              "en": "Greater perpendicular distance gives larger moment for equal force.",
              "zh": ""
            },
            {
              "en": "It increases the force applied for equal effort.",
              "zh": ""
            },
            {
              "en": "Friction in the nut disappears with enough length.",
              "zh": ""
            },
            {
              "en": "Its mass cancels friction's moment at the nut.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2E-1",
          "qid": "2E-q2"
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
          "topic": "2E-1",
          "qid": "2E-q3"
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
          "topic": "2E-1",
          "qid": "2E-q4"
        },
        {
          "title": "",
          "q": {
            "en": "Two equal, opposite parallel forces with different lines of action form a couple. What does it produce?",
            "zh": ""
          },
          "options": [
            {
              "en": "A resultant force but no turning effect.",
              "zh": ""
            },
            {
              "en": "A turning effect but no resultant force.",
              "zh": ""
            },
            {
              "en": "Neither a resultant force nor turning effect.",
              "zh": ""
            },
            {
              "en": "A single force acting at the centre.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2E-1",
          "qid": "2E-q5"
        },
        {
          "title": "",
          "q": {
            "en": "In the moment equation \\(M = Fd\\), the symbol \\(d\\) represents the",
            "zh": ""
          },
          "options": [
            {
              "en": "the diameter of the object being turned",
              "zh": ""
            },
            {
              "en": "perpendicular distance from pivot to the force's line",
              "zh": ""
            },
            {
              "en": "the density of the object's material",
              "zh": ""
            },
            {
              "en": "displacement of the load from its start",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2E-1",
          "qid": "2E-q6"
        },
        {
          "title": "",
          "q": {
            "en": "A uniform beam balances centrally. A child sits at one end. What happens at the other end?",
            "zh": ""
          },
          "options": [
            {
              "en": "It remains balanced due to beam uniformity.",
              "zh": ""
            },
            {
              "en": "It falls as gravity stops acting there.",
              "zh": ""
            },
            {
              "en": "It rises without equal opposing moment there.",
              "zh": ""
            },
            {
              "en": "It cannot exert moment about beam centre.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2E-1",
          "qid": "2E-q7"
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
          "topic": "2E-1",
          "qid": "2E-q8"
        },
        {
          "title": "",
          "q": {
            "en": "In lever equilibrium, force times distance on each side represents what?",
            "zh": ""
          },
          "options": [
            {
              "en": "Power, because force times distance gives working rate.",
              "zh": ""
            },
            {
              "en": "Pressure, because force is linked with distance.",
              "zh": ""
            },
            {
              "en": "Momentum, because force and motion are involved.",
              "zh": ""
            },
            {
              "en": "Moment, the turning effect of a force.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2E-1",
          "qid": "2E-q9"
        },
        {
          "title": "",
          "q": {
            "en": "Why is a door handle placed far from the hinges?",
            "zh": ""
          },
          "options": [
            {
              "en": "A given force produces a larger moment.",
              "zh": ""
            },
            {
              "en": "It increases the force applied by the hand.",
              "zh": ""
            },
            {
              "en": "It removes friction at the hinges.",
              "zh": ""
            },
            {
              "en": "It reduces the weight of the door.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2E-1",
          "qid": "2E-q10"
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
          "topic": "2E-1",
          "qid": "2E-q11"
        },
        {
          "title": "",
          "q": {
            "en": "A body is in rotational equilibrium. The resultant moment on it is",
            "zh": ""
          },
          "options": [
            {
              "en": "equal to the body's weight",
              "zh": ""
            },
            {
              "en": "clockwise only",
              "zh": ""
            },
            {
              "en": "maximum",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2E-1",
          "qid": "2E-q12"
        },
        {
          "title": "",
          "q": {
            "en": "How is the centre of gravity of an irregular flat sheet found?",
            "zh": ""
          },
          "options": [
            {
              "en": "Suspend it from one point and mark it.",
              "zh": ""
            },
            {
              "en": "Balance it carefully on its thickest edge.",
              "zh": ""
            },
            {
              "en": "Suspend it from different points; vertical lines cross there.",
              "zh": ""
            },
            {
              "en": "Find the point farthest from every edge of it.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2E-1",
          "qid": "2E-q13"
        },
        {
          "title": "",
          "q": {
            "en": "A rigid body has zero resultant force but a non-zero resultant moment. What happens?",
            "zh": ""
          },
          "options": [
            {
              "en": "It is already in complete equilibrium.",
              "zh": ""
            },
            {
              "en": "It accelerates in a straight line without rotating.",
              "zh": ""
            },
            {
              "en": "No forces are acting on the body.",
              "zh": ""
            },
            {
              "en": "It does not accelerate translationally, but starts rotating.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2E-1",
          "qid": "2E-q14"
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
          "topic": "2E-1",
          "qid": "2E-q15"
        },
        {
          "title": "",
          "q": {
            "en": "A body is in equilibrium when the resultant force and resultant moment are both",
            "zh": ""
          },
          "options": [
            {
              "en": "maximum, with forces and moments at their largest.",
              "zh": ""
            },
            {
              "en": "equal to its weight, which balances the body.",
              "zh": ""
            },
            {
              "en": "zero, giving no net force or moment.",
              "zh": ""
            },
            {
              "en": "in the same direction, so they add together.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2E-1",
          "qid": "2E-q16"
        },
        {
          "title": "",
          "q": {
            "en": "A ladder leans on a smooth wall and rough floor. The wall's force is",
            "zh": ""
          },
          "options": [
            {
              "en": "horizontal, as smooth surfaces exert only normal forces.",
              "zh": ""
            },
            {
              "en": "along the ladder, parallel to it.",
              "zh": ""
            },
            {
              "en": "vertical, supporting its full weight.",
              "zh": ""
            },
            {
              "en": "zero because the wall is smooth.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2E-1",
          "qid": "2E-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Why is taking moments about the pivot useful in equilibrium problems?",
            "zh": ""
          },
          "options": [
            {
              "en": "The pivot reaction is zero in equilibrium.",
              "zh": ""
            },
            {
              "en": "The pivot reaction has no moment about the pivot.",
              "zh": ""
            },
            {
              "en": "Moments about the pivot exceed all the acting forces.",
              "zh": ""
            },
            {
              "en": "The object's weight can then be ignored.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2E-1",
          "qid": "2E-q18"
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
          "topic": "2E-1",
          "qid": "2E-q19"
        },
        {
          "title": "",
          "q": {
            "en": "The moment of a force about a pivot is zero when",
            "zh": ""
          },
          "options": [
            {
              "en": "the force is perpendicular to that line",
              "zh": ""
            },
            {
              "en": "the force is very large",
              "zh": ""
            },
            {
              "en": "its line of action passes through the pivot",
              "zh": ""
            },
            {
              "en": "the pivot is at the centre of gravity",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2E-1",
          "qid": "2E-q20"
        }
      ]
    },
    {
      "id": "2F",
      "file": "img/scientists/2F_watt.webp",
      "zone": "2",
      "chineseName": "瓦特",
      "englishName": "James Watt",
      "standNameZh": "蒸氣動力",
      "standNameEn": "Steam Power",
      "formula": "P = \\frac{W}{t} = Fv",
      "life": "1736 – 1819",
      "stats": {
        "power": 82,
        "speed": 64,
        "range": 50,
        "intel": 86
      },
      "bio": {
        "zh": "『蒸氣動力』—— 瓦特改良蒸汽機並引入「功率」概念，推動工業革命。他的替身能以驚人速率將能量轉化為機械功。",
        "en": "『Steam Power』— Watt revolutionized the steam engine and defined mechanical power. His Stand converts energy into work at immense rate."
      },
      "concepts": [
        {
          "name": {
            "zh": "功",
            "en": "Work Done"
          },
          "formula": "W = Fs\\cos\\theta",
          "desc": {
            "zh": "力在位移方向上的分量乘以位移大小，代表能量的轉移。",
            "en": "Product of force component along displacement and displacement distance."
          }
        },
        {
          "name": {
            "zh": "機械能",
            "en": "Mechanical Energy"
          },
          "formula": "E = \\frac{1}{2}mv^2 + mgh",
          "desc": {
            "zh": "無非保守力（如摩擦力）作功時，動能與勢能總和保持守恆。",
            "en": "Sum of kinetic and gravitational potential energy is conserved without friction."
          }
        },
        {
          "name": {
            "zh": "功率",
            "en": "Power"
          },
          "formula": "P = \\frac{W}{t} = Fv",
          "desc": {
            "zh": "單位時間內所作的功或轉移的能量，單位為瓦特 (W)。",
            "en": "Rate of doing work or transferring energy, measured in watts (W)."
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
              "en": "The distance moved along the force",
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
          "topic": "2F-1",
          "qid": "2F-q1"
        },
        {
          "title": "",
          "q": {
            "en": "You carry a heavy bag horizontally at constant speed. The work done by your upward force is",
            "zh": ""
          },
          "options": [
            {
              "en": "zero, because the force is perpendicular to the displacement",
              "zh": ""
            },
            {
              "en": "large, simply because the bag is heavy",
              "zh": ""
            },
            {
              "en": "the bag's weight multiplied by the horizontal distance",
              "zh": ""
            },
            {
              "en": "equal to the bag's kinetic energy while walking",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2F-1",
          "qid": "2F-q2"
        },
        {
          "title": "",
          "q": {
            "en": "A ball falls towards the ground, neglecting air resistance. Its gravitational potential energy is converted mainly into",
            "zh": ""
          },
          "options": [
            {
              "en": "heat energy",
              "zh": ""
            },
            {
              "en": "kinetic energy",
              "zh": ""
            },
            {
              "en": "chemical energy",
              "zh": ""
            },
            {
              "en": "elastic potential energy",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2F-1",
          "qid": "2F-q3"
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
          "topic": "2F-1",
          "qid": "2F-q4"
        },
        {
          "title": "",
          "q": {
            "en": "Sliding down a rough incline, a block gains kinetic energy below mgh. Where is the missing energy?",
            "zh": ""
          },
          "options": [
            {
              "en": "It has been destroyed during the slide.",
              "zh": ""
            },
            {
              "en": "It remains stored as gravitational potential energy.",
              "zh": ""
            },
            {
              "en": "Friction work mainly converts it to internal energy.",
              "zh": ""
            },
            {
              "en": "It appears as sound energy alone.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2F-1",
          "qid": "2F-q5"
        },
        {
          "title": "",
          "q": {
            "en": "A machine's power tells us the",
            "zh": ""
          },
          "options": [
            {
              "en": "total energy it can store",
              "zh": ""
            },
            {
              "en": "force it can exert",
              "zh": ""
            },
            {
              "en": "distance it can move a load",
              "zh": ""
            },
            {
              "en": "energy transferred per unit time",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2F-1",
          "qid": "2F-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Near Earth, gravitational potential energy is mgh. Height h is measured",
            "zh": ""
          },
          "options": [
            {
              "en": "from any chosen reference level.",
              "zh": ""
            },
            {
              "en": "from Earth's centre for mgh to work.",
              "zh": ""
            },
            {
              "en": "in kilometres whenever mgh is used.",
              "zh": ""
            },
            {
              "en": "only while the object moves.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2F-1",
          "qid": "2F-q7"
        },
        {
          "title": "",
          "q": {
            "en": "What total work does gravity do when a ball thrown upward returns to launch height, neglecting air resistance?",
            "zh": ""
          },
          "options": [
            {
              "en": "Positive, because gravity speeds it while falling.",
              "zh": ""
            },
            {
              "en": "Zero, because upward and downward work cancel.",
              "zh": ""
            },
            {
              "en": "Negative, because gravity removes energy throughout.",
              "zh": ""
            },
            {
              "en": "Equal to its initial kinetic energy value.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2F-1",
          "qid": "2F-q8"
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
          "topic": "2F-1",
          "qid": "2F-q9"
        },
        {
          "title": "",
          "q": {
            "en": "Kinetic energy is a scalar. A car turns a corner at constant speed. Its kinetic energy",
            "zh": ""
          },
          "options": [
            {
              "en": "increases because its direction changes.",
              "zh": ""
            },
            {
              "en": "becomes negative during the turn.",
              "zh": ""
            },
            {
              "en": "is destroyed by the sideways force.",
              "zh": ""
            },
            {
              "en": "stays unchanged because speed is constant.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2F-1",
          "qid": "2F-q10"
        },
        {
          "title": "",
          "q": {
            "en": "The net work done on a particle equals its",
            "zh": ""
          },
          "options": [
            {
              "en": "change in kinetic energy.",
              "zh": ""
            },
            {
              "en": "potential energy only.",
              "zh": ""
            },
            {
              "en": "mass multiplied by velocity.",
              "zh": ""
            },
            {
              "en": "power divided by time.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2F-1",
          "qid": "2F-q11"
        },
        {
          "title": "",
          "q": {
            "en": "If a body's speed doubles at constant mass, its kinetic energy",
            "zh": ""
          },
          "options": [
            {
              "en": "becomes four times as large as before.",
              "zh": ""
            },
            {
              "en": "stays exactly the same as before.",
              "zh": ""
            },
            {
              "en": "becomes only twice as large as before.",
              "zh": ""
            },
            {
              "en": "falls to half of its previous value.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2F-1",
          "qid": "2F-q12"
        },
        {
          "title": "",
          "q": {
            "en": "A ball is thrown upward. During its rise, gravity does work that is",
            "zh": ""
          },
          "options": [
            {
              "en": "positive, because its height increases.",
              "zh": ""
            },
            {
              "en": "negative, because gravity opposes its displacement.",
              "zh": ""
            },
            {
              "en": "zero, because gravity is conservative.",
              "zh": ""
            },
            {
              "en": "equal to its kinetic energy at the top.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2F-1",
          "qid": "2F-q13"
        },
        {
          "title": "",
          "q": {
            "en": "A machine lifts a load at a constant speed. Its useful power depends on the weight of the load and its",
            "zh": ""
          },
          "options": [
            {
              "en": "height above the ground",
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
          "topic": "2F-1",
          "qid": "2F-q14"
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
          "topic": "2F-1",
          "qid": "2F-q15"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the useful energy output of a machine less than its energy input?",
            "zh": ""
          },
          "options": [
            {
              "en": "Energy is destroyed during operation.",
              "zh": ""
            },
            {
              "en": "Useful output exceeds total input.",
              "zh": ""
            },
            {
              "en": "Some input energy becomes heat through friction.",
              "zh": ""
            },
            {
              "en": "Power cannot be defined for machines.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2F-1",
          "qid": "2F-q16"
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
          "topic": "2F-1",
          "qid": "2F-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Why does a stretched spring store more elastic potential energy at greater extension?",
            "zh": ""
          },
          "options": [
            {
              "en": "Spring mass increases as extension increases.",
              "zh": ""
            },
            {
              "en": "Gravity does more positive work during stretching.",
              "zh": ""
            },
            {
              "en": "Spring kinetic energy peaks at maximum extension.",
              "zh": ""
            },
            {
              "en": "More work must be done to stretch it further.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2F-1",
          "qid": "2F-q18"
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
          "topic": "2F-1",
          "qid": "2F-q19"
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
          "topic": "2F-1",
          "qid": "2F-q20"
        }
      ]
    },
    {
      "id": "2G",
      "file": "img/scientists/2G_huygens_momentum.webp",
      "zone": "2",
      "chineseName": "惠更斯（力學版）",
      "englishName": "Christiaan Huygens",
      "standNameZh": "動量守恆",
      "standNameEn": "Momentum Conservation",
      "formula": "p = mv",
      "life": "1629 – 1695",
      "stats": {
        "power": 76,
        "speed": 78,
        "range": 52,
        "intel": 90
      },
      "bio": {
        "zh": "『動量守恆』—— 惠更斯深入研究彈性碰撞，率先闡明碰撞前後系統總動量保持不變。他的替身能精準傳遞並守恆每一次衝擊的動量。",
        "en": "『Momentum Conservation』— Huygens studied elastic collisions and established that total momentum is conserved in isolated interactions."
      },
      "concepts": [
        {
          "name": {
            "zh": "線動量",
            "en": "Linear Momentum"
          },
          "formula": "p = mv",
          "desc": {
            "zh": "質量與速度的乘積，屬向量，方向與速度相同。",
            "en": "Vector product of mass and velocity, pointing in the direction of motion."
          }
        },
        {
          "name": {
            "zh": "動量守恆定律",
            "en": "Conservation of Momentum"
          },
          "formula": "m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2",
          "desc": {
            "zh": "孤立系統不受外力作用時，碰撞前後總動量保持不變。",
            "en": "Total momentum of a closed system remains constant when net external force is zero."
          }
        },
        {
          "name": {
            "zh": "衝量與衝力",
            "en": "Impulse and Impact Force"
          },
          "formula": "Ft = mv - mu",
          "desc": {
            "zh": "延長碰撞時間可有效減小平均衝力（如安全氣囊）。",
            "en": "Increasing impact time reduces average force on a colliding object."
          }
        }
      ],
      "questions": [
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
          "topic": "2G-1",
          "qid": "2G-q1"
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
          "topic": "2G-1",
          "qid": "2G-q2"
        },
        {
          "title": "",
          "q": {
            "en": "The area under a force–time graph equals the",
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
          "topic": "2G-1",
          "qid": "2G-q3"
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
          "topic": "2G-1",
          "qid": "2G-q4"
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
          "topic": "2G-1",
          "qid": "2G-q5"
        },
        {
          "title": "",
          "q": {
            "en": "In an inelastic collision, the bodies stick together. Total kinetic energy",
            "zh": ""
          },
          "options": [
            {
              "en": "is conserved, like total momentum",
              "zh": ""
            },
            {
              "en": "decreases, becoming heat, sound or deformation",
              "zh": ""
            },
            {
              "en": "increases, as sticking creates energy",
              "zh": ""
            },
            {
              "en": "becomes zero in every such collision",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2G-1",
          "qid": "2G-q6"
        },
        {
          "title": "",
          "q": {
            "en": "How does a car airbag mainly reduce crash injury?",
            "zh": ""
          },
          "options": [
            {
              "en": "It increases force acting on the passenger.",
              "zh": ""
            },
            {
              "en": "It makes the passenger's momentum change much larger.",
              "zh": ""
            },
            {
              "en": "It lengthens momentum-change time, reducing average force.",
              "zh": ""
            },
            {
              "en": "It removes need for crash impulse.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2G-1",
          "qid": "2G-q7"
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
          "topic": "2G-1",
          "qid": "2G-q8"
        },
        {
          "title": "",
          "q": {
            "en": "A firework explodes into fragments, with negligible external force. Which statement is correct?",
            "zh": ""
          },
          "options": [
            {
              "en": "Total momentum increases as chemical energy becomes momentum.",
              "zh": ""
            },
            {
              "en": "Total kinetic energy decreases because explosions waste energy.",
              "zh": ""
            },
            {
              "en": "Momentum is no longer a vector after explosion.",
              "zh": ""
            },
            {
              "en": "Total momentum stays constant, but kinetic energy increases.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2G-1",
          "qid": "2G-q9"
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
          "topic": "2G-1",
          "qid": "2G-q10"
        },
        {
          "title": "",
          "q": {
            "en": "Why is kinetic energy not always conserved in collisions even when momentum is?",
            "zh": ""
          },
          "options": [
            {
              "en": "Momentum conservation always requires kinetic energy conservation",
              "zh": ""
            },
            {
              "en": "Some KE becomes heat, sound or deformation",
              "zh": ""
            },
            {
              "en": "Mechanical energy is never conserved in any collision",
              "zh": ""
            },
            {
              "en": "Momentum is a scalar quantity",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2G-1",
          "qid": "2G-q11"
        },
        {
          "title": "",
          "q": {
            "en": "In an elastic collision, which quantities are conserved?",
            "zh": ""
          },
          "options": [
            {
              "en": "Total momentum only",
              "zh": ""
            },
            {
              "en": "Total kinetic energy only",
              "zh": ""
            },
            {
              "en": "Both total momentum and total kinetic energy",
              "zh": ""
            },
            {
              "en": "Neither total momentum nor total kinetic energy",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2G-1",
          "qid": "2G-q12"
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
          "topic": "2G-1",
          "qid": "2G-q13"
        },
        {
          "title": "",
          "q": {
            "en": "A rocket in space fires exhaust gas backwards and speeds up forwards. This happens because",
            "zh": ""
          },
          "options": [
            {
              "en": "The exhaust pushes against the air behind the rocket",
              "zh": ""
            },
            {
              "en": "Total momentum of rocket plus exhaust increases as engines fire.",
              "zh": ""
            },
            {
              "en": "The rocket loses mass as fuel burns",
              "zh": ""
            },
            {
              "en": "The exhaust gas pushes the rocket forwards.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "2G-1",
          "qid": "2G-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Two skaters at rest on frictionless ice push apart. What happens?",
            "zh": ""
          },
          "options": [
            {
              "en": "They move oppositely; the lighter skater is faster.",
              "zh": ""
            },
            {
              "en": "They move together, both at the same speed.",
              "zh": ""
            },
            {
              "en": "The lighter moves; the heavier remains at rest.",
              "zh": ""
            },
            {
              "en": "They move oppositely; the heavier skater is faster.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "2G-1",
          "qid": "2G-q15"
        },
        {
          "title": "",
          "q": {
            "en": "For the same change in momentum, increasing the collision time",
            "zh": ""
          },
          "options": [
            {
              "en": "increases the average force",
              "zh": ""
            },
            {
              "en": "decreases the average force",
              "zh": ""
            },
            {
              "en": "increases the change in momentum",
              "zh": ""
            },
            {
              "en": "decreases the change in momentum",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "2G-1",
          "qid": "2G-q16"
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
          "topic": "2G-1",
          "qid": "2G-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Why is a fired bullet much faster than the recoiling rifle?",
            "zh": ""
          },
          "options": [
            {
              "en": "The rifle has greater momentum than the bullet.",
              "zh": ""
            },
            {
              "en": "Energy conservation forbids any rifle motion.",
              "zh": ""
            },
            {
              "en": "Momenta are equal and opposite; heavier rifle moves slower.",
              "zh": ""
            },
            {
              "en": "The bullet is heavier than the rifle.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "2G-1",
          "qid": "2G-q18"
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
          "topic": "2G-1",
          "qid": "2G-q19"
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
          "topic": "2G-1",
          "qid": "2G-q20"
        }
      ]
    },
    {
      "id": "2C",
      "file": "img/scientists/2C_descartes.webp",
      "zone": "2",
      "chineseName": "笛卡兒",
      "englishName": "René Descartes",
      "standNameZh": "拋體運動",
      "standNameEn": "Projectile Motion",
      "formula": "s_x = (u\\cos\\theta)t",
      "life": "1596 – 1650",
      "stats": {
        "power": 40,
        "speed": 45,
        "range": 50,
        "intel": 85
      },
      "bio": {
        "zh": "『拋體運動』—— 笛卡兒以坐標系將斜拋軌跡拆解為水平勻速與垂直勻加速運動。他的替身能精準鎖定每一條拋物彈道與落點。",
        "en": "『Projectile Motion』— Descartes decomposed curved trajectories into independent horizontal and vertical motions using his coordinate system."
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
              "en": "zero, if air resistance is neglected",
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
            "en": "One ball is thrown horizontally and an identical ball dropped from the same height. Neglecting air resistance,",
            "zh": ""
          },
          "options": [
            {
              "en": "both land together because their vertical motions match",
              "zh": ""
            },
            {
              "en": "the thrown ball lands first because it moves faster",
              "zh": ""
            },
            {
              "en": "the dropped ball lands later than the thrown ball",
              "zh": ""
            },
            {
              "en": "they land separately because their vertical accelerations differ",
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
              "en": "equal to the initial horizontal component",
              "zh": ""
            },
            {
              "en": "equal to the vertical component only",
              "zh": ""
            },
            {
              "en": "maximum for the whole flight",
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
              "en": "increases both range and maximum height",
              "zh": ""
            },
            {
              "en": "Air resistance affects only the horizontal motion",
              "zh": ""
            },
            {
              "en": "reduces speed, range and maximum height",
              "zh": ""
            },
            {
              "en": "makes the acceleration zero throughout flight",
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
              "en": "Gravity always has both horizontal and vertical components",
              "zh": ""
            },
            {
              "en": "Projectiles do not obey Newton's laws of motion",
              "zh": ""
            },
            {
              "en": "Displacement is a scalar quantity",
              "zh": ""
            },
            {
              "en": "With no air resistance the only acceleration is vertical",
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
            "en": "At complementary angles 30° and 60°, launch speeds are equal on level ground. Which is correct?",
            "zh": ""
          },
          "options": [
            {
              "en": "Without air resistance, ranges match; heights/times differ.",
              "zh": ""
            },
            {
              "en": "Range and maximum height both match exactly.",
              "zh": ""
            },
            {
              "en": "Flight time lasts longer at 30° than 60°.",
              "zh": ""
            },
            {
              "en": "No angle pair can give equal ranges.",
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
            "en": "What is a projectile's vertical velocity at its highest point?",
            "zh": ""
          },
          "options": [
            {
              "en": "It is maximum because the projectile climbed highest.",
              "zh": ""
            },
            {
              "en": "It equals the projectile's horizontal velocity there.",
              "zh": ""
            },
            {
              "en": "It is zero as vertical motion momentarily stops.",
              "zh": ""
            },
            {
              "en": "It equals g because acceleration there is g.",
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
            "en": "Why is a projectile's path parabolic when air resistance is neglected?",
            "zh": ""
          },
          "options": [
            {
              "en": "Horizontal and vertical motions both accelerate downwards equally.",
              "zh": ""
            },
            {
              "en": "Horizontal motion is uniform; vertical motion accelerates constantly.",
              "zh": ""
            },
            {
              "en": "Horizontal velocity falls while vertical velocity stays constant.",
              "zh": ""
            },
            {
              "en": "Gravity acts horizontally as well as vertically downwards.",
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
            "en": "Why does centripetal force do no work in uniform circular motion?",
            "zh": ""
          },
          "options": [
            {
              "en": "Force stays perpendicular to velocity, making power zero.",
              "zh": ""
            },
            {
              "en": "It has zero magnitude throughout uniform circular motion.",
              "zh": ""
            },
            {
              "en": "It continually changes kinetic energy along curved paths.",
              "zh": ""
            },
            {
              "en": "Speed continually decreases during uniform circular motion.",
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
              "en": "velocity, despite changing direction",
              "zh": ""
            },
            {
              "en": "net-force direction, always towards the centre",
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
            "en": "A car turns on a level curve. What mainly provides the centripetal force?",
            "zh": ""
          },
          "options": [
            {
              "en": "The car's weight acting downwards",
              "zh": ""
            },
            {
              "en": "Friction between tyres and road, towards the centre",
              "zh": ""
            },
            {
              "en": "Air resistance acting along the tangent",
              "zh": ""
            },
            {
              "en": "The engine force alone, independent of the road",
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
            "en": "A car travels round a circular track at constant speed. Its acceleration is directed",
            "zh": ""
          },
          "options": [
            {
              "en": "forwards along the track",
              "zh": ""
            },
            {
              "en": "outwards from the circle",
              "zh": ""
            },
            {
              "en": "towards the centre of the circle",
              "zh": ""
            },
            {
              "en": "backwards along the track",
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
              "en": "a new force appearing only during circular motion",
              "zh": ""
            },
            {
              "en": "a real outward force in an inertial frame",
              "zh": ""
            },
            {
              "en": "the force continually changing an object's speed in a circle",
              "zh": ""
            },
            {
              "en": "the resultant towards the centre from real forces",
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
            "en": "For uniform circular motion, how is velocity directed?",
            "zh": ""
          },
          "options": [
            {
              "en": "It is tangential and perpendicular to centripetal acceleration.",
              "zh": ""
            },
            {
              "en": "It points towards the centre, parallel to acceleration.",
              "zh": ""
            },
            {
              "en": "It is zero at every point on the path.",
              "zh": ""
            },
            {
              "en": "It points in the same direction as centripetal force.",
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
            "en": "A stone on a string moves in a horizontal circle. What happens if the string breaks?",
            "zh": ""
          },
          "options": [
            {
              "en": "It flies radially outwards, away from the centre.",
              "zh": ""
            },
            {
              "en": "It continues along the tangent at that instant.",
              "zh": ""
            },
            {
              "en": "It stops immediately when tension disappears.",
              "zh": ""
            },
            {
              "en": "It spirals inwards towards the centre.",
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
              "en": "Banking makes the normal force from the road become zero",
              "zh": ""
            },
            {
              "en": "Banking makes the normal force act along the velocity",
              "zh": ""
            },
            {
              "en": "Gains a horizontal component toward the curve centre (centripetal)",
              "zh": ""
            },
            {
              "en": "Banking cancels the need for any centripetal force",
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
            "en": "Why is a force needed for circular motion at constant speed?",
            "zh": ""
          },
          "options": [
            {
              "en": "All motion needs a driving force.",
              "zh": ""
            },
            {
              "en": "Speed keeps increasing around the circle.",
              "zh": ""
            },
            {
              "en": "Friction needs balancing by an outward force.",
              "zh": ""
            },
            {
              "en": "Velocity direction changes, causing centripetal acceleration.",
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
            "en": "In uniform circular motion, acceleration is perpendicular to velocity, so it",
            "zh": ""
          },
          "options": [
            {
              "en": "changes velocity direction without changing the speed.",
              "zh": ""
            },
            {
              "en": "steadily increases the object's speed over time.",
              "zh": ""
            },
            {
              "en": "steadily decreases the object's speed over time.",
              "zh": ""
            },
            {
              "en": "requires the object's velocity to be zero.",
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
            "en": "If circular-motion speed doubles at the same radius, what happens to centripetal force?",
            "zh": ""
          },
          "options": [
            {
              "en": "It quadruples.",
              "zh": ""
            },
            {
              "en": "It doubles.",
              "zh": ""
            },
            {
              "en": "It halves.",
              "zh": ""
            },
            {
              "en": "It stays the same.",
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
            "en": "In a conical pendulum, what does tension's horizontal component do?",
            "zh": ""
          },
          "options": [
            {
              "en": "It exactly balances the weight of the bob.",
              "zh": ""
            },
            {
              "en": "It provides the centripetal force on the bob.",
              "zh": ""
            },
            {
              "en": "It stays zero while the bob circles.",
              "zh": ""
            },
            {
              "en": "It raises kinetic energy on each complete lap.",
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
            "en": "A stone on a string moves in a horizontal circle. What provides the centripetal force?",
            "zh": ""
          },
          "options": [
            {
              "en": "the weight of the stone",
              "zh": ""
            },
            {
              "en": "air resistance on the stone",
              "zh": ""
            },
            {
              "en": "the tension in the string",
              "zh": ""
            },
            {
              "en": "the speed of the stone",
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
            "en": "Why is a satellite in circular orbit described as continually falling towards Earth?",
            "zh": ""
          },
          "options": [
            {
              "en": "Its sideways speed is zero in orbit.",
              "zh": ""
            },
            {
              "en": "There is no gravity acting in orbit.",
              "zh": ""
            },
            {
              "en": "It moves straight away from Earth above the atmosphere.",
              "zh": ""
            },
            {
              "en": "Gravity continually changes the direction of its velocity.",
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
            "en": "The Moon stays in orbit around Earth because Earth's gravity",
            "zh": ""
          },
          "options": [
            {
              "en": "pulls the Moon towards Earth",
              "zh": ""
            },
            {
              "en": "pushes the Moon away from Earth",
              "zh": ""
            },
            {
              "en": "acts along the Moon’s velocity",
              "zh": ""
            },
            {
              "en": "cancels the Moon’s mass",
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
              "en": "proportional to the sum of masses",
              "zh": ""
            },
            {
              "en": "Proportional to the product of the masses",
              "zh": ""
            },
            {
              "en": "Independent of the distance between the masses",
              "zh": ""
            },
            {
              "en": "proportional to the square of separation",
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
            "en": "The surface gravitational field strength g of a planet depends on its",
            "zh": ""
          },
          "options": [
            {
              "en": "mass only",
              "zh": ""
            },
            {
              "en": "mass and radius",
              "zh": ""
            },
            {
              "en": "radius only",
              "zh": ""
            },
            {
              "en": "temperature and radius",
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
              "en": "the mass on the Earth",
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
            "en": "How does the Moon's pull on Earth compare with Earth's on the Moon?",
            "zh": ""
          },
          "options": [
            {
              "en": "It is smaller because the Moon is lighter.",
              "zh": ""
            },
            {
              "en": "It is zero, as the Moon lacks gravity.",
              "zh": ""
            },
            {
              "en": "It is equal but opposite in direction.",
              "zh": ""
            },
            {
              "en": "It is larger because the Moon is smaller.",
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
              "en": "Weight becomes zero above the atmosphere",
              "zh": ""
            },
            {
              "en": "Apparent weightlessness means gravity has stopped acting on the satellite.",
              "zh": ""
            },
            {
              "en": "The satellite's mass becomes zero in orbit",
              "zh": ""
            },
            {
              "en": "Weight is the gravitational force on the satellite",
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
            "en": "Compared with a low circular orbit, a satellite in a higher circular orbit has a period that is",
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
          "topic": "2D-2",
          "qid": "2D-q28"
        },
        {
          "title": "",
          "q": {
            "en": "How does gravitational field strength on a high mountain compare with sea level?",
            "zh": ""
          },
          "options": [
            {
              "en": "It is larger because mountain mass lies below.",
              "zh": ""
            },
            {
              "en": "It is slightly smaller, farther from Earth's centre.",
              "zh": ""
            },
            {
              "en": "It is unchanged because height has no effect.",
              "zh": ""
            },
            {
              "en": "It falls to zero above the atmosphere.",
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
            "en": "Gravitational field strength g at a point is the",
            "zh": ""
          },
          "options": [
            {
              "en": "mass of an object placed there",
              "zh": ""
            },
            {
              "en": "speed of a falling object",
              "zh": ""
            },
            {
              "en": "gravitational force per unit mass",
              "zh": ""
            },
            {
              "en": "distance from the Earth's centre",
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
            "en": "A bathroom scale shows a person's apparent weight. What does it actually measure?",
            "zh": ""
          },
          "options": [
            {
              "en": "The gravitational force on the person, in every situation.",
              "zh": ""
            },
            {
              "en": "The person's mass, measured directly by the scale.",
              "zh": ""
            },
            {
              "en": "Zero force whenever the person stands still.",
              "zh": ""
            },
            {
              "en": "The contact force exerted by the scale.",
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
            "en": "Why do geostationary satellites orbit over the equator every day?",
            "zh": ""
          },
          "options": [
            {
              "en": "They stay above the same point as Earth rotates.",
              "zh": ""
            },
            {
              "en": "They can then escape from the Solar System.",
              "zh": ""
            },
            {
              "en": "Their orbital radius then equals the radius of Earth.",
              "zh": ""
            },
            {
              "en": "Gravity becomes zero at that particular orbital height.",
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
              "en": "a vector depending on location",
              "zh": ""
            },
            {
              "en": "a force measured in newtons",
              "zh": ""
            },
            {
              "en": "a scalar that does not change with location",
              "zh": ""
            },
            {
              "en": "the same quantity as weight",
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
            "en": "Two masses are moved to twice their original separation. The gravitational force becomes",
            "zh": ""
          },
          "options": [
            {
              "en": "four times as large",
              "zh": ""
            },
            {
              "en": "twice as large",
              "zh": ""
            },
            {
              "en": "one quarter as large",
              "zh": ""
            },
            {
              "en": "half as large",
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
            "en": "The gravitational force between two masses is",
            "zh": ""
          },
          "options": [
            {
              "en": "sometimes attractive and sometimes repulsive",
              "zh": ""
            },
            {
              "en": "present only between Earth and the Moon",
              "zh": ""
            },
            {
              "en": "repulsive at very large distances",
              "zh": ""
            },
            {
              "en": "always attractive",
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
            "en": "A satellite moves to a higher circular orbit. Its orbital speed becomes",
            "zh": ""
          },
          "options": [
            {
              "en": "larger",
              "zh": ""
            },
            {
              "en": "the same",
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
          "answer": 2,
          "topic": "2D-2",
          "qid": "2D-q39"
        },
        {
          "title": "",
          "q": {
            "en": "Astronauts in an orbiting space station appear weightless because they",
            "zh": ""
          },
          "options": [
            {
              "en": "are in free fall together with the station",
              "zh": ""
            },
            {
              "en": "are beyond the Earth's gravity",
              "zh": ""
            },
            {
              "en": "have no mass in orbit",
              "zh": ""
            },
            {
              "en": "are pushed upwards by the station",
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
              "en": "real and diminished",
              "zh": ""
            },
            {
              "en": "virtual and diminished",
              "zh": ""
            },
            {
              "en": "real and enlarged",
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
              "en": "zero, on the mirror surface",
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
            "en": "Why is a plane-mirror image described as virtual?",
            "zh": ""
          },
          "options": [
            {
              "en": "Reflected rays only appear to come from behind the mirror.",
              "zh": ""
            },
            {
              "en": "Reflected rays pass through and meet behind the mirror.",
              "zh": ""
            },
            {
              "en": "The mirror itself emits light forming the image.",
              "zh": ""
            },
            {
              "en": "A screen behind the mirror can catch it.",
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
            "en": "A student measures incidence from the mirror surface. Why is this wrong?",
            "zh": ""
          },
          "options": [
            {
              "en": "It should be measured from the reflected ray.",
              "zh": ""
            },
            {
              "en": "It is measured from the mirror only when vertical.",
              "zh": ""
            },
            {
              "en": "It is measured from the normal, perpendicular to the mirror.",
              "zh": ""
            },
            {
              "en": "The angle of incidence is always 90°.",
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
            "en": "Parallel light rays strike rough paper and reflect in many directions. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "The law of reflection fails on rough surfaces.",
              "zh": ""
            },
            {
              "en": "The paper absorbs light, then re-emits it randomly later.",
              "zh": ""
            },
            {
              "en": "The rough surface changes the light frequency.",
              "zh": ""
            },
            {
              "en": "Different parts of the surface face different directions.",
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
            "en": "Why is it wrong to say light travels behind a plane mirror to form its image?",
            "zh": ""
          },
          "options": [
            {
              "en": "No light travels behind the mirror.",
              "zh": ""
            },
            {
              "en": "Light travels behind it, but remains invisible.",
              "zh": ""
            },
            {
              "en": "Light passes through and reflects from the wall behind.",
              "zh": ""
            },
            {
              "en": "The mirror stores light and releases it behind.",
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
            "en": "Plane mirrors seem to swap left and right. What do they actually reverse?",
            "zh": ""
          },
          "options": [
            {
              "en": "It reverses top and bottom.",
              "zh": ""
            },
            {
              "en": "It reverses front and back, perpendicular to the mirror.",
              "zh": ""
            },
            {
              "en": "It turns the image upside down, like a lens.",
              "zh": ""
            },
            {
              "en": "It reverses left and right by rotating the object.",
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
            "en": "Light reflects from a plane mirror in air. Which statement is correct?",
            "zh": ""
          },
          "options": [
            {
              "en": "Reflected light travels slower because the mirror absorbs energy.",
              "zh": ""
            },
            {
              "en": "Reflected light travels faster because reflection adds energy.",
              "zh": ""
            },
            {
              "en": "Reflected light keeps its speed but changes direction.",
              "zh": ""
            },
            {
              "en": "Reflected light has a different frequency after reflection.",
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
            "en": "A periscope sees over a wall using two plane mirrors. Why is the final image upright?",
            "zh": ""
          },
          "options": [
            {
              "en": "Each mirror focuses light like convex lens.",
              "zh": ""
            },
            {
              "en": "Each mirror refracts light like glass lens.",
              "zh": ""
            },
            {
              "en": "First mirror alone turns image upright.",
              "zh": ""
            },
            {
              "en": "Each turns light 90 degrees; second undoes first.",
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
            "en": "A plane mirror turns through θ. Why does the reflected ray turn through 2θ?",
            "zh": ""
          },
          "options": [
            {
              "en": "The normal turns by θ, doubling the ray's change.",
              "zh": ""
            },
            {
              "en": "The mirror pushes the ray through the same angle.",
              "zh": ""
            },
            {
              "en": "The angle of incidence stays unchanged as it turns.",
              "zh": ""
            },
            {
              "en": "The normal stays fixed while the mirror rotates.",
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
            "en": "As a girl approaches a plane mirror, what happens to her image?",
            "zh": ""
          },
          "options": [
            {
              "en": "It remains fixed behind the mirror surface throughout.",
              "zh": ""
            },
            {
              "en": "It moves closer, staying equally far behind the mirror.",
              "zh": ""
            },
            {
              "en": "It moves away from the mirror surface throughout.",
              "zh": ""
            },
            {
              "en": "It moves at a different speed from her.",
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
              "en": "Clockwise, as on the real clock",
              "zh": ""
            },
            {
              "en": "The same way, but more slowly",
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
            "en": "Why can you see your face clearly in a mirror, but not in a white wall?",
            "zh": ""
          },
          "options": [
            {
              "en": "The wall absorbs all the light falling on it.",
              "zh": ""
            },
            {
              "en": "The wall reflects regularly, while the mirror scatters light.",
              "zh": ""
            },
            {
              "en": "The mirror emits its own light to form an image.",
              "zh": ""
            },
            {
              "en": "The mirror reflects regularly, keeping rays from each point together.",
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
            "en": "Why is light frequency unchanged when light enters glass from air?",
            "zh": ""
          },
          "options": [
            {
              "en": "It rises on entry and falls on exit.",
              "zh": ""
            },
            {
              "en": "The light source determines the wave frequency.",
              "zh": ""
            },
            {
              "en": "The speed of light determines the wave frequency.",
              "zh": ""
            },
            {
              "en": "It changes too little at the boundary to notice.",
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
            "en": "Why does light's wavelength shorten when it enters glass from air?",
            "zh": ""
          },
          "options": [
            {
              "en": "Its frequency increases, shortening the wavelength.",
              "zh": ""
            },
            {
              "en": "Glass absorbs some crests, leaving fewer behind.",
              "zh": ""
            },
            {
              "en": "Its frequency is unchanged, but it slows down.",
              "zh": ""
            },
            {
              "en": "Bending makes it appear shorter, though wavelength is unchanged.",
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
            "en": "Light enters glass from air at an angle. Why does it bend towards the normal?",
            "zh": ""
          },
          "options": [
            {
              "en": "It speeds up on entering the glass.",
              "zh": ""
            },
            {
              "en": "The glass pulls light towards its centre.",
              "zh": ""
            },
            {
              "en": "The light's frequency decreases inside the glass.",
              "zh": ""
            },
            {
              "en": "It slows down on entering the glass.",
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
            "en": "Why is light along the normal not bent entering glass?",
            "zh": ""
          },
          "options": [
            {
              "en": "The whole wavefront enters the glass at once.",
              "zh": ""
            },
            {
              "en": "Light along the normal does not slow in glass.",
              "zh": ""
            },
            {
              "en": "Glass has no refractive index along the normal.",
              "zh": ""
            },
            {
              "en": "Light reflects straight back along the normal.",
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
            "en": "Why does a critical angle occur for glass-to-air, not air-to-glass?",
            "zh": ""
          },
          "options": [
            {
              "en": "Glass reflects light, whereas air does not.",
              "zh": ""
            },
            {
              "en": "Away-from-normal bending needs a less dense medium.",
              "zh": ""
            },
            {
              "en": "Light speeds up from air into glass.",
              "zh": ""
            },
            {
              "en": "Critical angle depends on light colour alone.",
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
            "en": "What happens when incidence in glass exceeds the critical angle?",
            "zh": ""
          },
          "options": [
            {
              "en": "The refracted ray bends back towards the normal.",
              "zh": ""
            },
            {
              "en": "Light enters air with a longer wavelength.",
              "zh": ""
            },
            {
              "en": "No light is refracted out of the glass.",
              "zh": ""
            },
            {
              "en": "The light is absorbed at the boundary.",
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
            "en": "A pool looks shallower than it is because light from the bottom",
            "zh": ""
          },
          "options": [
            {
              "en": "reflects off the water surface before reaching the eye.",
              "zh": ""
            },
            {
              "en": "is absorbed by water before reaching the eye.",
              "zh": ""
            },
            {
              "en": "refracts away from normal at surface",
              "zh": ""
            },
            {
              "en": "travels straight from the bottom to the eye.",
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
              "en": "Light is refracted out of the fibre into the air",
              "zh": ""
            },
            {
              "en": "The fibre absorbs any light that tries to leave",
              "zh": ""
            },
            {
              "en": "Light always travels in a straight line",
              "zh": ""
            },
            {
              "en": "Light hits the inside beyond the critical angle",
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
            "en": "Why can a pond surface act as a mirror to a fish below?",
            "zh": ""
          },
          "options": [
            {
              "en": "Light beyond the critical angle is totally internally reflected.",
              "zh": ""
            },
            {
              "en": "Water always reflects all light reaching it.",
              "zh": ""
            },
            {
              "en": "The surface absorbs then re-emits light.",
              "zh": ""
            },
            {
              "en": "Light changes frequency at the surface.",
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
              "en": "Lens absorbs outer rays, so only middle rays pass",
              "zh": ""
            },
            {
              "en": "Refraction at its surfaces bends rays towards the principal axis.",
              "zh": ""
            },
            {
              "en": "Lens increases light speed, which pulls rays together",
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
              "en": "It reflects rays away from the axis.",
              "zh": ""
            },
            {
              "en": "Thicker in the middle, bending rays inwards",
              "zh": ""
            },
            {
              "en": "Slows middle rays more, turning them inwards",
              "zh": ""
            },
            {
              "en": "Refraction bends rays away from the axis.",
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
              "en": "Real image: rays meet and can form on a screen",
              "zh": ""
            },
            {
              "en": "A real image is always upright",
              "zh": ""
            },
            {
              "en": "Real image only by reflection",
              "zh": ""
            },
            {
              "en": "A virtual image can form on a screen",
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
            "en": "Why is the image virtual for an object within a convex lens's focal length?",
            "zh": ""
          },
          "options": [
            {
              "en": "Rays meet beyond it as a tiny image.",
              "zh": ""
            },
            {
              "en": "Rays diverge after refraction through the lens.",
              "zh": ""
            },
            {
              "en": "Rays reflect back towards the object.",
              "zh": ""
            },
            {
              "en": "Rays become parallel and meet at infinity.",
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
            "en": "The top half of a convex lens is covered. What happens to the real image?",
            "zh": ""
          },
          "options": [
            {
              "en": "Only the bottom half of the image forms.",
              "zh": ""
            },
            {
              "en": "Only the top half of the image forms.",
              "zh": ""
            },
            {
              "en": "The whole image forms, but dimmer.",
              "zh": ""
            },
            {
              "en": "The image becomes the opposite way up.",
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
            "en": "A convex lens forms a virtual image in which case?",
            "zh": ""
          },
          "options": [
            {
              "en": "Beyond 2f, it forms a real diminished image.",
              "zh": ""
            },
            {
              "en": "Inside f, outgoing rays diverge from the lens.",
              "zh": ""
            },
            {
              "en": "Between f and 2f, it forms a real magnified image.",
              "zh": ""
            },
            {
              "en": "At infinity, the image forms at the focal plane.",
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
              "en": "real and inverted",
              "zh": ""
            },
            {
              "en": "real and magnified",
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
            "en": "Where must the object be for a magnifying glass to work?",
            "zh": ""
          },
          "options": [
            {
              "en": "Beyond 2f, giving real diminished image.",
              "zh": ""
            },
            {
              "en": "At 2f, giving real same-size image.",
              "zh": ""
            },
            {
              "en": "Between f and 2f, giving real magnified image.",
              "zh": ""
            },
            {
              "en": "Inside focal length, giving virtual magnified image.",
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
              "en": "The same point on the axis as the object",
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
              "en": "maximum speed of a particle",
              "zh": ""
            },
            {
              "en": "maximum frequency of particle oscillation",
              "zh": ""
            },
            {
              "en": "displacement from equilibrium position",
              "zh": ""
            },
            {
              "en": "distance between neighbouring crests",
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
            "en": "A leaf bobs as water waves pass. This shows that waves",
            "zh": ""
          },
          "options": [
            {
              "en": "carry water along with them.",
              "zh": ""
            },
            {
              "en": "push water from source to leaf.",
              "zh": ""
            },
            {
              "en": "carry matter rather than energy.",
              "zh": ""
            },
            {
              "en": "carry energy, while water stays roughly in place.",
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
            "en": "What distinguishes transverse waves from longitudinal waves?",
            "zh": ""
          },
          "options": [
            {
              "en": "Their particles vibrate perpendicular to the direction of travel.",
              "zh": ""
            },
            {
              "en": "Their particles travel along with the wave itself.",
              "zh": ""
            },
            {
              "en": "They need a medium, whereas longitudinal waves do not.",
              "zh": ""
            },
            {
              "en": "They carry energy, whereas longitudinal waves do not.",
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
            "en": "The period of a wave is the time taken for",
            "zh": ""
          },
          "options": [
            {
              "en": "the wave to travel one metre",
              "zh": ""
            },
            {
              "en": "one complete vibration",
              "zh": ""
            },
            {
              "en": "the amplitude to double",
              "zh": ""
            },
            {
              "en": "ten crests to pass a point",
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
            "en": "What does a larger wave amplitude mean?",
            "zh": ""
          },
          "options": [
            {
              "en": "Particles vibrate more times each second.",
              "zh": ""
            },
            {
              "en": "Wave crests are farther apart.",
              "zh": ""
            },
            {
              "en": "Particles move farther from their equilibrium positions.",
              "zh": ""
            },
            {
              "en": "Wave travels faster through the medium.",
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
            "en": "Which graph allows wavelength to be read directly?",
            "zh": ""
          },
          "options": [
            {
              "en": "A graph of displacement against time for one particle.",
              "zh": ""
            },
            {
              "en": "A graph of wave speed against time.",
              "zh": ""
            },
            {
              "en": "A graph of frequency against wave amplitude.",
              "zh": ""
            },
            {
              "en": "A graph of displacement against distance at one instant.",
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
              "en": "Displacement against time for one particle of the medium.",
              "zh": ""
            },
            {
              "en": "Displacement against distance along the wave at one moment.",
              "zh": ""
            },
            {
              "en": "Wavelength against speed.",
              "zh": ""
            },
            {
              "en": "Amplitude against distance.",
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
            "en": "Two same-type waves in one medium have the same frequency but differ in amplitude. Which statement is correct?",
            "zh": ""
          },
          "options": [
            {
              "en": "The wave with larger amplitude travels faster.",
              "zh": ""
            },
            {
              "en": "The wave with larger amplitude has higher frequency.",
              "zh": ""
            },
            {
              "en": "The larger-amplitude wave carries more energy; speeds are equal.",
              "zh": ""
            },
            {
              "en": "Both waves carry the same amount of energy.",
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
            "en": "What does wave frequency measure?",
            "zh": ""
          },
          "options": [
            {
              "en": "The time for one complete vibration",
              "zh": ""
            },
            {
              "en": "The number of complete vibrations each second",
              "zh": ""
            },
            {
              "en": "The distance between successive crests",
              "zh": ""
            },
            {
              "en": "The maximum displacement from equilibrium",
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
              "en": "greater speed",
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
            "en": "In a transverse wave, particles vibrate",
            "zh": ""
          },
          "options": [
            {
              "en": "parallel to the direction of travel.",
              "zh": ""
            },
            {
              "en": "opposite to the direction of travel.",
              "zh": ""
            },
            {
              "en": "only at crests and troughs.",
              "zh": ""
            },
            {
              "en": "at right angles to the direction of travel.",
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
            "en": "Two particles in a wave are one wavelength apart. How do they move?",
            "zh": ""
          },
          "options": [
            {
              "en": "Out of phase: one crest against one trough.",
              "zh": ""
            },
            {
              "en": "In opposite directions during their whole oscillation.",
              "zh": ""
            },
            {
              "en": "One stays still while the other oscillates.",
              "zh": ""
            },
            {
              "en": "In phase, moving together and reaching peaks together.",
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
            "en": "In a longitudinal wave, what is a compression?",
            "zh": ""
          },
          "options": [
            {
              "en": "A region where the particles are closer together",
              "zh": ""
            },
            {
              "en": "The crest, or highest point, of the wave",
              "zh": ""
            },
            {
              "en": "The trough, or lowest point, of the wave",
              "zh": ""
            },
            {
              "en": "Particles vibrating at right angles to the travel direction",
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
            "en": "After a pulse passes a point on a rope, what happens to that point?",
            "zh": ""
          },
          "options": [
            {
              "en": "It travels along the rope with the pulse.",
              "zh": ""
            },
            {
              "en": "It returns to its original position.",
              "zh": ""
            },
            {
              "en": "It keeps moving away from the rope.",
              "zh": ""
            },
            {
              "en": "It stays at the highest position reached.",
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
            "en": "Waves A and B are the same type and frequency. Wave A has the larger amplitude. Which carries more energy?",
            "zh": ""
          },
          "options": [
            {
              "en": "Wave A",
              "zh": ""
            },
            {
              "en": "Wave B",
              "zh": ""
            },
            {
              "en": "Both carry equal energy",
              "zh": ""
            },
            {
              "en": "Neither carries energy",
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
            "en": "What is a wavefront on a wave?",
            "zh": ""
          },
          "options": [
            {
              "en": "It joins a crest directly to the next trough.",
              "zh": ""
            },
            {
              "en": "Particles travel along it together with the wave.",
              "zh": ""
            },
            {
              "en": "It joins in-phase points, such as on a crest.",
              "zh": ""
            },
            {
              "en": "It is a line showing the wave amplitude.",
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
            "en": "A standing wave is formed when two waves of the same frequency and amplitude travel in",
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
              "en": "another wave only",
              "zh": ""
            },
            {
              "en": "a boundary, and partly returns",
              "zh": ""
            },
            {
              "en": "a point source",
              "zh": ""
            },
            {
              "en": "a vacuum with no medium",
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
              "en": "frequency in the new medium",
              "zh": ""
            },
            {
              "en": "speed in the new medium",
              "zh": ""
            },
            {
              "en": "amplitude at the boundary",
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
            "en": "When two waves meet, how is the medium's displacement there found?",
            "zh": ""
          },
          "options": [
            {
              "en": "Add both waves' displacements there, including direction.",
              "zh": ""
            },
            {
              "en": "Take only the larger displacement there.",
              "zh": ""
            },
            {
              "en": "Multiply both displacements to get resultant displacement.",
              "zh": ""
            },
            {
              "en": "Add only the two amplitudes together.",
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
            "en": "At interference cancellation points, the medium hardly moves. What happens to the wave energy?",
            "zh": ""
          },
          "options": [
            {
              "en": "It is destroyed at the cancellation points.",
              "zh": ""
            },
            {
              "en": "It is redistributed, with more at reinforcement points.",
              "zh": ""
            },
            {
              "en": "It becomes heat throughout the whole pattern.",
              "zh": ""
            },
            {
              "en": "It is reflected back to the sources.",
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
            "en": "Two sources form a stable interference pattern only if coherent. Coherent means they have",
            "zh": ""
          },
          "options": [
            {
              "en": "the same amplitude, regardless of frequency or phase",
              "zh": ""
            },
            {
              "en": "the same position, so their waves always overlap",
              "zh": ""
            },
            {
              "en": "the same frequency and a constant phase difference",
              "zh": ""
            },
            {
              "en": "waves travelling the same way, regardless of frequency",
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
              "en": "The string does not vibrate at all",
              "zh": ""
            },
            {
              "en": "Energy is destroyed at the nodes",
              "zh": ""
            },
            {
              "en": "Stationary waves have zero amplitude everywhere",
              "zh": ""
            },
            {
              "en": "Oppositely travelling waves carry energy both ways",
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
            "en": "How does a stationary wave differ from a progressive wave?",
            "zh": ""
          },
          "options": [
            {
              "en": "Its pattern stays put; a progressive pattern travels.",
              "zh": ""
            },
            {
              "en": "Every string point vibrates with equal amplitude.",
              "zh": ""
            },
            {
              "en": "Its particles travel along the string.",
              "zh": ""
            },
            {
              "en": "Progressive waves have fixed nodes; stationary waves do not.",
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
            "en": "Adjacent nodes in a stationary wave are separated by",
            "zh": ""
          },
          "options": [
            {
              "en": "one wavelength",
              "zh": ""
            },
            {
              "en": "half a wavelength",
              "zh": ""
            },
            {
              "en": "a quarter of a wavelength",
              "zh": ""
            },
            {
              "en": "two wavelengths",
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
              "en": "almost zero; vacuum stops waves",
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
              "en": "about \\(3 \\times 10^{8}\\ \\text{m s}^{-1}\\)",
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
            "en": "Why can electromagnetic waves cross a vacuum while sound cannot?",
            "zh": ""
          },
          "options": [
            {
              "en": "Sound and electromagnetic waves both need air particles.",
              "zh": ""
            },
            {
              "en": "Electromagnetic waves need no medium, but sound does.",
              "zh": ""
            },
            {
              "en": "Sound needs a vacuum, but electromagnetic waves need air.",
              "zh": ""
            },
            {
              "en": "A vacuum carries sound but blocks electromagnetic waves.",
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
            "en": "Which electromagnetic wave has the longest wavelength?",
            "zh": ""
          },
          "options": [
            {
              "en": "gamma rays",
              "zh": ""
            },
            {
              "en": "X-rays",
              "zh": ""
            },
            {
              "en": "radio waves",
              "zh": ""
            },
            {
              "en": "ultraviolet",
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
            "en": "Which electromagnetic wave has the shortest wavelength?",
            "zh": ""
          },
          "options": [
            {
              "en": "radio waves",
              "zh": ""
            },
            {
              "en": "microwaves",
              "zh": ""
            },
            {
              "en": "ultraviolet rays",
              "zh": ""
            },
            {
              "en": "gamma rays",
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
            "en": "Radio waves and X-rays travel through a vacuum. Which statement is correct?",
            "zh": ""
          },
          "options": [
            {
              "en": "They travel at the same speed.",
              "zh": ""
            },
            {
              "en": "Radio waves travel faster.",
              "zh": ""
            },
            {
              "en": "X-rays travel faster.",
              "zh": ""
            },
            {
              "en": "Their speeds depend on their amplitudes.",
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
            "en": "When does Δy = λD/a apply to double-slit fringes?",
            "zh": ""
          },
          "options": [
            {
              "en": "Slit separation a greatly exceeds distance D.",
              "zh": ""
            },
            {
              "en": "Distance D greatly exceeds slit separation a.",
              "zh": ""
            },
            {
              "en": "Wavelength λ greatly exceeds distance D.",
              "zh": ""
            },
            {
              "en": "The screen is very close to the slits.",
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
              "en": "The slits themselves are equally spaced",
              "zh": ""
            },
            {
              "en": "The screen reflects light only at equal angles",
              "zh": ""
            },
            {
              "en": "Path difference changes steadily along screen",
              "zh": ""
            },
            {
              "en": "The screen absorbs light equally there",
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
            "en": "What happens to double-slit fringe spacing when red light is replaced by blue?",
            "zh": ""
          },
          "options": [
            {
              "en": "It increases because blue light has longer wavelength.",
              "zh": ""
            },
            {
              "en": "It stays exactly the same as before.",
              "zh": ""
            },
            {
              "en": "Fringes disappear because blue light cannot interfere.",
              "zh": ""
            },
            {
              "en": "It decreases because blue light has shorter wavelength.",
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
            "en": "What pattern does white light make in a double-slit experiment?",
            "zh": ""
          },
          "options": [
            {
              "en": "The centre is white, with coloured fringes of differing spacings.",
              "zh": ""
            },
            {
              "en": "Fringes are white throughout because colours share one wavelength.",
              "zh": ""
            },
            {
              "en": "The centre is dark because colours cancel there.",
              "zh": ""
            },
            {
              "en": "Fringes are coloured, with red at the centre.",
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
              "en": "Speed, about 3 × 10^8 m/s",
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
              "en": "the same wavelength and frequency",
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
            "en": "In a double-slit experiment, the slits are moved farther apart. The bright fringes become",
            "zh": ""
          },
          "options": [
            {
              "en": "more widely spaced.",
              "zh": ""
            },
            {
              "en": "more closely spaced.",
              "zh": ""
            },
            {
              "en": "unchanged in spacing.",
              "zh": ""
            },
            {
              "en": "absent from the screen.",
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
            "en": "Which visible colour has the highest frequency?",
            "zh": ""
          },
          "options": [
            {
              "en": "red",
              "zh": ""
            },
            {
              "en": "violet",
              "zh": ""
            },
            {
              "en": "green",
              "zh": ""
            },
            {
              "en": "yellow",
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
            "en": "When does light through a narrow slit spread most noticeably?",
            "zh": ""
          },
          "options": [
            {
              "en": "When slit width greatly exceeds the wavelength.",
              "zh": ""
            },
            {
              "en": "When light is brighter and spreads sideways.",
              "zh": ""
            },
            {
              "en": "When slit width is about one wavelength.",
              "zh": ""
            },
            {
              "en": "When the slit is glass and bends light.",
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
              "en": "The same wavelength in a vacuum",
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
            "en": "Why must two light sources be coherent for stable interference?",
            "zh": ""
          },
          "options": [
            {
              "en": "So both beams have the same brightness.",
              "zh": ""
            },
            {
              "en": "So they emit different wavelengths of light.",
              "zh": ""
            },
            {
              "en": "So both beams are polarised in the same way.",
              "zh": ""
            },
            {
              "en": "So their phase difference stays constant.",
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
            "en": "What path difference produces a bright fringe in a double-slit pattern?",
            "zh": ""
          },
          "options": [
            {
              "en": "A whole number of wavelengths.",
              "zh": ""
            },
            {
              "en": "An odd number of half-wavelengths.",
              "zh": ""
            },
            {
              "en": "Half a wavelength, whatever the fringe position.",
              "zh": ""
            },
            {
              "en": "Zero only, at the central bright fringe.",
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
        }
      ]
    },
    {
      "id": "3D",
      "file": "img/scientists/3D_rayleigh.webp",
      "zone": "3",
      "chineseName": "瑞利",
      "englishName": "Lord Rayleigh",
      "standNameZh": "聲波共鳴",
      "standNameEn": "Sound Resonance",
      "formula": "d = \\frac{vt}{2}",
      "life": "1842 – 1919",
      "stats": {
        "power": 58,
        "speed": 68,
        "range": 76,
        "intel": 92
      },
      "bio": {
        "zh": "『聲波共鳴』—— 瑞利撰寫《聲學理論》奠定現代聲學基礎。他的替身能駕馭縱波振動與回聲共振，精準操控聲速與音調。",
        "en": "『Sound Resonance』— Author of The Theory of Sound, Rayleigh commands longitudinal vibrations, echoes, and acoustic resonance."
      },
      "concepts": [
        {
          "name": {
            "zh": "聲波本質",
            "en": "Nature of Sound"
          },
          "desc": {
            "zh": "聲波是必須透過介質傳播的縱波，在真空中無法傳播。",
            "en": "Sound is a longitudinal wave requiring a medium; it cannot travel through a vacuum."
          }
        },
        {
          "name": {
            "zh": "響度與音調",
            "en": "Loudness and Pitch"
          },
          "desc": {
            "zh": "響度由振幅決定，音調由頻率決定，音色由波形決定。",
            "en": "Loudness depends on amplitude, pitch on frequency, and quality on waveform."
          }
        },
        {
          "name": {
            "zh": "回聲與超聲波",
            "en": "Echo and Ultrasound"
          },
          "formula": "d = \\frac{vt}{2}",
          "desc": {
            "zh": "超聲波頻率高於 20 kHz，常用於聲納測距與醫學成像。",
            "en": "Ultrasound (>20 kHz) is used in sonar ranging and medical imaging."
          }
        }
      ],
      "questions": [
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
          "topic": "3D-1",
          "qid": "3D-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Why can sound not travel through a vacuum?",
            "zh": ""
          },
          "options": [
            {
              "en": "Sound crosses vacuums too slowly to be useful.",
              "zh": ""
            },
            {
              "en": "A vacuum reflects sound back to its source.",
              "zh": ""
            },
            {
              "en": "Sound needs vibrating particles to pass it on.",
              "zh": ""
            },
            {
              "en": "Sound is transverse, unlike waves crossing vacuums.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3D-1",
          "qid": "3D-q2"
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
          "topic": "3D-1",
          "qid": "3D-q3"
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
          "topic": "3D-1",
          "qid": "3D-q4"
        },
        {
          "title": "",
          "q": {
            "en": "The speed of sound in air is about",
            "zh": ""
          },
          "options": [
            {
              "en": "34 m/s",
              "zh": ""
            },
            {
              "en": "3400 m/s",
              "zh": ""
            },
            {
              "en": "340 000 m/s",
              "zh": ""
            },
            {
              "en": "340 m/s",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3D-1",
          "qid": "3D-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Sound enters water from air and speeds up. What happens to its wavelength, and why?",
            "zh": ""
          },
          "options": [
            {
              "en": "It lengthens because frequency stays the same.",
              "zh": ""
            },
            {
              "en": "It shortens because sound speeds up.",
              "zh": ""
            },
            {
              "en": "It stays unchanged because water has no effect.",
              "zh": ""
            },
            {
              "en": "It lengthens because frequency increases in water.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3D-1",
          "qid": "3D-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Two notes share pitch and loudness but sound different. What differs?",
            "zh": ""
          },
          "options": [
            {
              "en": "Their frequencies, despite having exactly the same pitch.",
              "zh": ""
            },
            {
              "en": "Their waveforms, giving each note its timbre or quality.",
              "zh": ""
            },
            {
              "en": "Their amplitudes, despite having exactly the same loudness.",
              "zh": ""
            },
            {
              "en": "Their speeds as they travel through the air.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3D-1",
          "qid": "3D-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Why is an echo from a wall heard as a separate sound?",
            "zh": ""
          },
          "options": [
            {
              "en": "The reflected sound has a different frequency.",
              "zh": ""
            },
            {
              "en": "The reflected sound travels faster through air.",
              "zh": ""
            },
            {
              "en": "It returns after a gap long enough to distinguish.",
              "zh": ""
            },
            {
              "en": "The wall produces a new, unrelated sound.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3D-1",
          "qid": "3D-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Why can you hear, but not see, someone around a corner?",
            "zh": ""
          },
          "options": [
            {
              "en": "Sound travels faster than light around corners.",
              "zh": ""
            },
            {
              "en": "Air absorbs light but lets sound through freely.",
              "zh": ""
            },
            {
              "en": "Sound reflects off walls; light passes through them.",
              "zh": ""
            },
            {
              "en": "Sound diffracts strongly as its wavelength matches the opening.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3D-1",
          "qid": "3D-q9"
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
          "topic": "3D-1",
          "qid": "3D-q10"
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
          "topic": "3D-1",
          "qid": "3D-q11"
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
          "topic": "3D-1",
          "qid": "3D-q12"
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
          "topic": "3D-1",
          "qid": "3D-q13"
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
          "topic": "3D-1",
          "qid": "3D-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Between two loudspeakers playing the same note, some places are very quiet. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "Waves from the speakers arrive out of phase there.",
              "zh": ""
            },
            {
              "en": "Sound energy is absorbed by the air there.",
              "zh": ""
            },
            {
              "en": "The sound becomes too high-pitched to hear there.",
              "zh": ""
            },
            {
              "en": "Both speakers stop vibrating at those places.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3D-1",
          "qid": "3D-q15"
        },
        {
          "title": "",
          "q": {
            "en": "On a warm day, sound travels faster in air than on a cold day. Why?",
            "zh": ""
          },
          "options": [
            {
              "en": "Warm air has more particles",
              "zh": ""
            },
            {
              "en": "The air particles move faster when the air is warmer",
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
          "topic": "3D-1",
          "qid": "3D-q16"
        },
        {
          "title": "",
          "q": {
            "en": "A ship measures the return time of a sound echo from the seabed. Why halve the sound's travel distance?",
            "zh": ""
          },
          "options": [
            {
              "en": "Half the sound energy is absorbed by the seabed.",
              "zh": ""
            },
            {
              "en": "Sound travels more slowly on the return trip.",
              "zh": ""
            },
            {
              "en": "The sound travels down to the seabed and back.",
              "zh": ""
            },
            {
              "en": "The echo has half the original frequency.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3D-1",
          "qid": "3D-q17"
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
          "topic": "3D-1",
          "qid": "3D-q18"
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
          "topic": "3D-1",
          "qid": "3D-q19"
        },
        {
          "title": "",
          "q": {
            "en": "A musical note sounds higher in pitch mainly because it has a higher",
            "zh": ""
          },
          "options": [
            {
              "en": "amplitude.",
              "zh": ""
            },
            {
              "en": "frequency.",
              "zh": ""
            },
            {
              "en": "speed in air.",
              "zh": ""
            },
            {
              "en": "wavelength.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3D-1",
          "qid": "3D-q20"
        }
      ]
    },
    {
      "id": "3E",
      "file": "img/scientists/3E_hertz.webp",
      "zone": "3",
      "chineseName": "赫茲",
      "englishName": "Heinrich Hertz",
      "standNameZh": "電磁波譜",
      "standNameEn": "Electromagnetic Spectrum",
      "formula": "c = f\\lambda",
      "life": "1857 – 1894",
      "stats": {
        "power": 68,
        "speed": 95,
        "range": 92,
        "intel": 89
      },
      "bio": {
        "zh": "『電磁波譜』—— 赫茲首次在實驗室產生並探測無線電波，證明電磁波以光速傳播。他的替身能橫跨無線電波至伽馬射線的整個光譜。",
        "en": "『Electromagnetic Spectrum』— Hertz first generated and detected radio waves, proving EM waves travel at the speed of light."
      },
      "concepts": [
        {
          "name": {
            "zh": "電磁波性質",
            "en": "EM Wave Properties"
          },
          "formula": "c = f\\lambda",
          "desc": {
            "zh": "所有電磁波皆為橫波，在真空中以相同光速 c 傳播。",
            "en": "All EM waves are transverse and travel at speed c in a vacuum."
          }
        },
        {
          "name": {
            "zh": "波譜排列",
            "en": "Spectrum Order"
          },
          "desc": {
            "zh": "波長由長至短：無線電波、微波、紅外線、可見光、紫外線、X射線、伽馬射線。",
            "en": "Decreasing wavelength: radio, microwave, IR, visible, UV, X-ray, gamma ray."
          }
        },
        {
          "name": {
            "zh": "頻率單位赫茲",
            "en": "Hertz (Hz)"
          },
          "desc": {
            "zh": "頻率代表每秒完成的振動次數，國際單位以赫茲命名。",
            "en": "Frequency measures cycles per second, named in honour of Heinrich Hertz."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "All electromagnetic waves in a vacuum share the same",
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
              "en": "frequency",
              "zh": ""
            },
            {
              "en": "energy",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3E-1",
          "qid": "3E-q1"
        },
        {
          "title": "",
          "q": {
            "en": "Which type of wave are all electromagnetic waves?",
            "zh": ""
          },
          "options": [
            {
              "en": "longitudinal",
              "zh": ""
            },
            {
              "en": "transverse",
              "zh": ""
            },
            {
              "en": "mechanical",
              "zh": ""
            },
            {
              "en": "standing",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3E-1",
          "qid": "3E-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Which EM wave has the longest wavelength?",
            "zh": ""
          },
          "options": [
            {
              "en": "gamma rays",
              "zh": ""
            },
            {
              "en": "X-rays",
              "zh": ""
            },
            {
              "en": "radio waves",
              "zh": ""
            },
            {
              "en": "ultraviolet",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3E-1",
          "qid": "3E-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Which EM wave has the highest frequency?",
            "zh": ""
          },
          "options": [
            {
              "en": "radio waves",
              "zh": ""
            },
            {
              "en": "microwaves",
              "zh": ""
            },
            {
              "en": "infrared",
              "zh": ""
            },
            {
              "en": "gamma rays",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3E-1",
          "qid": "3E-q4"
        },
        {
          "title": "",
          "q": {
            "en": "Which EM wave needs NO medium to travel?",
            "zh": ""
          },
          "options": [
            {
              "en": "all EM waves",
              "zh": ""
            },
            {
              "en": "sound waves",
              "zh": ""
            },
            {
              "en": "water waves",
              "zh": ""
            },
            {
              "en": "ultrasound",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3E-1",
          "qid": "3E-q5"
        },
        {
          "title": "",
          "q": {
            "en": "In order of decreasing wavelength, which follows visible light?",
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
              "en": "microwaves",
              "zh": ""
            },
            {
              "en": "radio waves",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3E-1",
          "qid": "3E-q6"
        },
        {
          "title": "",
          "q": {
            "en": "Thermal imaging cameras mainly detect",
            "zh": ""
          },
          "options": [
            {
              "en": "ultraviolet",
              "zh": ""
            },
            {
              "en": "X-rays",
              "zh": ""
            },
            {
              "en": "infrared",
              "zh": ""
            },
            {
              "en": "microwaves",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3E-1",
          "qid": "3E-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Which EM wave is used in TV remote controls?",
            "zh": ""
          },
          "options": [
            {
              "en": "gamma rays",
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
              "en": "infrared",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3E-1",
          "qid": "3E-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Satellite communication mainly uses",
            "zh": ""
          },
          "options": [
            {
              "en": "microwaves",
              "zh": ""
            },
            {
              "en": "gamma rays",
              "zh": ""
            },
            {
              "en": "ultraviolet",
              "zh": ""
            },
            {
              "en": "X-rays",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3E-1",
          "qid": "3E-q9"
        },
        {
          "title": "",
          "q": {
            "en": "Which EM wave causes water molecules in food to heat up?",
            "zh": ""
          },
          "options": [
            {
              "en": "X-rays",
              "zh": ""
            },
            {
              "en": "microwaves",
              "zh": ""
            },
            {
              "en": "gamma rays",
              "zh": ""
            },
            {
              "en": "ultraviolet",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3E-1",
          "qid": "3E-q10"
        },
        {
          "title": "",
          "q": {
            "en": "Excessive exposure to which EM wave causes sunburn?",
            "zh": ""
          },
          "options": [
            {
              "en": "radio waves",
              "zh": ""
            },
            {
              "en": "infrared",
              "zh": ""
            },
            {
              "en": "ultraviolet",
              "zh": ""
            },
            {
              "en": "microwaves",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3E-1",
          "qid": "3E-q11"
        },
        {
          "title": "",
          "q": {
            "en": "Which EM wave is used to detect broken bones?",
            "zh": ""
          },
          "options": [
            {
              "en": "radio waves",
              "zh": ""
            },
            {
              "en": "microwaves",
              "zh": ""
            },
            {
              "en": "infrared",
              "zh": ""
            },
            {
              "en": "X-rays",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3E-1",
          "qid": "3E-q12"
        },
        {
          "title": "",
          "q": {
            "en": "Which EM wave is used in radiotherapy to kill cancer cells?",
            "zh": ""
          },
          "options": [
            {
              "en": "gamma rays",
              "zh": ""
            },
            {
              "en": "radio waves",
              "zh": ""
            },
            {
              "en": "microwaves",
              "zh": ""
            },
            {
              "en": "visible light",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3E-1",
          "qid": "3E-q13"
        },
        {
          "title": "",
          "q": {
            "en": "Within visible light, which colour has the longest wavelength?",
            "zh": ""
          },
          "options": [
            {
              "en": "violet",
              "zh": ""
            },
            {
              "en": "red",
              "zh": ""
            },
            {
              "en": "blue",
              "zh": ""
            },
            {
              "en": "green",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3E-1",
          "qid": "3E-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Within visible light, which colour has the highest frequency?",
            "zh": ""
          },
          "options": [
            {
              "en": "red",
              "zh": ""
            },
            {
              "en": "orange",
              "zh": ""
            },
            {
              "en": "violet",
              "zh": ""
            },
            {
              "en": "yellow",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3E-1",
          "qid": "3E-q15"
        },
        {
          "title": "",
          "q": {
            "en": "When frequency of an EM wave doubles in vacuum, its wavelength",
            "zh": ""
          },
          "options": [
            {
              "en": "doubles",
              "zh": ""
            },
            {
              "en": "stays same",
              "zh": ""
            },
            {
              "en": "quadruples",
              "zh": ""
            },
            {
              "en": "halves",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3E-1",
          "qid": "3E-q16"
        },
        {
          "title": "",
          "q": {
            "en": "Which EM wave is used to check counterfeit banknotes?",
            "zh": ""
          },
          "options": [
            {
              "en": "ultraviolet",
              "zh": ""
            },
            {
              "en": "infrared",
              "zh": ""
            },
            {
              "en": "radio waves",
              "zh": ""
            },
            {
              "en": "microwaves",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "3E-1",
          "qid": "3E-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Compared with X-rays, infrared radiation has",
            "zh": ""
          },
          "options": [
            {
              "en": "higher frequency",
              "zh": ""
            },
            {
              "en": "longer wavelength",
              "zh": ""
            },
            {
              "en": "higher speed in vacuum",
              "zh": ""
            },
            {
              "en": "greater penetrating power",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "3E-1",
          "qid": "3E-q18"
        },
        {
          "title": "",
          "q": {
            "en": "Which property changes when light enters glass from air?",
            "zh": ""
          },
          "options": [
            {
              "en": "frequency only",
              "zh": ""
            },
            {
              "en": "period only",
              "zh": ""
            },
            {
              "en": "speed and wavelength",
              "zh": ""
            },
            {
              "en": "colour and frequency",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "3E-1",
          "qid": "3E-q19"
        },
        {
          "title": "",
          "q": {
            "en": "Airport luggage scanners use",
            "zh": ""
          },
          "options": [
            {
              "en": "radio waves",
              "zh": ""
            },
            {
              "en": "microwaves",
              "zh": ""
            },
            {
              "en": "infrared",
              "zh": ""
            },
            {
              "en": "X-rays",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "3E-1",
          "qid": "3E-q20"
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
            "en": "Why does rubbing a plastic rod with cloth charge it?",
            "zh": ""
          },
          "options": [
            {
              "en": "Electrons transfer between rod and cloth.",
              "zh": ""
            },
            {
              "en": "Protons transfer from rod to cloth.",
              "zh": ""
            },
            {
              "en": "Rubbing creates entirely new electric charges.",
              "zh": ""
            },
            {
              "en": "Atoms become free electrons and leave.",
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
            "en": "What does Coulomb's law state for two point charges?",
            "zh": ""
          },
          "options": [
            {
              "en": "It varies as q₁q₂ and inversely as r².",
              "zh": ""
            },
            {
              "en": "It is proportional to q₁ + q₂, not their product.",
              "zh": ""
            },
            {
              "en": "It is proportional to r² and increases with separation.",
              "zh": ""
            },
            {
              "en": "It is independent of both charge and their separation.",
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
            "en": "Electric field strength at a point is defined as the",
            "zh": ""
          },
          "options": [
            {
              "en": "force multiplied by the charge placed there",
              "zh": ""
            },
            {
              "en": "force per unit positive charge placed there",
              "zh": ""
            },
            {
              "en": "charge per unit force acting there",
              "zh": ""
            },
            {
              "en": "force per unit mass placed there",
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
            "en": "Two charged spheres repel each other. Why does this not prove both are positive?",
            "zh": ""
          },
          "options": [
            {
              "en": "Unlike charges repel, so charges could be opposite.",
              "zh": ""
            },
            {
              "en": "Repulsion proves both spheres are positively charged.",
              "zh": ""
            },
            {
              "en": "Both spheres could instead be negatively charged.",
              "zh": ""
            },
            {
              "en": "Neutral spheres repel each other in this way.",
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
            "en": "What defines electric field direction at a point?",
            "zh": ""
          },
          "options": [
            {
              "en": "Force on a small negative test charge defines it.",
              "zh": ""
            },
            {
              "en": "Electron motion in a nearby wire defines it.",
              "zh": ""
            },
            {
              "en": "Force on a neutral object defines it.",
              "zh": ""
            },
            {
              "en": "Force on a small positive test charge defines it.",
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
              "en": "At a crossing, the field would point in two directions.",
              "zh": ""
            },
            {
              "en": "Field lines are charge streams that would collide.",
              "zh": ""
            },
            {
              "en": "Field lines exist only near positive charges.",
              "zh": ""
            },
            {
              "en": "Field lines always run parallel to each other.",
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
            "en": "A charged rod touches a metal sphere on an insulating stand, then leaves. Why does the sphere stay charged?",
            "zh": ""
          },
          "options": [
            {
              "en": "The rod's charge is copied onto it.",
              "zh": ""
            },
            {
              "en": "Charge was transferred to the sphere.",
              "zh": ""
            },
            {
              "en": "It stays charged only near the rod.",
              "zh": ""
            },
            {
              "en": "The stand creates new charge on it.",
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
            "en": "Why is an insulating handle needed to charge metal by rubbing?",
            "zh": ""
          },
          "options": [
            {
              "en": "Metal cannot gain or lose electrons when rubbed.",
              "zh": ""
            },
            {
              "en": "The insulating handle creates charge on the metal.",
              "zh": ""
            },
            {
              "en": "Charge would flow through the body to earth.",
              "zh": ""
            },
            {
              "en": "Rubbing works on insulators, which have more free electrons.",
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
              "en": "charges in it separate, opposite charge nearer the rod",
              "zh": ""
            },
            {
              "en": "it has an opposite net charge",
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
            "en": "Between two parallel plates connected to a battery, the field is uniform. This means",
            "zh": ""
          },
          "options": [
            {
              "en": "The field is zero everywhere between the plates.",
              "zh": ""
            },
            {
              "en": "The field is strongest near the positive plate",
              "zh": ""
            },
            {
              "en": "The field lines run in circles between the plates.",
              "zh": ""
            },
            {
              "en": "The field has the same strength and direction everywhere.",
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
            "en": "Why does a charged conductor lose charge when earthed by a wire?",
            "zh": ""
          },
          "options": [
            {
              "en": "Electrons flow between conductor and earth until it is neutral.",
              "zh": ""
            },
            {
              "en": "The wire absorbs and destroys the charge.",
              "zh": ""
            },
            {
              "en": "Earth pushes the charge into surrounding air.",
              "zh": ""
            },
            {
              "en": "The charge becomes neutral by itself over time.",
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
            "en": "Why use a small positive test charge to define electric field strength?",
            "zh": ""
          },
          "options": [
            {
              "en": "A large charge would feel no force in the field.",
              "zh": ""
            },
            {
              "en": "A large charge would disturb the field-producing charges.",
              "zh": ""
            },
            {
              "en": "A large charge always moves opposite the field.",
              "zh": ""
            },
            {
              "en": "Field strength is defined to have no direction.",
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
            "en": "Why do like charges repel each other?",
            "zh": ""
          },
          "options": [
            {
              "en": "They exchange electrons until both become electrically neutral.",
              "zh": ""
            },
            {
              "en": "They push air between them away from each other.",
              "zh": ""
            },
            {
              "en": "Each charge's electric field exerts force on the other.",
              "zh": ""
            },
            {
              "en": "Each charge transfers its charge to the other.",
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
            "en": "Why does an isolated system's total charge stay constant during electrostatic charging?",
            "zh": ""
          },
          "options": [
            {
              "en": "Charging creates equal new positive and negative charges.",
              "zh": ""
            },
            {
              "en": "Charges disappear whenever charged objects touch each other.",
              "zh": ""
            },
            {
              "en": "Conservation applies when both objects are electrical conductors.",
              "zh": ""
            },
            {
              "en": "Charging transfers electrons without creating or destroying charge.",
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
      "id": "4E",
      "file": "img/scientists/4E_volta.webp",
      "zone": "4",
      "chineseName": "伏特",
      "englishName": "Alessandro Volta",
      "standNameZh": "伏打電池",
      "standNameEn": "Voltaic Pile",
      "formula": "V = \\frac{E}{Q}",
      "life": "1745 – 1827",
      "stats": {
        "power": 66,
        "speed": 70,
        "range": 58,
        "intel": 87
      },
      "bio": {
        "zh": "『伏打電池』—— 伏特發明人類首個化學電池（伏打電堆），首次提供穩定持續的電流。他的替身能以電勢差驅動電荷奔流。",
        "en": "『Voltaic Pile』— Volta invented the first electric battery, delivering steady continuous current driven by potential difference."
      },
      "concepts": [
        {
          "name": {
            "zh": "電流",
            "en": "Electric Current"
          },
          "formula": "I = \\frac{Q}{t}",
          "desc": {
            "zh": "單位時間內通過導體橫截面的電荷量；傳統電流方向由正極流向負極。",
            "en": "Rate of charge flow; conventional current runs from positive to negative."
          }
        },
        {
          "name": {
            "zh": "電勢差與電動勢",
            "en": "Voltage and E.M.F."
          },
          "formula": "V = \\frac{E}{Q}",
          "desc": {
            "zh": "電動勢是電源給予每庫倫電荷的總能量；電勢差是電荷通過元件時轉換的能量。",
            "en": "E.m.f. is energy supplied per coulomb by a source; p.d. is energy transferred per coulomb across a component."
          }
        },
        {
          "name": {
            "zh": "基礎測量",
            "en": "Ammeter and Voltmeter"
          },
          "desc": {
            "zh": "電流表串聯接入（理想電阻為零）；電壓表並聯接入（理想電阻為無限大）。",
            "en": "Ammeters connect in series (zero ideal resistance); voltmeters connect in parallel (infinite ideal resistance)."
          }
        }
      ],
      "questions": [
        {
          "title": "",
          "q": {
            "en": "Electric current is defined as the rate of flow of",
            "zh": ""
          },
          "options": [
            {
              "en": "electric charge",
              "zh": ""
            },
            {
              "en": "electric potential",
              "zh": ""
            },
            {
              "en": "thermal energy",
              "zh": ""
            },
            {
              "en": "magnetic flux",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4E-1",
          "qid": "4E-q1"
        },
        {
          "title": "",
          "q": {
            "en": "In a metal wire, electric current consists mainly of moving",
            "zh": ""
          },
          "options": [
            {
              "en": "protons",
              "zh": ""
            },
            {
              "en": "free electrons",
              "zh": ""
            },
            {
              "en": "positive ions",
              "zh": ""
            },
            {
              "en": "neutrons",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4E-1",
          "qid": "4E-q2"
        },
        {
          "title": "",
          "q": {
            "en": "Conventional current flows from",
            "zh": ""
          },
          "options": [
            {
              "en": "negative to positive",
              "zh": ""
            },
            {
              "en": "low to high potential",
              "zh": ""
            },
            {
              "en": "positive to negative",
              "zh": ""
            },
            {
              "en": "earth to battery",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4E-1",
          "qid": "4E-q3"
        },
        {
          "title": "",
          "q": {
            "en": "The SI unit of electric charge is the",
            "zh": ""
          },
          "options": [
            {
              "en": "ampere",
              "zh": ""
            },
            {
              "en": "volt",
              "zh": ""
            },
            {
              "en": "ohm",
              "zh": ""
            },
            {
              "en": "coulomb",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4E-1",
          "qid": "4E-q4"
        },
        {
          "title": "",
          "q": {
            "en": "One volt is equal to one",
            "zh": ""
          },
          "options": [
            {
              "en": "joule per coulomb",
              "zh": ""
            },
            {
              "en": "coulomb per second",
              "zh": ""
            },
            {
              "en": "joule per second",
              "zh": ""
            },
            {
              "en": "ohm per ampere",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4E-1",
          "qid": "4E-q5"
        },
        {
          "title": "",
          "q": {
            "en": "One ampere is equal to one",
            "zh": ""
          },
          "options": [
            {
              "en": "joule per coulomb",
              "zh": ""
            },
            {
              "en": "coulomb per second",
              "zh": ""
            },
            {
              "en": "volt per coulomb",
              "zh": ""
            },
            {
              "en": "watt per ohm",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4E-1",
          "qid": "4E-q6"
        },
        {
          "title": "",
          "q": {
            "en": "How should an ammeter be connected to measure current in a lamp?",
            "zh": ""
          },
          "options": [
            {
              "en": "in parallel with lamp",
              "zh": ""
            },
            {
              "en": "across the battery",
              "zh": ""
            },
            {
              "en": "in series with lamp",
              "zh": ""
            },
            {
              "en": "without a power supply",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4E-1",
          "qid": "4E-q7"
        },
        {
          "title": "",
          "q": {
            "en": "How should a voltmeter be connected to measure voltage across a resistor?",
            "zh": ""
          },
          "options": [
            {
              "en": "in series with resistor",
              "zh": ""
            },
            {
              "en": "in place of the switch",
              "zh": ""
            },
            {
              "en": "in series with battery",
              "zh": ""
            },
            {
              "en": "in parallel with resistor",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4E-1",
          "qid": "4E-q8"
        },
        {
          "title": "",
          "q": {
            "en": "An ideal ammeter has",
            "zh": ""
          },
          "options": [
            {
              "en": "zero resistance",
              "zh": ""
            },
            {
              "en": "infinite resistance",
              "zh": ""
            },
            {
              "en": "high internal voltage",
              "zh": ""
            },
            {
              "en": "zero current rating",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4E-1",
          "qid": "4E-q9"
        },
        {
          "title": "",
          "q": {
            "en": "An ideal voltmeter has",
            "zh": ""
          },
          "options": [
            {
              "en": "zero resistance",
              "zh": ""
            },
            {
              "en": "infinite resistance",
              "zh": ""
            },
            {
              "en": "zero voltage",
              "zh": ""
            },
            {
              "en": "high current flow",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4E-1",
          "qid": "4E-q10"
        },
        {
          "title": "",
          "q": {
            "en": "The e.m.f. of a cell measures the energy",
            "zh": ""
          },
          "options": [
            {
              "en": "lost as heat per second",
              "zh": ""
            },
            {
              "en": "stored in a capacitor",
              "zh": ""
            },
            {
              "en": "supplied per unit charge",
              "zh": ""
            },
            {
              "en": "used by one electron",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4E-1",
          "qid": "4E-q11"
        },
        {
          "title": "",
          "q": {
            "en": "In an open circuit containing a single cell, the current is",
            "zh": ""
          },
          "options": [
            {
              "en": "maximum",
              "zh": ""
            },
            {
              "en": "equal to e.m.f.",
              "zh": ""
            },
            {
              "en": "constant and positive",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4E-1",
          "qid": "4E-q12"
        },
        {
          "title": "",
          "q": {
            "en": "Which component opposes the flow of electric current?",
            "zh": ""
          },
          "options": [
            {
              "en": "resistor",
              "zh": ""
            },
            {
              "en": "ammeter",
              "zh": ""
            },
            {
              "en": "copper wire",
              "zh": ""
            },
            {
              "en": "closed switch",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4E-1",
          "qid": "4E-q13"
        },
        {
          "title": "",
          "q": {
            "en": "In a series circuit, the current through each component is",
            "zh": ""
          },
          "options": [
            {
              "en": "different",
              "zh": ""
            },
            {
              "en": "the same",
              "zh": ""
            },
            {
              "en": "zero at the end",
              "zh": ""
            },
            {
              "en": "halved each time",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4E-1",
          "qid": "4E-q14"
        },
        {
          "title": "",
          "q": {
            "en": "In a parallel circuit, the potential difference across each branch is",
            "zh": ""
          },
          "options": [
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "added together",
              "zh": ""
            },
            {
              "en": "the same",
              "zh": ""
            },
            {
              "en": "always halved",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4E-1",
          "qid": "4E-q15"
        },
        {
          "title": "",
          "q": {
            "en": "Which graph shows an ohmic conductor at constant temperature?",
            "zh": ""
          },
          "options": [
            {
              "en": "curved upward graph",
              "zh": ""
            },
            {
              "en": "horizontal line",
              "zh": ""
            },
            {
              "en": "vertical line",
              "zh": ""
            },
            {
              "en": "straight line through origin",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4E-1",
          "qid": "4E-q16"
        },
        {
          "title": "",
          "q": {
            "en": "If a filament lamp gets hotter, its resistance",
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
              "en": "becomes zero",
              "zh": ""
            },
            {
              "en": "stays constant",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4E-1",
          "qid": "4E-q17"
        },
        {
          "title": "",
          "q": {
            "en": "Which material is a good electrical insulator?",
            "zh": ""
          },
          "options": [
            {
              "en": "copper",
              "zh": ""
            },
            {
              "en": "rubber",
              "zh": ""
            },
            {
              "en": "graphite",
              "zh": ""
            },
            {
              "en": "salt water",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4E-1",
          "qid": "4E-q18"
        },
        {
          "title": "",
          "q": {
            "en": "What happens when a switch is closed in a complete circuit?",
            "zh": ""
          },
          "options": [
            {
              "en": "resistance becomes infinite",
              "zh": ""
            },
            {
              "en": "electrons stop moving",
              "zh": ""
            },
            {
              "en": "a continuous path forms",
              "zh": ""
            },
            {
              "en": "voltage drops to zero",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4E-1",
          "qid": "4E-q19"
        },
        {
          "title": "",
          "q": {
            "en": "In a parallel circuit, the main current equals the",
            "zh": ""
          },
          "options": [
            {
              "en": "smallest branch current",
              "zh": ""
            },
            {
              "en": "largest branch current",
              "zh": ""
            },
            {
              "en": "average branch current",
              "zh": ""
            },
            {
              "en": "sum of branch currents",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4E-1",
          "qid": "4E-q20"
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
              "en": "An ammeter has very high electrical resistance.",
              "zh": ""
            },
            {
              "en": "Current flows through it, barely changed by low resistance.",
              "zh": ""
            },
            {
              "en": "It measures the potential difference across a component.",
              "zh": ""
            },
            {
              "en": "It must connect directly across the battery terminals instead.",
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
              "en": "It has very low electrical resistance.",
              "zh": ""
            },
            {
              "en": "All circuit current must pass through it to be measured.",
              "zh": ""
            },
            {
              "en": "It measures the potential difference; high resistance limits current drawn.",
              "zh": ""
            },
            {
              "en": "It measures charge stored inside the component.",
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
            "en": "Why does an ammeter have very low resistance?",
            "zh": ""
          },
          "options": [
            {
              "en": "It should take a large share of the circuit voltage.",
              "zh": ""
            },
            {
              "en": "It should prevent current flowing through it.",
              "zh": ""
            },
            {
              "en": "It should connect in parallel without affecting the circuit.",
              "zh": ""
            },
            {
              "en": "In series, it must not noticeably reduce the measured current.",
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
            "en": "Why is it wrong to say a resistor “uses up” current?",
            "zh": ""
          },
          "options": [
            {
              "en": "Charge is conserved, so current is unchanged; energy becomes heat.",
              "zh": ""
            },
            {
              "en": "The resistor adds electrons to the circuit.",
              "zh": ""
            },
            {
              "en": "Electrons are destroyed, reducing the current leaving it.",
              "zh": ""
            },
            {
              "en": "Current is unchanged only if resistance is zero.",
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
              "en": "Electrons stop moving when hot",
              "zh": ""
            },
            {
              "en": "The metal ions vibrate more",
              "zh": ""
            },
            {
              "en": "The wire gains more electrons",
              "zh": ""
            },
            {
              "en": "Voltage becomes zero when hot",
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
            "en": "Why must metal wire temperature stay constant for Ohm's law?",
            "zh": ""
          },
          "options": [
            {
              "en": "Current stops flowing at other temperatures.",
              "zh": ""
            },
            {
              "en": "Voltage across the wire becomes zero otherwise.",
              "zh": ""
            },
            {
              "en": "Resistance changes with temperature, breaking I-V proportionality.",
              "zh": ""
            },
            {
              "en": "Ohm's law applies to insulators at constant temperature.",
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
            "en": "Why does a thin wire have more resistance than an equally long, thick wire of the same material?",
            "zh": ""
          },
          "options": [
            {
              "en": "It contains more free electrons.",
              "zh": ""
            },
            {
              "en": "Higher voltage is applied across it.",
              "zh": ""
            },
            {
              "en": "Thick wires have more metal impeding flow.",
              "zh": ""
            },
            {
              "en": "Electrons have a narrower path through it.",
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
            "en": "For a fixed resistor, what happens to dissipated power if current doubles?",
            "zh": ""
          },
          "options": [
            {
              "en": "It quadruples.",
              "zh": ""
            },
            {
              "en": "It doubles.",
              "zh": ""
            },
            {
              "en": "It halves.",
              "zh": ""
            },
            {
              "en": "It stays the same.",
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
            "en": "The potential difference across a component is 6 V. What does this mean?",
            "zh": ""
          },
          "options": [
            {
              "en": "Each coulomb through it transfers 6 J.",
              "zh": ""
            },
            {
              "en": "A current of 6 A always flows through it.",
              "zh": ""
            },
            {
              "en": "The component stores 6 C of charge.",
              "zh": ""
            },
            {
              "en": "The component's power is always 6 W.",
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
            "en": "Why is supply voltage shared between series resistors?",
            "zh": ""
          },
          "options": [
            {
              "en": "Current splits between them, like parallel branches.",
              "zh": ""
            },
            {
              "en": "Each coulomb transfers some energy in every resistor.",
              "zh": ""
            },
            {
              "en": "Each resistor creates its own independent voltage.",
              "zh": ""
            },
            {
              "en": "Sharing occurs only when resistances are all different.",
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
              "en": "It stores charge in one direction",
              "zh": ""
            },
            {
              "en": "It has the same low resistance in both directions.",
              "zh": ""
            },
            {
              "en": "Very low resistance one way, very high the other way",
              "zh": ""
            },
            {
              "en": "It increases the voltage in one direction",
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
              "en": "It increases the circuit resistance",
              "zh": ""
            },
            {
              "en": "Charge is lost at the short",
              "zh": ""
            },
            {
              "en": "It increases the battery voltage",
              "zh": ""
            },
            {
              "en": "Current finds a very low-resistance path",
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
            "en": "Why does current entering a junction equal current leaving it?",
            "zh": ""
          },
          "options": [
            {
              "en": "Charge cannot build up or disappear there.",
              "zh": ""
            },
            {
              "en": "Charge is stored there for a while.",
              "zh": ""
            },
            {
              "en": "Branches balance when their resistances are equal.",
              "zh": ""
            },
            {
              "en": "Extra current is created at the junction.",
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
            "en": "Why do other home lamps stay lit when one lamp is switched off?",
            "zh": ""
          },
          "options": [
            {
              "en": "They are connected in series with each other.",
              "zh": ""
            },
            {
              "en": "They are connected in parallel with each other.",
              "zh": ""
            },
            {
              "en": "They store enough charge to keep glowing.",
              "zh": ""
            },
            {
              "en": "The switched-off lamp passes its current to the others.",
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
            "en": "A fault causes excess current in an appliance. Its fuse protects it by",
            "zh": ""
          },
          "options": [
            {
              "en": "storing extra charge.",
              "zh": ""
            },
            {
              "en": "raising the supply voltage.",
              "zh": ""
            },
            {
              "en": "melting and breaking the circuit.",
              "zh": ""
            },
            {
              "en": "increasing the current further.",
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
            "en": "Why is an appliance's metal case connected to the earth wire?",
            "zh": ""
          },
          "options": [
            {
              "en": "It carries the normal working current during use.",
              "zh": ""
            },
            {
              "en": "It raises the case voltage so the appliance works better.",
              "zh": ""
            },
            {
              "en": "It stores charge so the case cannot become live.",
              "zh": ""
            },
            {
              "en": "If live touches the case, earth current blows the fuse.",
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
              "en": "protect users if live touches case",
              "zh": ""
            },
            {
              "en": "carry working current, like live wire",
              "zh": ""
            },
            {
              "en": "reduce current during normal use",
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
              "en": "reduce voltage, like a resistor",
              "zh": ""
            },
            {
              "en": "increase the current in the circuit when needed",
              "zh": ""
            },
            {
              "en": "melt and break circuit if current excessive",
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
            "en": "Why does a fuse protect circuit wiring, not just the appliance?",
            "zh": ""
          },
          "options": [
            {
              "en": "Excess current can overheat the cables.",
              "zh": ""
            },
            {
              "en": "It increases cable resistance, producing less heat.",
              "zh": ""
            },
            {
              "en": "It lowers the mains voltage throughout the circuit.",
              "zh": ""
            },
            {
              "en": "It stores extra current until the overload passes.",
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
            "en": "Why do double-insulated appliances not need an earth wire?",
            "zh": ""
          },
          "options": [
            {
              "en": "They operate at a lower supply voltage.",
              "zh": ""
            },
            {
              "en": "Their casing is insulating, or extra insulation is provided.",
              "zh": ""
            },
            {
              "en": "A fuse in the earth wire replaces the earth connection.",
              "zh": ""
            },
            {
              "en": "They use no electric current when switched on.",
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
              "en": "The kilowatt-hour is a unit of power",
              "zh": ""
            },
            {
              "en": "The kilowatt-hour measures the current drawn by the appliance.",
              "zh": ""
            },
            {
              "en": "A kilowatt measures power; a kilowatt-hour measures energy.",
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
            "en": "Why can an overloaded extension lead overheat and cause fire?",
            "zh": ""
          },
          "options": [
            {
              "en": "Supply voltage rises as more appliances connect in parallel.",
              "zh": ""
            },
            {
              "en": "The cable absorbs electric charge from connected appliances.",
              "zh": ""
            },
            {
              "en": "The fuse heats the cable just before melting.",
              "zh": ""
            },
            {
              "en": "Excessive current through the cable heats it strongly.",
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
            "en": "Why might a circuit breaker be used instead of a fuse?",
            "zh": ""
          },
          "options": [
            {
              "en": "It trips on overload and can be reset.",
              "zh": ""
            },
            {
              "en": "It increases fault current so faults clear more quickly.",
              "zh": ""
            },
            {
              "en": "It suits direct current, failing on alternating mains.",
              "zh": ""
            },
            {
              "en": "It reduces supply voltage to zero during normal use.",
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
            "en": "Why is an appliance switch placed in the live wire?",
            "zh": ""
          },
          "options": [
            {
              "en": "The neutral wire carries no current in normal use.",
              "zh": ""
            },
            {
              "en": "Opening it disconnects the appliance from the live supply.",
              "zh": ""
            },
            {
              "en": "It increases the voltage supplied to the appliance.",
              "zh": ""
            },
            {
              "en": "It earths the appliance through the live wire.",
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
            "en": "Why is a metal case dangerous if it connects to the live wire without earthing?",
            "zh": ""
          },
          "options": [
            {
              "en": "It becomes live at zero voltage.",
              "zh": ""
            },
            {
              "en": "Only neutral connection makes it dangerous.",
              "zh": ""
            },
            {
              "en": "It sits at mains voltage, risking electric shock.",
              "zh": ""
            },
            {
              "en": "It stores heat from the fault current.",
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
            "en": "What is the main function of the neutral wire?",
            "zh": ""
          },
          "options": [
            {
              "en": "To earth the appliance case",
              "zh": ""
            },
            {
              "en": "To carry fault current to earth",
              "zh": ""
            },
            {
              "en": "To disconnect the appliance when switched off",
              "zh": ""
            },
            {
              "en": "To complete the circuit back to the supply",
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
            "en": "An appliance is rated 220 V, 1000 W. What does this mean?",
            "zh": ""
          },
          "options": [
            {
              "en": "At 220 V, it transfers 1000 J each second.",
              "zh": ""
            },
            {
              "en": "It always draws 1000 A from any supply.",
              "zh": ""
            },
            {
              "en": "It stores 1000 J of charge at 220 V.",
              "zh": ""
            },
            {
              "en": "It needs a current of 1000 A to work.",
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
              "en": "Wet skin has much lower resistance",
              "zh": ""
            },
            {
              "en": "Wet skin has a higher resistance",
              "zh": ""
            },
            {
              "en": "Water insulates the body, building up charge.",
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
              "en": "Lines begin at north, end at south.",
              "zh": ""
            },
            {
              "en": "Magnets have no north or south poles.",
              "zh": ""
            },
            {
              "en": "Field lines exist only outside a magnet.",
              "zh": ""
            },
            {
              "en": "Poles occur in pairs; none isolated.",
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
            "en": "Why does a compass needle align with the magnetic field?",
            "zh": ""
          },
          "options": [
            {
              "en": "The field exerts torque turning needle into alignment.",
              "zh": ""
            },
            {
              "en": "Gravity alone attracts the needle into alignment.",
              "zh": ""
            },
            {
              "en": "The needle carries current causing magnetic alignment.",
              "zh": ""
            },
            {
              "en": "The needle aligns at right angles to the field.",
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
              "en": "Increases the current in the coil.",
              "zh": ""
            },
            {
              "en": "Soft iron magnetises in the solenoid field",
              "zh": ""
            },
            {
              "en": "Soft iron blocks the magnetic field outside the coil",
              "zh": ""
            },
            {
              "en": "Soft iron turns the magnetic field into an electric field",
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
            "en": "Why use soft iron, not steel, for an electromagnet core?",
            "zh": ""
          },
          "options": [
            {
              "en": "It stays strongly magnetised after current is switched off.",
              "zh": ""
            },
            {
              "en": "Steel cannot be magnetised by current in a coil.",
              "zh": ""
            },
            {
              "en": "It loses magnetism quickly when current is switched off.",
              "zh": ""
            },
            {
              "en": "It is an electrical insulator, preventing current flow.",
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
            "en": "Why does the magnetic field weaken farther from a long straight current-carrying wire?",
            "zh": ""
          },
          "options": [
            {
              "en": "Current becomes smaller farther from wire surface.",
              "zh": ""
            },
            {
              "en": "Wire loses electric charge with increasing distance.",
              "zh": ""
            },
            {
              "en": "Air absorbs magnetic field between wire and observer.",
              "zh": ""
            },
            {
              "en": "Circular field lines spread farther apart with distance.",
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
            "en": "Iron filings around a straight current-carrying wire form",
            "zh": ""
          },
          "options": [
            {
              "en": "straight lines along the wire.",
              "zh": ""
            },
            {
              "en": "radial lines from the wire.",
              "zh": ""
            },
            {
              "en": "concentric circles around the wire.",
              "zh": ""
            },
            {
              "en": "parallel lines across the wire.",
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
            "en": "Which statement about a solenoid's central magnetic field is correct?",
            "zh": ""
          },
          "options": [
            {
              "en": "It depends mainly on the material of connecting wire.",
              "zh": ""
            },
            {
              "en": "It depends on connecting wire resistance and length.",
              "zh": ""
            },
            {
              "en": "It increases with current and turns per unit length.",
              "zh": ""
            },
            {
              "en": "It depends mainly on solenoid length and diameter alone.",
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
              "en": "Each wire sits in the other's field",
              "zh": ""
            },
            {
              "en": "Wires attract because they carry opposite charges along their lengths",
              "zh": ""
            },
            {
              "en": "Currents cancel and leave an attractive residue",
              "zh": ""
            },
            {
              "en": "Field between the wires falls to zero, so they attract",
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
            "en": "Inside a current-carrying solenoid, away from its ends, the magnetic field is",
            "zh": ""
          },
          "options": [
            {
              "en": "zero because the turns cancel it",
              "zh": ""
            },
            {
              "en": "circular around the solenoid axis",
              "zh": ""
            },
            {
              "en": "much weaker than outside the coil",
              "zh": ""
            },
            {
              "en": "approximately uniform along the axis",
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
              "en": "widely spaced and weak",
              "zh": ""
            },
            {
              "en": "directed radially outwards, away from the axis",
              "zh": ""
            },
            {
              "en": "circular around the axis",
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
            "en": "Which rule gives field direction around a straight current-carrying wire?",
            "zh": ""
          },
          "options": [
            {
              "en": "Point right thumb along field; fingers curl with current.",
              "zh": ""
            },
            {
              "en": "Point right thumb along current; fingers curl with field.",
              "zh": ""
            },
            {
              "en": "Apply Fleming's left-hand rule, first finger along wire.",
              "zh": ""
            },
            {
              "en": "Field points along wire, in same direction as current.",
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
            "en": "Why does a current-carrying wire feel force in a magnetic field?",
            "zh": ""
          },
          "options": [
            {
              "en": "Moving charges feel magnetic force, transferred to the wire.",
              "zh": ""
            },
            {
              "en": "Sitting in the field gives the wire charge.",
              "zh": ""
            },
            {
              "en": "Field heating makes the wire expand sideways.",
              "zh": ""
            },
            {
              "en": "Only permanent magnets feel magnetic force.",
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
              "en": "heating effect of a current",
              "zh": ""
            },
            {
              "en": "charge stored on capacitor plates",
              "zh": ""
            },
            {
              "en": "induced emf in a moving coil",
              "zh": ""
            },
            {
              "en": "force on a current-carrying conductor",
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
              "en": "It changes alternating supply current into direct current.",
              "zh": ""
            },
            {
              "en": "It reverses coil current each half-turn, keeping rotation going.",
              "zh": ""
            },
            {
              "en": "It increases coil current each half-turn, speeding up the motor.",
              "zh": ""
            },
            {
              "en": "It stops the coil after half a turn.",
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
            "en": "A charged particle enters a uniform magnetic field perpendicularly. Why is its path circular?",
            "zh": ""
          },
          "options": [
            {
              "en": "Magnetic force acts along its motion.",
              "zh": ""
            },
            {
              "en": "Magnetic force pulls it straight towards the magnet.",
              "zh": ""
            },
            {
              "en": "Magnetic force stays perpendicular to its velocity.",
              "zh": ""
            },
            {
              "en": "Magnetic force does work on the particle.",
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
            "en": "Why does magnetic force do no work on a moving charged particle?",
            "zh": ""
          },
          "options": [
            {
              "en": "The force acts parallel to its motion.",
              "zh": ""
            },
            {
              "en": "The force becomes zero when it moves.",
              "zh": ""
            },
            {
              "en": "Magnetic fields contain no energy at all.",
              "zh": ""
            },
            {
              "en": "The force acts perpendicular to its motion.",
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
              "en": "Opposite sides experience forces in opposite directions.",
              "zh": ""
            },
            {
              "en": "Opposite sides experience forces in the same direction.",
              "zh": ""
            },
            {
              "en": "It becomes a permanent magnet without experiencing forces.",
              "zh": ""
            },
            {
              "en": "Current heats one side more than the other.",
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
            "en": "Why does a loudspeaker cone vibrate with alternating current in its coil?",
            "zh": ""
          },
          "options": [
            {
              "en": "The coil repeatedly heats and cools.",
              "zh": ""
            },
            {
              "en": "The coil feels an alternating magnetic force.",
              "zh": ""
            },
            {
              "en": "The charged coil repeatedly attracts nearby parts.",
              "zh": ""
            },
            {
              "en": "The force stays steady in one direction.",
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
            "en": "Why is there no magnetic force on a wire parallel to the field?",
            "zh": ""
          },
          "options": [
            {
              "en": "The magnetic field is zero near a parallel wire.",
              "zh": ""
            },
            {
              "en": "The current stops when the wire is parallel.",
              "zh": ""
            },
            {
              "en": "Magnetic force requires a current component perpendicular to B.",
              "zh": ""
            },
            {
              "en": "Parallel wires are unaffected by magnetic fields.",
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
              "en": "Twice the maximum force.",
              "zh": ""
            },
            {
              "en": "Half the maximum force.",
              "zh": ""
            },
            {
              "en": "A force of zero.",
              "zh": ""
            },
            {
              "en": "The maximum force.",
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
              "en": "a spiral around the field lines",
              "zh": ""
            },
            {
              "en": "a straight line",
              "zh": ""
            },
            {
              "en": "a circle",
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
            "en": "A charged particle enters a uniform magnetic field at an angle. What path does it follow?",
            "zh": ""
          },
          "options": [
            {
              "en": "A circle, because the parallel velocity component is cancelled.",
              "zh": ""
            },
            {
              "en": "A straight line, because the velocity components cancel.",
              "zh": ""
            },
            {
              "en": "A parabola, because the magnetic force is constant.",
              "zh": ""
            },
            {
              "en": "A helix, circling while moving along the field.",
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
              "en": "They maintain contact between supply and rotating commutator.",
              "zh": ""
            },
            {
              "en": "They reverse the magnetic field every half turn.",
              "zh": ""
            },
            {
              "en": "They stop the coil rotating when current flows.",
              "zh": ""
            },
            {
              "en": "They increase the coil resistance to limit current.",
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
            "en": "For a wire perpendicular to a magnetic field, the force on it increases if the",
            "zh": ""
          },
          "options": [
            {
              "en": "current through the wire is reduced",
              "zh": ""
            },
            {
              "en": "magnetic field is made stronger",
              "zh": ""
            },
            {
              "en": "length of wire in the field is reduced",
              "zh": ""
            },
            {
              "en": "wire is turned parallel to the field",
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
            "en": "Why is emf induced only while a magnet moves towards a coil?",
            "zh": ""
          },
          "options": [
            {
              "en": "Induction occurs when the stationary field is strongest.",
              "zh": ""
            },
            {
              "en": "Magnetic flux through the coil changes during movement.",
              "zh": ""
            },
            {
              "en": "The magnet transfers electric charge into the coil.",
              "zh": ""
            },
            {
              "en": "The coil must be made from magnetic material.",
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
            "en": "Why does moving a magnet faster into a coil induce larger emf?",
            "zh": ""
          },
          "options": [
            {
              "en": "Flux linkage becomes larger at higher speed.",
              "zh": ""
            },
            {
              "en": "Coil resistance falls at higher speed.",
              "zh": ""
            },
            {
              "en": "Flux linkage changes faster, increasing emf.",
              "zh": ""
            },
            {
              "en": "The magnet produces a stronger field when moving.",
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
            "en": "Why must induced current oppose its producing change?",
            "zh": ""
          },
          "options": [
            {
              "en": "Helping it would stop the current immediately.",
              "zh": ""
            },
            {
              "en": "Induced currents carry no energy themselves.",
              "zh": ""
            },
            {
              "en": "This occurs only in superconductors, not metals.",
              "zh": ""
            },
            {
              "en": "Helping it would let the change grow unaided, creating energy.",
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
            "en": "Why does an a.c. generator use slip rings, not a split-ring commutator?",
            "zh": ""
          },
          "options": [
            {
              "en": "Each end stays on one brush.",
              "zh": ""
            },
            {
              "en": "Connections reverse, giving d.c. output.",
              "zh": ""
            },
            {
              "en": "They lock the coil against rotating.",
              "zh": ""
            },
            {
              "en": "They strengthen the field cutting the coil.",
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
              "en": "The plate becomes charged by the field.",
              "zh": ""
            },
            {
              "en": "Flux through parts of the plate changes, inducing emfs.",
              "zh": ""
            },
            {
              "en": "The field turns directly into a current.",
              "zh": ""
            },
            {
              "en": "Currents flow only while the plate is stationary.",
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
              "en": "Copper is a magnetic material",
              "zh": ""
            },
            {
              "en": "The copper tube has more air resistance than plastic",
              "zh": ""
            },
            {
              "en": "Changing flux induces eddy currents",
              "zh": ""
            },
            {
              "en": "The copper tube cancels part of the magnet's weight",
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
            "en": "Why is emf induced in a metal rod moving through magnetic field?",
            "zh": ""
          },
          "options": [
            {
              "en": "The rod becomes a magnet attracting charges to the ends.",
              "zh": ""
            },
            {
              "en": "Heating drives charges towards the rod ends.",
              "zh": ""
            },
            {
              "en": "The field becomes charge collecting at one end.",
              "zh": ""
            },
            {
              "en": "Moving charges experience magnetic force separating them.",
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
            "en": "A magnet's north pole is moved away from a coil. The coil's near end becomes a",
            "zh": ""
          },
          "options": [
            {
              "en": "south pole, attracting the magnet",
              "zh": ""
            },
            {
              "en": "north pole, repelling the magnet",
              "zh": ""
            },
            {
              "en": "north pole, attracting the magnet",
              "zh": ""
            },
            {
              "en": "south pole, repelling the magnet",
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
            "en": "A coil is placed in a magnetic field. An emf is induced when",
            "zh": ""
          },
          "options": [
            {
              "en": "the magnetic flux through it is constant.",
              "zh": ""
            },
            {
              "en": "the magnetic flux through it changes.",
              "zh": ""
            },
            {
              "en": "the magnetic field around it is steady.",
              "zh": ""
            },
            {
              "en": "the current through it is steady.",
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
            "en": "A magnet's north pole is pushed towards a coil. Why does the coil's near end become a north pole?",
            "zh": ""
          },
          "options": [
            {
              "en": "It repels the magnet, opposing the flux increase (Lenz's law).",
              "zh": ""
            },
            {
              "en": "It attracts the magnet, helping it enter the coil.",
              "zh": ""
            },
            {
              "en": "The magnet loses its poles as it approaches.",
              "zh": ""
            },
            {
              "en": "The coil is made of iron, so it becomes magnetic.",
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
              "en": "Current in the coil.",
              "zh": ""
            },
            {
              "en": "Area of the coil perpendicular to the field.",
              "zh": ""
            },
            {
              "en": "Number of turns only.",
              "zh": ""
            },
            {
              "en": "Length of the wire in the coil.",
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
              "en": "Its coil repeatedly reverses its direction of rotation.",
              "zh": ""
            },
            {
              "en": "The rotating magnet reverses coil flux each half-turn.",
              "zh": ""
            },
            {
              "en": "Its magnet stops briefly during every half-turn of rotation.",
              "zh": ""
            },
            {
              "en": "The coil's electrical resistance repeatedly changes in size.",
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
            "en": "A conductor moves across a magnetic field, inducing an emf. Reversing its direction of motion",
            "zh": ""
          },
          "options": [
            {
              "en": "doubles the induced emf",
              "zh": ""
            },
            {
              "en": "makes the emf steady direct current",
              "zh": ""
            },
            {
              "en": "reverses the polarity of the emf",
              "zh": ""
            },
            {
              "en": "stops any emf being induced",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4D-1",
          "qid": "4D-q20"
        }
      ]
    },
    {
      "id": "4F",
      "file": "img/scientists/4F_tesla.webp",
      "zone": "4",
      "chineseName": "Tesla",
      "englishName": "Nikola Tesla",
      "standNameZh": "交流電",
      "standNameEn": "Alternating Current",
      "formula": "\\frac{V_s}{V_p} = \\frac{N_s}{N_p}",
      "life": "1856 – 1943",
      "stats": {
        "power": 84,
        "speed": 88,
        "range": 94,
        "intel": 94
      },
      "bio": {
        "zh": "『交流電』—— 特斯拉推動高壓交流輸電與變壓器系統，讓電力跨越城市遠距傳輸。他的替身能以極低損耗駕馭萬伏高壓雷電。",
        "en": "『Alternating Current』— Tesla championed AC power transmission and transformers, sending electricity across continents with minimal loss."
      },
      "concepts": [
        {
          "name": {
            "zh": "變壓器",
            "en": "Transformer"
          },
          "formula": "\\frac{V_s}{V_p} \\approx \\frac{N_s}{N_p}",
          "desc": {
            "zh": "利用互感現象升壓或降壓，只適用於交流電 (a.c.)。",
            "en": "Steps voltage up or down via mutual induction; works only with alternating current."
          }
        },
        {
          "name": {
            "zh": "高壓輸電",
            "en": "High-Voltage Transmission"
          },
          "formula": "P_{\\text{loss}} = I^2 R",
          "desc": {
            "zh": "升壓可降低輸電電流，令電纜熱損耗大幅下降。",
            "en": "Stepping up voltage reduces current and sharply cuts resistive power loss in cables."
          }
        },
        {
          "name": {
            "zh": "交流電有效值",
            "en": "R.M.S. Value"
          },
          "formula": "V_{\\text{rms}} = \\frac{V_0}{\\sqrt{2}}",
          "desc": {
            "zh": "交流電有效值等於產生相同平均功率的直流電數值。",
            "en": "The r.m.s. value equals the d.c. value delivering the same average power."
          }
        }
      ],
      "questions": [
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
          "topic": "4F-1",
          "qid": "4F-q1"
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
          "topic": "4F-1",
          "qid": "4F-q2"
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
          "topic": "4F-1",
          "qid": "4F-q3"
        },
        {
          "title": "",
          "q": {
            "en": "Why will a transformer not work with steady direct current in the primary coil?",
            "zh": ""
          },
          "options": [
            {
              "en": "Steady current creates no field or secondary flux.",
              "zh": ""
            },
            {
              "en": "Direct current cannot flow through primary coil.",
              "zh": ""
            },
            {
              "en": "Secondary emf requires changing, not steady, flux.",
              "zh": ""
            },
            {
              "en": "Steady current gradually demagnetises the transformer core.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4F-1",
          "qid": "4F-q4"
        },
        {
          "title": "",
          "q": {
            "en": "Why does high-voltage transmission reduce power lost in cables?",
            "zh": ""
          },
          "options": [
            {
              "en": "Higher voltage lowers resistance of transmission cables themselves.",
              "zh": ""
            },
            {
              "en": "Higher voltage increases current flowing through transmission cables.",
              "zh": ""
            },
            {
              "en": "High voltage prevents current flowing through transmission cables.",
              "zh": ""
            },
            {
              "en": "Same power needs smaller current at higher voltage.",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4F-1",
          "qid": "4F-q5"
        },
        {
          "title": "",
          "q": {
            "en": "Why is secondary current smaller than primary in a step-up transformer?",
            "zh": ""
          },
          "options": [
            {
              "en": "Power out cannot exceed power in for ideal transformers.",
              "zh": ""
            },
            {
              "en": "The iron core stores part of the primary current.",
              "zh": ""
            },
            {
              "en": "The secondary coil has greater resistance than the primary.",
              "zh": ""
            },
            {
              "en": "It lowers the alternating supply frequency substantially.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4F-1",
          "qid": "4F-q6"
        },
        {
          "title": "",
          "q": {
            "en": "For a transmission cable with fixed resistance, what happens to power loss if current doubles?",
            "zh": ""
          },
          "options": [
            {
              "en": "It doubles.",
              "zh": ""
            },
            {
              "en": "It halves.",
              "zh": ""
            },
            {
              "en": "It quadruples.",
              "zh": ""
            },
            {
              "en": "It stays the same.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4F-1",
          "qid": "4F-q7"
        },
        {
          "title": "",
          "q": {
            "en": "Why do eddy currents in a transformer core cause energy loss?",
            "zh": ""
          },
          "options": [
            {
              "en": "Increase the voltage of the secondary.",
              "zh": ""
            },
            {
              "en": "Flow through the resistance of the core and heat it",
              "zh": ""
            },
            {
              "en": "Store energy and release it later as light.",
              "zh": ""
            },
            {
              "en": "Stop the flux from changing.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4F-1",
          "qid": "4F-q8"
        },
        {
          "title": "",
          "q": {
            "en": "Why is a soft iron core used in a transformer?",
            "zh": ""
          },
          "options": [
            {
              "en": "It electrically connects the primary and secondary coils.",
              "zh": ""
            },
            {
              "en": "It prevents primary flux reaching the secondary coil.",
              "zh": ""
            },
            {
              "en": "It carries changing flux from primary to secondary.",
              "zh": ""
            },
            {
              "en": "It converts primary alternating current to direct current.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4F-1",
          "qid": "4F-q9"
        },
        {
          "title": "",
          "q": {
            "en": "Electricity is transmitted at high voltage in order to",
            "zh": ""
          },
          "options": [
            {
              "en": "increase the power loss",
              "zh": ""
            },
            {
              "en": "increase current and cable heating",
              "zh": ""
            },
            {
              "en": "reduce the current and hence the power loss",
              "zh": ""
            },
            {
              "en": "Reduce the resistance of the cables",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4F-1",
          "qid": "4F-q10"
        },
        {
          "title": "",
          "q": {
            "en": "Why are transmission cables made thick?",
            "zh": ""
          },
          "options": [
            {
              "en": "higher resistance, carrying more voltage",
              "zh": ""
            },
            {
              "en": "increases current for same power",
              "zh": ""
            },
            {
              "en": "changes frequency of a.c. supply",
              "zh": ""
            },
            {
              "en": "lower resistance, losing less heat",
              "zh": ""
            }
          ],
          "answer": 3,
          "topic": "4F-1",
          "qid": "4F-q11"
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
          "topic": "4F-1",
          "qid": "4F-q12"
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
          "topic": "4F-1",
          "qid": "4F-q13"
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
          "topic": "4F-1",
          "qid": "4F-q14"
        },
        {
          "title": "",
          "q": {
            "en": "Why must a transformer's primary and secondary coils be electrically insulated?",
            "zh": ""
          },
          "options": [
            {
              "en": "Energy transfers through changing core flux, not flowing charge.",
              "zh": ""
            },
            {
              "en": "Insulation prevents magnetic flux reaching the secondary coil.",
              "zh": ""
            },
            {
              "en": "Insulation lets the transformer work on steady direct current.",
              "zh": ""
            },
            {
              "en": "Insulation prevents the iron core becoming magnetised.",
              "zh": ""
            }
          ],
          "answer": 0,
          "topic": "4F-1",
          "qid": "4F-q15"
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
          "topic": "4F-1",
          "qid": "4F-q16"
        },
        {
          "title": "",
          "q": {
            "en": "Why is the voltage stepped down before electricity reaches homes?",
            "zh": ""
          },
          "options": [
            {
              "en": "Reduces the resistance of household wiring.",
              "zh": ""
            },
            {
              "en": "Lower voltage is safer for homes.",
              "zh": ""
            },
            {
              "en": "Transformers cannot work at high voltage.",
              "zh": ""
            },
            {
              "en": "Increases the power delivered to homes.",
              "zh": ""
            }
          ],
          "answer": 1,
          "topic": "4F-1",
          "qid": "4F-q17"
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
          "topic": "4F-1",
          "qid": "4F-q18"
        },
        {
          "title": "",
          "q": {
            "en": "Why is an emf induced in a transformer's secondary coil?",
            "zh": ""
          },
          "options": [
            {
              "en": "Wires directly join the primary and secondary coils.",
              "zh": ""
            },
            {
              "en": "The core carries current from primary to secondary.",
              "zh": ""
            },
            {
              "en": "Alternating primary current makes changing flux linking the secondary.",
              "zh": ""
            },
            {
              "en": "The secondary produces its own steady magnetic field.",
              "zh": ""
            }
          ],
          "answer": 2,
          "topic": "4F-1",
          "qid": "4F-q19"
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
          "topic": "4F-1",
          "qid": "4F-q20"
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
              "en": "mass of the source",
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
              "en": "atomic number of the source",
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
            "en": "Why do repeated counts from a radioactive source differ over equal time intervals?",
            "zh": ""
          },
          "options": [
            {
              "en": "The detector changes the source's half-life during counting.",
              "zh": ""
            },
            {
              "en": "The source pauses decay between successive measurements.",
              "zh": ""
            },
            {
              "en": "Counting heats the source, changing its decay rate.",
              "zh": ""
            },
            {
              "en": "Random decay gives different counts in equal intervals.",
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
              "en": "Alpha particles are strongly ionising",
              "zh": ""
            },
            {
              "en": "Alpha particles are weakly ionising",
              "zh": ""
            },
            {
              "en": "They have no mass.",
              "zh": ""
            },
            {
              "en": "Air reflects them to the source.",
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
            "en": "A Geiger-Müller counter is moved closer to a radioactive source. Its count rate usually",
            "zh": ""
          },
          "options": [
            {
              "en": "decreases",
              "zh": ""
            },
            {
              "en": "increases",
              "zh": ""
            },
            {
              "en": "stays exactly the same",
              "zh": ""
            },
            {
              "en": "falls to zero",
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
            "en": "Why does heating or cooling not change an isotope's half-life?",
            "zh": ""
          },
          "options": [
            {
              "en": "Decay occurs in the nucleus, unaffected by temperature.",
              "zh": ""
            },
            {
              "en": "Heating increases it and cooling decreases it equally.",
              "zh": ""
            },
            {
              "en": "Temperature effect is too small to measure.",
              "zh": ""
            },
            {
              "en": "Heating stops decay until the sample cools.",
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
              "en": "temperature falls by half",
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
              "en": "mass doubles",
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
            "en": "Why does alpha emission reduce atomic number by 2?",
            "zh": ""
          },
          "options": [
            {
              "en": "An alpha particle contains two electrons from atoms.",
              "zh": ""
            },
            {
              "en": "An alpha particle is a helium nucleus with two protons.",
              "zh": ""
            },
            {
              "en": "It contains four protons, but two of them remain behind.",
              "zh": ""
            },
            {
              "en": "The nucleus loses two neutrons during alpha emission.",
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
              "en": "A proton changes into a neutron",
              "zh": ""
            },
            {
              "en": "The nucleus captures an extra proton from outside the atom.",
              "zh": ""
            },
            {
              "en": "A neutron in the nucleus changes into a proton",
              "zh": ""
            },
            {
              "en": "The nucleus loses one proton",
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
            "en": "Why can we not predict exactly when a particular nucleus will decay?",
            "zh": ""
          },
          "options": [
            {
              "en": "Random decay would make half-life measurements impossible.",
              "zh": ""
            },
            {
              "en": "Nuclei decay only when heated, unpredictably.",
              "zh": ""
            },
            {
              "en": "Decay timing depends on unknown nuclear age.",
              "zh": ""
            },
            {
              "en": "Each nucleus has a fixed decay chance; timing is unpredictable.",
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
            "en": "Why does a large radioactive sample have a well-defined half-life despite random decay?",
            "zh": ""
          },
          "options": [
            {
              "en": "With many nuclei, the decaying fraction is predictable.",
              "zh": ""
            },
            {
              "en": "In a large sample, decay becomes fully deterministic.",
              "zh": ""
            },
            {
              "en": "All nuclei decay together after one half-life.",
              "zh": ""
            },
            {
              "en": "Half-life is well-defined only for small samples.",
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
            "en": "Why should a medical radioactive tracer have a short half-life?",
            "zh": ""
          },
          "options": [
            {
              "en": "Short half-life makes radiation less ionising.",
              "zh": ""
            },
            {
              "en": "Activity falls quickly, shortening patient exposure.",
              "zh": ""
            },
            {
              "en": "It emits no radiation at first.",
              "zh": ""
            },
            {
              "en": "Its radiation penetrates tissue less deeply.",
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
            "en": "Why is a radioactive sample not completely safe after a few half-lives?",
            "zh": ""
          },
          "options": [
            {
              "en": "Its activity then starts increasing again with time.",
              "zh": ""
            },
            {
              "en": "All remaining nuclei then decay at once together.",
              "zh": ""
            },
            {
              "en": "Each half-life halves undecayed nuclei, leaving some behind.",
              "zh": ""
            },
            {
              "en": "Its half-life increases steadily with time.",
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
              "en": "As nuclei decay, fewer undecayed nuclei remain",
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
            "en": "Why is a long half-life source suitable for measuring paper thickness in factories?",
            "zh": ""
          },
          "options": [
            {
              "en": "Its activity stays nearly constant over time.",
              "zh": ""
            },
            {
              "en": "Its radiation is stopped completely by paper.",
              "zh": ""
            },
            {
              "en": "It emits only alpha particles throughout use.",
              "zh": ""
            },
            {
              "en": "It emits no radiation at all.",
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
            "en": "Why does a decay curve fall steeply at first, then more slowly?",
            "zh": ""
          },
          "options": [
            {
              "en": "The sample's half-life becomes longer with time.",
              "zh": ""
            },
            {
              "en": "Decay rate is proportional to undecayed nuclei, which decrease.",
              "zh": ""
            },
            {
              "en": "Nuclei decay faster when fewer of them remain.",
              "zh": ""
            },
            {
              "en": "The detector records fewer counts because it becomes tired.",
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
              "en": "Its activity increases with time",
              "zh": ""
            },
            {
              "en": "Its half-life becomes shorter in storage",
              "zh": ""
            },
            {
              "en": "Its activity decreases very slowly",
              "zh": ""
            },
            {
              "en": "It becomes chemically poisonous over time.",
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
              "en": "It heats equipment until bacteria burn",
              "zh": ""
            },
            {
              "en": "Gamma radiation is stopped by paper",
              "zh": ""
            },
            {
              "en": "Gamma radiation makes the equipment itself radioactive",
              "zh": ""
            },
            {
              "en": "It kills bacteria through packaging",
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
            "en": "Why is alpha radiation more dangerous inside the body than outside?",
            "zh": ""
          },
          "options": [
            {
              "en": "It is strongly ionising and damages cells directly.",
              "zh": ""
            },
            {
              "en": "It becomes far more penetrating inside than in air.",
              "zh": ""
            },
            {
              "en": "It passes easily through skin from outside.",
              "zh": ""
            },
            {
              "en": "It carries no charge inside the body.",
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
              "en": "Lost mass becomes extra neutrons.",
              "zh": ""
            },
            {
              "en": "Mass and energy are equivalent",
              "zh": ""
            },
            {
              "en": "The lost mass is turned into electric charge.",
              "zh": ""
            },
            {
              "en": "Energy releases only when mass increases.",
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
              "en": "a gain in total mass",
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
              "en": "electric charge of the nuclei",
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
            "en": "Why must the temperature be extremely high for nuclear fusion?",
            "zh": ""
          },
          "options": [
            {
              "en": "Nuclei must lose positive charge before they can fuse.",
              "zh": ""
            },
            {
              "en": "Nuclei must split into protons before fusion can start.",
              "zh": ""
            },
            {
              "en": "Nuclei need enough kinetic energy to overcome mutual repulsion.",
              "zh": ""
            },
            {
              "en": "Fusion requires nuclei held within a solid material.",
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
            "en": "What keeps a nuclear chain reaction going?",
            "zh": ""
          },
          "options": [
            {
              "en": "Alpha particles splitting other nuclei",
              "zh": ""
            },
            {
              "en": "Gamma rays heating the fuel",
              "zh": ""
            },
            {
              "en": "Electrons joining heavy nuclei",
              "zh": ""
            },
            {
              "en": "Neutrons from fission causing further fission",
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
            "en": "According to ΔE = Δmc², a nuclear reaction losing twice as much mass releases",
            "zh": ""
          },
          "options": [
            {
              "en": "twice as much energy",
              "zh": ""
            },
            {
              "en": "half as much energy",
              "zh": ""
            },
            {
              "en": "the same amount of energy",
              "zh": ""
            },
            {
              "en": "four times as much energy",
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
            "en": "Why is a minimum critical mass needed to sustain a chain reaction?",
            "zh": ""
          },
          "options": [
            {
              "en": "With too little material, neutrons move too slowly for fission.",
              "zh": ""
            },
            {
              "en": "With too little, too many neutrons escape before causing fission.",
              "zh": ""
            },
            {
              "en": "With too little material, the nuclei stop being radioactive.",
              "zh": ""
            },
            {
              "en": "Small amounts of fuel absorb no neutrons at all.",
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
            "en": "In ΔE = Δmc², the symbol c represents the",
            "zh": ""
          },
          "options": [
            {
              "en": "charge on an electron",
              "zh": ""
            },
            {
              "en": "speed of light in a vacuum",
              "zh": ""
            },
            {
              "en": "specific heat capacity of water",
              "zh": ""
            },
            {
              "en": "number of nucleons in a nucleus",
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
              "en": "stop further fission after one split",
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
            "en": "When a nuclear reaction releases energy, the total mass of the products is",
            "zh": ""
          },
          "options": [
            {
              "en": "greater than that of the reactants",
              "zh": ""
            },
            {
              "en": "equal to that of the reactants",
              "zh": ""
            },
            {
              "en": "zero",
              "zh": ""
            },
            {
              "en": "less than that of the reactants",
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
            "en": "Nuclear fusion occurs when",
            "zh": ""
          },
          "options": [
            {
              "en": "a heavy nucleus splits apart",
              "zh": ""
            },
            {
              "en": "a neutron decays into a proton",
              "zh": ""
            },
            {
              "en": "two light nuclei join together",
              "zh": ""
            },
            {
              "en": "electrons join a nucleus",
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
            "en": "Which isotope is commonly used as fuel for induced fission?",
            "zh": ""
          },
          "options": [
            {
              "en": "helium-4",
              "zh": ""
            },
            {
              "en": "uranium-235",
              "zh": ""
            },
            {
              "en": "carbon-12",
              "zh": ""
            },
            {
              "en": "oxygen-16",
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
            "en": "In induced fission, a heavy nucleus",
            "zh": ""
          },
          "options": [
            {
              "en": "emits an electron and stays whole",
              "zh": ""
            },
            {
              "en": "joins with a light nucleus",
              "zh": ""
            },
            {
              "en": "absorbs a neutron and splits",
              "zh": ""
            },
            {
              "en": "absorbs a proton and stays whole",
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
            "en": "The Sun's energy is produced mainly by",
            "zh": ""
          },
          "options": [
            {
              "en": "fission of uranium nuclei",
              "zh": ""
            },
            {
              "en": "burning hydrogen with oxygen",
              "zh": ""
            },
            {
              "en": "fusion of hydrogen nuclei",
              "zh": ""
            },
            {
              "en": "radioactive decay of heavy nuclei",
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
            "en": "In stellar fusion, light nuclei must overcome their mutual",
            "zh": ""
          },
          "options": [
            {
              "en": "gravitational attraction",
              "zh": ""
            },
            {
              "en": "magnetic attraction",
              "zh": ""
            },
            {
              "en": "chemical bonding",
              "zh": ""
            },
            {
              "en": "electrostatic repulsion",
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
            "en": "Why does larger work function mean higher threshold frequency?",
            "zh": ""
          },
          "options": [
            {
              "en": "Electrons need more energy, requiring higher-frequency photons.",
              "zh": ""
            },
            {
              "en": "Electrons need less energy to escape.",
              "zh": ""
            },
            {
              "en": "Threshold frequency depends only on intensity.",
              "zh": ""
            },
            {
              "en": "Larger work function reduces Planck's constant.",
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
            "en": "Why does maximum photoelectron kinetic energy equal photon energy minus work function?",
            "zh": ""
          },
          "options": [
            {
              "en": "The work function adds to photon energy.",
              "zh": ""
            },
            {
              "en": "Part of photon energy frees the electron.",
              "zh": ""
            },
            {
              "en": "The whole photon energy becomes kinetic energy.",
              "zh": ""
            },
            {
              "en": "The work function itself is kinetic energy.",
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
              "en": "Higher frequency means more photons arrive each second",
              "zh": ""
            },
            {
              "en": "Photon energy is proportional to frequency",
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
            "en": "In the photoelectric effect, why does brighter light not raise the photoelectrons' maximum kinetic energy?",
            "zh": ""
          },
          "options": [
            {
              "en": "Each photon carries more energy when brighter.",
              "zh": ""
            },
            {
              "en": "Brighter light lowers the metal's work function.",
              "zh": ""
            },
            {
              "en": "Brighter light raises the metal's threshold frequency.",
              "zh": ""
            },
            {
              "en": "More photons arrive; each photon energy is unchanged.",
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
            "en": "Which observation could the wave model of light not explain?",
            "zh": ""
          },
          "options": [
            {
              "en": "Emission occurs only above a threshold frequency.",
              "zh": ""
            },
            {
              "en": "Brighter light delivers more energy to the metal.",
              "zh": ""
            },
            {
              "en": "Photoelectrons can be stopped by a potential.",
              "zh": ""
            },
            {
              "en": "Different metals have different work functions.",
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
              "en": "electrons emitted with higher kinetic energy",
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
              "en": "work function of the metal",
              "zh": ""
            },
            {
              "en": "threshold frequency of the metal",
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
            "en": "Why must incident-light frequency exceed the threshold for photoelectron emission?",
            "zh": ""
          },
          "options": [
            {
              "en": "Below threshold frequency, the metal reflects all incident light.",
              "zh": ""
            },
            {
              "en": "Photons then have enough energy to overcome the work function.",
              "zh": ""
            },
            {
              "en": "The metal must heat until its electrons boil off.",
              "zh": ""
            },
            {
              "en": "Below threshold, the light intensity is zero.",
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
            "en": "Why does a stopping potential prevent photoelectrons reaching the collector?",
            "zh": ""
          },
          "options": [
            {
              "en": "It raises metal's work function, preventing electron emission.",
              "zh": ""
            },
            {
              "en": "It absorbs incoming photons before they reach metal surface.",
              "zh": ""
            },
            {
              "en": "It does work against electrons, stopping even fastest ones.",
              "zh": ""
            },
            {
              "en": "It reverses charge carried by each emitted photoelectron.",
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
            "en": "Why is photoelectron emission immediate when light exceeds threshold frequency?",
            "zh": ""
          },
          "options": [
            {
              "en": "Metal stores light energy before releasing electrons later.",
              "zh": ""
            },
            {
              "en": "Surface electrons must heat up before escaping metal.",
              "zh": ""
            },
            {
              "en": "Photons accumulate until combined energy reaches work function.",
              "zh": ""
            },
            {
              "en": "One photon transfers its energy to one electron.",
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
              "en": "Jumps upward to a higher energy level",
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
            "en": "Why is energy needed to ionise ground-state hydrogen?",
            "zh": ""
          },
          "options": [
            {
              "en": "Its bound electron has negative energy.",
              "zh": ""
            },
            {
              "en": "Its electron has positive energy.",
              "zh": ""
            },
            {
              "en": "Its electron is already free, needing no energy.",
              "zh": ""
            },
            {
              "en": "Energy only reaches n = 2.",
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
            "en": "Why is a photon emitted when an electron drops to a lower energy level?",
            "zh": ""
          },
          "options": [
            {
              "en": "The electron gains energy during the transition.",
              "zh": ""
            },
            {
              "en": "The electron loses energy during the transition.",
              "zh": ""
            },
            {
              "en": "The nucleus emits it, with the electron unchanged.",
              "zh": ""
            },
            {
              "en": "Photons are emitted when electrons leave atoms.",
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
            "en": "Why must an atom absorb a photon of exactly suitable energy for electron excitation?",
            "zh": ""
          },
          "options": [
            {
              "en": "Any photon works; leftover energy becomes heat.",
              "zh": ""
            },
            {
              "en": "Only photons above ionisation energy cause excitation.",
              "zh": ""
            },
            {
              "en": "Photon energy must match an energy-level gap.",
              "zh": ""
            },
            {
              "en": "Electrons jump randomly without absorbing any photons.",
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
            "en": "Why do larger energy-level gaps produce higher-frequency photons as electrons fall?",
            "zh": ""
          },
          "options": [
            {
              "en": "A larger gap means a longer photon wavelength.",
              "zh": ""
            },
            {
              "en": "Photon frequency depends on source intensity, not gap size.",
              "zh": ""
            },
            {
              "en": "A larger gap produces more photons of unchanged frequency.",
              "zh": ""
            },
            {
              "en": "Photon energy equals the energy gap.",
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
              "en": "Each element has its own energy levels",
              "zh": ""
            },
            {
              "en": "All atoms share the same energy levels",
              "zh": ""
            },
            {
              "en": "Line spectra depend only on nuclear mass",
              "zh": ""
            },
            {
              "en": "Filters in the apparatus change the colours",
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
            "en": "Why do absorption dark lines match an element's bright emission wavelengths?",
            "zh": ""
          },
          "options": [
            {
              "en": "Absorption and emission involve different atomic energy-level gaps.",
              "zh": ""
            },
            {
              "en": "Atoms absorb matching photons, removing them from the continuum.",
              "zh": ""
            },
            {
              "en": "Atoms emit those wavelengths more strongly during absorption.",
              "zh": ""
            },
            {
              "en": "Matching wavelengths are coincidental rather than physically related.",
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
            "en": "Why do hydrogen energy levels crowd together as n increases?",
            "zh": ""
          },
          "options": [
            {
              "en": "Levels spread apart as electrons move farther from nuclei.",
              "zh": ""
            },
            {
              "en": "Levels remain equally spaced for every value of n.",
              "zh": ""
            },
            {
              "en": "Levels approach zero from below, crowding as n grows.",
              "zh": ""
            },
            {
              "en": "Higher levels disappear, leaving fewer levels to compare.",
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
            "en": "Why are matter waves usually noticeable for electrons, not everyday objects?",
            "zh": ""
          },
          "options": [
            {
              "en": "Everyday objects do not move, so they lack wavelength.",
              "zh": ""
            },
            {
              "en": "Only charged particles can have de Broglie wavelengths.",
              "zh": ""
            },
            {
              "en": "Matter waves occur only inside atoms, not freely.",
              "zh": ""
            },
            {
              "en": "Everyday objects have far larger momentum, hence tiny wavelengths.",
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
              "en": "The de Broglie relation is λ = h/p",
              "zh": ""
            },
            {
              "en": "Wavelength is proportional to momentum.",
              "zh": ""
            },
            {
              "en": "Wavelength depends only on mass.",
              "zh": ""
            },
            {
              "en": "Momentum increases Planck's constant.",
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
            "en": "Why can faster electrons resolve finer detail than slower electrons in an electron microscope?",
            "zh": ""
          },
          "options": [
            {
              "en": "Faster electrons have longer de Broglie wavelength.",
              "zh": ""
            },
            {
              "en": "Faster electrons have larger momentum, shorter wavelength.",
              "zh": ""
            },
            {
              "en": "Resolution depends only on the electron charge.",
              "zh": ""
            },
            {
              "en": "Slower electrons resolve better by lingering near specimen.",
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
            "en": "Why is the nanometre useful for nanostructures and slow electrons' matter waves?",
            "zh": ""
          },
          "options": [
            {
              "en": "A nanometre is about the size of a room.",
              "zh": ""
            },
            {
              "en": "Nanotechnology deals only with kilometre-scale machines.",
              "zh": ""
            },
            {
              "en": "Their sizes or wavelengths can be around 10⁻⁹ m.",
              "zh": ""
            },
            {
              "en": "Electron wavelengths are always many metres long.",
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
            "en": "For fixed mass, why does higher kinetic energy shorten de Broglie wavelength?",
            "zh": ""
          },
          "options": [
            {
              "en": "Higher kinetic energy means smaller momentum and longer wavelength.",
              "zh": ""
            },
            {
              "en": "Kinetic energy does not affect momentum or wavelength.",
              "zh": ""
            },
            {
              "en": "Higher kinetic energy increases Planck's constant and wavelength.",
              "zh": ""
            },
            {
              "en": "Higher kinetic energy means greater speed and momentum.",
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
              "en": "A photon has energy and momentum p=E/c=h/λ",
              "zh": ""
            },
            {
              "en": "Photons have zero momentum.",
              "zh": ""
            },
            {
              "en": "Moving photons gain mass.",
              "zh": ""
            },
            {
              "en": "Only charged particles can have momentum",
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
            "en": "Why does electron diffraction show electrons behave as waves?",
            "zh": ""
          },
          "options": [
            {
              "en": "Diffraction shows electrons are particles without wave properties.",
              "zh": ""
            },
            {
              "en": "Diffraction is a phenomenon characteristic of waves.",
              "zh": ""
            },
            {
              "en": "The pattern comes from electron charge, not wavelength.",
              "zh": ""
            },
            {
              "en": "Electrons heat the crystal rather than behaving as waves.",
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
            "en": "In the de Broglie relation, why use momentum rather than speed alone?",
            "zh": ""
          },
          "options": [
            {
              "en": "Wavelength depends only on speed, not on mass.",
              "zh": ""
            },
            {
              "en": "Momentum is simply easier to measure than speed.",
              "zh": ""
            },
            {
              "en": "Wavelength depends on momentum \\(p = mv\\), including mass.",
              "zh": ""
            },
            {
              "en": "Wavelength depends on kinetic energy alone, not momentum.",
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
            "en": "A scanning tunnelling microscope (STM) is used to",
            "zh": ""
          },
          "options": [
            {
              "en": "heat bulk materials until they melt",
              "zh": ""
            },
            {
              "en": "measure large-scale weather patterns",
              "zh": ""
            },
            {
              "en": "produce bright visible light for rooms",
              "zh": ""
            },
            {
              "en": "observe surfaces at the nanometre scale",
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
            "en": "At equal speed, why is a proton's de Broglie wavelength shorter than an electron's?",
            "zh": ""
          },
          "options": [
            {
              "en": "Its greater mass gives it greater momentum.",
              "zh": ""
            },
            {
              "en": "Its greater mass gives it a longer wavelength.",
              "zh": ""
            },
            {
              "en": "Charge, rather than mass, determines de Broglie wavelength.",
              "zh": ""
            },
            {
              "en": "Negative charge makes the electron's wavelength shorter.",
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
            "en": "Why can nanomaterials differ in properties from the same bulk material?",
            "zh": ""
          },
          "options": [
            {
              "en": "Nanometre pieces retain bulk properties at every scale.",
              "zh": ""
            },
            {
              "en": "A large fraction of atoms are at surfaces.",
              "zh": ""
            },
            {
              "en": "Nanotechnology changes the element's chemical identity itself.",
              "zh": ""
            },
            {
              "en": "Nanometre objects move near the speed of light.",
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
            "en": "Given \\(r = 4 \\times 10^{11}\\) m and \\(T = 2 \\times 10^{7}\\) s, which expression gives \\(T^{2}/r^{3}\\)?",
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
            "en": "A satellite orbits at 7500 m/s in a circle of radius \\(7 \\times 10^{6}\\) m. Which expression gives its centripetal acceleration in \\(\\text{m s}^{-2}\\)?",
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
            "en": "According to Kepler's third law, if a planet's orbital radius is multiplied by 4, its orbital period is multiplied by about",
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
            "en": "A satellite's orbital radius is r and its period is T. The value of \\(T^{2}/r^{3}\\) is the same for",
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
            "en": "The apparent brightness of a star is inversely proportional to the",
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
              "en": "fourth power of the distance",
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
            "en": "Absolute magnitude compares stars' brightness as if they were all",
            "zh": ""
          },
          "options": [
            {
              "en": "at the same standard distance from us",
              "zh": ""
            },
            {
              "en": "seen from Earth at their actual distances",
              "zh": ""
            },
            {
              "en": "at the same surface temperature",
              "zh": ""
            },
            {
              "en": "the same physical size",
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
            "en": "Which spectral type, in the sequence O B A F G K M, is hottest?",
            "zh": ""
          },
          "options": [
            {
              "en": "M type",
              "zh": ""
            },
            {
              "en": "G type",
              "zh": ""
            },
            {
              "en": "K type",
              "zh": ""
            },
            {
              "en": "O type",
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
            "en": "Which expression gives, in metres, the distance light travels in one year? (\\(c = 3.0 \\times 10^{8}\\) m/s; one year \\(= 3.15 \\times 10^{7}\\) s)",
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
            "en": "As a star's surface temperature rises, the wavelength of its strongest emission",
            "zh": ""
          },
          "options": [
            {
              "en": "becomes shorter",
              "zh": ""
            },
            {
              "en": "becomes longer",
              "zh": ""
            },
            {
              "en": "stays exactly the same",
              "zh": ""
            },
            {
              "en": "depends only on its distance",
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
            "en": "On a Hertzsprung-Russell diagram, luminosity is plotted against a star's",
            "zh": ""
          },
          "options": [
            {
              "en": "distance from Earth",
              "zh": ""
            },
            {
              "en": "surface temperature",
              "zh": ""
            },
            {
              "en": "apparent magnitude",
              "zh": ""
            },
            {
              "en": "physical radius",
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
            "en": "If T is surface temperature, Stefan's law says power radiated per unit area is proportional to",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(T\\)",
              "zh": ""
            },
            {
              "en": "\\(T^4\\)",
              "zh": ""
            },
            {
              "en": "\\(T^2\\)",
              "zh": ""
            },
            {
              "en": "\\(1/T^4\\)",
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
            "en": "Two stars have the same surface temperature. The more luminous star must have a",
            "zh": ""
          },
          "options": [
            {
              "en": "smaller radius",
              "zh": ""
            },
            {
              "en": "same radius",
              "zh": ""
            },
            {
              "en": "greater distance from Earth",
              "zh": ""
            },
            {
              "en": "larger radius",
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
            "en": "Annual stellar parallax is the apparent shift of a nearby star against distant stars as",
            "zh": ""
          },
          "options": [
            {
              "en": "Earth moves around the Sun",
              "zh": ""
            },
            {
              "en": "the star rotates on its axis",
              "zh": ""
            },
            {
              "en": "the telescope is refocused",
              "zh": ""
            },
            {
              "en": "the star changes temperature",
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
            "en": "Spectral lines in starlight are",
            "zh": ""
          },
          "options": [
            {
              "en": "gaps where the telescope blocks light",
              "zh": ""
            },
            {
              "en": "bright or dark features at particular wavelengths",
              "zh": ""
            },
            {
              "en": "lines drawn between stars in constellations",
              "zh": ""
            },
            {
              "en": "marks showing a star's distance directly",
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
            "en": "Galaxy rotation curves suggest dark matter because outer stars orbit",
            "zh": ""
          },
          "options": [
            {
              "en": "much more slowly than visible mass predicts",
              "zh": ""
            },
            {
              "en": "exactly as visible mass alone predicts",
              "zh": ""
            },
            {
              "en": "faster than visible mass alone predicts",
              "zh": ""
            },
            {
              "en": "only because of their own gravity",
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
            "en": "The Doppler shift of a star's spectral lines mainly measures its",
            "zh": ""
          },
          "options": [
            {
              "en": "rotation period",
              "zh": ""
            },
            {
              "en": "distance from Earth",
              "zh": ""
            },
            {
              "en": "motion towards or away from us",
              "zh": ""
            },
            {
              "en": "surface temperature",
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
            "en": "Galaxy A has a larger redshift than galaxy B. Galaxy A is receding",
            "zh": ""
          },
          "options": [
            {
              "en": "towards us instead",
              "zh": ""
            },
            {
              "en": "more slowly than B",
              "zh": ""
            },
            {
              "en": "at the same speed as B",
              "zh": ""
            },
            {
              "en": "faster than B",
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
            "en": "A galaxy has a redshift of 0.01. Which expression gives its recession velocity in m/s? (c = \\(3.0 \\times 10^{8}\\) m/s)",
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
            "en": "Dark matter is detected mainly through its",
            "zh": ""
          },
          "options": [
            {
              "en": "emission of visible light",
              "zh": ""
            },
            {
              "en": "absorption of starlight",
              "zh": ""
            },
            {
              "en": "magnetic effect on compasses",
              "zh": ""
            },
            {
              "en": "gravitational effect on visible matter",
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
            "en": "Expansion of the universe means that, on large scales,",
            "zh": ""
          },
          "options": [
            {
              "en": "distances between galaxies increase with time",
              "zh": ""
            },
            {
              "en": "each galaxy grows larger with time",
              "zh": ""
            },
            {
              "en": "Earth moves away from the Sun",
              "zh": ""
            },
            {
              "en": "stars within galaxies move apart",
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
            "en": "A star's repeating radial-velocity changes can reveal an orbiting planet's",
            "zh": ""
          },
          "options": [
            {
              "en": "surface colour",
              "zh": ""
            },
            {
              "en": "orbital period",
              "zh": ""
            },
            {
              "en": "chemical composition",
              "zh": ""
            },
            {
              "en": "surface temperature",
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
            "en": "Why is luminous flux useful for comparing lighting lamps?",
            "zh": ""
          },
          "options": [
            {
              "en": "It measures lamp heat rather than visible light.",
              "zh": ""
            },
            {
              "en": "It equals electrical power supplied to lamp.",
              "zh": ""
            },
            {
              "en": "It measures visible light emitted by lamp.",
              "zh": ""
            },
            {
              "en": "It measures light colour rather than light amount.",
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
            "en": "Why can a surface look dim despite a lamp's large luminous flux?",
            "zh": ""
          },
          "options": [
            {
              "en": "Illuminance depends on lamp colour, not distance or area.",
              "zh": ""
            },
            {
              "en": "Large luminous flux produces high illuminance everywhere.",
              "zh": ""
            },
            {
              "en": "Spreading flux over a larger area increases illuminance.",
              "zh": ""
            },
            {
              "en": "Illuminance depends on how flux spreads over area.",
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
            "en": "In Hong Kong's energy efficiency labelling scheme, grade 1 means",
            "zh": ""
          },
          "options": [
            {
              "en": "the appliance is the most energy-efficient",
              "zh": ""
            },
            {
              "en": "the appliance is the least energy-efficient",
              "zh": ""
            },
            {
              "en": "the appliance uses no electricity at all",
              "zh": ""
            },
            {
              "en": "the appliance has the largest power rating",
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
            "en": "Why does a lamp's power rating alone not show how bright it looks?",
            "zh": ""
          },
          "options": [
            {
              "en": "It measures electrical input, not light output.",
              "zh": ""
            },
            {
              "en": "It is defined as luminous flux output.",
              "zh": ""
            },
            {
              "en": "Higher rating guarantees higher luminous efficacy.",
              "zh": ""
            },
            {
              "en": "It measures colour temperature, not lamp brightness.",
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
            "en": "Why does a higher-efficacy lamp give more light at equal power?",
            "zh": ""
          },
          "options": [
            {
              "en": "Higher efficacy needs more power for equal light.",
              "zh": ""
            },
            {
              "en": "Efficacy is luminous flux produced per unit input power.",
              "zh": ""
            },
            {
              "en": "Efficacy measures heat output, not visible light output.",
              "zh": ""
            },
            {
              "en": "Efficacy is identical for lamps with equal power ratings.",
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
            "en": "Why is the efficiency of a real lamp always less than 100%?",
            "zh": ""
          },
          "options": [
            {
              "en": "All input energy becomes light because energy is conserved.",
              "zh": ""
            },
            {
              "en": "A lamp can create extra energy while producing light.",
              "zh": ""
            },
            {
              "en": "Some input energy becomes heat instead of light.",
              "zh": ""
            },
            {
              "en": "Light output always exceeds the electrical energy input.",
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
            "en": "Why is an LED more energy-efficient than a filament lamp of similar brightness?",
            "zh": ""
          },
          "options": [
            {
              "en": "It uses more electrical power for the same light.",
              "zh": ""
            },
            {
              "en": "It produces mainly infrared heat instead of light.",
              "zh": ""
            },
            {
              "en": "A filament lamp converts nearly all energy into light.",
              "zh": ""
            },
            {
              "en": "It converts more electrical energy into visible light.",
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
            "en": "Why must a tungsten filament have a high melting point?",
            "zh": ""
          },
          "options": [
            {
              "en": "It must get hot enough to emit bright light.",
              "zh": ""
            },
            {
              "en": "High melting point makes it a better electrical insulator.",
              "zh": ""
            },
            {
              "en": "It must melt slightly before it emits any light.",
              "zh": ""
            },
            {
              "en": "Its melting point makes no practical difference here.",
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
            "en": "Why is appliance energy often quoted in kilowatt-hours, not joules?",
            "zh": ""
          },
          "options": [
            {
              "en": "Kilowatt-hours measure power, matching appliance power ratings.",
              "zh": ""
            },
            {
              "en": "They suit kilowatt power used over hours, as billed.",
              "zh": ""
            },
            {
              "en": "Joules cannot measure electrical energy in appliances.",
              "zh": ""
            },
            {
              "en": "Each kilowatt-hour is much smaller than one joule.",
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
            "en": "The efficiency of a real electric motor is always",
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
            "en": "Two lamps emit the same luminous flux; one uses twice the power. Why is its efficacy lower?",
            "zh": ""
          },
          "options": [
            {
              "en": "Efficacy doubles whenever input power doubles.",
              "zh": ""
            },
            {
              "en": "Efficacy depends on flux, regardless of power.",
              "zh": ""
            },
            {
              "en": "Efficacy equals luminous flux divided by power.",
              "zh": ""
            },
            {
              "en": "Efficacy quadruples because power is squared in definition.",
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
            "en": "Why does less wasted heat make a lamp more efficient?",
            "zh": ""
          },
          "options": [
            {
              "en": "Heat counts as useful lighting output from lamps.",
              "zh": ""
            },
            {
              "en": "Efficiency ignores how input splits between light and heat.",
              "zh": ""
            },
            {
              "en": "More heat necessarily means greater luminous flux for lighting.",
              "zh": ""
            },
            {
              "en": "Efficiency is the fraction of input becoming useful light.",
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
            "en": "Why can a low-power LED match a higher-power filament lamp's lighting?",
            "zh": ""
          },
          "options": [
            {
              "en": "The LED has higher luminous efficacy than filament lamps.",
              "zh": ""
            },
            {
              "en": "The LED draws more power but looks brighter.",
              "zh": ""
            },
            {
              "en": "Lighting depends only on electrical power input.",
              "zh": ""
            },
            {
              "en": "Filament lamps give more luminous flux per watt.",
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
              "en": "making the wall thinner",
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
            "en": "Why does heat loss through a wall rise with temperature difference?",
            "zh": ""
          },
          "options": [
            {
              "en": "Heat flows from cold to hot through walls.",
              "zh": ""
            },
            {
              "en": "Conduction rate is proportional to temperature difference.",
              "zh": ""
            },
            {
              "en": "Only wall colour affects the conduction rate.",
              "zh": ""
            },
            {
              "en": "Larger difference halves heat loss through the wall.",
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
            "en": "Why can a refrigerator's coefficient of performance (COP) exceed 1?",
            "zh": ""
          },
          "options": [
            {
              "en": "COP above 1 would break energy conservation.",
              "zh": ""
            },
            {
              "en": "COP is below 1 because refrigerators waste energy.",
              "zh": ""
            },
            {
              "en": "COP compares heat removed with work input.",
              "zh": ""
            },
            {
              "en": "COP treats heat rejected to the room as useful.",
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
            "en": "Overall thermal transfer value (OTTV) measures a building envelope's average",
            "zh": ""
          },
          "options": [
            {
              "en": "lighting power per unit area",
              "zh": ""
            },
            {
              "en": "water use per unit area",
              "zh": ""
            },
            {
              "en": "noise level per unit area",
              "zh": ""
            },
            {
              "en": "heat gain per unit area",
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
            "en": "Why does insulation foam in a wall cavity reduce heat loss?",
            "zh": ""
          },
          "options": [
            {
              "en": "Foam traps air and blocks convection currents.",
              "zh": ""
            },
            {
              "en": "Foam conducts heat readily, speeding heat escape.",
              "zh": ""
            },
            {
              "en": "Foam increases overall temperature difference across wall.",
              "zh": ""
            },
            {
              "en": "Foam reflects sound without affecting heat flow.",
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
            "en": "How does a smaller U-value affect heat loss through a wall?",
            "zh": ""
          },
          "options": [
            {
              "en": "Heat escapes faster through walls in cold weather.",
              "zh": ""
            },
            {
              "en": "Less heat escapes per area for equal temperature differences.",
              "zh": ""
            },
            {
              "en": "It describes wall colour rather than heat-loss rate.",
              "zh": ""
            },
            {
              "en": "It equals the wall material's heat capacity alone.",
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
            "en": "Why does thicker insulation reduce heat conduction rate through it?",
            "zh": ""
          },
          "options": [
            {
              "en": "More material carries more heat, increasing conduction rate.",
              "zh": ""
            },
            {
              "en": "Thickness is absent from heat conduction relationship.",
              "zh": ""
            },
            {
              "en": "Conduction rate varies inversely with insulation thickness.",
              "zh": ""
            },
            {
              "en": "Thicker insulation doubles conduction and halves temperature difference.",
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
              "en": "absorbs and stores room heat",
              "zh": ""
            },
            {
              "en": "is a good heat conductor",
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
              "en": "heating and cooling",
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
            "en": "Why does double glazing reduce heat loss better than one pane of equal glass thickness?",
            "zh": ""
          },
          "options": [
            {
              "en": "Glass insulates better than the trapped air gap.",
              "zh": ""
            },
            {
              "en": "It mainly stops all thermal radiation through the panes.",
              "zh": ""
            },
            {
              "en": "It increases the temperature difference across the window.",
              "zh": ""
            },
            {
              "en": "Trapped gas conducts poorly and suppresses convection.",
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
            "en": "Why does a refrigerator's COP use heat extracted, not heat rejected?",
            "zh": ""
          },
          "options": [
            {
              "en": "Removing heat from the cold space is the useful effect.",
              "zh": ""
            },
            {
              "en": "Dumping heat into the warm kitchen is the useful effect.",
              "zh": ""
            },
            {
              "en": "COP compares temperatures and ignores heat transfer.",
              "zh": ""
            },
            {
              "en": "Work supplied to it provides the cooling.",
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
            "en": "What does a material's U-value measure?",
            "zh": ""
          },
          "options": [
            {
              "en": "It is another name for material's thermal conductivity.",
              "zh": ""
            },
            {
              "en": "Heat-loss rate per square metre per kelvin temperature difference.",
              "zh": ""
            },
            {
              "en": "It is the heat capacity of wall or window material.",
              "zh": ""
            },
            {
              "en": "It is the density of insulating material in wall.",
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
              "en": "radiation only",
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
              "en": "temperature difference",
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
              "en": "Nuclear energy to thermal energy to electrical energy",
              "zh": ""
            },
            {
              "en": "Chemical energy to thermal energy to electrical energy",
              "zh": ""
            },
            {
              "en": "gravitational potential to kinetic to electrical",
              "zh": ""
            },
            {
              "en": "electrical to gravitational potential energy",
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
            "en": "Why does wind-turbine power rise steeply as wind speed increases?",
            "zh": ""
          },
          "options": [
            {
              "en": "Power is proportional only to wind speed.",
              "zh": ""
            },
            {
              "en": "Air kinetic energy per second grows with speed cubed.",
              "zh": ""
            },
            {
              "en": "Power grows with speed squared, not cubed.",
              "zh": ""
            },
            {
              "en": "Power is independent of speed once blades turn.",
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
            "en": "Why is a thermal power station's overall efficiency below 100%?",
            "zh": ""
          },
          "options": [
            {
              "en": "Efficiency reaches 100% because energy is conserved overall.",
              "zh": ""
            },
            {
              "en": "Electrical output exceeds energy supplied by fuel input.",
              "zh": ""
            },
            {
              "en": "Some fuel energy becomes waste heat, not electricity.",
              "zh": ""
            },
            {
              "en": "Wet fuel is sole reason efficiency falls below 100%.",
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
            "en": "Why does swept area matter for a wind turbine's power?",
            "zh": ""
          },
          "options": [
            {
              "en": "Swept area has no effect on power.",
              "zh": ""
            },
            {
              "en": "Larger area dilutes wind and reduces power.",
              "zh": ""
            },
            {
              "en": "Blade thickness alone determines captured power.",
              "zh": ""
            },
            {
              "en": "Larger area intercepts more air each second.",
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
            "en": "At Earth's mean distance from the Sun, the solar constant is the solar power received",
            "zh": ""
          },
          "options": [
            {
              "en": "per unit area outside the atmosphere",
              "zh": ""
            },
            {
              "en": "per unit mass of a solar panel",
              "zh": ""
            },
            {
              "en": "by all solar panels on Earth",
              "zh": ""
            },
            {
              "en": "per hour by a single solar cell",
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
            "en": "Why is water stored high up in a hydroelectric plant?",
            "zh": ""
          },
          "options": [
            {
              "en": "High water stores chemical energy burned like fuel.",
              "zh": ""
            },
            {
              "en": "Raised water's potential energy becomes kinetic, then electrical energy.",
              "zh": ""
            },
            {
              "en": "Water height does not affect electricity generation.",
              "zh": ""
            },
            {
              "en": "Nuclear energy in water becomes electricity as it falls.",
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
              "en": "They take millions of years to form",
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
              "en": "Fuel must be delivered by trucks.",
              "zh": ""
            },
            {
              "en": "Turbines produce nuclear waste between bursts.",
              "zh": ""
            },
            {
              "en": "The wind does not blow steadily",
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
            "en": "A photographic lens has a focal length of 50 mm. Which expression gives its power in dioptres?",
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
            "en": "An ophthalmic lens is labelled 4 D. Which expression gives its focal length in metres?",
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
            "en": "The middle ear increases sound pressure mainly by",
            "zh": ""
          },
          "options": [
            {
              "en": "converting sound vibrations into nerve signals",
              "zh": ""
            },
            {
              "en": "concentrating force from eardrum to oval window",
              "zh": ""
            },
            {
              "en": "analysing frequency along the cochlea",
              "zh": ""
            },
            {
              "en": "absorbing sound to protect the inner ear",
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
            "en": "For sound intensity \\(10^{-8}\\ \\text{W m}^{-2}\\), which expression gives its level in dB if \\(I_0=10^{-12}\\ \\text{W m}^{-2}\\)?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(10\\log_{10}\\frac{10^{-8}}{10^{-12}}\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\log_{10}\\frac{10^{-12}}{10^{-8}}\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\times\\frac{10^{-8}}{10^{-12}}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\log_{10}\\frac{10^{-8}}{10^{-12}}\\)",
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
            "en": "A sound's intensity becomes ten times larger. Which expression gives the increase in its intensity level in dB?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(10 \\times 10\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\log_{10}10\\)",
              "zh": ""
            },
            {
              "en": "\\(\\log_{10}10\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\log_{10}2\\)",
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
            "en": "For sound intensity \\(10^{-5}\\ \\text{W m}^{-2}\\), which expression gives its level in dB if \\(I_0=10^{-12}\\ \\text{W m}^{-2}\\)?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(10\\log_{10}\\frac{10^{-5}}{10^{-12}}\\)",
              "zh": ""
            },
            {
              "en": "\\(\\log_{10}\\frac{10^{-5}}{10^{-12}}\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\times\\frac{10^{-5}}{10^{-12}}\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\log_{10}\\frac{10^{-12}}{10^{-5}}\\)",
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
            "en": "In the cochlea, high-frequency sounds produce the strongest resonance",
            "zh": ""
          },
          "options": [
            {
              "en": "near its base",
              "zh": ""
            },
            {
              "en": "near its apex",
              "zh": ""
            },
            {
              "en": "in the middle ear",
              "zh": ""
            },
            {
              "en": "on the eardrum",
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
            "en": "A sound's loudness level in phons equals the intensity level in dB of",
            "zh": ""
          },
          "options": [
            {
              "en": "any sound with the same intensity",
              "zh": ""
            },
            {
              "en": "an equally loud 100 Hz tone",
              "zh": ""
            },
            {
              "en": "an equally loud 1000 Hz tone",
              "zh": ""
            },
            {
              "en": "the loudest sound the ear can hear",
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
            "en": "Prolonged exposure to loud noise can cause",
            "zh": ""
          },
          "options": [
            {
              "en": "improved hearing",
              "zh": ""
            },
            {
              "en": "no effect on hearing",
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
            "en": "Equal-loudness curves show the ear is most sensitive to frequencies around",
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
            "en": "If the intensity of a sound wave rises by a factor of 100, which expression gives the increase in intensity level in dB?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(10\\log_{10}10\\)",
              "zh": ""
            },
            {
              "en": "\\(\\log_{10}100\\)",
              "zh": ""
            },
            {
              "en": "\\(10 \\times 100\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\log_{10}100\\)",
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
            "en": "In ultrasound B-scanning, reflected pulses are used to",
            "zh": ""
          },
          "options": [
            {
              "en": "measure blood pressure directly",
              "zh": ""
            },
            {
              "en": "produce X-ray images of bones",
              "zh": ""
            },
            {
              "en": "heat deep tissues for treatment",
              "zh": ""
            },
            {
              "en": "build a two-dimensional image of tissues",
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
            "en": "A sound of 60 dB has an intensity how many times that of a sound of 30 dB? Which expression gives the intensity ratio?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(10^{(60-30)/10}\\)",
              "zh": ""
            },
            {
              "en": "\\(60 - 30\\)",
              "zh": ""
            },
            {
              "en": "\\(10^{60-30}\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\log_{10}(60/30)\\)",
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
            "en": "Two sounds have intensities in the ratio 1 : 100. Which expression gives the difference in their intensity levels in dB?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(10\\log_{10}10\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\log_{10}2\\)",
              "zh": ""
            },
            {
              "en": "\\(10 \\times 100\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\log_{10}100\\)",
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
            "en": "When sound intensity is increased by a factor of two, which expression best estimates the rise in intensity level in dB?",
            "zh": ""
          },
          "options": [
            {
              "en": "\\(10\\log_{10}10\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\log_{10}4\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\log_{10}2\\)",
              "zh": ""
            },
            {
              "en": "\\(10\\log_{10}100\\)",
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
            "en": "For a material with linear attenuation coefficient \\(\\mu = 0.2\\ \\text{cm}^{-1}\\), which expression gives the half-value thickness in cm?",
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
            "en": "A medium has density \\(1000\\ \\text{kg m}^{-3}\\) and sound speed 1500 m/s. Which expression gives its acoustic impedance \\(Z\\) in \\(\\text{kg m}^{-2}\\text{ s}^{-1}\\)?",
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
            "en": "A material has a linear attenuation coefficient of 0.5 \\(\\text{cm}^{-1}\\). Which expression gives its half-value thickness in cm?",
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
        "id": "1A-c1",
        "en": "Temperature and thermometer",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "1A-c2",
        "en": "Heat transfer — conduction",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "1A-c3",
        "en": "Heat transfer — convection",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "1A-c4",
        "en": "Heat transfer — radiation",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "1A-f1",
        "type": "calc",
        "mode": "check",
        "en": "Calibration of thermometer — θ = (L − L₀)/(L₁₀₀ − L₀) × 100 °C / θ = (R − R₀)/(R₁₀₀ − R₀) × 100 °C",
        "formula": "Calibration of thermometer — θ = (L − L₀)/(L₁₀₀ − L₀) × 100 °C / θ = (R − R₀)/(R₁₀₀ − R₀) × 100 °C",
        "count": 4
      },
      {
        "id": "1A-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "1B": [
      {
        "id": "1B-c1",
        "en": "Heat capacity and specific heat capacity",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "1B-c2",
        "en": "Experimental questions on measuring heat capacity / specific heat capacity",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "1B-f1",
        "type": "calc",
        "mode": "check",
        "en": "Q = mcΔT",
        "formula": "Q = mcΔT",
        "count": 4
      },
      {
        "id": "1B-f2",
        "type": "calc",
        "mode": "check",
        "en": "Q = CΔT",
        "formula": "Q = CΔT",
        "count": 4
      },
      {
        "id": "1B-f3",
        "type": "calc",
        "mode": "check",
        "en": "P = Q/t",
        "formula": "P = Q/t",
        "count": 4
      },
      {
        "id": "1B-f4",
        "type": "calc",
        "mode": "check",
        "en": "Mixture — m_hot c_hot (T_hot − T_f) = m_cold c_cold (T_f − T_cold)",
        "formula": "Mixture — m_hot c_hot (T_hot − T_f) = m_cold c_cold (T_f − T_cold)",
        "count": 4
      },
      {
        "id": "1B-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "1C": [
      {
        "id": "1C-c1",
        "en": "p–T, p–V and V–T relations",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "1C-f1",
        "type": "calc",
        "mode": "check",
        "en": "p₁V₁ = p₂V₂ (Boyle's law, T constant)",
        "formula": "p₁V₁ = p₂V₂ (Boyle's law, T constant)",
        "count": 4
      },
      {
        "id": "1C-f2",
        "type": "calc",
        "mode": "check",
        "en": "V₁/T₁ = V₂/T₂ (Charles's law, p constant)",
        "formula": "V₁/T₁ = V₂/T₂ (Charles's law, p constant)",
        "count": 4
      },
      {
        "id": "1C-f3",
        "type": "calc",
        "mode": "check",
        "en": "p₁/T₁ = p₂/T₂ (pressure law, V constant)",
        "formula": "p₁/T₁ = p₂/T₂ (pressure law, V constant)",
        "count": 4
      },
      {
        "id": "1C-f4",
        "type": "calc",
        "mode": "check",
        "en": "pV = nRT",
        "formula": "pV = nRT",
        "count": 4
      },
      {
        "id": "1C-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "1D": [
      {
        "id": "1D-c1",
        "en": "Kinetic theory assumptions and related concepts",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "1D-f1",
        "type": "calc",
        "mode": "check",
        "en": "pV = ⅓Nm(c_rms)²",
        "formula": "pV = ⅓Nm(c_rms)²",
        "count": 4
      },
      {
        "id": "1D-f2",
        "type": "calc",
        "mode": "check",
        "en": "average KE = ½m(c_rms)² = 3RT/(2N_A) = 3kT/2",
        "formula": "average KE = ½m(c_rms)² = 3RT/(2N_A) = 3kT/2",
        "count": 4
      },
      {
        "id": "1D-f3",
        "type": "calc",
        "mode": "check",
        "en": "c_rms = √(3RT/M)",
        "formula": "c_rms = √(3RT/M)",
        "count": 4
      },
      {
        "id": "1D-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "2A": [
      {
        "id": "2A-c1",
        "en": "Position and movement",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "2A-c2",
        "en": "Motion graph",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "2A-c3",
        "en": "Free fall motion",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "2A-f1",
        "type": "calc",
        "mode": "check",
        "en": "v = u + at",
        "formula": "v = u + at",
        "count": 4
      },
      {
        "id": "2A-f2",
        "type": "calc",
        "mode": "check",
        "en": "s = ut + ½at²",
        "formula": "s = ut + ½at²",
        "count": 4
      },
      {
        "id": "2A-f3",
        "type": "calc",
        "mode": "check",
        "en": "v² = u² + 2as",
        "formula": "v² = u² + 2as",
        "count": 4
      },
      {
        "id": "2A-f4",
        "type": "calc",
        "mode": "check",
        "en": "s = ½(u + v)t",
        "formula": "s = ½(u + v)t",
        "count": 4
      },
      {
        "id": "2A-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "2B": [
      {
        "id": "2B-c1",
        "en": "Newton's first law",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "2B-c2",
        "en": "Newton's second law",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "2B-c3",
        "en": "Newton's third law",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "2B-c4",
        "en": "Advanced scenarios",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "2B-f1",
        "type": "calc",
        "mode": "check",
        "en": "F_net = ma",
        "formula": "F_net = ma",
        "count": 4
      },
      {
        "id": "2B-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "2C": [
      {
        "id": "2C-c1",
        "en": "Resolving motion into components",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "2C-f1",
        "type": "calc",
        "mode": "check",
        "en": "u_x = u cosθ",
        "formula": "u_x = u cosθ",
        "count": 4
      },
      {
        "id": "2C-f2",
        "type": "calc",
        "mode": "check",
        "en": "u_y = u sinθ",
        "formula": "u_y = u sinθ",
        "count": 4
      },
      {
        "id": "2C-f3",
        "type": "calc",
        "mode": "check",
        "en": "t_top = u sinθ / g",
        "formula": "t_top = u sinθ / g",
        "count": 4
      },
      {
        "id": "2C-f4",
        "type": "calc",
        "mode": "check",
        "en": "R = u² sin2θ / g",
        "formula": "R = u² sin2θ / g",
        "count": 4
      },
      {
        "id": "2C-f5",
        "type": "calc",
        "mode": "check",
        "en": "t = √(2h/g)",
        "formula": "t = √(2h/g)",
        "count": 4
      },
      {
        "id": "2C-f6",
        "type": "calc",
        "mode": "check",
        "en": "R = u√(2h/g)",
        "formula": "R = u√(2h/g)",
        "count": 4
      },
      {
        "id": "2C-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "2D": [
      {
        "id": "2D-c1",
        "en": "Centripetal motion",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "2D-c2",
        "en": "Centripetal force scenarios",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "2D-c3",
        "en": "Definition of gravitation",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "2D-c4",
        "en": "Gravitational force application scenarios",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "2D-f1",
        "type": "calc",
        "mode": "check",
        "en": "v = rω",
        "formula": "v = rω",
        "count": 4
      },
      {
        "id": "2D-f2",
        "type": "calc",
        "mode": "check",
        "en": "T = 2π/ω = 2πr/v",
        "formula": "T = 2π/ω = 2πr/v",
        "count": 4
      },
      {
        "id": "2D-f3",
        "type": "calc",
        "mode": "check",
        "en": "a_c = v²/r = rω²",
        "formula": "a_c = v²/r = rω²",
        "count": 4
      },
      {
        "id": "2D-f4",
        "type": "calc",
        "mode": "check",
        "en": "F_c = mv²/r",
        "formula": "F_c = mv²/r",
        "count": 4
      },
      {
        "id": "2D-f5",
        "type": "calc",
        "mode": "check",
        "en": "F_c = mrω²",
        "formula": "F_c = mrω²",
        "count": 4
      },
      {
        "id": "2D-f6",
        "type": "calc",
        "mode": "check",
        "en": "F = GMm/r²",
        "formula": "F = GMm/r²",
        "count": 4
      },
      {
        "id": "2D-f7",
        "type": "calc",
        "mode": "check",
        "en": "g = GM/r²",
        "formula": "g = GM/r²",
        "count": 4
      },
      {
        "id": "2D-f8",
        "type": "calc",
        "mode": "check",
        "en": "v = √(GM/r)",
        "formula": "v = √(GM/r)",
        "count": 4
      },
      {
        "id": "2D-f9",
        "type": "calc",
        "mode": "check",
        "en": "T = 2π√(r³/GM)",
        "formula": "T = 2π√(r³/GM)",
        "count": 4
      },
      {
        "id": "2D-f10",
        "type": "calc",
        "mode": "check",
        "en": "ω = √(GM/r³)",
        "formula": "ω = √(GM/r³)",
        "count": 4
      },
      {
        "id": "2D-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "3A": [
      {
        "id": "3A-c1",
        "en": "Reflection of light",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "3A-c2",
        "en": "Refraction of light",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "3A-c3",
        "en": "Total internal reflection",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "3A-c4",
        "en": "Lenses",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "3A-f1",
        "type": "calc",
        "mode": "check",
        "en": "n = sinθ₁/sinθ₂ (refractive index)",
        "formula": "n = sinθ₁/sinθ₂ (refractive index)",
        "count": 4
      },
      {
        "id": "3A-f2",
        "type": "calc",
        "mode": "check",
        "en": "sinθc = 1/n (critical angle)",
        "formula": "sinθc = 1/n (critical angle)",
        "count": 4
      },
      {
        "id": "3A-f3",
        "type": "calc",
        "mode": "check",
        "en": "1/f = 1/v + 1/u (lens formula)",
        "formula": "1/f = 1/v + 1/u (lens formula)",
        "count": 4
      },
      {
        "id": "3A-f4",
        "type": "calc",
        "mode": "check",
        "en": "m = v/u (linear magnification)",
        "formula": "m = v/u (linear magnification)",
        "count": 4
      },
      {
        "id": "3A-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "3B": [
      {
        "id": "3B-c1",
        "en": "Wave basics",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "3B-c2",
        "en": "Wave graphs",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "3B-c3",
        "en": "Wave phenomena",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "3B-c4",
        "en": "Interference and stationary waves",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "3B-f1",
        "type": "calc",
        "mode": "check",
        "en": "v = fλ",
        "formula": "v = fλ",
        "count": 4
      },
      {
        "id": "3B-f2",
        "type": "calc",
        "mode": "check",
        "en": "v = λ/T",
        "formula": "v = λ/T",
        "count": 4
      },
      {
        "id": "3B-f3",
        "type": "calc",
        "mode": "check",
        "en": "sinθ₁/sinθ₂ = v₁/v₂ = λ₁/λ₂ (wave refraction)",
        "formula": "sinθ₁/sinθ₂ = v₁/v₂ = λ₁/λ₂ (wave refraction)",
        "count": 4
      },
      {
        "id": "3B-f4",
        "type": "calc",
        "mode": "check",
        "en": "Path difference Δ = nλ / (n − ½)λ (interference)",
        "formula": "Path difference Δ = nλ / (n − ½)λ (interference)",
        "count": 4
      },
      {
        "id": "3B-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "3C": [
      {
        "id": "3C-c1",
        "en": "Double-slit interference",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "3C-c2",
        "en": "Diffraction grating",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "3C-f1",
        "type": "calc",
        "mode": "check",
        "en": "Δy = λD/a (double-slit fringe spacing)",
        "formula": "Δy = λD/a (double-slit fringe spacing)",
        "count": 4
      },
      {
        "id": "3C-f2",
        "type": "calc",
        "mode": "check",
        "en": "d sinθ = nλ (diffraction grating)",
        "formula": "d sinθ = nλ (diffraction grating)",
        "count": 4
      },
      {
        "id": "3C-f3",
        "type": "calc",
        "mode": "check",
        "en": "n_max = largest integer ≤ d/λ (maximum order)",
        "formula": "n_max = largest integer ≤ d/λ (maximum order)",
        "count": 4
      },
      {
        "id": "3C-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "4A": [
      {
        "id": "4A-c1",
        "en": "Electrostatics basics",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "4A-c2",
        "en": "Electric field definition and point charge",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "4A-c3",
        "en": "Parallel plates",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "4A-f1",
        "type": "calc",
        "mode": "check",
        "en": "F = Q₁Q₂/(4πε₀r²) (Coulomb's law)",
        "formula": "F = Q₁Q₂/(4πε₀r²) (Coulomb's law)",
        "count": 4
      },
      {
        "id": "4A-f2",
        "type": "calc",
        "mode": "check",
        "en": "E = F/q (electric field strength)",
        "formula": "E = F/q (electric field strength)",
        "count": 4
      },
      {
        "id": "4A-f3",
        "type": "calc",
        "mode": "check",
        "en": "E = Q/(4πε₀r²) (point charge field)",
        "formula": "E = Q/(4πε₀r²) (point charge field)",
        "count": 4
      },
      {
        "id": "4A-f4",
        "type": "calc",
        "mode": "check",
        "en": "E = V/d (parallel plates)",
        "formula": "E = V/d (parallel plates)",
        "count": 4
      },
      {
        "id": "4A-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "4B": [
      {
        "id": "4B-c1",
        "en": "Ohm's law, resistance and I-V graphs",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "4B-c2",
        "en": "Series and parallel resistance",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "4B-c3",
        "en": "Internal resistance and practical circuits",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "4B-c4",
        "en": "Domestic electricity",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "4B-f1",
        "type": "calc",
        "mode": "check",
        "en": "V = IR (Ohm's law)",
        "formula": "V = IR (Ohm's law)",
        "count": 4
      },
      {
        "id": "4B-f2",
        "type": "calc",
        "mode": "check",
        "en": "R = ρL/A (resistivity)",
        "formula": "R = ρL/A (resistivity)",
        "count": 4
      },
      {
        "id": "4B-f3",
        "type": "calc",
        "mode": "check",
        "en": "R_series = R₁ + R₂ + … (series resistance)",
        "formula": "R_series = R₁ + R₂ + … (series resistance)",
        "count": 4
      },
      {
        "id": "4B-f4",
        "type": "calc",
        "mode": "check",
        "en": "1/R_parallel = 1/R₁ + 1/R₂ + … (parallel resistance)",
        "formula": "1/R_parallel = 1/R₁ + 1/R₂ + … (parallel resistance)",
        "count": 4
      },
      {
        "id": "4B-f5",
        "type": "calc",
        "mode": "check",
        "en": "V = ε − Ir (internal resistance)",
        "formula": "V = ε − Ir (internal resistance)",
        "count": 4
      },
      {
        "id": "4B-f6",
        "type": "calc",
        "mode": "check",
        "en": "P = VI (electrical power)",
        "formula": "P = VI (electrical power)",
        "count": 4
      },
      {
        "id": "4B-f7",
        "type": "calc",
        "mode": "check",
        "en": "P = I²R (electrical power)",
        "formula": "P = I²R (electrical power)",
        "count": 4
      },
      {
        "id": "4B-f8",
        "type": "calc",
        "mode": "check",
        "en": "P = V²/R (electrical power)",
        "formula": "P = V²/R (electrical power)",
        "count": 4
      },
      {
        "id": "4B-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "4C": [
      {
        "id": "4C-c1",
        "en": "Magnetic effect of current",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "4C-c2",
        "en": "Magnetic force",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "4C-c3",
        "en": "Motor",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "4C-f1",
        "type": "calc",
        "mode": "check",
        "en": "F = BIl (force on a wire)",
        "formula": "F = BIl (force on a wire)",
        "count": 4
      },
      {
        "id": "4C-f2",
        "type": "calc",
        "mode": "check",
        "en": "F = Bqv (force on a moving charge)",
        "formula": "F = Bqv (force on a moving charge)",
        "count": 4
      },
      {
        "id": "4C-f3",
        "type": "calc",
        "mode": "check",
        "en": "r = mv/(Bq) (circular motion in a field)",
        "formula": "r = mv/(Bq) (circular motion in a field)",
        "count": 4
      },
      {
        "id": "4C-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "4D": [
      {
        "id": "4D-c1",
        "en": "Conditions for induced e.m.f.",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "4D-c2",
        "en": "Lenz's law",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "4D-c3",
        "en": "Generator",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "4D-f1",
        "type": "calc",
        "mode": "check",
        "en": "Φ = BAcosθ (magnetic flux)",
        "formula": "Φ = BAcosθ (magnetic flux)",
        "count": 4
      },
      {
        "id": "4D-f2",
        "type": "calc",
        "mode": "check",
        "en": "ε = NΔΦ/Δt (induced e.m.f.)",
        "formula": "ε = NΔΦ/Δt (induced e.m.f.)",
        "count": 4
      },
      {
        "id": "4D-f3",
        "type": "calc",
        "mode": "check",
        "en": "ε = BLv (cutting field lines)",
        "formula": "ε = BLv (cutting field lines)",
        "count": 4
      },
      {
        "id": "4D-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "5A": [
      {
        "id": "5A-c1",
        "en": "Properties of radiation",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "5A-c2",
        "en": "Applications, safety and detection",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "5A-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "5B": [
      {
        "id": "5B-c1",
        "en": "Nucleon number and isotopes",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "5B-c2",
        "en": "Decay equations",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "5B-c3",
        "en": "Half-life and background radiation",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "5B-f1",
        "type": "calc",
        "mode": "check",
        "en": "N = N₀(1/2)^(t/T½)",
        "formula": "N = N₀(1/2)^(t/T½)",
        "count": 4
      },
      {
        "id": "5B-f2",
        "type": "calc",
        "mode": "check",
        "en": "A = A₀(1/2)^(t/T½)",
        "formula": "A = A₀(1/2)^(t/T½)",
        "count": 4
      },
      {
        "id": "5B-f3",
        "type": "calc",
        "mode": "check",
        "en": "A = kN",
        "formula": "A = kN",
        "count": 4
      },
      {
        "id": "5B-f4",
        "type": "calc",
        "mode": "check",
        "en": "R_net = R_measured − R_background",
        "formula": "R_net = R_measured − R_background",
        "count": 4
      },
      {
        "id": "5B-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "5C": [
      {
        "id": "5C-c1",
        "en": "Fission, fusion and nuclear energy",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "5C-f1",
        "type": "calc",
        "mode": "check",
        "en": "E = Δmc²",
        "formula": "E = Δmc²",
        "count": 4
      },
      {
        "id": "5C-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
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
        "id": "E2A-c1",
        "en": "Photoelectric effect and photon model",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "E2A-c2",
        "en": "Photoelectric experiment, work function and stopping potential",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "E2A-f1",
        "type": "calc",
        "mode": "check",
        "en": "E = hf",
        "formula": "E = hf",
        "count": 4
      },
      {
        "id": "E2A-f2",
        "type": "calc",
        "mode": "check",
        "en": "KE_max = hf − Φ",
        "formula": "KE_max = hf − Φ",
        "count": 4
      },
      {
        "id": "E2A-f3",
        "type": "calc",
        "mode": "check",
        "en": "eV_s = KE_max",
        "formula": "eV_s = KE_max",
        "count": 4
      },
      {
        "id": "E2A-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "E2B": [
      {
        "id": "E2B-c1",
        "en": "Rutherford scattering experiment",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "E2B-c2",
        "en": "Bohr model and quantum postulates",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "E2B-c3",
        "en": "Energy levels, spectra, excitation and ionisation",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "E2B-f1",
        "type": "calc",
        "mode": "check",
        "en": "E_n = −13.6/n² eV",
        "formula": "E_n = −13.6/n² eV",
        "count": 4
      },
      {
        "id": "E2B-f2",
        "type": "calc",
        "mode": "check",
        "en": "ΔE = hf = hc/λ",
        "formula": "ΔE = hf = hc/λ",
        "count": 4
      },
      {
        "id": "E2B-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "E2C": [
      {
        "id": "E2C-c1",
        "en": "Matter waves, nano effects and microscopy",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "E2C-f1",
        "type": "calc",
        "mode": "check",
        "en": "λ = h/p = h/(mv)",
        "formula": "λ = h/p = h/(mv)",
        "count": 4
      },
      {
        "id": "E2C-f2",
        "type": "calc",
        "mode": "check",
        "en": "λ = h/√(2meV)",
        "formula": "λ = h/√(2meV)",
        "count": 4
      },
      {
        "id": "E2C-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "E3A": [
      {
        "id": "E3A-c1",
        "en": "Lighting and home cooking",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "E3A-f1",
        "type": "calc",
        "mode": "check",
        "en": "E = Φ/A (illuminance)",
        "formula": "E = Φ/A (illuminance)",
        "count": 4
      },
      {
        "id": "E3A-f2",
        "type": "calc",
        "mode": "check",
        "en": "E = Φcosθ/(4πr²) (point source)",
        "formula": "E = Φcosθ/(4πr²) (point source)",
        "count": 4
      },
      {
        "id": "E3A-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "E3B": [
      {
        "id": "E3B-c1",
        "en": "Air-conditioning and heat pumps",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "E3B-c2",
        "en": "Buildings: U-value and OTTV",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "E3B-c3",
        "en": "Transport energy efficiency",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "E3B-f1",
        "type": "calc",
        "mode": "check",
        "en": "Cooling capacity = Q_C/t",
        "formula": "Cooling capacity = Q_C/t",
        "count": 4
      },
      {
        "id": "E3B-f2",
        "type": "calc",
        "mode": "check",
        "en": "COP = cooling capacity/power input",
        "formula": "COP = cooling capacity/power input",
        "count": 4
      },
      {
        "id": "E3B-f3",
        "type": "calc",
        "mode": "check",
        "en": "Q/t = UAΔT (heat conduction through wall)",
        "formula": "Q/t = UAΔT (heat conduction through wall)",
        "count": 4
      },
      {
        "id": "E3B-f4",
        "type": "calc",
        "mode": "check",
        "en": "U = κ/d",
        "formula": "U = κ/d",
        "count": 4
      },
      {
        "id": "E3B-f5",
        "type": "calc",
        "mode": "check",
        "en": "1/U = 1/U₁ + 1/U₂ (composite wall)",
        "formula": "1/U = 1/U₁ + 1/U₂ (composite wall)",
        "count": 4
      },
      {
        "id": "E3B-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "E3C": [
      {
        "id": "E3C-c1",
        "en": "Energy sources and efficiency",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "E3C-c2",
        "en": "Nuclear energy and binding energy",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "E3C-c3",
        "en": "Wind, hydro and solar power",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "E3C-f1",
        "type": "calc",
        "mode": "check",
        "en": "E_b = Δmc² (binding energy)",
        "formula": "E_b = Δmc² (binding energy)",
        "count": 4
      },
      {
        "id": "E3C-f2",
        "type": "calc",
        "mode": "check",
        "en": "E_b/A (binding energy per nucleon)",
        "formula": "E_b/A (binding energy per nucleon)",
        "count": 4
      },
      {
        "id": "E3C-f3",
        "type": "calc",
        "mode": "check",
        "en": "P = ½ηρAv³ (wind power)",
        "formula": "P = ½ηρAv³ (wind power)",
        "count": 4
      },
      {
        "id": "E3C-f4",
        "type": "calc",
        "mode": "check",
        "en": "P = ηmgh/t (hydroelectric power)",
        "formula": "P = ηmgh/t (hydroelectric power)",
        "count": 4
      },
      {
        "id": "E3C-f5",
        "type": "calc",
        "mode": "check",
        "en": "P = solar constant × area × efficiency",
        "formula": "P = solar constant × area × efficiency",
        "count": 4
      },
      {
        "id": "E3C-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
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
    ],
    "1E": [
      {
        "id": "1E-c1",
        "en": "Change of state",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "1E-c2",
        "en": "Evaporation",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "1E-c3",
        "en": "Experimental questions on change of state",
        "type": "concept",
        "mode": "check",
        "count": 3
      },
      {
        "id": "1E-f1",
        "type": "calc",
        "mode": "check",
        "en": "Q = m l_f and Q = m l_v (latent heat, 5 questions)",
        "formula": "Q = m l_f and Q = m l_v (latent heat, 5 questions)",
        "count": 5
      },
      {
        "id": "1E-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "2E": [
      {
        "id": "2E-c1",
        "en": "Definition of moment",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "2E-c2",
        "en": "Equilibrium of rigid body and centre of gravity",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "2E-f1",
        "type": "calc",
        "mode": "check",
        "en": "moment = Fd",
        "formula": "moment = Fd",
        "count": 4
      },
      {
        "id": "2E-f2",
        "type": "calc",
        "mode": "check",
        "en": "F1d1 = F2d2",
        "formula": "F1d1 = F2d2",
        "count": 4
      },
      {
        "id": "2E-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "2F": [
      {
        "id": "2F-c1",
        "en": "Definition of work done, KE and PE",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "2F-c2",
        "en": "Conservation of energy and power",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "2F-f1",
        "type": "calc",
        "mode": "check",
        "en": "W = Fs cosθ",
        "formula": "W = Fs cosθ",
        "count": 4
      },
      {
        "id": "2F-f2",
        "type": "calc",
        "mode": "check",
        "en": "KE = ½mv²",
        "formula": "KE = ½mv²",
        "count": 4
      },
      {
        "id": "2F-f3",
        "type": "calc",
        "mode": "check",
        "en": "GPE = mgh",
        "formula": "GPE = mgh",
        "count": 4
      },
      {
        "id": "2F-f4",
        "type": "calc",
        "mode": "check",
        "en": "KE_i + GPE_i = KE_f + GPE_f",
        "formula": "KE_i + GPE_i = KE_f + GPE_f",
        "count": 4
      },
      {
        "id": "2F-f5",
        "type": "calc",
        "mode": "check",
        "en": "P = W/t",
        "formula": "P = W/t",
        "count": 4
      },
      {
        "id": "2F-f6",
        "type": "calc",
        "mode": "check",
        "en": "P = Fv",
        "formula": "P = Fv",
        "count": 4
      },
      {
        "id": "2F-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "2G": [
      {
        "id": "2G-c1",
        "en": "Definition of momentum and conservation of momentum",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "2G-c2",
        "en": "Change in momentum",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "2G-f1",
        "type": "calc",
        "mode": "check",
        "en": "p = mv",
        "formula": "p = mv",
        "count": 4
      },
      {
        "id": "2G-f2",
        "type": "calc",
        "mode": "check",
        "en": "m1u1 + m2u2 = m1v1 + m2v2",
        "formula": "m1u1 + m2u2 = m1v1 + m2v2",
        "count": 4
      },
      {
        "id": "2G-f3",
        "type": "calc",
        "mode": "check",
        "en": "F_net = Δp/Δt",
        "formula": "F_net = Δp/Δt",
        "count": 4
      },
      {
        "id": "2G-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "3D": [
      {
        "id": "3D-c1",
        "en": "Sound waves",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "3D-c2",
        "en": "Pitch, loudness, timbre and ultrasound",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "3D-f1",
        "type": "calc",
        "mode": "check",
        "en": "v = fλ (sound)",
        "formula": "v = fλ (sound)",
        "count": 4
      },
      {
        "id": "3D-f2",
        "type": "calc",
        "mode": "check",
        "en": "d = vt/2 (echo)",
        "formula": "d = vt/2 (echo)",
        "count": 4
      },
      {
        "id": "3D-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "3E": [
      {
        "id": "3E-c1",
        "en": "Electromagnetic spectrum",
        "type": "concept",
        "mode": "check",
        "count": 5
      },
      {
        "id": "3E-f1",
        "type": "calc",
        "mode": "check",
        "en": "c = fλ (electromagnetic waves)",
        "formula": "c = fλ (electromagnetic waves)",
        "count": 4
      },
      {
        "id": "3E-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "4E": [
      {
        "id": "4E-c1",
        "en": "Current",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "4E-c2",
        "en": "Voltage and e.m.f.",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "4E-c3",
        "en": "Basic meter connections and basic circuits",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "4E-f1",
        "type": "calc",
        "mode": "check",
        "en": "I = Q/t (current)",
        "formula": "I = Q/t (current)",
        "count": 4
      },
      {
        "id": "4E-f2",
        "type": "calc",
        "mode": "check",
        "en": "V = E/Q (potential difference)",
        "formula": "V = E/Q (potential difference)",
        "count": 4
      },
      {
        "id": "4E-f3",
        "type": "calc",
        "mode": "check",
        "en": "ε = E/Q (e.m.f.)",
        "formula": "ε = E/Q (e.m.f.)",
        "count": 4
      },
      {
        "id": "4E-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
      }
    ],
    "4F": [
      {
        "id": "4F-c1",
        "en": "Principle of transformer",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "4F-c2",
        "en": "Power transmission process",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "4F-c3",
        "en": "Alternating current",
        "type": "concept",
        "mode": "check",
        "count": 4
      },
      {
        "id": "4F-f1",
        "type": "calc",
        "mode": "check",
        "en": "Vp/Vs = Np/Ns (transformer voltage)",
        "formula": "Vp/Vs = Np/Ns (transformer voltage)",
        "count": 4
      },
      {
        "id": "4F-f2",
        "type": "calc",
        "mode": "check",
        "en": "Is/Ip = Np/Ns (transformer current)",
        "formula": "Is/Ip = Np/Ns (transformer current)",
        "count": 4
      },
      {
        "id": "4F-f3",
        "type": "calc",
        "mode": "check",
        "en": "P_loss = I²R (transmission loss)",
        "formula": "P_loss = I²R (transmission loss)",
        "count": 4
      },
      {
        "id": "4F-f4",
        "type": "calc",
        "mode": "check",
        "en": "η = P_out/P_in (efficiency)",
        "formula": "η = P_out/P_in (efficiency)",
        "count": 4
      },
      {
        "id": "4F-f5",
        "type": "calc",
        "mode": "check",
        "en": "V_rms = V₀/√2 (r.m.s. voltage)",
        "formula": "V_rms = V₀/√2 (r.m.s. voltage)",
        "count": 4
      },
      {
        "id": "4F-f6",
        "type": "calc",
        "mode": "check",
        "en": "I_rms = I₀/√2 (r.m.s. current)",
        "formula": "I_rms = I₀/√2 (r.m.s. current)",
        "count": 4
      },
      {
        "id": "4F-boss",
        "type": "boss",
        "en": "Comprehensive Stand Battle",
        "zh": "綜合替身對決"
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
    },
    "1E": {
      "zh": "約瑟夫·布萊克（1728–1799），蘇格蘭物理學家及化學家。他首次區分溫度與熱量，提出「熱容量」與「潛熱」概念，並啟發瓦特改良蒸汽機。",
      "en": "Joseph Black (1728–1799) was a Scottish physicist and chemist who distinguished temperature from heat, introduced heat capacity and latent heat, and inspired James Watt."
    },
    "2E": {
      "zh": "阿基米德（公元前 287–212 年），古希臘數學家、物理學家及工程師。他奠定靜力學與槓桿原理的基礎，並發現浮力定律。",
      "en": "Archimedes (287–212 BC) was a Greek mathematician, physicist, and engineer who founded statics, the principle of the lever, and buoyancy."
    },
    "2F": {
      "zh": "詹姆斯·瓦特（1736–1819），蘇格蘭發明家及工程師。他發明分離式冷凝器大幅提升蒸汽機效率，國際單位制功率單位「瓦特」(W) 以他命名。",
      "en": "James Watt (1736–1819) was a Scottish inventor whose separate condenser transformed steam engines. The SI unit of power, the watt (W), bears his name."
    },
    "2G": {
      "zh": "克里斯蒂安·惠更斯（1629–1695），荷蘭物理學家、數學家及天文學家。除波動理論外，他亦在彈性碰撞與動量守恆定律作出開創性貢獻。",
      "en": "Christiaan Huygens (1629–1695), a Dutch physicist and mathematician, pioneered both wave optics and the conservation laws for elastic collisions."
    },
    "3D": {
      "zh": "約翰·斯特拉特（瑞利男爵，1842–1919），英國物理學家，1904 年諾貝爾物理學獎得主。他在聲學、光散射與波動理論作出深遠貢獻。",
      "en": "Lord Rayleigh (1842–1919), 1904 Nobel Laureate in Physics, made foundational contributions to acoustics, wave theory, and Rayleigh scattering."
    },
    "3E": {
      "zh": "海因里希·赫茲（1857–1894），德國物理學家。他以火花隙實驗驗證麥克斯韋的電磁波預言，國際單位制頻率單位「赫茲」(Hz) 以他命名。",
      "en": "Heinrich Hertz (1857–1894) experimentally confirmed Maxwell’s electromagnetic waves. The SI unit of frequency, the hertz (Hz), is named after him."
    },
    "4E": {
      "zh": "亞歷山德羅·伏特（1745–1827），意大利物理學家。他於 1800 年發明伏打電堆，開啟電學實驗新紀元；電壓單位「伏特」(V) 以他命名。",
      "en": "Alessandro Volta (1745–1827) invented the voltaic pile in 1800, providing the first steady electric current. The volt (V) is named after him."
    },
    "4F": {
      "zh": "尼古拉·特斯拉（1856–1943），塞爾維亞裔美國發明家及電機工程師。他開創多相交流電系統與感應馬達；磁感應強度單位「特斯拉」(T) 以他命名。",
      "en": "Nikola Tesla (1856–1943) pioneered polyphase AC systems and induction motors. The SI unit of magnetic flux density, the tesla (T), is named after him."
    }
  }
};
