import { useState } from "react";
import ChoosePanel from "./components/ChoosePanel";
import GuiPanel from "./components/GuiPanel";
import type { Panels } from "./constants";
import AccountPanel from "./components/AccountPanel";
import NotificationsPanel from "./components/NotificationsPanel";

export default function Config() {
    const [active, setActive] = useState<Panels>("account");

    function renderPanel(active: Panels) {
        switch (active) {
            case "gui":
                return <GuiPanel active={active} />;

            // case "privacy":
            //     return <PrivacyPanel active={active} />;

            case "notifications":
                return <NotificationsPanel active={active} />;

            case "account":
                return <AccountPanel active={active} />;
        }
    }
    
    return (
        <main className="main-class">
            <title>Configurações | BloGO</title>

            <div className="
            bg-gradient-light rounded-2xl h-full w-full p-6 text-neutral-700
            grid grid-cols-[1fr_auto_2fr] gap-2 items-center
            ">
                <ChoosePanel 
                    active={active}
                    setActive={setActive}
                />

                <div className="h-[95%] w-px bg-gradient-dark rounded-full" />

                {renderPanel(active)}
            </div>
        </main>
    );
}