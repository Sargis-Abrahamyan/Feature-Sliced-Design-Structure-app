"use client";

import { useEffect } from "react";

type KeyUpCallback = (event: KeyboardEvent) => void;

/**
 * Custom hook that runs a callback when the Enter key is released.
 * @param callback - function to execute on Enter keyup
 */

export default function useKeyupEnter(callback: KeyUpCallback): void {
    useEffect(() => {
        if (typeof callback !== "function") return;

        const handleKeyUp = (event: KeyboardEvent) => {
            if (event.key === "Enter") {
                callback(event);
            }
        };

        addEventListener("keyup", handleKeyUp);
        return () => removeEventListener("keyup", handleKeyUp);
    }, [callback]);
}
