import React from "react";

const Notes = ({ allContents }) => {
  return (
    <>
      {allContents.map(function (elm, idx) {

        return (
          <div
            key={idx}
            className="h-80 w-60 lg:h-80 lg:w-60 bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] overflow-hidden mx-5 mt-10 p-7 relative cursor-pointer"
          >
            <h1 className="font-bold text-2xl text-blue-800">
              Notes..
            </h1>

            <p className="align-middle h-55 overflow-hidden text-blue-900">
              {elm}
            </p>
          </div>
        );
      })}
    </>
  );
};

export default Notes;