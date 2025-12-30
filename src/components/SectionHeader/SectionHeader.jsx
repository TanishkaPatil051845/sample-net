import { useNavigate } from "react-router-dom";

const SectionHeader = ({ title, viewAllLink }) => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full mb-4">
      <h2 className="text-[20px] font-semibold text-[#1a1a1a]">
        {title}
      </h2>

      <span
        onClick={() => navigate(viewAllLink)}
        className="
          absolute
          right-0
          top-1/2
          -translate-y-1/2
          text-[14px]
          font-semibold
          text-[#24aeb1]
          cursor-pointer
          hover:underline
        "
      >
        View All
      </span>
    </div>
  );
};

export default SectionHeader;
