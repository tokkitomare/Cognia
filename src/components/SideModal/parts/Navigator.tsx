import { NavLink, useLocation } from "react-router-dom";
import {
    User as UserIcon,
    Pencil,
    Users,
    ChevronDown,
    LogOut,
    LogIn,
    Settings,
    type LucideIcon,
} from "lucide-react";
import type { User } from "firebase/auth";
import { logOutHandler } from "../handlers/logOutHandler";
import { itemClass } from "./styles";

interface Props {
    userId: string;
    onClose: () => void;
    setGroupsOpen: () => void;
    groupsOpen: boolean;
    user: User | null;
}

const GROUPS_LINKS = [
    { label: "Procurar grupos", to: "/groups/search" },
    { label: "Criar grupo", to: "/groups/create" },
    { label: "Gerenciar grupo", to: "/groups/manage" },
];

interface MainLinkProps {
    to: string;
    label: string;
    icon: LucideIcon;
    active: boolean;
    onClick: () => void;
}

function MainLink({ to, label, icon: Icon, active, onClick }: MainLinkProps) {
    return (
        <li>
            <NavLink to={to} onClick={onClick} className={itemClass(active)}>
                <Icon strokeWidth={1.5} className="wxga-plus:size-8 2xl:size-11 qhd:size-14 uhd:size-22" />
                <span 
                    className="flex-1"
                >
                    {label}
                </span>
            </NavLink>
        </li>
    );
}

interface GroupsMenuProps {
    open: boolean;
    active: boolean;
    onToggle: () => void;
    onClose: () => void;
}

function GroupsMenu({ open, active, onToggle, onClose }: GroupsMenuProps) {
    return (
        <li>
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={open}
                aria-controls="groups-submenu"
                className={`${itemClass(active)} cursor-pointer wxga-plus:text-2xl 2xl:text-3xl qhd:text-5xl uhd:text-7xl`}
            >
                <Users strokeWidth={1.5} className="wxga-plus:size-8 2xl:size-11 qhd:size-14 uhd:size-22" />
                <span className="flex-1 text-left">Grupos</span>
                <ChevronDown
                    size={16}
                    className=
                    {
                        `wxga-plus:size-6 2xl:size-8 qhd:size-10 uhd:size-14 
                        transition-transform ${open ? "rotate-180" : "rotate-0"}`
                    }
                />
            </button>

            <div
                id="groups-submenu"
                className={`grid transition-[grid-template-rows,visibility] duration-200 ease-out motion-reduce:transition-none ${
                    open ? "grid-rows-[1fr] visible" : "grid-rows-[0fr] invisible"
                }`}
            >
                <ul className="overflow-hidden flex flex-col gap-1 qhd:gap-2 uhd:gap-3 pl-6 qhd:pl-12 uhd:pl-18">
                    {GROUPS_LINKS.map(({ label, to }) => (
                        <li key={to} className="first:mt-2 qhd:first:mt-4 uhd:first:mt-6">
                            <NavLink
                                to={to}
                                onClick={onClose}
                                className={({ isActive }) => itemClass(isActive, "sub")}
                            >
                                {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </li>
    );
}

export default function SideMenu({
    userId,
    onClose,
    setGroupsOpen,
    groupsOpen,
    user,
}: Props) {
    const { pathname } = useLocation();
    const isActive = (prefix: string) => pathname.startsWith(prefix);

    const mainLinks = [
        { to: `/profile/${userId}`, label: "Perfil", icon: UserIcon, active: isActive("/profile") },
        { to: "/post", label: "Postar", icon: Pencil, active: isActive("/post") },
    ];

    const AuthIcon = user ? LogOut : LogIn;

    return (
        <nav aria-label="Menu lateral">
            <ul className="flex flex-col gap-2 qhd:gap-4 uhd:gap-6">
                {mainLinks.map((link) => (
                    <MainLink key={link.to} {...link} onClick={onClose} />
                ))}

                <GroupsMenu
                    open={groupsOpen}
                    active={isActive("/groups")}
                    onToggle={setGroupsOpen}
                    onClose={onClose}
                />

                <MainLink
                    to="/configuration"
                    label="Configurações"
                    icon={Settings}
                    active={isActive("/configuration")}
                    onClick={onClose}
                />

                <li>
                    <button
                        type="button"
                        onClick={() => void logOutHandler(onClose, user)}
                        className={`${itemClass(false)} cursor-pointer`}
                    >
                        <AuthIcon strokeWidth={1.5} className="wxga-plus:size-8 2xl:size-11 qhd:size-14 uhd:size-22" />
                        <span className="flex-1 text-left">{user ? "Sair" : "Entrar"}</span>
                    </button>
                </li>
            </ul>
        </nav>
    );
}