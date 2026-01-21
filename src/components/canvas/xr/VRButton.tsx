"use client";

import { useCallback, useState, useEffect } from "react";
import { xrStore } from "./XRScene";

interface VRButtonProps {
  className?: string;
  enterText?: string;
  exitText?: string;
  unsupportedText?: string;
}

export function VRButton({
  className = "",
  enterText = "Enter VR",
  exitText = "Exit VR",
  unsupportedText = "VR Not Supported",
}: VRButtonProps) {
  const [isSupported, setIsSupported] = useState(false);
  const [isInSession, setIsInSession] = useState(false);

  useEffect(() => {
    if (typeof navigator !== "undefined" && "xr" in navigator) {
      (navigator.xr as XRSystem)
        ?.isSessionSupported("immersive-vr")
        .then((supported) => {
          setIsSupported(supported);
        })
        .catch(() => {
          setIsSupported(false);
        });
    }
  }, []);

  const handleClick = useCallback(async () => {
    if (!isSupported) return;

    if (isInSession) {
      await xrStore.getState().session?.end();
      setIsInSession(false);
    } else {
      await xrStore.enterVR();
      setIsInSession(true);
    }
  }, [isSupported, isInSession]);

  const defaultClassName =
    "px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <button
      onClick={handleClick}
      disabled={!isSupported}
      className={className || defaultClassName}
    >
      {!isSupported ? unsupportedText : isInSession ? exitText : enterText}
    </button>
  );
}
