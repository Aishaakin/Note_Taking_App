
import Input from "./components/ui/Input";
import Button from "./components/ui/Button";
import NoteCard from "./components/Note-card";
import { useState } from "react";
// Create a state > to store all notes text
// render all note from our state
// Have options of Delete, Duplicate, Edit for note

function App() {
  const getLocalStorage = localStorage.getItem("notes");  
  const [notes, setNotes] = useState(
    getLocalStorage ? JSON.parse(getLocalStorage) : []
);
  const [userInput, setUserInput] = useState("");
  const [isEditting, setIsEditting] = useState(false);
  const [currentNote, setCurrentNote] = useState({});

  const quicknote = notes.filter((note) => note.status === "Quick Note");
  const longnote = notes.filter((note) => note.status === "Long Note");
console.log(quicknote);
  function handleChangeNote(event) {
    const currentValue = event.target.value;
    setUserInput(currentValue);
}

  function handleSaveNote() {
    if (userInput.length > 0) {
      const noteObject = {
      status: "Quick Note",
      id: notes.length + 1,
      note: userInput,
    };
    const notesToSave = [...notes, noteObject];
    setNotes(notesToSave);
    localStorage.setItem("notes", JSON.stringify(notesToSave));
    setUserInput("");
  }
}
console.log(notes);
  function handleEdit(id) {
    setIsEditting(true);
    const noteToBeUpdated = notes.find((each) => each.id === id);
    setCurrentNote(noteToBeUpdated);
    setUserInput(noteToBeUpdated.note);
}

  function handleEditNote() {  
    setIsEditting(false);
    const currentIndexOfNote = notes.findIndex(
      (each) => each.id === currentNote.id
    );

    const copyNotes = [...notes];
    copyNotes[currentIndexOfNote].note = userInput;

    setNotes(copyNotes);
    localStorage.setItem("notes", JSON.stringify(copyNotes));
    setUserInput("");
  }

  function handleDeleteNote(id) {
  const updatedNotes = notes.filter((note) => note.id !== id);
  localStorage.setItem("notes", JSON.stringify(updatedNotes));
  setNotes(updatedNotes);
}

  function handleDuplicate(note) {
    const updatedNotes = [...notes, { ...note, id: notes.length + 1 }];
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
    setNotes(updatedNotes);
  }

 function handleMove(note, status) {
    const currentIndexOfNote = notes.findIndex((each) => each.id === note.id);
    const copyNotes = [...notes];
    copyNotes[currentIndexOfNote] = { ...note, status };
    localStorage.setItem("notes", JSON.stringify(copyNotes));
    setNotes(copyNotes);
  }

return (
  <div style={{ overflowX: "hidden" }}>
   <div
    style={{
    display: "flex",
    background: "#e0b0ff ",
    padding: "20px",
    borderRadius: "10px",
    width: "100%",
    gap: "20px",
    justifyContent: "center",
   }}>

  <Input 
   value={userInput}
   onChange={(event) => handleChangeNote(event)}
/>
  <Button handleOnclick={isEditting ? handleEditNote : handleSaveNote} />
   </div>

   <div style={{
    display: "grid",
    gridTemplateColumns: " 4fr 4fr",
    gap: "10px",
   }}
   >

 {/* Quick Note Column */}
   <div>
    <h2
    style={{
      color: "#8a2be2",
    }}
    >Quick Notes</h2>
    {quicknote.length > 0 && (
      <>
      {quicknote.map((note, index) => (
      <NoteCard
                  key={note.note + index}
                  header="Quick Note"
                  totalNote={quicknote.length}
                  note={note.note}
                  handleEdit={() => handleEdit(note.id)}
                  handleDelete={() => handleDeleteNote(note.id)}
                  handleDuplicate={() => handleDuplicate(note)}
                  handleMove={() => handleMove(note, "Long Note")}
                  hasmove
                  />
    ))}
    </>
    )}
     <h4
     style={{
      color: "#8a2be2",
    }}
     >Total Quick Notes: {quicknote.length}</h4>  
  </div>

{/* Long Notes Column */}
<div>
  <h2
  style={{
      color: "#8a2be2",
    }}
  >Long Notes</h2>
  {longnote.length > 0 && (
            <>
      {longnote.map((note, index) => (
                <NoteCard
                  key={note.note + index}
                  header="Long Note"
                  totalNote={longnote.length}
                  note={note.note}
                  handleEdit={() => handleEdit(note.id)}
                  handleDelete={() => handleDeleteNote(note.id)}
                  handleDuplicate={() => handleDuplicate(note)}
                />
              ))}
            </>
  )}
      <h4
      style={{
      color: "#8a2be2",
    }}
      >Total Long Notes: {longnote.length}</h4>
        </div>
      </div>
<div>
   <h4
   style={{
      color: "#8a2be2",
    }}
   >Total Notes: {quicknote.length + longnote.length}</h4>  
</div>
    </div>
  );
}

export default App;