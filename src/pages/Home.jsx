import React from "react";
import Hero from "../components/homepage/HeroSlider";
import PopularSkills from "../components/homepage/PopularSkills";
import TopRatedProviders from "../components/homepage/TopRatedProviders";
import HowItWorks from "../components/homepage/HowItWorks";
import ExtraSection from "../components/homepage/UserReview";

const Home = () => {
  return (
    <div>
      <Hero></Hero>
      <PopularSkills></PopularSkills>
      <TopRatedProviders></TopRatedProviders>
      <HowItWorks></HowItWorks>
      <ExtraSection></ExtraSection>
    </div>
  );
};

export default Home;
