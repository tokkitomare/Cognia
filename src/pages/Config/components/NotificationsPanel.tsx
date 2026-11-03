import { type Panels } from "../constants";
import { useNotificationsOptions } from "../hooks/useNotificationsOptions";
import { panelsMainDiv } from "../styles";
import Buttons from "./Buttons";
import MainPart from "./MainPart";
import PanelHeader from "./PanelHeader";

export default function({active}: {active: Panels}) {
    const { options, resetOptions } = useNotificationsOptions();

    return (
        <div className={panelsMainDiv}>
            <PanelHeader active={active} />

            <MainPart options={options} />

            <Buttons resetOptions={resetOptions} />
        </div>
    );
}