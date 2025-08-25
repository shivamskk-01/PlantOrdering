import React from "react";
import { LuLeafyGreen } from "react-icons/lu";
import { TbHomeMove } from "react-icons/tb";
import { useDispatch } from "react-redux";
import { AddItem } from "../redux/cartSlice";
import { toast } from "react-toastify";
function Card({ name, image, price, type }) {
  let dispatch = useDispatch();
  return (
    <div className="w-[300px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg hover:border-2 border-blue-400 ">
      <div className="w-[100%] h-[60%] overflow-hidden rounded-lg">
        <img src={image} alt="" className="object-cover" />
      </div>
      <div className="text-2xl font-semibold">{name}</div>
      <div className="w-full flex justify-between items-center">
        <div className="text-lg font-bold text-blue-600">Rs.{price}/-</div>
        <div className="flex justify-center items-center gap-2 text-blue-600 text-lg font-bold">
          {type === "Indoor" ? <LuLeafyGreen /> : <TbHomeMove />}
          <span>{type}</span>
        </div>
      </div>
      <button
        className="w-full p-4 bg-blue-300 rounded-lg text-white hover:bg-blue-400 transition-all font-bold"
        onClick={() => {
          dispatch(AddItem({ name: name, price: price, image: image, qty: 1 }));
          toast.success("Item Added");
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default Card;
