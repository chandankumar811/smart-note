export default function NoteCard({ note, onClick }: any) {
  return (
    <div
      onClick={() => onClick(note)}
      className="bg-white p-4 rounded-xl border cursor-pointer"
    >
      <h3 className="font-semibold">{note.title}</h3>
      <p className="text-sm text-gray-600 line-clamp-2">
        {note.content}
      </p>
    </div>
  );
}
