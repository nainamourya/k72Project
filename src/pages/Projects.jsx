import React from "react";

const Projects = () => {
  return (
    <div className="p-4">
      <div className=" pt-[30vh]">
        <h1 className="font-[font2] text-[9.5vw] uppercase">Work</h1>
      </div>
      <div className="-mt-12">
        <div className="w-full h-[500px] flex gap-4 mb-4">
          <div className="w-1/2 h-full transition-all rounded-none hover:rounded-[50px] overflow-hidden">
            <img
              className="w-full h-full object-cover"
              src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960.jpg?w=1280&h=960&s=b5151821a8c0d9603263d7ec827bee9b"
              alt=""
            />
          </div>
          {/* <div className="w-1/2 h-full bg-blue-500"></div> */}
        </div>
      </div>
    </div>
  );
};

export default Projects;
