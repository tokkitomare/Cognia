const BASE =
    "font-huninn flex items-center w-full transition-colors duration-150 motion-reduce:transition-none " +
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const SIZES = {
    main: "gap-3 px-4 py-3 rounded-tl-2xl rounded-br-2xl wxga-plus:text-2xl 2xl:text-3xl qhd:text-5xl uhd:text-7xl "
    + "2xl:rounded-tl-3xl 2xl:rounded-br-3xl"
    + "qhd:gap-10 qhd:px-6 qhd:py-4 qhd:rounded-tl-3xl qhd:rounded-br-3xl "
    + "uhd:gap-10 uhd:px-8 uhd:py-6 uhd:rounded-tl-4xl uhd:rounded-br-4xl",

    sub: "px-4 py-2 rounded-tl-xl rounded-br-xl text-sm wxga-plus:text-xl 2xl:text-2xl qhd:text-3xl uhd:text-5xl "
    + "2xl:rounded-tl-2xl 2xl:rounded-br-2xl "
    + "qhd:px-6 qhd:py-4 qhd:rounded-tl-2xl qhd:rounded-br-2xl "
    + "uhd:px-8 uhd:py-6 uhd:rounded-tl-3xl uhd:rounded-br-3xl",
};

const ACTIVE = "bg-glass shadow-glow-2";
const IDLE = {
    main: "text-white/80 hover:bg-white/10 hover:text-white",
    sub: "text-white/70 hover:bg-white/10 hover:text-white",
};

export const itemClass = (active: boolean, size: keyof typeof SIZES = "main") =>
    `${BASE} ${SIZES[size]} ${active ? ACTIVE : IDLE[size]}`;