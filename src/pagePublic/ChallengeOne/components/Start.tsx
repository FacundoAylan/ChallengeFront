interface StarProps {
  filled: boolean;
  onClick: () => void;
}

const Star = ({ filled, onClick }: StarProps) => (
  <span
    className={`text-6xl cursor-pointer transition-colors duration-300 transform hover:scale-110 
    ${filled ? "text-yellow-400 drop-shadow-md" : "text-gray-300 hover:text-yellow-200"}`}
    onClick={onClick}
  >
    &#9733;
  </span>
);

export default Star;
