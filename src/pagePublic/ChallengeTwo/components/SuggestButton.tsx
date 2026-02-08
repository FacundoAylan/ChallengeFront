interface SuggestButtonProps {
  skill: string;
  onClick: () => void;
}

const SuggestButton = ({ skill, onClick }: SuggestButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="text-blue-700 font-medium text-start 
      hover:scale-102 transition duration-200 ease-in-out
      cursor-pointer"
    >
      + {skill}
    </button>
  );
};

export default SuggestButton;
