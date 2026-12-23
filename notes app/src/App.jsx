import { useState, useEffect } from "react";
import "./App.css";

const App = () => {

  const [heading, setHeading] = useState("");
  const [details, setDetails] = useState("");

  // 🟢 NEW: Load notes from localStorage
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  // 🟢 NEW: Save notes in localStorage
  useEffect(() => {
    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    );
  }, [notes]);

  const formHandling = (e) => {
    e.preventDefault();

    if (heading.trim() === "" || details.trim() === "") {
      alert("Please enter heading and details");
      return;
    }

    const newNote = {
      id: Date.now(),
      heading: heading,
      details: details
    };

    setNotes([...notes, newNote]);

    setHeading("");
    setDetails("");
  };

  const deleteNote = (id) => {
    const updatedNotes = notes.filter(
      (note) => note.id !== id
    );

    setNotes(updatedNotes);
  };

  return (
    <div className="note-app">

      <div className="form">
        <h1>Add Notes</h1>

        <form onSubmit={formHandling} className="note">

          <input
            className="inp1"
            type="text"
            placeholder="Enter Notes Heading"
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
          />

          <textarea
            className="inp2"
            placeholder="Write Details here"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          ></textarea>

          <button type="submit">Add Note</button>

        </form>
      </div>

      <div className="recent-notes">

        <h1>Recent Notes</h1>

        <div className="card-container">

          {notes.map((note) => (
            <div className="card" key={note.id}>

              <div className="spiral"></div>

              <h2>{note.heading}</h2>

              <p>{note.details}</p>

              <button
                className="delete-btn"
                onClick={() => deleteNote(note.id)}
              >
                Delete
              </button>

            </div>
          ))}

        </div>
      </div>

    </div>
  );
};

export default App;