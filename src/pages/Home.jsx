import Navbar from "../components/Navbar";
import MangoSchoolHero from "../components/SchoolHero";
import Intro from "../components/intro";
import WhatHappensAfterSearch from "../components/AfterSearch";
import LearningExplainedClearly from "../components/LearningExplainedClearly";
import SchoolingImpactInsights from "../components/SchoolingImpactInsights";
import EducationExperts from "../components/EducationExperts";
import MangoFooter from "../components/MangoFooter";

function Home() {
  return (
    <>
      <Navbar />
      <MangoSchoolHero />
      <Intro />
      <WhatHappensAfterSearch />
      <LearningExplainedClearly />
      <SchoolingImpactInsights />
      <EducationExperts />
      <MangoFooter />

    </>
  );
}

export default Home;