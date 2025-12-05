import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { generateNoteAI, addToPastes } from "../redux/pasteSlice";

const Generate = () => {
  const [topic, setTopic] = useState("");

  const dispatch = useDispatch();
  const { loadingAI, aiGenerated } = useSelector((state) => state.paste);

  const handleGenerate = () => {
    if (topic.trim() === "") return alert("Please enter a topic");

    dispatch(generateNoteAI(topic));
  };

  const handleSaveNote = () => {
    const newPaste = {
      _id: Date.now().toString(),
      title: topic,
      content: aiGenerated,
      createdAt: new Date().toISOString(),
    };
    dispatch(addToPastes(newPaste));
  };

  return (
    <div className="flex flex-col items-center mt-1 ">
      <h2 className="text-2xl font-bold">Ai Note Generator</h2>

      <div className="flex flex-row gap-7 place-content-between  ">
        <input
          type="text"
          placeholder="Type Topic e.g. About Ai"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="p-2  border-  rounded-xl mt-1 text-white w-[400px] text-center pl-2 shadow-[inset_0_30px_60px_-12px_rgba(50,50,93,0.25),inset_0_18px_36px_-18px_rgba(0,0,0,0.3)] hover:bg-[#BB82F5] transition-colors duration-300 focus:outline-none"
        />

        <button
          onClick={handleGenerate}
          className=" px-12 py-4 border-[2px]-solid-transparent text-[#2c5d58] font-bold  uppercase rounded-lg bg-[#a1d2ce] cursor-pointer box-shadow: 0 3px 8px rgba(47, 79, 79, 0.07)  hover:-translate-y-[3px] transition-transform duration-200"
        >
          Generate Note
        </button>
      </div>

      {loadingAI && (
        <p className="mt-4 text-amber-200">Generating note... Please wait</p>
      )}

      {aiGenerated && (
        <div className="mt-6 flex flex-col items-center ">
          <h3 className="text-xl font-semibold">Generated Note:</h3>
          <textarea
            value={aiGenerated}
            readOnly
            className=" mt-2 p-3 w-[650px] resize-none border-b-fuchsia-500 rounded-xl h-[450px] text-l bg-neutral-800 text-white shadow-[inset_0_30px_60px_-12px_rgba(50,50,93,0.25),inset_0_18px_36px_-18px_rgba(0,0,0,0.3)] overflow-y-scroll scrollbar-hide-hover"
          ></textarea>

          <button
            onClick={handleSaveNote}
            className="bg-green-500 min-w-[600px] cursor-pointer hover:bg-green-800 text-white px-4 py-2 rounded mt-3"
          >
            Save to Notes
          </button>
        </div>
      )}
    </div>
  );
};

export default Generate;
