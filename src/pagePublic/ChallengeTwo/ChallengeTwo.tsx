import { useState } from "react"
import { SUGGESTEDSKILLS } from "../../constants/constants"
import { AddSkillButton, DeleteSkillButton, SuggestButton } from "./components";


const ChallengeTwo = () => {
    const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

    const addSkill = (skill: string) => {

        if (selectedSkills && selectedSkills.includes(skill)) {
            return;
        }

        setSelectedSkills([...selectedSkills, skill]);
    }

    const deleteSkill = (skill: string) => {
        const filteredSkills = selectedSkills.filter((s) => s !== skill);
        setSelectedSkills(filteredSkills);
    }

    return (
        <div 
            className="w-full h-screen 
            flex flex-col justify-center items-center
             bg-gradient-to-br from-blue-50 to-blue-100"
        >
            <h1 className="text-4xl font-bold text-blue-900 tracking-wide drop-shadow-md">
                Select your tech skills
            </h1>
            <section 
                className="w-3/4 h-3/4 
                mt-8 px-10 py-12 
                flex gap-6 bg-white rounded-3xl shadow-2xl border border-blue-100"
            >
                {/* Selected skills */}
                <div className="w-[70%] flex flex-col gap-6">
                    <div 
                        className="max-h-[70%] overflow-y-auto 
                        scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-blue-100"
                    >
                        {selectedSkills.length > 0 &&
                            selectedSkills.map((skill, index) => (
                                <DeleteSkillButton
                                    key={index}
                                    index={index+1}
                                    skill={skill}
                                    onClick={() => deleteSkill(skill)}
                                />
                            ))}
                    </div>
                    <AddSkillButton 
                        index={selectedSkills.length + 1}
                        addSkill={addSkill} 
                    />
                </div>

                {/* Suggested skills */}
                <div 
                    className="w-[30%] 
                    flex flex-col gap-2 bg-blue-50 rounded-xl p-4 shadow-inner"
                >
                    <p 
                        className="text-blue-900 font-semibold text-lg 
                        border-b border-blue-200 pb-2"
                    >
                        Suggested skills
                    </p>
                    {SUGGESTEDSKILLS.map((skill, index) => (
                        <SuggestButton
                            key={index}
                            skill={skill}
                            onClick={() => addSkill(skill)}
                        />
                    ))}
                </div>
            </section>
        </div>

    )
}

export default ChallengeTwo