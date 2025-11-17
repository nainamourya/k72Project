import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const Agence = () => {
  const imageDivRef = useRef(null);
  const imageRef = useRef(null);
  const imageArray = [
    "https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64",
    "https://k72.ca/images/teamMembers/Lawrence_480x640.jpg?w=480&h=640&fit=crop&s=0a878205586092164001a9afe0ef4007",
    "https://k72.ca/images/teamMembers/HugoJoseph_480x640.jpg?w=480&h=640&fit=crop&s=f152025b8a59b062d1e7978b5d6544c3",
    "https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991",
    "https://k72.ca/images/teamMembers/SophieA_480x640.jpg?w=480&h=640&fit=crop&s=fcb556060c29623e706dfbc4eeca87ac",
    "https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2",
    "https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6",
    "https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a",
    "https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847",
    "https://k72.ca/images/teamMembers/joel_480X640_3.jpg?w=480&h=640&fit=crop&s=1cadbf143b3aa916b1b414464acbb4d6",
  ];
  gsap.registerPlugin(ScrollTrigger);
  useGSAP(() => {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        start: "top 30%",
        end: "+=2000", // scroll more distance
        pin: true,
        // pinSpacing: true,
        // pinReparent: true,
        // pinType: "transform",
        scrub: 1,
        anticipatePin: 1,
        // invalidateOnRefresh: true,

        onUpdate: (self) => {
          const imageIndex = Math.floor(
            self.progress * (imageArray.length - 1)
          );
          imageRef.current.src = imageArray[imageIndex];
        },
      },
    });
  });
  return (
    <div>
      <div className="section1">
        <div
          ref={imageDivRef}
          className="absolute overflow-hidden h-[20vw] w-[15vw] top-50 left-[25vw] rounded-4xl"
        >
          <img
            ref={imageRef}
            className="h-full w-full object-cover"
            src="/images/img1.jpg"
            alt=""
          />
        </div>
        <div className="relative font-[font2]">
          <div className="mt-[10vw]">
            <h1 className="text-[18vw] text-center uppercase leading-[17vw] text-black">
              my <br />
              WORKS
            </h1>
          </div>
          <div className="pl-[40%] mt-20 text-black">
            <p className="text-6xl">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Lorem ipsum dolor
              sit amet consectetur adipisicing elit. Aliquid, iste. Saepe,
              incidunt. Sunt, Lorem ipsum dolor sit amet consectetur adipisicing
              elit. Aliquid, iste. Saepe, incidunt. Sunt,
            </p>
          </div>
        </div>
      </div>
      <div className="section2 clear-bothh-screen">
        {/* <div className="absolute overflow-hidden h-[20vw] w-[15vw]  bg-red-600 top-50 left-[25vw] rounded-4xl">
          <img
            className="h-full w-full object-cover"
            src="/images/img1.jpg"
            alt=""
          />
        </div> */}
        <div className="relative font-[font2]">
          {/* <div className="mt-[10vw]">
            <h1 className="text-[18vw] text-center uppercase leading-[17vw] text-white">
              my <br />
              WORKS
            </h1>
          </div> */}
          <div className="pl-[40%] mt-20 text-black">
            <p className="text-6xl">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Lorem ipsum dolor
              sit amet consectetur adipisicing elit. Aliquid, iste. Saepe,
              incidunt. Sunt, Lorem ipsum dolor sit amet consectetur adipisicing
              elit. Aliquid, iste. Saepe, incidunt. Sunt,
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agence;
