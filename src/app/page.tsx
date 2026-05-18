import {
  ShieldCheck,
  Download,
  Gamepad2,
  Users,
  Trophy,
  Clock,
  Coins,
  Gift,
  MessageCircle,
  Smartphone,
  Network,
  Crown,
  ChevronRight,
  Dice5,
} from "lucide-react";

const features = [
  {
    title: "REAL PLAYERS, REAL FUN",
    reverse: false,
    icon: <Users className="w-10 h-10" />,
    points: [
      "Join competitive real-player rooms",
      "Voice Chat enabled",
      "Win real coin rewards",
    ],
  },
  {
    title: "CHALLENGE YOUR FRIENDS",
    reverse: true,
    icon: <MessageCircle className="w-10 h-10" />,
    points: [
      "Create private Ludo rooms",
      "Invite through any app",
      "Bragging rights guaranteed",
    ],
  },
  {
    title: "SEAMLESS GAMEPLAY",
    reverse: false,
    icon: <Smartphone className="w-10 h-10" />,
    points: [
      "Optimized for all networks",
      "RNG-certified fair-play",
      "Stunning modern-tech visuals",
    ],
  },
  {
    title: "PLAY ACROSS INDIA",
    reverse: true,
    icon: <Network className="w-10 h-10" />,
    points: [
      "Local rules support",
      "Pan-India leaderboards",
      "Compete with regional masters",
    ],
  },
];

const gameModes = [
  {
    title: "CLASSIC 2 & 4 PLAYER",
    icon: <Gamepad2 className="w-10 h-10" />,
  },
  {
    title: "FAST LUDO",
    icon: <Clock className="w-10 h-10" />,
  },
  {
    title: "TOURNAMENTS",
    icon: <Trophy className="w-10 h-10" />,
  },
  {
    title: "TEAM UP",
    icon: <Users className="w-10 h-10" />,
  },
];

const rewards = [
  {
    title: "DAILY LOGIN BONUS",
    desc: "Claim your free coin reward every day.",
    coins: "200",
  },
  {
    title: "DAILY ACHIEVEMENTS",
    desc: "Track progress and finish daily missions.",
    coins: "200",
  },
  {
    title: "REFERRAL BONUS",
    desc: "Invite friends and claim referral rewards.",
    coins: "300",
  },
];

const steps = [
  {
    title: "REGISTER / LOGIN",
    detail: "Quick registration and sign-in setup.",
    bonus: "🪙 1000 Bonus",
  },
  {
    title: "GET FREE COINS",
    detail: "Claim your first user welcome bonus.",
    bonus: "🪙 2000 Bonus",
  },
  {
    title: "EXPLORE LUDO ARENA",
    detail: "Move through the main lobby interface.",
    bonus: "🪙 1000 Bonus",
  },
  {
    title: "START THE GAME",
    detail: "Choose your mode and match with players.",
    bonus: "🪙 1000 Cost / Entry",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-yellow-500/10 bg-black/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-yellow-400 font-black text-black">
              AL
            </div>

            <h1 className="text-xl font-black tracking-wide">
              APNAA <span className="text-yellow-400">LUDO</span>
            </h1>
          </div>

          <nav className="hidden gap-7 text-sm font-semibold text-zinc-300 md:flex">
            <a href="#features" className="hover:text-yellow-400">
              Features
            </a>
            <a href="#modes" className="hover:text-yellow-400">
              Modes
            </a>
            <a href="#rewards" className="hover:text-yellow-400">
              Rewards
            </a>
            <a href="#guide" className="hover:text-yellow-400">
              Guide
            </a>
          </nav>

          <button className="rounded-full bg-yellow-400 px-5 py-2 text-sm font-black text-black">
            Download
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-yellow-500/10 bg-[radial-gradient(circle_at_top_right,rgba(250,204,21,0.18),transparent_30%),linear-gradient(135deg,#050505,#130706_50%,#050505)]">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-400/10 px-4 py-2 text-sm font-bold text-yellow-400">
              <ShieldCheck size={18} />
              Security-certified Seal
            </div>

            <h2 className="text-5xl font-black leading-tight md:text-7xl">
              INDIA&apos;S FAVORITE SOCIAL LUDO EXPERIENCE
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
              Apna Ludo is a skill-based real-money gaming platform accessible
              only for users in India. Play responsibly, challenge real players,
              and enjoy a modern social Ludo experience.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <button className="flex items-center gap-2 rounded-2xl bg-yellow-400 px-7 py-4 font-black text-black shadow-[0_0_30px_rgba(250,204,21,0.35)]">
                <Download size={18} />
                DOWNLOAD NOW
              </button>

              <button className="rounded-2xl border border-yellow-400/50 bg-black/40 px-7 py-4 font-bold text-yellow-400">
                EXPLORE MODES
              </button>
            </div>
          </div>

          {/* VISUAL SIDE */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-yellow-500/20 blur-3xl" />

            <div className="relative rounded-[40px] border border-yellow-500/20 bg-zinc-900/80 p-8 backdrop-blur-xl">
              <div className="grid grid-cols-2 gap-5">
                {[
                  { label: "Modern Tokens", emoji: "🔴" },
                  { label: "Modern Dice", emoji: "🎲" },
                  { label: "Modern Tech", emoji: "💻" },
                  { label: "Real Players", emoji: "👥" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex h-36 flex-col items-center justify-center rounded-3xl border border-yellow-500/10 bg-gradient-to-br from-zinc-800 to-zinc-900 text-center"
                  >
                    <span className="mb-3 text-4xl">{item.emoji}</span>
                    <span className="font-semibold text-zinc-200">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between rounded-3xl border border-yellow-500/20 bg-gradient-to-r from-yellow-500/20 to-orange-500/10 p-5">
                <div>
                  <p className="text-sm text-zinc-400">
                    Trusted by players across India
                  </p>
                  <h3 className="mt-1 text-2xl font-black">1M+ Matches</h3>
                </div>

                <Crown className="h-12 w-12 text-yellow-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24">
        <div className="space-y-24">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="grid items-center gap-14 lg:grid-cols-2"
            >
              <div
                className={`flex justify-center ${
                  feature.reverse ? "lg:order-2" : ""
                }`}
              >
                <div className="relative w-full max-w-md overflow-hidden rounded-[36px] border border-yellow-500/10 bg-gradient-to-br from-zinc-900 to-zinc-950 p-10">
                  <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-yellow-500/10 blur-3xl" />

                  <div className="relative z-10">
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-yellow-500/10 text-yellow-400">
                      {feature.icon}
                    </div>

                    <div className="space-y-4">
                      {feature.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-center gap-3 text-zinc-300"
                        >
                          <ChevronRight className="h-5 w-5 text-yellow-400" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className={feature.reverse ? "lg:order-1" : ""}>
                <p className="mb-3 font-semibold text-yellow-400">
                  Feature {index + 1}
                </p>

                <h2 className="text-4xl font-black leading-tight md:text-5xl">
                  {feature.title}
                </h2>

                <p className="mt-6 text-lg leading-relaxed text-zinc-400">
                  Experience modern real-time multiplayer gameplay with
                  seamless matchmaking, optimized servers, and social
                  interactions designed for Indian players.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GAME MODES */}
      <section
        id="modes"
        className="border-y border-yellow-500/10 bg-zinc-950"
      >
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-16 text-center">
            <p className="mb-3 font-semibold text-yellow-400">
              GAMEPLAY MODES
            </p>

            <h2 className="text-4xl font-black md:text-5xl">
              EXPLORE OUR GAME MODES
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {gameModes.map((mode) => (
              <div
                key={mode.title}
                className="group rounded-[32px] border border-yellow-500/10 bg-gradient-to-b from-zinc-900 to-black p-8 transition hover:border-yellow-500/30"
              >
                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-yellow-500/10 text-yellow-400 transition group-hover:scale-110">
                  {mode.icon}
                </div>

                <h3 className="text-2xl font-black leading-snug">
                  {mode.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REWARDS */}
      <section id="rewards" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16 text-center">
          <p className="mb-3 font-semibold text-yellow-400">
            REWARDS & BONUSES
          </p>

          <h2 className="text-4xl font-black md:text-5xl">GET REWARDED</h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {rewards.map((reward) => (
            <div
              key={reward.title}
              className="relative overflow-hidden rounded-[36px] border border-yellow-500/10 bg-gradient-to-br from-zinc-900 to-black p-8"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-yellow-500/10 blur-3xl" />

              <div className="relative z-10">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-500/10">
                  <Gift className="h-8 w-8 text-yellow-400" />
                </div>

                <h3 className="mb-4 text-2xl font-black">{reward.title}</h3>

                <p className="leading-relaxed text-zinc-400">{reward.desc}</p>

                <div className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-yellow-500 px-5 py-3 text-lg font-black text-black">
                  <Coins className="h-5 w-5" />
                  {reward.coins}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section
        id="guide"
        className="border-y border-yellow-500/10 bg-zinc-950"
      >
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-20 text-center">
            <p className="mb-3 font-semibold text-yellow-400">
              QUICK START GUIDE
            </p>

            <h2 className="text-4xl font-black md:text-5xl">
              REDESIGNED APNA LUDO GUIDES
            </h2>
          </div>

          <div className="relative">
            <div className="absolute bottom-0 left-5 top-0 w-[2px] bg-yellow-500/20" />

            <div className="space-y-12">
              {steps.map((step, index) => (
                <div key={step.title} className="relative pl-16">
                  <div className="absolute left-0 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500 font-black text-black">
                    {index + 1}
                  </div>

                  <div className="rounded-[32px] border border-yellow-500/10 bg-black p-8">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                      <div>
                        <h3 className="text-2xl font-black">{step.title}</h3>

                        <p className="mt-3 text-zinc-400">{step.detail}</p>
                      </div>

                      <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/10 px-5 py-3 font-bold text-yellow-300">
                        {step.bonus}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-yellow-500/10 bg-black px-6 py-14">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-black text-yellow-400">
              Quick Links
            </h3>

            <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-zinc-400">
              {[
                "About Us",
                "T&C",
                "Responsible Gaming",
                "Contact Us",
                "Player Support",
              ].map((item) => (
                <a key={item} href="#" className="hover:text-yellow-400">
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-yellow-400 text-2xl font-black text-black">
              AL
            </div>

            <h3 className="mt-4 text-2xl font-black">APNAA LUDO</h3>
          </div>

          <div>
            <h3 className="text-xl font-black text-yellow-400">
              Payment Partners
            </h3>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {["VISA", "MASTERCARD", "UPI"].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-xs font-bold"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-zinc-500">
          © 2026 APNAA LUDO. All rights reserved. Resident of India | 18+ Age |
          Play Responsibly.
        </div>
      </footer>
    </main>
  );
}