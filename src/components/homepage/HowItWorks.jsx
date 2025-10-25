import { FaUserPlus, FaSearch, FaCalendarCheck, FaStar } from 'react-icons/fa';

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      icon: <FaUserPlus className="text-5xl " />,
      title: 'Create Account',
      description: 'Sign up in seconds and create your profile to get started on your learning journey.'
    },
    {
      id: 2,
      icon: <FaSearch className="text-5xl " />,
      title: 'Browse Skills',
      description: 'Explore hundreds of skills offered by local experts in your community.'
    },
    {
      id: 3,
      icon: <FaCalendarCheck className="text-5xl " />,
      title: 'Book Session',
      description: 'Choose a convenient time and book your session with just a few clicks.'
    },
    {
      id: 4,
      icon: <FaStar className="text-5xl " />,
      title: 'Learn & Grow',
      description: 'Attend your session, learn new skills, and rate your experience.'
    }
  ];

  return (
    <section className="w-11/12 lg:w-10/12  mx-auto px-4 py-16">
      <div className="text-center mb-12" data-aos="fade-up">
        <h2 className="text-5xl font-bold mb-4 text-primary">How It Works</h2>
        <p className="text-gray-600 max-w-2xl text-xl mx-auto">
          Getting started with SkillSwap is easy. Follow these simple steps to
          begin your learning journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className="text-center"
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >
            <div className="relative inline-block mb-4">
              <div className="bg-base-200 rounded-full p-6 inline-flex items-center justify-center hover:bg-primary text-primary hover:text-white  transition-all duration-300 transform hover:scale-110">
                {step.icon}
              </div>
              <div className="absolute -top-2 -right-2 bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                {step.id}
              </div>
            </div>
            <h3 className="text-xl font-bold mb-3">{step.title}</h3>
            <p className="text-gray-600">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;