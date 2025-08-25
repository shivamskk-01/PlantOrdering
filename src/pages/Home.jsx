import React, { useContext, useState } from "react";
import Nav from "../components/Nav";
import Categories from "../Category";
import Card from "../components/Card";
import Card2 from "../components/card2";
import { food_items } from "../food";
import { dataContext } from "../UserContext";
import { RxCross2 } from "react-icons/rx";
import { GiCard2Clubs } from "react-icons/gi";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

function Home() {
  let { Cate, setCate, input, showCart, setShowCart } = useContext(dataContext);
  function filter(category) {
    if (category === "All") {
      setCate(food_items);
    } else {
      let newlist = food_items.filter(
        (item) => item.plant_type.toLowerCase() === category.toLowerCase()
      );
      setCate(newlist);
    }
  }
  let items = useSelector((state) => state.cart);
  let subtotal = items.reduce(
    (total, item) => total + item.qty * item.price,
    0
  );
  let deliveryfee = 20;
  let taxes = (subtotal * 0.5) / 100;
  let total = Math.floor(subtotal + deliveryfee + taxes);
  return (
    <div className=" bg-slate-200 w-full min-h-screen">
      <Nav />
      {!input ? (
        <div className="flex flex-wrap justify-center items-center gap-5 w-[100%]">
          {Categories.map((item) => {
            return (
              <div
                className="w-[140px] h-[150px] bg-white flex flex-col items-start gap-5 p-5 text-[20px] font-semibold text-gray-600 rounded-lg shadow-xl hover:bg-blue-200 cursor-pointer transition-all duration-200 "
                onClick={() => filter(item.name)}
              >
                {item.image}
                {item.name}
              </div>
            );
          })}
        </div>
      ) : null}

      <div className="w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8 pb-8">
        {Cate.length > 1 ? (
          Cate.map((item) => (
            <Card
              name={item.name}
              image={item.image}
              price={item.price}
              id={item.id}
              type={item.plant_type}
            />
          ))
        ) : (
          <div className="text-center text-2xl text-blue-500 font-semibold pt-7">
            No Plants Found
          </div>
        )}
      </div>

      <div
        className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 flex flex-col items-center overflow-auto ${
          showCart ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="w-[100%] flex justify-between items-center ">
          <span className="text-blue-400 text-[18px] font-bold">
            Order items
          </span>

          <RxCross2
            className="w-[30px] h-[30px]text-blue-400 text-[18px] font-bold cursor-pointer hover:bg-gray-500  "
            onClick={() => {
              setShowCart(false);
            }}
          />
        </header>
        {items.length > 0 ? (
          <>
            <div className="w-full mt-9 flex flex-col gap-8 ">
              {items.map((item) => (
                <Card2
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  id={item.id}
                  qty={item.qty}
                />
              ))}
            </div>
            <div className="w-full border-t-2 border-b-2 border-gray-600 mt-7 flex flex-col p-8 gap-2  ">
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-700 font-semibold">
                  Subtotal
                </span>
                <span className="text-blue-500 font-bold text-lg">
                  Rs {subtotal}/-
                </span>
              </div>
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-700 font-semibold">
                  Delivery Fee
                </span>
                <span className="text-blue-500 font-bold text-lg">
                  Rs {deliveryfee}/-
                </span>
              </div>
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-700 font-semibold">
                  Taxes
                </span>
                <span className="text-blue-500 font-bold text-lg">
                  Rs {taxes}/-
                </span>
              </div>
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-700 font-semibold">
                  Taxes
                </span>
                <span className="text-blue-500 font-bold text-lg">
                  Rs {taxes}/-
                </span>
              </div>
            </div>
            <div className="w-full flex justify-between items-center p-9">
              <span className="text-2xl text-gray-700 font-semibold">
                Total
              </span>
              <span className="text-blue-500 font-bold text-2xl">
                Rs {total}/-
              </span>
            </div>
            <button
              className="w-[80%] p-4 bg-blue-300 rounded-lg text-white hover:bg-blue-400 transition-all font-bold"
              onClick={() => {
                toast.success("Order Placed");
              }}
            >
              Place Order
            </button>
          </>
        ) : (
          <div className="text-center text-2xl text-blue-500 font-semibold pt-7">
            Empty Cart
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
