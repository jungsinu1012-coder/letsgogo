import { useEffect, useState } from "react";
import { engine } from "../../audio/AudioEngine.ts";

/** Two user-supplied portrait states, switched by CHIMERA's live output telemetry. */
export function PhotoFace() {
  const [talking, setTalking] = useState(false);

  useEffect(() => {
    let raf = 0;
    let onAt = 0;
    let offAt = 0;
    let current = false;

    const tick = (now: number) => {
      const t = engine.latest?.t;
      // Follow the synthesizer's own output, not microphone loudness. A little hysteresis
      // prevents rapid flicker between adjacent telemetry frames.
      const active = !!t && t.gate > 0.18 && t.outRms > 0.0025;
      if (active) {
        onAt ||= now;
        offAt = 0;
        if (!current && now - onAt > 45) {
          current = true;
          setTalking(true);
        }
      } else {
        offAt ||= now;
        onAt = 0;
        if (current && now - offAt > 130) {
          current = false;
          setTalking(false);
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="photo-face" aria-label={talking ? "Talking face" : "Closed-mouth face"}>
      <img className={`photo-face-state ${talking ? "is-hidden" : "is-visible"}`} src="/face/closed.png" alt="" draggable={false} />
      <img className={`photo-face-state ${talking ? "is-visible" : "is-hidden"}`} src="/face/talking.png" alt="" draggable={false} />
    </div>
  );
}
