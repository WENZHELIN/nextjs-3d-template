"use client";

import { useCallback, useState, useEffect } from "react";
import { xrStore } from "./XRScene";

interface ARButtonProps {
  className?: string;
  enterText?: string;
  exitText?: string;
  unsupportedText?: string;
}

export function ARButton({
  className = "",
  enterText = "Enter AR",
  exitText = "Exit AR",
  unsupportedText = "AR Not Supported",
}: ARButtonProps) {
  const [isSupported, setIsSupported] = useState(false);
  const [isInSession, setIsInSession] = useState(false);

  useEffect(() => {
    if (typeof navigator !== "undefined" && "xr" in navigator) {
      (navigator.xr as XRSystem)
        ?.isSessionSupported("immersive-ar")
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
      await xrStore.enterAR();
      setIsInSession(true);
    }
  }, [isSupported, isInSession]);

  const defaultClassName =
    "px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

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
