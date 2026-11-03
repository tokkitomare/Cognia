// import { useState } from "react";
import type { Options } from "../types"

export function useGuiOptions() {
    // const [optimizedMode, setOptimizedMode] = useState(false);
    // const [animations, setAnimations] = useState(true);
    // const [glow, setGlow] = useState(true);

    function resetOptions() {
        // setOptimizedMode(false);
        // setAnimations(true);
        // setGlow(true);
    }

    const options: Options[] = [
        // {
        //     text: "Modo otimizado",
        //     action() {
        //         if (!optimizedMode) {
        //             setOptimizedMode(true);
        //             setAnimations(false);
        //             setGlow(false);
        //             return;
        //         }

        //         setOptimizedMode(false);
        //         setAnimations(true);
        //         setGlow(true);
        //     },
        //     data: optimizedMode
        // },
        // {
        //     text: "Animações",
        //     action() {
        //         if (optimizedMode) return;
        //         setAnimations(!animations);
        //     },
        //     data: animations
        // },
        // {
        //     text: "Brilhos e sombras",
        //     action() {
        //         if (optimizedMode) return;
        //         setGlow(!glow);
        //     },
        //     data: glow
        // },
    ];

    return { options, resetOptions }
}