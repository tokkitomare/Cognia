import { localized, panels, type Panels } from "../constants";

export default function({
    active, setActive
}: {
    active: Panels | null, setActive: (panel: Panels) => void
}) {
    return (
        <div className="
        h-full bg-gradient-dark rounded-2xl px-6 py-3 text-[#ffe1be]
        w-full">
            <header className="mb-4 text-2xl text-center select-none font-huninn">
                Configurações
            </header>

            <ul>
                {
                    panels.map((panel) => (
                        <li key={panel}>
                            <button
                                id={panel}
                                className={"hover:bg-black/40 w-full rounded-md py-2 px-4 text-left cursor-pointer "
                                + `${active === panel ? "bg-black/60" : "hover:bg-black/40"}`}
                                onClick={() => setActive(panel)}
                            >
                                {localized[panel]}
                            </button>
                        </li>
                    ))
                }
            </ul>
        </div>
    );
}