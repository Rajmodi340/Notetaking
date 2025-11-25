import { useState, useEffect } from "react";

import Backend_Url from "../api/url";
import { createContext } from "react";
export const NoteContext = createContext();
export const NoteContextProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const getNotes = async () => {
   setLoading(true);
   try{
const response=await Backend_Url.get("/get-note")
setNotes(response.data);
   }
   catch(error){
    console.log("Error fetching notes:", error);
   }
   finally{
    setLoading(false);
   }
  };
useEffect(()=>{
    getNotes()
},[])
  const createNote = async (note) => {
   const response =await Backend_Url.post("/create-node",note)
   setNotes([response.data,...notes])
  };

  const updatenote = async (id,updateNote) => {
   const res=await Backend_Url.put(`/update-note/${id}`,updateNote)
   setNotes(notes.map((note)=>(note._id===id?res.data:note)))
  };

  const deletenote = async (id) => {
   await Backend_Url.delete(`/delete-note/${id}`)
   setNotes(notes.filter((note)=>note._id!==id))
  };

  useEffect(() => {
    getNotes();
  }, []);

  return (
    <NoteContext.Provider value={{ notes, getNotes, createNote, updatenote, deletenote,loading }}>
      {children}
    </NoteContext.Provider>
  );
};