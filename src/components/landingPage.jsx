import React, { useState } from "react";
import NavBar from "./NavBar";
import NoteForm from "./NoteForm";
import Notes from "./Notes";

const LandingPage = () => {
  const [allContents, setAllContents] = useState([])
  return (
    <>
    <div className="p-3 bg-gray-900 min-h-screen w-full flex justify-start flex-col gap-7">
      <NavBar />
      <NoteForm 
      allContents={allContents}
      setAllContents={setAllContents}
      />
      <div id="note" className="flex flex-wrap mx-10">
        <Notes allContents={allContents}/>
      </div>
    </div>
    </>
  );
};

export default LandingPage;