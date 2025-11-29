"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import DarkModeToggle from "@/components/DarkModeToggle";
import InputWithIcon from "@/components/Inputs";

const containerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.09,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const floatingGlowVariants = {
  animate: {
    y: [0, -12, 0],
    x: [0, 8, 0],
    opacity: [0.6, 0.9, 0.6],
    transition: {
      duration: 10,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function Home() {
  const [demoName, setDemoName] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoPassword, setDemoPassword] = useState("");
  const [demoBio, setDemoBio] = useState("");
  const [language, setLanguage] = useState<"en" | "fr">("en");

  const isEn = language === "en";

  return (
    <main className="relative min-h-screen w-full bg-background text-foreground flex flex-col overflow-hidden">
      {/* Subtle animated background glows */}
      <motion.div
        className="pointer-events-none absolute -left-32 top-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl"
        variants={floatingGlowVariants}
        animate="animate"
      />
      <motion.div
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
        variants={floatingGlowVariants}
        animate="animate"
      />

      {/* Floating global theme toggle */}
      <div className="fixed right-4 top-4 z-40 flex items-center gap-2">
        <div className="flex items-center gap-1 rounded-full border border-border/70 bg-background/80 px-1 py-0.5 text-[10px] shadow-sm">
          <button
            type="button"
            onClick={() => setLanguage("en")}
            className={`rounded-full px-2 py-0.5 transition-colors ${
              isEn
                ? "bg-primary text-primary-foreground"
                : "text-foreground/60 hover:bg-muted/60"
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLanguage("fr")}
            className={`rounded-full px-2 py-0.5 transition-colors ${
              !isEn
                ? "bg-primary text-primary-foreground"
                : "text-foreground/60 hover:bg-muted/60"
            }`}
          >
            FR
          </button>
        </div>
        <DarkModeToggle variants="icon" />
      </div>

      <section className="relative flex-1 flex flex-col items-center justify-center px-4 py-16 sm:px-8 lg:px-16">
        <motion.div
          className="w-full max-w-6xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Hero */}
          <motion.div
            variants={itemVariants}
            className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center mb-16"
          >
            <div className="space-y-6">
              <span className="inline-flex items-center rounded-full border border-border/60 bg-background/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-foreground/60 backdrop-blur">
                {isEn
                  ? "Startup Skeleton · Dark & Light Ready"
                  : "Starter Frontend · Prêt pour le mode sombre"}
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight">
                {isEn ? "A documented Next.js starter with" : "Un starter Next.js documenté avec"}
                <span className="text-primary">
                  {isEn ? " dark / light mode" : " mode sombre / clair"}
                </span>{" "}
                {isEn ? "and smart inputs." : "et des champs intelligents."}
              </h1>

              <p className="text-sm sm:text-base text-foreground/70 max-w-xl">
                {isEn
                  ? "This home page doubles as your in-app documentation. Explore how theming works, see the available input options, and use this layout as a launchpad for your next product UI."
                  : "Cette page d’accueil sert aussi de documentation intégrée. Découvrez comment fonctionne le thème, les différents champs disponibles, et utilisez cette mise en page comme base pour votre prochain produit."}
              </p>
              <div className="flex flex-wrap gap-3 text-xs sm:text-sm">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                  {isEn ? "Live theme preview" : "Aperçu du thème en direct"}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-secondary/20 px-3 py-1 text-foreground/80">
                  {isEn
                    ? "Inputs with icons & char count"
                    : "Champs avec icônes & compteur"}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-accent-foreground/80">
                  {isEn
                    ? "Framer Motion micro‑interactions"
                    : "Micro‑interactions Framer Motion"}
                </span>
              </div>

              <motion.div
                className="flex flex-wrap items-center gap-3 pt-2"
                variants={itemVariants}
              >
                <motion.button
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    window.open("https://github.com/emmanuelAlexis/next_front_startup_with_dark_mode", "_blank", "noopener,noreferrer");
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs sm:text-sm font-semibold text-primary-foreground shadow-md shadow-primary/30 transition-colors hover:bg-primary/90"
                >
                  {isEn
                    ? "Get started with this template"
                    : "Commencer avec ce template"}
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary-foreground/10 text-[10px]">
                    ↗
                  </span>
                </motion.button>
                <span className="text-[11px] sm:text-xs text-foreground/60">
                  {isEn
                    ? "No backend wired yet -- plug in your own actions."
                    : "Aucun backend connecté pour l’instant -- branchez vos propres actions."}
                </span>
              </motion.div>
            </div>

            {/* Animated theme card */}
            <motion.div
              variants={itemVariants}
              className="relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-background/80 via-background/40 to-primary/10 p-6 shadow-lg backdrop-blur-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs font-medium text-foreground/60 uppercase tracking-[0.2em]">
                  {isEn ? "Theme Playground" : "Aire de jeu du thème"}
                </p>
                <DarkModeToggle variants="block" />
              </div>
              <p className="text-sm text-foreground/70 mb-4">
                {isEn
                  ? "Toggle between light and dark to see how background, text, and accent colors adapt automatically."
                  : "Basculez entre clair et sombre pour voir comment le fond, le texte et les accents s’adaptent automatiquement."}
              </p>
              <div className="grid gap-3 text-xs">
                <div className="flex items-center justify-between rounded-xl border border-border/60 bg-background/60 px-3 py-2">
                  <span className="text-foreground/60">Background</span>
                  <span className="h-6 w-14 rounded-lg bg-background shadow-inner" />
                </div>
                <div className="flex items-center justify-between rounded-xl border border-border/60 bg-background/60 px-3 py-2">
                  <span className="text-foreground/60">Foreground</span>
                  <span className="text-xs font-medium">text-foreground</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-border/60 bg-background/60 px-3 py-2">
                  <span className="text-foreground/60">Primary</span>
                  <span className="h-6 w-14 rounded-lg bg-primary shadow" />
                </div>
              </div>

              <motion.div
                className="pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-primary/20 blur-3xl"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              />
            </motion.div>
          </motion.div>

          {/* Inputs documentation section */}
          <motion.div
            variants={itemVariants}
            className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-start mb-12"
          >
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
                {isEn
                  ? "Predefined input building blocks"
                  : "Blocs d’input prêts à l’emploi"}
              </h2>
              <p className="text-sm sm:text-base text-foreground/70">
                {isEn
                  ? "The `InputWithIcon` component wraps common patterns you use on most startup forms: label, icon, validation, character counter, and a subtle progress bar that visualizes how much the user has typed."
                  : "Le composant `InputWithIcon` regroupe les motifs courants de vos formulaires : label, icône, validation, compteur de caractères et une barre de progression subtile qui montre la saisie."}
              </p>

              <div className="grid gap-4 sm:grid-cols-2 text-xs sm:text-sm">
                <motion.div
                  className="rounded-xl border border-border/70 bg-background/60 p-4"
                  whileHover={{ y: -4, scale: 1.01 }}
                >
                  <p className="font-medium mb-1">
                    {isEn ? "Flexible types" : "Types flexibles"}
                  </p>
                  <p className="text-foreground/70">
                    {isEn
                      ? "Use `type` to switch between `text`, `email`, `password`, `number`, or `textarea` while keeping a consistent layout and motion."
                      : "Utilisez la prop `type` pour passer de `text`, `email`, `password`, `number` à `textarea` tout en gardant une mise en page cohérente."}
                  </p>
                </motion.div>

                <motion.div
                  className="rounded-xl border border-border/70 bg-background/60 p-4"
                  whileHover={{ y: -4, scale: 1.01 }}
                >
                  <p className="font-medium mb-1">
                    {isEn ? "Icons & helpers" : "Icônes et aides"}
                  </p>
                  <p className="text-foreground/70">
                    {isEn
                      ? "Pass any React icon via the `icon` prop and customize `iconClassName` to match your brand while adapting to theme changes."
                      : "Passez n’importe quelle icône React via la prop `icon` et personnalisez `iconClassName` pour coller à votre marque et au thème."}
                  </p>
                </motion.div>

                <motion.div
                  className="rounded-xl border border-border/70 bg-background/60 p-4"
                  whileHover={{ y: -4, scale: 1.01 }}
                >
                  <p className="font-medium mb-1">
                    {isEn ? "Character management" : "Gestion des caractères"}
                  </p>
                  <p className="text-foreground/70">
                    {isEn
                      ? "Use `maxLength`, `minLength`, and `showCharCount` to guide input length with dynamic labels and a progress bar."
                      : "Utilisez `maxLength`, `minLength` et `showCharCount` pour guider la longueur des champs avec un label dynamique et une barre de progression."}
                  </p>
                </motion.div>

                <motion.div
                  className="rounded-xl border border-border/70 bg-background/60 p-4"
                  whileHover={{ y: -4, scale: 1.01 }}
                >
                  <p className="font-medium mb-1">
                    {isEn ? "Accessibility‑ready" : "Prêt pour l’accessibilité"}
                  </p>
                  <p className="text-foreground/70">
                    {isEn
                      ? "Labels, focus rings, and disabled states are handled for you so you can plug this into real user flows right away."
                      : "Labels, focus rings et états désactivés sont gérés pour que vous puissiez l’intégrer dans de vrais parcours utilisateurs."}
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Live input playground */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="rounded-2xl border border-border/70 bg-background/80/90 p-5 shadow-inner space-y-4 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs font-medium text-foreground/60 uppercase tracking-[0.2em]">
                  {isEn ? "Input Playground" : "Aire de test des champs"}
                </p>
                <span className="text-[10px] rounded-full bg-secondary/40 px-2 py-0.5 text-foreground/60">
                  {isEn ? "Try typing in the fields" : "Essayez de taper dans les champs"}
                </span>
              </div>

              <div className="space-y-4">
                <InputWithIcon
                  label={isEn ? "Name" : "Nom"}
                  value={demoName}
                  onChange={setDemoName}
                  placeholder={isEn ? "Jane Doe" : "Jean Dupont"}
                  icon={FaUser}
                  maxLength={40}
                  showCharCount
                />

                <InputWithIcon
                  label={isEn ? "Email" : "Email"}
                  value={demoEmail}
                  onChange={setDemoEmail}
                  placeholder="you@startup.dev"
                  icon={FaEnvelope}
                  type="email"
                  maxLength={60}
                />

                <InputWithIcon
                  label={isEn ? "Password" : "Mot de passe"}
                  value={demoPassword}
                  onChange={setDemoPassword}
                  placeholder="••••••••"
                  icon={FaLock}
                  type="password"
                  minLength={6}
                />

                <InputWithIcon
                  label={isEn ? "Short bio (textarea demo)" : "Courte bio (exemple de zone de texte)"}
                  value={demoBio}
                  onChange={setDemoBio}
                  placeholder="Tell us briefly what you're building..."
                  icon={FaUser}
                  type="textarea"
                  rows={3}
                  maxLength={160}
                  showCharCount
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Usage guide section */}
          <motion.div
            variants={itemVariants}
            className="mt-10 grid gap-6 rounded-2xl border border-dashed border-border/70 bg-background/70 p-5 sm:p-6 text-[11px] sm:text-xs text-foreground/75"
          >
            <div className="space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-foreground/50">
                {isEn ? "How to use this starter" : "Comment utiliser ce starter"}
              </p>
              <p className="text-foreground/70">
                {isEn
                  ? "Use this page as your living documentation. When you are ready, replace the hero content with your real product story, but keep the patterns."
                  : "Utilisez cette page comme documentation vivante. Quand vous êtes prêt, remplacez le hero par votre vraie histoire produit, mais gardez les mêmes patterns."}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1">
                <p className="font-semibold text-foreground text-[11px] sm:text-xs">
                  {isEn ? "1. Update the layout" : "1. Mettre à jour le layout"}
                </p>
                <p>
                  {isEn ? "Edit " : "Modifiez "}
                  <span className="font-mono text-[10px]">src/app/layout.tsx</span>
                  {isEn
                    ? " to adjust global wrappers, fonts, and providers."
                    : " pour ajuster les wrappers globaux, les polices et les providers."}
                </p>
              </div>

              <div className="space-y-1">
                <p className="font-semibold text-foreground text-[11px] sm:text-xs">
                  {isEn ? "2. Customize this page" : "2. Personnaliser cette page"}
                </p>
                <p>
                  {isEn ? "Replace the hero copy and sections inside " : "Remplacez le texte du hero et les sections dans "}
                  <span className="font-mono text-[10px]">src/app/page.tsx</span>
                  {isEn
                    ? " with your own content while reusing the theme toggle and inputs."
                    : " par votre propre contenu tout en réutilisant le toggle de thème et les champs."}
                </p>
              </div>

              <div className="space-y-1">
                <p className="font-semibold text-foreground text-[11px] sm:text-xs">
                  {isEn ? "3. Plug in real actions" : "3. Brancher des vraies actions"}
                </p>
                <p>
                  {isEn
                    ? "Hook the playground inputs into real forms, auth flows, or API calls. Replace the CTA button action with your own logic."
                    : "Connectez les champs de test à de vrais formulaires, flux d’authentification ou appels d’API. Remplacez l’action du bouton CTA par votre propre logique."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-3 text-foreground/55">
              <p>
                {isEn ? "Need more pages? Create new routes under " : "Besoin de plus de pages ? Créez de nouvelles routes dans "}
                <span className="font-mono text-[10px]">src/app/your-page/page.tsx</span>.
              </p>
              <p className="flex items-center gap-1">
                <span className="h-1 w-1 rounded-full bg-primary" />
                {isEn
                  ? "Built with Next.js, Tailwind, and framer-motion."
                  : "Construit avec Next.js, Tailwind et framer-motion."}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
