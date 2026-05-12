import { useState } from "react";

export const Search = ({ mode, setMode, setQuery }) => {

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  const changeMode = () => {
    setMode(prev => !prev);
  };

  return (
    <div className="">
      <form className="book-form ">
        <input className="" type="text" placeholder={mode ? "Etsi kirjaa nimen mukaan Kirjahuoneesta" : "Etsi kirjaa kirjailijan mukaan Kirjahuoneesta"} onChange={handleChange} />

        <button type="button" onClick={changeMode}>Vaihda</button>
      </form>
    </div>
  );
};