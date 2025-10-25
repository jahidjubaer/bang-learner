import { useEffect, useState } from "react";
import SkillCard from "./SkillCard";

const PopularSkills = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    // Load skills from JSON file
    fetch("/skills.json")
      .then((res) => res.json())
      .then((data) => setSkills(data))
      .catch((error) => console.error("Error loading skills:", error));
  }, []);

  return (
    <section className="w-11/12 lg:w-10/12 mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-5xl text-primary font-bold mb-4">Popular Skills</h2>
        <p className="text-gray-600 text-xl max-w-3xl mx-auto">
          Discover the most sought-after skills in your community. Learn from
          experienced providers and start your journey today.
        </p>
      </div>

      <div  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-6">
        {skills.map((skill) => (
          <SkillCard key={skill.skillId} skill={skill} />
        ))}
      </div>
    </section>
  );
};

export default PopularSkills;
