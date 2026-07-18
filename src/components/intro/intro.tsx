import { useState } from "react";
import Envelope from "./envelope";
import Letter from "./letter";
import { loveStory } from "../../data/lovestory";

interface IntroProps {
  onFinish: () => void;
}

export default function Intro({ onFinish }: IntroProps) {
  const [stage, setStage] = useState<"envelope" | "letter">("envelope");

  const handleOpenEnvelope = () => {
    setStage("letter");

    // After the letter has been displayed,
    // transition to the Hero section.
    setTimeout(() => {
      onFinish();
    }, 5000);
  };

  return (
    <section className="fixed inset-0 z-50 flex items-center justify-center">
      {stage === "envelope" && (
        <Envelope onOpen={handleOpenEnvelope} />
      )}

      {stage === "letter" && (
        <Letter herName={loveStory.herName} />
      )}
    </section>
  );
}