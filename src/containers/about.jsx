import React from "react";
import { AboutImg } from "@/assets";
import { Facebook, Instagram, Linkedin } from "lucide-react";

const About = () => {
  const experinece = [
    {
      desgination: "Junior Product Designer",
      company: "PixelCraft Studio",
      years: "2016 - 2017",
    },
    {
      desgination: "Product Designer",
      company: "DesignHive Solutions",
      years: "2017 - 2019",
    },
    {
      desgination: "Senior Product Designer",
      company: "UXFlow Technologies",
      years: "2019 - 2021",
    },
    {
      desgination: "Lead Product Designer",
      company: "CreativeNest Labs",
      years: "2021 - 2023",
    },
    {
      desgination: "Principal Product Designer",
      company: "Nova Digital Systems",
      years: "2023 - Present",
    },
  ];

  return (
    <section
      id="about"
      className="w-full h-auto md:h-screen pt-24 container mx-auto px-6 relative  flex flex-col items-center justify-around"
    >
      <div className="space-y-6">
        <h2 className="text-xl md:text-2xl text-center font-bold text-neutral-800 uppercase">
          Who Am I
        </h2>

        <h3 className="text-2xl md:text-4xl text-center font-normal font-serif text-neutral-600">
          Pushing boundries since{" "}
          <span className="font-sans font-semibold text-neutral-400">2016</span>
        </h3>

        <p className="max-w-xl text-center text-sm text-neutral-500">
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident
          eveniet eos voluptate magnam rerum nesciunt facere unde necessitatibus
          nulla magni molestias atque, eius corrupti nemo cumque deserunt
          deleniti sunt fugiat."
        </p>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* left */}
        <div className="w-full space-y-6 -rotate-3 hover:rotate-0 transition-all duration-150 ease-in-out">
          <div className="aspect-square rounded-lg shadow hover:shadow-lg bg-black  flex items-center justify-end">
            <img
              src={AboutImg}
              className="w-full h-full object-contain"
              alt=""
            />
          </div>

          <div className="w-full flex items-center justify-end gap-12">
            <a href="#">
              <Facebook className="text-neutral-500 text-2xl hover:text-blue-500 hover:scale-110 transition-all duration-150 ease-in-out" />
            </a>

            <a href="#">
              <Instagram className="text-neutral-500 text-2xl hover:text-pink-500 hover:scale-110 transition-all duration-150 ease-in-out" />
            </a>

            <a href="#">
              <Linkedin className="text-neutral-500 text-2xl hover:text-sky-500 hover:scale-110 transition-all duration-150 ease-in-out" />
            </a>
          </div>
        </div>
        {/* right */}

        <div className="w-full flex flex-col items-start justify-around">
          <p className="text-base tracking-wider text-neutral-500">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor
            deserunt, eius corrupti iste animi minima sunt quia culpa. Rerum,
            fuga quae! Et minus recusandae a in, explicabo sint? Magni, natus?.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor
            deserunt, eius corrupti iste animi minima sunt quia culpa. Rerum,
            fuga quae! Et minus recusandae a in, explicabo sint? Magni, natus?
          </p>

          <div className="w-full border-l-2 border-gray-200 px-2.5">
            {experinece.map((exp, index) => (
              <ExpCard key={index} data={exp} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ExpCard = ({ data }) => {
  return (
    <div className="grid grid-cols-3 gap-6 p-3 border-b border-gray-200">
      <h2 className="text-left text-sm font-normal text-neutral-700">
        {data.desgination}
      </h2>
      <h2 className="text-left text-sm font-normal text-neutral-700">
        {data.company}
      </h2>
      <p className="text-right text-sm font-normal text-neutral-700">
        {data.years}
      </p>
    </div>
  );
};
export default About;
