import { type Panels } from "../constants";
import { useGuiOptions } from "../hooks/useGuiOptions";
import { panelsMainDiv } from "../styles";
import Buttons from "./Buttons";
import MainPart from "./MainPart";
import PanelHeader from "./PanelHeader";

export default function({active}: {active: Panels}) {
    const { options, resetOptions } = useGuiOptions();

    return (
        <div className={panelsMainDiv}>
            <PanelHeader active={active} />

            <MainPart options={options} guiMode />

            <Buttons resetOptions={resetOptions} />
        </div>
    );
}