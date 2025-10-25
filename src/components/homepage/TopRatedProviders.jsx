
import { useEffect, useState } from "react";
import { FaStar, FaCheckCircle } from "react-icons/fa";

const TopRatedProviders = () => {
  const [providers, setProvider] = useState([]);

  useEffect(() => {
    // Load provider 
    fetch("/provider.json")
      .then((res) => res.json())
      .then((data) => setProvider(data))
      .catch((error) => console.error("Error loading provider:", error));
  }, []);

  return (
    <section className=" py-16">
      <div className="w-11/12 lg:w-10/12 mx-auto px-4">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-5xl text-primary font-bold mb-4">
            Top Rated Providers
          </h2>
          <p className="text-gray-600 max-w-2xl text-xl mx-auto">
            Meet our exceptional skill providers who have earned the trust and
            appreciation of our community members.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {providers.map((provider) => (
            <div
              key={provider.id}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300"
              data-aos="flip-left"
              data-aos-delay={provider.id * 100}
            >
              <figure className="pt-6 px-6">
                <div className="relative">
                  <img
                    src={provider.image}
                    alt={provider.name}
                    className="rounded-full w-32 h-32 object-cover border-4 border-primary"
                  />
                  {provider.verified && (
                    <div className="absolute bottom-0 right-0 bg-primary rounded-full p-1">
                      <FaCheckCircle className="text-white text-xl" />
                    </div>
                  )}
                </div>
              </figure>
              <div className="card-body items-center text-center">
                <h3 className="card-title text-lg">{provider.name}</h3>
                <p className="text-gray-600 text-sm">{provider.specialty}</p>
                <div className="flex items-center gap-1 text-yellow-500 mt-2">
                  <FaStar />
                  <span className="font-semibold">{provider.rating}</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  {provider.students}+ Students
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopRatedProviders;
