import { localized, type Panels } from "../constants";

export default function ({active}: {active: Panels}) {
    return (
        <header className="mb-4 text-2xl select-none font-huninn flex flex-col items-center">
            Painel de Configuração

            <span className="text-base opacity-70">
                {localized[active]}
            </span>

            <div className="w-[98%] h-px bg-gradient-light rounded-full my-2" />
        </header>
    );
}