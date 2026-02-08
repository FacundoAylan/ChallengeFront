interface DeleteSkillButtonProps {
    index: number;
    skill: string;
    onClick: () => void;
}

const DeleteSkillButton = ({ index, skill, onClick }: DeleteSkillButtonProps) => {
    return (
        <div 
            className="w-full flex 
            justify-between items-center 
            bg-blue-900 
            text-white
            px-4 py-3 mt-3 
            shadow-md 
            hover:bg-blue-800 
            transition duration-200 ease-in-out
            rounded-lg"
        >
            <span className="font-medium tracking-wide">{index}. {skill}</span>
            <button
                className="w-7 h-7 
                flex justify-center items-center 
                transition duration-200 ease-in-out 
                text-md font-bold
                hover:scale-110
                cursor-pointer"
                onClick={onClick}
            >
                ✕
            </button>
        </div>
    );
};

export default DeleteSkillButton;
