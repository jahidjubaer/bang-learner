import { FaStar } from "react-icons/fa";
import { Link } from "react-router";

const SkillCard = ({ skill }) => {
  const { skillId, skillName, image, rating, price, category } = skill;

  return (
    <div data-aos="flip-left" className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <figure className="relative h-60 overflow-hidden">
        <img
          src={image}
          alt={skillName}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
        <div
          className={`absolute top-2 right-2 badge ${
            category === "Music"
              ? "badge-accent"
              : category === "Language"
              ? "badge-secondary"
              : category === "Design"
              ? "badge-info"
              : category === "Technology"
              ? "badge-success"
              : "badge-primary"
          } `}
        >
          {category}
        </div>
      </figure>
      <div className="card-body">
        <h2 className="card-title text-2xl">{skillName}</h2>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1 text-yellow-500">
            <FaStar size={20} />
            <span className="font-semibold text-lg ">{rating}</span>
          </div>
          <div className="text-xl font-bold text-primary">${price}/hr</div>
        </div>
        <div className=" justify-end mt-4">
          <Link
            to={`/skill/${skillId}`}
            className="btn btn-primary py-5 text-lg btn-sm w-full"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SkillCard;
