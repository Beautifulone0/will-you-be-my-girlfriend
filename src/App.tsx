import { useState, useEffect } from "react";
import Background from "./components/background/Background";
import Hero from "./components/Hero";
import Intro from "./components/intro/intro";
import Story from "./components/story/Story";
import Qualities from "./components/qualities/Qualities";
import Letter from "./components/letter/Loveletter";
import OneLastThing from "./components/OneLastThing";
import Proposal from "./components/Proposal";
import Celebration from "./components/Celebration";
import Footer from "./components/Footer";

function App() {
  const [showHero, setShowHero] = useState(false);
  const [accepted, setAccepted] = useState(false);
  // const ProposalComponent = Proposal as ComponentType<{ onAccept: () => void }>;
  useEffect(() => {
    if (accepted) {
      setTimeout(() => {
        document.getElementById("celebration")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  }, [accepted]);

  return (
    <main className="relative min-h-screen overflow-hidden ">
      <Background />

      {!showHero ? (
        <Intro onFinish={() => setShowHero(true)} />
      ) : (
        <>
          <Hero />
          <Story />
          <Qualities />
          <Letter />
          <OneLastThing />
          {!accepted ? (
            <Proposal
              onAccept={() => {
                console.log("YES CLICKED");
                setAccepted(true);
              }}
            />
          ) : (
            <Celebration />
          )}
          <Footer />
        </>
      )}
    </main>
  );
}

export default App;
