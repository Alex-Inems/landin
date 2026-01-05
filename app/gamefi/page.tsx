"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useState, useEffect } from "react"
import type { Variants } from "framer-motion"

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: (i: number = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.7,
      ease: "easeOut",
    },
  }),
}

export default function GameFiPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [username, setUsername] = useState("")
  const [authTimer, setAuthTimer] =
    useState<ReturnType<typeof setTimeout> | null>(null)

  // AUTH HANDLER
  const handleAuth = (
    e: React.FormEvent<HTMLFormElement> | React.MouseEvent | React.KeyboardEvent
  ) => {
    e.preventDefault()

    if (!username.trim()) return

    setIsAuthenticated(true)
    setShowAuthModal(false)

    if (authTimer) clearTimeout(authTimer)

    const timer = setTimeout(() => {
      setIsAuthenticated(false)
      setUsername("")
    }, 5 * 60 * 1000)

    setAuthTimer(timer)
  }

  // LOGOUT
  const handleLogout = () => {
    if (authTimer) {
      clearTimeout(authTimer)
      setAuthTimer(null)
    }
    setIsAuthenticated(false)
    setUsername("")
  }

  // CLEANUP ON UNMOUNT
  useEffect(() => {
    return () => {
      if (authTimer) clearTimeout(authTimer)
    }
  }, [authTimer])

  return (
    <main className="bg-black text-white overflow-hidden">

      {/* Auth Button in top right */}
      <div className="fixed top-6 right-6 z-50">
        {isAuthenticated ? (
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-xl border border-cyan-400/30 rounded-full px-6 py-3">
            <span className="text-cyan-400 font-semibold">{username}</span>
            <button
              onClick={handleLogout}
              className="text-xs text-gray-400 hover:text-white transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowAuthModal(true)}
            className="px-6 py-3 bg-cyan-500/20 border border-cyan-400/30 rounded-full hover:bg-cyan-500/30 transition backdrop-blur-xl"
          >
            Connect Wallet
          </button>
        )}
      </div>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-linear-to-br from-[#0A0F1C] to-[#1A0F2E] border border-cyan-400/30 rounded-2xl p-8 max-w-md w-full mx-4 shadow-[0_0_60px_rgba(34,211,238,0.3)]"
          >
            <h3 className="text-2xl font-bold mb-6 text-center">Connect to GameFi</h3>
            <div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAuth(e)}
                placeholder="Enter username or wallet address"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none mb-6"
              />
              <div className="flex gap-4">
                <button
                  onClick={() => setShowAuthModal(false)}
                  className="flex-1 px-6 py-3 border border-white/20 rounded-lg hover:border-white/40 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAuth}
                  className="flex-1 px-6 py-3 bg-linear-to-r from-cyan-400 to-purple-500 text-black font-semibold rounded-lg hover:opacity-90 transition"
                >
                  Connect
                </button>
              </div>
            </div>
            <p className="text-xs text-gray-500 text-center mt-4">Session expires in 5 minutes</p>
          </motion.div>
        </div>
      )}

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-linear-to-br from-[#070B14] via-black to-[#140A1F]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,255,255,0.08),transparent_40%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[60px_60px] opacity-20" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="relative z-10 max-w-6xl text-center px-6"
        >
          <p className="text-cyan-400 tracking-widest uppercase text-sm mb-4">
            Play • Own • Earn
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Competitive <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-purple-400 to-pink-500">
              GameFi Metaverse
            </span>
          </h1>

          <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
            Skill-driven blockchain gaming where players own assets, compete globally,
            and earn through real gameplay.
          </p>

          <div className="mt-10 flex justify-center gap-6">
            <button className="px-8 py-4 bg-cyan-500 text-black font-semibold rounded-md hover:bg-cyan-400 transition shadow-[0_0_30px_rgba(34,211,238,0.35)]">
              Play Alpha
            </button>
            <button className="px-8 py-4 border border-white/20 rounded-md hover:border-cyan-400 transition">
              Whitepaper
            </button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto text-center">
            {[
              { label: "Active Players", value: "120K+" },
              { label: "NFT Assets", value: "1.2M" },
              { label: "Prize Pool", value: "$8.4M" },
            ].map((s, i) => (
              <motion.div key={i} custom={i} variants={fadeUp}>
                <p className="text-2xl font-bold text-cyan-400">{s.value}</p>
                <p className="text-sm text-gray-400">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-4xl font-bold text-center mb-20"
        >
          Designed for Serious Web3 Gamers
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              title: "Pure Skill Combat",
              desc: "No pay-to-win mechanics. Outcomes are driven by strategy, timing, and mastery.",
            },
            {
              title: "On-Chain Ownership",
              desc: "Characters, weapons, and skins live on-chain as verifiable NFTs.",
            },
            {
              title: "Player-Driven Economy",
              desc: "Craft, trade, stake, and earn in a balanced multi-token ecosystem.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              variants={fadeUp}
              whileHover={{ y: -10 }}
              className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-cyan-400/40 transition"
            >
              <div className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition bg-linear-to-br from-cyan-400/10 to-purple-500/10" />
              <h3 className="relative text-xl font-semibold mb-3">{item.title}</h3>
              <p className="relative text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* NEW: NFT MARKETPLACE */}
      <section className="py-32 px-6 bg-linear-to-b from-black to-[#0A0515]">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-4xl font-bold text-center mb-6"
          >
            NFT Marketplace
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-gray-400 text-center mb-16 max-w-2xl mx-auto"
          >
            Trade legendary weapons, rare skins, and exclusive characters with full ownership rights
          </motion.p>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: "Cyber Katana", price: "2.5 ETH", rarity: "Legendary" },
              { name: "Void Walker", price: "1.8 ETH", rarity: "Epic" },
              { name: "Neon Armor", price: "0.9 ETH", rarity: "Rare" },
              { name: "Plasma Rifle", price: "3.2 ETH", rarity: "Mythic" },
            ].map((nft, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                whileHover={{ scale: 1.05 }}
                className="bg-linear-to-br from-white/10 to-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-cyan-400/40 transition cursor-pointer"
              >
                <div className="aspect-square bg-linear-to-br from-cyan-500/20 to-purple-500/20" />
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold">{nft.name}</h4>
                    <span className="text-xs px-2 py-1 bg-purple-500/20 text-purple-300 rounded">{nft.rarity}</span>
                  </div>
                  <p className="text-cyan-400 font-bold">{nft.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GAMEPLAY */}
      <section className="py-32 bg-linear-to-r from-[#090E1D] to-black">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="text-4xl font-bold mb-6">
              Fast-Paced PvP <br /> Multiplayer Arenas
            </h2>
            <p className="text-gray-400 mb-10">
              Ranked seasons, guild wars, and global tournaments with on-chain rewards
              and esports-grade mechanics.
            </p>

            <ul className="space-y-4 text-gray-300">
              <li>⚡ Real-time competitive PvP</li>
              <li>🏆 Seasonal ladders & championships</li>
              <li>🎮 PC & controller support</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(139,92,246,0.15)]"
          >
            <Image
              src="https://images.unsplash.com/photo-1546443046-ed1ce6ffd1ab"
              alt="Game arena"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* NEW: GUILD SYSTEM */}
      <section className="py-32 px-6 bg-[#05070D]">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-4xl font-bold text-center mb-20"
          >
            Guild Wars & Alliances
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="space-y-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center text-2xl shrink-0">⚔️</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Territory Control</h3>
                  <p className="text-gray-400">Capture and defend strategic zones. Control territories to earn passive rewards for your guild.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center text-2xl shrink-0">👥</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Cooperative Raids</h3>
                  <p className="text-gray-400">Team up with guildmates to defeat powerful bosses and unlock exclusive NFT loot.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-pink-500/20 flex items-center justify-center text-2xl shrink-0">🏅</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Guild Rankings</h3>
                  <p className="text-gray-400">Compete globally for prestige and earn exclusive guild-only rewards and benefits.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="bg-linear-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold mb-6">Top Guilds This Season</h3>
              <div className="space-y-4">
                {[
                  { name: "Cyber Dragons", members: "2,450", power: "98.5k" },
                  { name: "Void Legion", members: "2,103", power: "94.2k" },
                  { name: "Neon Knights", members: "1,987", power: "91.8k" },
                  { name: "Plasma Elite", members: "1,756", power: "88.3k" },
                ].map((guild, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-cyan-400 font-bold">#{i + 1}</span>
                      <div>
                        <p className="font-semibold">{guild.name}</p>
                        <p className="text-xs text-gray-500">{guild.members} members</p>
                      </div>
                    </div>
                    <span className="text-purple-400 font-semibold">{guild.power}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEW: STAKING REWARDS */}
      <section className="py-32 px-6 bg-linear-to-b from-black to-[#0F0520]">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-4xl font-bold text-center mb-6"
          >
            Stake & Earn Rewards
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-gray-400 text-center mb-16 max-w-2xl mx-auto"
          >
            Lock your tokens and NFTs to earn passive rewards while supporting the ecosystem
          </motion.p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                type: "Token Staking",
                apy: "45% APY",
                desc: "Stake native tokens for guaranteed returns",
                icon: "💎"
              },
              {
                type: "NFT Staking",
                apy: "72% APY",
                desc: "Lock rare NFTs for premium rewards",
                icon: "🎨"
              },
              {
                type: "LP Staking",
                apy: "120% APY",
                desc: "Provide liquidity and earn maximum yield",
                icon: "💰"
              },
            ].map((pool, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="bg-linear-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl p-8 text-center hover:border-purple-400/40 transition"
              >
                <div className="text-5xl mb-4">{pool.icon}</div>
                <h3 className="text-xl font-bold mb-2">{pool.type}</h3>
                <p className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-purple-400 mb-4">{pool.apy}</p>
                <p className="text-gray-400 text-sm mb-6">{pool.desc}</p>
                <button className="w-full px-6 py-3 bg-purple-500/20 border border-purple-400/30 rounded-lg hover:bg-purple-500/30 transition">
                  Stake Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TOKENOMICS */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-20">
          Balanced Tokenomics
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            { label: "Play Rewards", value: "35%" },
            { label: "Staking", value: "20%" },
            { label: "Ecosystem Growth", value: "25%" },
            { label: "Team & Partners", value: "20%" },
          ].map((token, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="bg-linear-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl p-8 text-center"
            >
              <p className="text-3xl font-bold text-cyan-400">{token.value}</p>
              <p className="mt-2 text-gray-300">{token.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* NEW: ROADMAP */}
      <section className="py-32 px-6 bg-linear-to-b from-[#0F0520] to-black">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-4xl font-bold text-center mb-20"
          >
            Development Roadmap
          </motion.h2>

          <div className="space-y-8">
            {[
              {
                quarter: "Q1 2026",
                status: "In Progress",
                items: ["Alpha launch with 5 game modes", "NFT marketplace v1", "Token generation event"]
              },
              {
                quarter: "Q2 2026",
                status: "Planned",
                items: ["Guild system implementation", "Mobile app release", "Cross-chain bridge"]
              },
              {
                quarter: "Q3 2026",
                status: "Planned",
                items: ["Esports tournament series", "Land ownership system", "DAO governance launch"]
              },
              {
                quarter: "Q4 2026",
                status: "Planned",
                items: ["Metaverse integration", "VR support", "Major brand partnerships"]
              },
            ].map((phase, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="flex gap-8 items-start"
              >
                <div className="shrink-0 w-32">
                  <p className="text-cyan-400 font-bold text-lg">{phase.quarter}</p>
                  <span className={`text-xs px-3 py-1 rounded-full ${phase.status === "In Progress"
                    ? "bg-green-500/20 text-green-400"
                    : "bg-gray-500/20 text-gray-400"
                    }`}>
                    {phase.status}
                  </span>
                </div>
                <div className="flex-1 bg-white/5 border border-white/10 rounded-xl p-6">
                  <ul className="space-y-2">
                    {phase.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-3 text-gray-300">
                        <span className="text-cyan-400">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: TEAM */}
      <section className="py-32 px-6 bg-[#05070D]">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-4xl font-bold text-center mb-6"
          >
            Built by Industry Veterans
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-gray-400 text-center mb-16 max-w-2xl mx-auto"
          >
            Our team combines decades of experience from leading gaming studios and blockchain companies
          </motion.p>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { name: "Alex Chen", role: "CEO & Co-founder", exp: "Ex-Riot Games" },
              { name: "Sarah Kim", role: "CTO", exp: "Ex-Ubisoft" },
              { name: "Marcus Liu", role: "Lead Game Designer", exp: "Ex-Blizzard" },
              { name: "Elena Rodriguez", role: "Head of Blockchain", exp: "Ex-Consensys" },
            ].map((member, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="text-center"
              >
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-linear-to-br from-cyan-400/20 to-purple-500/20 border border-white/10" />
                <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                <p className="text-cyan-400 text-sm mb-1">{member.role}</p>
                <p className="text-gray-500 text-xs">{member.exp}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: PARTNERS */}
      <section className="py-32 px-6 bg-linear-to-b from-black to-[#0A0515]">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-4xl font-bold text-center mb-16"
          >
            Backed by Leading Investors
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "Animoca Brands",
              "Polygon Studios",
              "Binance Labs",
              "Immutable",
              "Delphi Digital",
              "Framework Ventures",
              "Mechanism Capital",
              "Spartan Group"
            ].map((partner, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center h-24 bg-white/5 border border-white/10 rounded-xl hover:border-cyan-400/40 transition"
              >
                <span className="text-gray-400 font-semibold">{partner}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-36 text-center relative">
        <div className="absolute inset-0 bg-linear-to-t from-purple-500/10 to-transparent" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative z-10 max-w-3xl mx-auto px-6"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Enter the Arena
          </h2>
          <p className="text-gray-300 mb-12">
            Secure your assets, climb the rankings, and compete in the future
            of blockchain gaming.
          </p>

          <button className="px-12 py-5 bg-linear-to-r from-cyan-400 to-purple-500 text-black font-bold rounded-xl shadow-[0_0_40px_rgba(34,211,238,0.4)] hover:opacity-90 transition">
            Join Alpha
          </button>
        </motion.div>
      </section>

    </main>
  )
}

function setIsAuthenticated(arg0: boolean) {
  throw new Error("Function not implemented.")
}
function setUsername(arg0: string) {
  throw new Error("Function not implemented.")
}

