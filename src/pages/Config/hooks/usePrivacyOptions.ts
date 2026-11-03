// import { useState } from "react";
// import type { Options } from "../types";

// export function usePrivacyOptions() {
//     const [publicProfile, setPublicProfile] = useState(true);
//     const [publicEmail, setPublicEmail] = useState(true);
//     const [publicTabSection, setPublicTabSection] = useState(true);

//     function resetOptions() {
//         setPublicProfile(true);
//         setPublicEmail(true);
//         setPublicTabSection(true);
//     }

//     const options: Options[] = [
//         {
//             text: "Deixar perfil público",
//             action() {
//                 if (publicProfile) {
//                     setPublicProfile(false);
//                     setPublicEmail(false);
//                     setPublicTabSection(false);
//                     return;
//                 }

//                 setPublicProfile(true);
//             },
//             data: publicProfile,
//         },
//         {
//             text: "Deixar e-mail público no perfil",
//             action() {
//                 if (!publicProfile) return;
//                 setPublicEmail((prev) => !prev);
//             },
//             data: publicEmail,
//         },
//         {
//             text: "Deixar a seção de abas pública no perfil",
//             action() {
//                 if (!publicProfile) return;
//                 setPublicTabSection((prev) => !prev);
//             },
//             data: publicTabSection,
//         },
//     ];

//     return { options, resetOptions };
// }