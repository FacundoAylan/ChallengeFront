import type { ReactElement } from "react";

interface Challenge {
    name: string;
    component: ReactElement;
}

interface NavBarProps {
    challengers: Challenge[];
    onSelect: (challengeName: string) => void;
}

const NavBar = ({ challengers, onSelect }: NavBarProps) => {
    return (
        <nav className="fixed w-full h-16 bg-blue-600 flex items-center justify-between px-6">
            <div className="text-white font-bold text-xl">FrontPro Challenge</div>
            <select
                className="px-3 py-2 rounded-md"
                onChange={(e) => onSelect(e.target.value)}
            >
                {challengers.map((challenge, index) => (
                    <option key={index} value={challenge.name}>
                        {challenge.name}
                    </option>
                ))}
            </select>
        </nav>
    );
};

export default NavBar;
