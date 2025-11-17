import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useLocation } from "react-router-dom";
const Stair = (props) => {
  const stairParentRef = useRef(null);
  const currentPath = useLocation().pathname;
  const pageRef = useRef(null);
  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: {
        duration: 1,
        ease: "power3.out",
      },
    });

    tl.set(stairParentRef.current, {
      display: "block",
    });

    tl.from(".stair", {
      height: 0,
      stagger: {
        amount: 0.2, 
      },
    });

    tl.to(".stair", {
      y: "100%",
      stagger: {
        amount: 0.2, 
      },
    });

    tl.set(stairParentRef.current, {
      display: "none",
    });

    gsap.from(pageRef.current, {
      opacity: 0,
    });
  }, [currentPath]);

  return (
    <div>
      <div ref={stairParentRef} className="h-screen w-full fixed z-10 top-0">
        <div className="h-full w-full flex">
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div ref={pageRef}>{props.children}</div>
    </div>
  );
};

export default Stair;
