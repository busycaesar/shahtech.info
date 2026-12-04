import React, { useCallback, useState } from "react";
import FakeCrash from "./fakeCrash";

// A button that begs not to be pressed. Pressing it "crashes" the site for a few seconds.
export default function DontPressButton() {
  const [isCrashed, setIsCrashed] = useState(false);
  const recover = useCallback(() => setIsCrashed(false), []);

  return (
    <>
      <button type="button" className="dont-press-button" onClick={() => setIsCrashed(true)}>
        🚫 Don&apos;t press
      </button>
      {isCrashed && <FakeCrash onDone={recover} />}
    </>
  );
}
