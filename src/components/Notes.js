import { useState, useEffect } from "react";
import { db, auth } from "../firebaseConfig";
import { collection, addDoc, onSnapshot, query, where, orderBy, deleteDoc, doc } from "firebase/firestore";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  const user = auth.currentUser;

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "notes"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setNotes(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, [user]);

  const addNote = async () => {
    if (text.trim() === "") return;
    await addDoc(collection(db, "notes"), {
      content: text,
      createdAt: new Date(),
      userId: user.uid,
    });
    setText("");
  };

  const deleteNote = async (id) => {
    await deleteDoc(doc(db, "notes", id));
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Quick Notes</h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your note..."
        className="w-full border p-2 rounded"
      ></textarea>

      <button onClick={addNote} className="bg-blue-500 text-white px-4 py-2 mt-2 rounded">
        Add Note
      </button>

      <div className="mt-4 space-y-2">
        {notes.map(note => (
          <div key={note.id} className="border rounded p-2 flex justify-between items-center">
            <span>{note.content}</span>
            <button onClick={() => deleteNote(note.id)} className="text-red-500">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
