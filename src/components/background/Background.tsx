import FloatingHearts from "./FloatingHearts";
import GradientBlobs from "./GradientBlobs";
import Sparkles from "./Sparkles";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <GradientBlobs />
      <Sparkles />
      <FloatingHearts />
    </div>
  );
}