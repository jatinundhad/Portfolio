import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-bg-dark min-h-screen flex items-center justify-center px-4 sm:px-10 lg:px-20 overflow-hidden relative py-10 lg:py-0">
      <div className="container mx-auto flex flex-col-reverse lg:grid lg:grid-cols-2 gap-4 lg:gap-12 items-center max-w-6xl">
        {/* Left Content */}
        <div className="flex flex-col items-center lg:items-start z-10 text-center lg:text-left mt-10 lg:mt-0">
          <span className="text-dark-accent font-bold tracking-widest uppercase mb-4">
            Gabriel Pires
          </span>
          <h1 className="text-light text-5xl sm:text-6xl lg:text-[72px] font-extrabold leading-tight mb-6">
            The Simple, <br />
            Clean Design
          </h1>
          <p className="text-gray-400 text-lg max-w-md mb-8 leading-relaxed">
            Agency provides a full service range including technical skills, design, business understanding.
          </p>
          <button className="bg-dark-accent text-white px-8 py-4 rounded-md font-bold uppercase tracking-wider transition-colors duration-300 shadow-lg hover:bg-[#d65a46] active:scale-95 cursor-pointer">
            See My Work
          </button>
        </div>

        {/* Right Content - Image */}
        <div className="relative flex justify-center lg:justify-center z-10 w-full max-w-[500px] lg:max-w-none">
          {/* Background Light Animation */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-600/60 rounded-full blur-[100px] animate-pulse z-0"></div>
          
          <div className="relative z-10">
            <Image
              src="/assets/hero-illustration.svg"
              alt="Gabriel Pires"
              width={600}
              height={700}
              className="object-contain relative z-10"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
