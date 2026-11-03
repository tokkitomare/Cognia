import { useState } from "react";

type themeId = "classicDark" | "liquidGlassedDark" | "simpleDark" | "classicLight";

interface Theme {
    id: themeId;
    name: string;
    exampleImage: string;
}

const darkThemes: Theme[] = [
    {
        id: "classicDark",
        name: "Escuro clássico",
        exampleImage: "/src/assets/images/livro.jpg",
    },
    {
        id: "liquidGlassedDark",
        name: "Escuro liquid glass",
        exampleImage: "/src/assets/images/livro.jpg",
    },
    {
        id: "simpleDark",
        name: "Escuro minimalista",
        exampleImage: "/src/assets/images/livro.jpg",
    },
];

const lightThemes: Theme[] = [
    {
        id: "classicLight",
        name: "Claro clássico",
        exampleImage: "/src/assets/images/livro.jpg",
    }
];

export default function (
    { isOpen, handleClose }: { isOpen: boolean, handleClose: () => void }
) {
    const [selected, setSelected] = useState<themeId>("classicDark");
    return (
        <>
            <div
                onClick={handleClose}
                aria-hidden="true"
                className={`fixed inset-0 z-40 bg-black/30 backdrop-blur-sm
                transition-opacity duration-300 motion-reduce:transition-none
                ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
            />

            <div className={`fixed top-1/2 left-1/2 z-50 -translate-x-1/2
                flex flex-col gap-5 w-[min(95vw,64rem)] max-h-[92dvh] p-5 sm:p-8
                bg-gradient-dark shadow-glow-3 text-white rounded-3xl
                border
            ${isOpen
                    ? "-translate-y-1/2 opacity-100"
                    : "translate-y-full opacity-0 invisible pointer-events-none"}`}
            >
                <div id="dark">
                    <span className="font-huninn text-2xl select-none">Temas escuros</span>

                    <div className="flex justify-between grid-cols-3 gap-3">
                        {
                            darkThemes.map((theme) => (
                                <div 
                                    key={theme.id}
                                    className={`
                                    ${theme.id === selected &&
                                        ("bg-gradient-light rounded-md px-1 text-black")
                                    }`}
                                    onClick={() => setSelected(theme.id)}
                                >
                                    <img
                                        src={theme.exampleImage}
                                        className={`rounded-md shadow-glow-3 w-50 ${theme.id !== selected && "border"} my-2`}
                                    />

                                    <span>{theme.name}</span>
                                </div>
                            ))
                        }
                    </div>
                </div>

                <div id="light">
                    <span className="font-huninn text-2xl select-none">Temas claros</span>

                    <div className="flex justify-between">
                        {
                            lightThemes.map((theme) => (
                                <div 
                                    key={theme.id}
                                    className={`
                                    ${theme.id === selected &&
                                        ("bg-gradient-light rounded-md px-1 text-black")
                                    }`}
                                    onClick={() => setSelected(theme.id)}
                                >
                                    <img
                                        src={theme.exampleImage}
                                        className={`rounded-md shadow-glow-3 w-50 ${theme.id !== selected && "border"} my-2`}
                                    />

                                    <span>{theme.name}</span>
                                </div>
                            ))
                        }
                    </div>
                </div>

                <div className={`
                ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
                flex items-center justify-start gap-3 shrink-0 font-huninn
            `}>
                    <button onClick={handleClose} className="shadow-glow-3 cursor-pointer border rounded-md p-1 bg-black/40">
                        Cancelar
                    </button>

                    <button className="shadow-glow-3 cursor-pointer rounded-md p-1 bg-gradient-light text-black">
                        Salvar
                    </button>
                </div>
            </div>
        </>
    );
}