import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchPastes, addToPastes, updateToPastes } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const pasteId = searchParams.get("pasteId");
  const allPastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();


  useEffect(() => {
    dispatch(fetchPastes())
  },[])

  function createPaste() {
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };
    if(!paste.title || !paste.content){
      alert("Please Enter Something");
      return;
    }
    if (pasteId) {
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }

    setTitle("");
    setValue("");
    setSearchParams({});
  }
  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      setTitle(paste.title);
      setValue(paste.content);
    }
  }, [pasteId]);
  return (
    <div className="flex flex-col items-center mt-5 ">
      <div className="flex flex-row gap-7 place-content-between  ">
        <input
          className="p-2  border-  rounded-xl mt-1 text-white w-[400px] text-center pl-2 shadow-[inset_0_30px_60px_-12px_rgba(50,50,93,0.25),inset_0_18px_36px_-18px_rgba(0,0,0,0.3)] hover:bg-[#BB82F5] transition-colors duration-300 focus:outline-none"
          placeholder="Enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          onClick={createPaste}
          className=" px-12 py-4 border-[2px]-solid-transparent text-[#2c5d58] font-bold  uppercase rounded-lg bg-[#a1d2ce] cursor-pointer box-shadow: 0 3px 8px rgba(47, 79, 79, 0.07)  hover:-translate-y-[3px] transition-transform duration-200"
        >
          {pasteId ? "Update Note" : "Create Note"}
        </button>
      </div>
      <div className="mt-1 p-2">
        <textarea
          className="text-white focus:outline-none border-yellow-100 resize-none hover:bg-[#693d69] transition-colors duration-300 rounded-2xl mt-3  p-4 min-w-[600px] shadow-[inset_0_30px_60px_-12px_rgba(50,50,93,0.25),inset_0_18px_36px_-18px_rgba(0,0,0,0.3)]"
          value={value}
          placeholder="Enter content here........."
          onChange={(e) => setValue(e.target.value)}
          rows={15}
        />
      </div>
      <button><p onClick={() => navigate('/generate')} className="hover:text-blue-500 cursor-pointer"> Or Create Notes Using AI </p></button>
    </div>
  );
};

export default Home;
