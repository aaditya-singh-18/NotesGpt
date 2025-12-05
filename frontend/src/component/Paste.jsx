import React, { useState,useEffect  } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchPastes, removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import edit from "../assets/edit.png"
import eyeIcon from '../assets/eyeIcon.png'
import shareIcon from '../assets/shareIcon.png'
import copyIcon from '../assets/copyIcon.png'
import deleteIcon from '../assets/deleteIcon.png'
import changeIcon from '../assets/changeIcon.png'

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [search, setSearch] = useState("");
  const [color, setColor] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const filterData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(search.toLocaleLowerCase())
  );
  const handleDelete = (pasteId) => {
    dispatch(removeFromPastes(pasteId));

  };
  const getRandomRGBColor = (Id) => {
    const pasteId = pastes.find((p) => p._id === Id);
    if (pasteId) {
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);
      setColor((prev) => ({ ...prev, [Id]: `rgb(${r}, ${g}, ${b})` }));
    }
  };

  function createAt(dataString) {
    const monthsName = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const date = new Date(dataString);

    const day = date.getDate();
    const month = monthsName[date.getMonth()];
    const year = date.getFullYear();

    let hour = date.getHours();
    let min = date.getMinutes();

    const ampm = hour >= 12 ? "PM" : "AM";
    hour = hour % 12 || 12;
    min = min.toString().padStart(2, 0);

    return `${month} ${day}, ${year} ${hour}:${min} ${ampm}`;
  }

  const handleShare = async (Id) => {
    const shareUrl = `${window.location.origin}/paste/${Id}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Check my note",
          text: "Here is the link of my note",
          url: shareUrl,
        });
        alert("Ready to be Shared");
      } catch (err) {
        toast.err("shared canceled");
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareUrl);
        alert("Link copied \n", shareUrl);
      } catch (err) {
        alert("could not copy the link");
      }
    }
  };

  return (
    <div className="flex flex-col ">
      <div className="flex justify-center items-center">
        <input
          className=" p-2 border outline-none rounded-xl m-4 text-white min-w-[600px] text-center items-center hover:bg-[linear-gradient(135deg,#EE9AE5_10%,#5961F9_100%)] shadow-[inset_0_-50px_36px_-28px_rgba(0,0,0,0.35)]"
          type="search"
          placeholder="Search By Title Here"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-5 mt-4 justify-center items-center ">
        {filterData.length > 0 &&
          filterData.map((paste) => {
            return (
              <div
                key={paste._id}
                className="border-red-200 p-4 min-w-[630px] rounded-xl shadow-[0_20px_30px_-10px_rgb(38,57,77)] "
              >
                <div className="text-center text-amber-200 font-medium  text-2xl">
                  {paste.title}
                </div>
                <div
                  style={{ color: color[paste._id] || "white" }}
                  className="-300 mt-1 max-w-[568px] text-lg"
                >
                  {paste.content}
                </div>
                <div className="flex flex-row  gap-3 mt-4 justify-evenly">
                  <button
                    className=" hover:bg-gray-600  "
                    onClick={() => navigate(`/pastes/${paste?._id}`)}
                  >
                    <img className="h-[27px] w-[26px] hover:cursor-pointer" src={eyeIcon} alt="" />
                  </button>
                  <button
                    className="hover:bg-gray-600 "
                    onClick={() => navigate(`/?pasteId=${paste?._id}`)}
                  >
                    <img className="h-[18px] w-5 hover:cursor-pointer" src={edit} alt="" />
                  </button>
                  <button
                    className="hover:bg-gray-600 "
                    onClick={() => handleShare(paste._id)}
                  >
                    <img className="h-[25px] w-[25px] hover:cursor-pointer" src={shareIcon} alt="" />
                  </button>
                  <button
                    className="hover:bg-gray-600 "
                    onClick={() => {
                      navigator.clipboard.writeText(paste?.content);
                      toast.success("Copied");
                    }}
                  >
                    <img className="h-[25px] w-[25px] hover:cursor-pointer" src={copyIcon} alt="" />
                  </button>
                  <button
                    className="hover:bg-gray-600 "
                    onClick={() => handleDelete(paste?._id)}
                  >
                    <img className="h-[25px] w-[25px] hover:cursor-pointer" src={deleteIcon} alt="" />
                  </button>
                  <button
                    className="hover:bg-gray-600 "
                    onClick={() => getRandomRGBColor(paste?._id)}
                  >
                    <img className="h-[25px] w-[25px] hover:cursor-pointer" src={changeIcon} alt="" />
                  </button>
                </div>
                <div className="text-center text-neutral-400 mt-2">
                  {createAt(paste.createdAt)}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Paste;
