import { SKILLS } from "../../../constants/constants";

interface AddSkillButtonProps {
  index: number;
  addSkill: (skill: string) => void;
}

const AddSkillButton = ({ index, addSkill }: AddSkillButtonProps) => {
  return (
    <select
      className="w-full h-11 
      border border-blue-300 rounded-lg 
      px-3 text-gray-700 bg-white shadow-sm 
      focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 
      transition duration-200 ease-in-out hover:border-blue-400"
      value=""
      onChange={(e) => addSkill(e.target.value)}
    >
      <option value="" disabled>
        {index}. Add skill
      </option>
      {SKILLS.map((skill, index) => (
        <option key={index} value={skill}>
          {skill}
        </option>
      ))}
    </select>
  );
};

export default AddSkillButton;
