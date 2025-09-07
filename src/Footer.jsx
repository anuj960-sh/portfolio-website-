import React from "react";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-gray-900 text-gray-400 py-6 text-center"
    >
      <p>
        © {new Date().getFullYear()} Anuj Sharma. All Rights Reserved.
      </p>
      <p className="mt-2">
        Made with ❤️ using <span className="text-purple-400">React</span> &{" "}
        <span className="text-blue-400">Tailwind CSS</span>
      </p>
    </footer>
  );
};

export default Footer;
