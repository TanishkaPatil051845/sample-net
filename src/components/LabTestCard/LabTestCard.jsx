import { useRef, useState, useEffect } from "react";

const LabTestCard = ({ items }) => {
  const scrollRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const scrollAmount = 320;
  let autoScrollInterval = useRef(null);

  const handleScroll = () => {
    const el = scrollRef.current;
    setShowLeft(el.scrollLeft > 10);
    setShowRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  };

  const scroll = (dir) => {
    scrollRef.current.scrollBy({
      left: dir === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  /* AUTO SCROLL */
  useEffect(() => {
    autoScrollInterval.current = setInterval(() => {
      const el = scrollRef.current;
      if (!el) return;

      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(autoScrollInterval.current);
  }, []);

  return (
    <div className="relative">
      {/* LEFT BUTTON */}
      {showLeft && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10
                     w-10 h-10 rounded-full bg-white shadow-md
                     flex items-center justify-center hover:bg-gray-100"
        >
          ❮
        </button>
      )}

      {/* RIGHT BUTTON */}
      {showRight && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10
                     w-10 h-10 rounded-full bg-white shadow-md
                     flex items-center justify-center hover:bg-gray-100"
        >
          ❯
        </button>
      )}

      {/* SCROLL AREA */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide px-2"
      >
        {items.map((item) => (
          <div key={item.id} className="min-w-[180px] text-center">
            <div
              className="rounded-2xl overflow-hidden"
              style={{ backgroundColor: item.bg || "#f5f5f5" }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[180px] object-cover"
              />
            </div>
            <p className="mt-2 text-sm font-medium">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LabTestCard;
