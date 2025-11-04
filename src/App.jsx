
import './App.css'

import { FaFacebook,FaGithub, FaYoutube } from "react-icons/fa";

function App() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-6 text-center max-w-sm md:max-w-md lg:max-w-lg transition-all">
        <img
          src="/images/Josephine.jpg"
          alt="Josephine"
          className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
        />
        <h1 className="text-2xl font-semibold text-gray-800">
          Josephine Gerogalem
        </h1>
        <p className="text-gray-600 mt-2">
          Always be happy and enjoy every moment of your life!
        </p>
        <div className="flex justify-center space-x-6 mt-6 text-2xl">
          <a
            href="https://www.facebook.com/prettyyyyyyymeeeeeee/about/"
            className="text-blue-600 hover:text-blue-800 transition-colors"
          >
            <FaFacebook />
          </a>
          <a
            href="https://github.com/Gerogalem"
            className="text-sky-500 hover:text-sky-700 transition-colors"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.youtube.com/channel/UC45heY5akBHOuLAJqCIOOxQ"
            className="text-pink-600 hover:text-pink-800 transition-colors"
          >
            <FaYoutube />
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;

