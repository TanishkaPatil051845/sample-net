import SectionHeader from "../../components/SectionHeader/SectionHeader";
import LabTestCard from "../../components/LabTestCard/LabTestCard";
import data from "../../constants/labTests.json";

const Home = () => {
  return (
    <>
      {/* TOP SPACING BELOW HEADER (Netmeds style) */}
      <div className="w-full pt-6">
        
        {/* CENTERED CONTAINER */}
        <div className="max-w-[1200px] mx-auto px-4">
          
          {/* TITLE ON TOP */}
          <SectionHeader
            title="Tests by health concern"
            viewAllLink="/lab-test-categories"
          />

          {/* CAROUSEL BELOW TITLE */}
          <LabTestCard items={data.testsByHealthConcern} />

        </div>
      </div>
    </>
  );
};

export default Home;
