import { CircleCheckBig } from "lucide-react";
import { useState } from "react";

export default function ({ resetOptions }: { resetOptions: () => void }) {
    const [showText, setShowText] = useState(false);

    function handleSave() {
        setShowText(true);

        setTimeout(() => {
            setShowText(false);
        }, 2_000)
    }

    return (
        <div className="mt-auto self-end flex w-fit gap-2 rounded-2xl p-4 font-huninn items-center">
            <button
                className="p-2 border rounded-2xl cursor-pointer"
                onClick={resetOptions}
            >
                Redefinir alterações
            </button>

            <button
                className="p-2 bg-gradient-light rounded-2xl text-black cursor-pointer"
                onClick={handleSave}
            >
                Salvar alterações
            </button>

            { showText && <CircleCheckBig strokeWidth={1} color="#03fc88" /> }
        </div>
    );
}