import { FaLocationArrow } from "react-icons/fa6";
import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const Hero = () => {
  return (
    <div className="relative w-screen min-h-screen pb-20 pt-20 md:pt-36 overflow-hidden left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
      {/* Background Spotlights */}
      <div className="absolute inset-0 w-screen h-full">
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      {/* Grid Background */}
      <div className="absolute inset-0 h-full w-screen dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2]">
        <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100 bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="flex flex-col justify-center z-20">
              <div className="mb-10">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none text-black dark:text-white tracking-tighter">
                  MERN
                </h1>
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none text-black dark:text-white tracking-tighter">
                  STACK
                </h1>
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 tracking-tighter">
                  DEVELOPER
                </h1>
              </div>

              <p className="text-sm md:text-base uppercase tracking-widest text-blue-100 mb-6">
                Dynamic Web Magic with MERN
              </p>

              <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-lg">
                I&apos;m Shahadat, crafting modern, scalable web applications with
                cutting-edge technologies. Passionate about transforming ideas
                into seamless user experiences.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                {["React", "Node.js", "MongoDB", "Next.js", "Express"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 text-sm font-medium rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>

              {/* ✅ Resume Auto Download Button */}
              <a
                href="/Resume.pdf"
                download="Sheakh_Reaz_Resume.pdf"
                className="w-fit"
              >
                <MagicButton
                  title="Resume"
                  icon={<FaLocationArrow />}
                  position="right"
                />
              </a>
            </div>

            {/* Right Image Section */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="absolute -inset-20 bg-gradient-to-b from-blue-500/20 via-purple-500/10 to-transparent blur-3xl rounded-3xl" />

              <div className="relative z-10 group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-lg opacity-20 blur group-hover:opacity-40 transition duration-500" />
                <div className="relative rounded-lg overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 p-2">
                  <img
                    src="/myImage.png"
                    alt="Shahadat - MERN Stack Developer"
                    className="w-full max-w-sm md:max-w-md lg:max-w-lg rounded-md object-cover grayscale hover:grayscale-0 hover:scale-105 transition-all duration-700"
                  />
                </div>
              </div>

              {/* Floating Particles */}
              <div className="absolute top-20 left-0 w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
              <div className="absolute top-1/3 -right-10 w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
              <div className="absolute bottom-1/4 left-1/4 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
};

export default Hero;
