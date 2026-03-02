import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="w-full h-auto md:h-screen pt-24 container mx-auto px-6 relative space-y-12 flex flex-col items-center justify-center "
    >
      <h2 className="text-xl md:text-2xl text-center font-serif italic text-neutral-800">
        Contact Me!
      </h2>

      <form className="w-full md:w-1/2 border rounded-xl p-4 border-gray-200 space-y-6">
        <input
          type="text"
          placeholder="Full Name"
          className="w-full border-none outline-none p-2.5 text-lg text-neutral-700 bg-gray-100 rounded-md"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border-none outline-none p-2.5 text-lg text-neutral-700 bg-gray-100 rounded-md"
        />

        <textarea
          placeholder="Message"
          rows={12}
          className="w-full border-none outline-none p-2.5 text-lg text-neutral-700 bg-gray-100 rounded-md"
        />

        <div className="w-full flex items-center justify-end">
          <button
            type="submit"
            className="bg-gray-200 rounded-md px-4 py-2.5 hover:bg-orange-500 hover:text-white transition-all duration-150 ease-in-out"
          >
            Send
          </button>
        </div>
      </form>
    </section>
  );
};

export default Contact;
