import React from "react";
import { IoCloseOutline } from "react-icons/io5";
import {
  FaFacebook,
  FaGoogle,
  FaLinkedin,
} from "react-icons/fa";

const Popup = ({ orderPopup, setOrderPopup }) => {
  return (
    <>
      {orderPopup && (
        <div className="popup">
          <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-white dark:bg-gray-900 dark:text-white rounded-md duration-200 w-[400px] h-[400px]">
              {/* header */}
              <div className="flex items-center justify-between">

                <div>
                  <IoCloseOutline
                    className="relative left-[340px] text-2xl cursor-pointer "
                    onClick={() => setOrderPopup(false)}
                  />
                </div>
              </div>
              {/* form section */}
              <div className="mt-4">
                <div>
                  <h1 className="text-center text-2xl text-bold mb-4"> Login </h1>
                </div>
                <input
                  type="text"
                  placeholder="Name"
                  className=" w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1 mb-4"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className=" w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1 mb-4"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className=" w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1 mb-4"
                />
                <div className="flex justify-center">
                  <button className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-1 px-14 rounded-full ">
                    Login
                  </button>
                </div>
                <div>
                  <h1 className="text-center text-md mb-2 mt-2"> OR </h1>
                </div>
                <div className="flex justify-center items-center gap-5 mt-4">
                  <a href="#">
                    <FaGoogle className="text-3xl border border-black p-1 rounded-md hover:bg-[red] hover:text-white hover:border hover:border-[red]" />
                  </a>
                  <a href="#">
                    <FaFacebook className="text-3xl border border-black p-1 rounded-md hover:bg-[blue] hover:text-white hover:border hover:border-[blue]" />
                  </a>
                  <a href="#">
                    <FaLinkedin className="text-3xl border border-black p-1 rounded-md hover:bg-[#87CEEB] hover:text-white hover:border hover:border-[#87CEEB]  " />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Popup;
