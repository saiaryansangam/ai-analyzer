import type { Route } from "./+types/home";
import { VoiceAnalyzer } from "../components/VoiceAnalyzer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "🎙️ AI Voice Analyzer" },
    { name: "description", content: "Understand the Emotions Behind Every Call" },
  ];
}

export default function Home() {
  return <VoiceAnalyzer />;
}
