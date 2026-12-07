import { listNotes } from "./store.js";

const command = process.argv[2];

if (command === "list") {
  const notes = listNotes();
  console.log(notes.join("\n"));
}