import type { ReactNode } from "react";

interface ButtonProps{
    children: ReactNode;
    className?: string;
    onClick: ()=> void;
}

const Button = ({children, className, onClick}:ButtonProps)=>{
    return(
        <button 
            className={`${className} px-4 py-2 rounded-lg`}
            onClick={onClick}
        >
            {children}
        </button>
    )
}

export default Button;