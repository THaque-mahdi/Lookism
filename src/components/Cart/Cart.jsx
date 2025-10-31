import React from "react";
import { IoCloseOutline } from "react-icons/io5";

const Cart = ({ orderCart, setOrderCart }) => {
  return (
    <>
    {orderCart && (
      <div className="popup">
        <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
          <div className="fixed top-1/3 right-1 -translate-y-1/3 p-4 shadow-md bg-white dark:bg-gray-900 dark:text-white rounded-md duration-200 w-[300px] mr-5">
            {/* header */}
            <div className="flex  h-[400px] justify-between dark:text-white ">
              <div>
                <h1>Your Cart</h1>
              </div>
              <div>
                <IoCloseOutline
                  className="text-2xl cursor-pointer "
                  onClick={() => setOrderCart(false)}
                />
              </div>
            </div>
            {/* form section */}
            <div className="mt-4 text-white">
              <div className="flex justify-center">
                <p className="bg-gradient-to-r from-primary to-secondary duration-200 text-white py-1 px-5 rounded-full w-[100%] text-center">
                  Total TK: 
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )}
  </>
  );
};

export default Cart