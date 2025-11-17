
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-font1 pt-5 text-center">
      <div className="text-[9.5vw] uppercase leading-[0.9] text-white flex items-center justify-center">
        The spark for
      </div>
      <div className="text-[9.5vw] uppercase leading-[0.9] text-white flex items-center justify-center ">
        all
        <div className="h-[8vw] rounded-full overflow-hidden isolate -mt-5 object-cover block">
          <Video />
        </div>
        things
      </div>
      <div className="text-[9.5vw] uppercase leading-[0.9] text-white flex items-center justify-center">
        Creative
      </div>
    </div>
  );
};

export default HomeHeroText;
