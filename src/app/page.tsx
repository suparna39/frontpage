import SyntheticHero from "@/components/SyntheticHero"
import { SiAlgorand, SiVercel, SiPython, SiReact, SiNextdotjs } from "react-icons/si";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-emerald-500/30 selection:text-emerald-200">
      <SyntheticHero
        title="HELIX"
        description="A privacy-first healthcare platform putting patients in control of their medical data. Connecting doctors, hospitals, and pharmacies into one secure, intelligent system."
        badgeLabel="MAINNET-READY"
        badgeText="Powered by Algorand"
        ctaButtons={[
          { text: "Enter Portal", primary: true },
          { text: "View Documentation", primary: false }
        ]}
        brandIntegrations={[
          { name: "Algorand", icon: <SiAlgorand size={28} /> },
          { name: "Python", icon: <SiPython size={28} /> },
          { name: "React", icon: <SiReact size={28} /> },
          { name: "Vercel", icon: <SiVercel size={28} /> },
          { name: "Next.js", icon: <SiNextdotjs size={28} /> },
        ]}
      />
    </main>
  )
}
