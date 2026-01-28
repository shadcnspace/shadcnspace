// React Imports
import type { SVGAttributes } from "react";

const Logo = (props: SVGAttributes<SVGElement>) => {
  return (
    <div className="flex items-center gap-2.5">
      <svg
        width="147"
        height="40"
        viewBox="0 0 147 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        <circle
          cx="20"
          cy="20"
          r="20"
          fill="#030712"
          className="dark:fill-[#E5E7EB]"
        />
        <path

          fill="white"
          className="dark:fill-[#030712]"
        />
        <path

          fill="#030712"
          className="dark:fill-[#E5E7EB]"
        />
      </svg>
    </div>
  );
};

export default Logo;
