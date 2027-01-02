"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] },
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-xl bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <motion.div
            className="flex items-center space-x-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="flex items-center space-x-3">
              <Image
                src="/images/logo.png"
                alt="PeekPack Logo"
                width={32}
                height={32}
                className="rounded-lg"
              />
              <span className="font-semibold text-xl">PeekPack</span>
            </div>
          </motion.div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <motion.div
          initial="initial"
          animate="animate"
          variants={{
            animate: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {/* Header */}
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <div className="flex justify-center mb-6">
              <Shield className="w-16 h-16 text-blue-500" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Privacy Policy
            </h1>
            <p className="text-xl text-muted-foreground">
              Your privacy is fundamental to how PeekPack operates
            </p>
          </motion.div>

          {/* Content */}
          <motion.div
            className="prose prose-neutral dark:prose-invert max-w-none"
            variants={fadeInUp}
          >
            <div className="bg-card border border-border rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-green-600 dark:text-green-400">
                🔒 Privacy-First Promise
              </h2>
              <p className="text-lg leading-relaxed">
                PeekPack is designed with privacy as its foundation. The game
                itself keeps your progress on your device. Two things may leave
                it: anonymous usage, sent to Google Analytics from version
                2.2.1 on, which you can switch off, and what Google AdMob uses
                to serve ads. Both are described below.
              </p>
            </div>

            <motion.section className="mb-12" variants={fadeInUp}>
              <h2 className="text-3xl font-bold mb-6">
                What We Don&apos;t Collect
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3 text-red-600 dark:text-red-400">
                    ❌ No Personal Data
                  </h3>
                  <p className="text-muted-foreground">
                    We don&apos;t collect names, emails, phone numbers, or any
                    personal information.
                  </p>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3 text-red-600 dark:text-red-400">
                    ❌ No Saved Progress
                  </h3>
                  <p className="text-muted-foreground">
                    Your saved stars and rooms stay on your device. Anonymous
                    usage tells us how a level ended, not who played it.
                  </p>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3 text-red-600 dark:text-red-400">
                    ❌ No Advertising Identifier
                  </h3>
                  <p className="text-muted-foreground">
                    PeekPack&apos;s anonymous usage never contains Apple&apos;s
                    advertising identifier, and PeekPack never asks to track
                    you.
                  </p>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3 text-red-600 dark:text-red-400">
                    ❌ No Location Access
                  </h3>
                  <p className="text-muted-foreground">
                    PeekPack never asks for your location. Google may infer an
                    approximate location from your IP address, for anonymous
                    usage and to serve ads, as described below.
                  </p>
                </div>
              </div>
            </motion.section>

            <motion.section className="mb-12" variants={fadeInUp}>
              <h2 className="text-3xl font-bold mb-6">How PeekPack Works</h2>
              <div className="space-y-6">
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3 text-blue-600 dark:text-blue-400">
                    📱 100% Local Processing
                  </h3>
                  <p className="leading-relaxed">
                    All game physics, scoring, and visual effects happen
                    directly on your iPhone using Apple&apos;s native frameworks
                    (SpriteKit for physics simulation, UIKit for UI). No
                    internet connection is required or used for core gameplay.
                  </p>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3 text-blue-600 dark:text-blue-400">
                    🔒 No Cloud Storage
                  </h3>
                  <p className="leading-relaxed">
                    Your high scores, game settings, and progress are stored
                    only in your device&apos;s local storage. Your saved game is
                    not uploaded to any server or cloud service.
                  </p>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3 text-blue-600 dark:text-blue-400">
                    🚫 No Tracking
                  </h3>
                  <p className="leading-relaxed">
                    PeekPack never asks to track you across other apps. It uses
                    two third-party services, both from Google: Google
                    Analytics for anonymous usage and Google AdMob for ads,
                    both described below.
                  </p>
                </div>
              </div>
            </motion.section>

            <motion.section className="mb-12" variants={fadeInUp}>
              <h2 className="text-3xl font-bold mb-6">Anonymous usage</h2>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="leading-relaxed mb-4">
                  From version 2.2.1 on, PeekPack sends anonymous usage to
                  Google Analytics (through Google&apos;s Firebase), so that we
                  can see what is played and where people stop: that a level was
                  started or ended, whether it was won, its stars, number of
                  drops and tries, that a hint or an ad was shown, that an ad was
                  tapped, and that the purchase was started, completed or
                  restored. With it go a random number made for this
                  installation, the device model, the system and app version, the
                  language, and an approximate location that Google derives from
                  the IP address. No name, no email address, no account, no
                  advertising identifier, and nothing is used to track you or to
                  choose ads.
                </p>
                <p className="leading-relaxed mb-4">
                  You can switch this off or on at any time on the first screen,
                  with &quot;Sharing anonymous usage&quot;. In the European Union,
                  the European Economic Area, the United Kingdom and Switzerland,
                  and wherever the country is not known, PeekPack asks first and
                  sends nothing before you say yes.
                </p>
                <p className="leading-relaxed">
                  How Google handles this data is described at{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    className="underline"
                  >
                    policies.google.com/privacy
                  </a>
                  .
                </p>
              </div>
            </motion.section>

            <motion.section className="mb-12" variants={fadeInUp}>
              <h2 className="text-3xl font-bold mb-6">Advertising</h2>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="leading-relaxed mb-4">
                  PeekPack may show a full-screen ad between levels and a small
                  banner at the bottom of the start and room screens, served by
                  Google AdMob. Ads are never shown during a level. Requests
                  are non-personalised, limited to general audiences, and the
                  app never asks for permission to track you.
                </p>
                <p className="leading-relaxed mb-4">
                  To serve and measure these ads, Google may collect device
                  information (such as the device type, operating system and
                  an advertising-related identifier), approximate location
                  from your IP address, and information about the ads shown and
                  your interaction with them. This data is not linked to your
                  identity by PeekPack and is not used to track you. Google&apos;s
                  use of this data is described at{" "}
                  <a
                    href="https://policies.google.com/technologies/partner-sites"
                    className="underline"
                  >
                    policies.google.com/technologies/partner-sites
                  </a>
                  .
                </p>
                <p className="leading-relaxed">
                  In the European Economic Area, the United Kingdom and
                  Switzerland, PeekPack asks for your consent through
                  Google&apos;s consent message before ads are requested, and
                  &quot;Privacy choices&quot; on the start screen lets you
                  change your answer at any time.
                </p>
              </div>
            </motion.section>

            <motion.section className="mb-12" variants={fadeInUp}>
              <h2 className="text-3xl font-bold mb-6">
                Permissions We Request
              </h2>
              <div className="space-y-4">
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-2">
                    📱 Device Storage Access
                  </h3>
                  <p className="text-muted-foreground">
                    Used for saving your progress and game settings locally.
                    Your saved game is never transmitted.
                  </p>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-2">
                    📱 Vibration (Haptic Feedback)
                  </h3>
                  <p className="text-muted-foreground">
                    Used for tactile feedback during gameplay (ball merges,
                    scoring events). This enhances the gaming experience.
                  </p>
                </div>
              </div>
            </motion.section>

            <motion.section className="mb-12" variants={fadeInUp}>
              <h2 className="text-3xl font-bold mb-6">About the Developer</h2>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="leading-relaxed mb-4">
                  PeekPack is developed by <strong>Ibrahim Uzun</strong>, an
                  individual iOS developer based in Istanbul, Türkiye. This is
                  not a corporate product with complex privacy policies.
                </p>
                <p className="leading-relaxed mb-4">
                  As an individual developer, I believe in creating software
                  that respects user privacy and works exactly as advertised.
                  PeekPack reflects my personal commitment to privacy-first
                  software development.
                </p>
                <p className="leading-relaxed">
                  If you have any questions about this privacy policy or how
                  PeekPack works, you can contact me directly through the App
                  Store or via social media.
                </p>
              </div>
            </motion.section>

            <motion.section className="mb-12" variants={fadeInUp}>
              <h2 className="text-3xl font-bold mb-6">
                Technical Implementation
              </h2>
              <div className="space-y-4">
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-2">
                    🛠️ Native iOS Technologies
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>
                      • <strong>SpriteKit:</strong> For physics simulation and
                      game rendering
                    </li>
                    <li>
                      • <strong>UIKit:</strong> For user interface and touch
                      controls
                    </li>
                    <li>
                      • <strong>CoreAnimation:</strong> For smooth visual
                      effects and animations
                    </li>
                    <li>
                      • <strong>UserDefaults:</strong> For local high score
                      storage
                    </li>
                  </ul>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-2">
                    🌐 No Network Requirements
                  </h3>
                  <p className="text-muted-foreground">
                    PeekPack can function completely offline. The game
                    doesn&apos;t make any network requests for its core gameplay
                    functionality; only anonymous usage, the ads and the
                    purchase use the network.
                  </p>
                </div>
              </div>
            </motion.section>

            <motion.section className="mb-12" variants={fadeInUp}>
              <h2 className="text-3xl font-bold mb-6">On Android</h2>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="leading-relaxed">
                  PeekPack for Android, version 2.2.0, has no ads, no purchases
                  and no usage statistics, and it sends nothing. Your stars,
                  rooms and settings stay on your phone; if you back up your
                  phone, the backup may hold a copy, in your own account. The
                  parts of this page about Google Analytics and AdMob are about
                  the iPhone version.
                </p>
              </div>
            </motion.section>

            <motion.section className="mb-12" variants={fadeInUp}>
              <h2 className="text-3xl font-bold mb-6">
                Changes to This Policy
              </h2>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="leading-relaxed mb-4">
                  If significant changes are made to the game that would affect
                  your privacy, this policy will be updated accordingly.
                </p>
                <p className="leading-relaxed">
                  Any updates will be reflected on this page and in the
                  game&apos;s App Store listing.
                </p>
              </div>
            </motion.section>

            <motion.section className="mb-12" variants={fadeInUp}>
              <h2 className="text-3xl font-bold mb-6">Questions?</h2>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="leading-relaxed mb-4">
                  If you have any questions about this privacy policy or
                  PeekPack&apos;s privacy practices, please don&apos;t hesitate
                  to reach out.
                </p>
                <p className="text-muted-foreground">
                  <strong>Developer:</strong> Ibrahim Uzun
                  <br />
                  <strong>Contact:</strong> Available through App Store reviews
                  or social media
                  <br />
                  <strong>Last Updated:</strong> January 2027
                </p>
              </div>
            </motion.section>
          </motion.div>

          {/* Back to Home */}
          <motion.div className="text-center mt-16" variants={fadeInUp}>
            <Link href="/">
              <Button size="lg" variant="outline">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Home
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
