// salvar em localstorage

import { useState } from "react";
import type { Options } from "../types";
import ThemesModal from "./ThemesModal";

export default function (
    { options, guiMode = false }: { options: Options[], guiMode?: boolean }
) {
    const [modal, setModal] = useState(false);

    return (
        <div className="min-h-0 overflow-y-auto scrollbar-transparent scrollbar-thumb-[bg-gradient-light] border rounded-xl p-2 flex flex-col gap-2">
            {
                guiMode && (
                    <div className="mt-2 mb-2 flex justify-between items-center bg-black/40 p-2 rounded-xl">
                        <span>
                            Escolher tema do site
                        </span>

                        <button 
                            className="bg-gradient-light rounded-xl px-5 py-2 text-black
                            cursor-pointer hover:shadow-glow-3"
                            onClick={() => setModal(true)}
                        >
                            Temas
                        </button>
                    </div>
                )
            }

            {options.map((opt) => (
                <div key={opt.text} className="first:mt-2 last:mb-2 flex justify-between bg-black/40 p-2 rounded-xl">
                    <div>{opt.text}</div>

                    <label className="relative border rounded-full inline-flex h-6 w-11 cursor-pointer items-center">
                        <input
                            type="checkbox"
                            className="peer sr-only"
                            checked={opt.data}
                            onChange={opt.action}
                        />

                        <span className="absolute inset-0 rounded-full bg-gradient-dark transition-colors duration-300 peer-checked:bg-gradient-light" />
                        <span className="absolute left-1 h-4 w-4 rounded-full bg-gradient-light shadow-sm transition-transform duration-300 peer-checked:translate-x-5 peer-checked:bg-gradient-dark" />
                    </label>
                </div>
            ))}

            { modal && <ThemesModal isOpen={modal} handleClose={() => setModal(false)} /> }
        </div>
    );
}