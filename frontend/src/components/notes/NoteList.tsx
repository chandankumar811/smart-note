import NoteCard from "./NoteCard";

export default function NoteList({ notes, onView }: any) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {notes.map((note: any) => (
        <NoteCard key={note.id} note={note} onClick={onView} />
      ))}
    </div>
  );
}
