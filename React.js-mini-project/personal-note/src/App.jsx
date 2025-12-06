import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
const STORAGE_KEY = "diaryNotes_v1";

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function markdownLite(text) {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br/>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/^### (.*$)/gim, "<h5>$1</h5>")
    .replace(/^## (.*$)/gim, "<h4>$1</h4>")
    .replace(/^# (.*$)/gim, "<h3>$1</h3>");
}

export default function App() {
  const [notes, setNotes] = useState([]);
  const [query, setQuery] = useState("");
  const [tagFilter, setTagFilter] = useState("");
  const [selectedNote, setSelectedNote] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [sortBy, setSortBy] = useState("recent");

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setNotes(JSON.parse(raw));
    else {
      const seed = [
        {
          id: uid(),
          title: "Welcome to your diary",
          content:
            "# Hello! \nThis is your personal diary. Use **bold** or headings (#, ##).",
          tags: ["welcome"],
          createdAt: Date.now(),
          updatedAt: Date.now(),
          favorite: true,
        },
      ];
      setNotes(seed);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const resetForm = () => {
    setTitle("");
    setContent("");
    setTagsInput("");
    setSelectedNote(null);
  };

  const handleAddOrUpdate = (e) => {
    e.preventDefault();
    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    if (selectedNote) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === selectedNote.id
            ? {
                ...n,
                title: title || "Untitled",
                content,
                tags,
                updatedAt: Date.now(),
              }
            : n
        )
      );
    } else {
      const newNote = {
        id: uid(),
        title: title || "Untitled",
        content,
        tags,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        favorite: false,
      };
      setNotes((prev) => [newNote, ...prev]);
    }
    resetForm();
  };

  const handleEdit = (note) => {
    setSelectedNote(note);
    setTitle(note.title);
    setContent(note.content);
    setTagsInput(note.tags.join(", "));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this note?")) return;
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const toggleFavorite = (id) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, favorite: !n.favorite } : n
      )
    );
  };

  const filtered = () => {
    let list = notes.slice();
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((n) =>
        (n.title + n.content + n.tags.join(" ")).toLowerCase().includes(q)
      );
    }
    if (tagFilter) list = list.filter((n) => n.tags.includes(tagFilter));
    if (sortBy === "recent") list.sort((a, b) => b.updatedAt - a.updatedAt);
    if (sortBy === "oldest") list.sort((a, b) => a.updatedAt - b.updatedAt);
    if (sortBy === "favorites")
      list.sort((a, b) => (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0));
    return list;
  };

  const allTags = Array.from(new Set(notes.flatMap((n) => n.tags)));

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">✨ Personal Diary</h2>
        <button className="btn btn-outline-secondary" onClick={resetForm}>
          New Note
        </button>
      </div>

      <div className="row">
        <div className="col-lg-4 mb-4">
          <div className="card shadow-sm sticky-top" style={{ top: "20px" }}>
            <div className="card-body">
              <h5 className="card-title">Write a Note</h5>
              <form onSubmit={handleAddOrUpdate}>
                <input
                  className="form-control form-control-lg mb-2"
                  placeholder="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <textarea
                  className="form-control mb-2"
                  rows="5"
                  placeholder="Write something..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                ></textarea>
                <input
                  className="form-control mb-3"
                  placeholder="Tags (comma separated)"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                />
                <button className="btn btn-success w-100" type="submit">
                  {selectedNote ? "Update Note" : "Add Note"}
                </button>
              </form>

              <hr />
              <h6 className="text-muted small">Preview</h6>
              <div
                className="preview p-2 border rounded"
                style={{
                  minHeight: "80px",
                  background: "#fbfbfd",
                }}
                dangerouslySetInnerHTML={{
                  __html: markdownLite(content || "Nothing yet..."),
                }}
              />
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <input
              className="form-control w-50"
              placeholder="Search notes"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              className="form-select w-auto"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="recent">Recent</option>
              <option value="oldest">Oldest</option>
              <option value="favorites">Favorites</option>
            </select>
          </div>

          <div className="d-flex flex-wrap gap-2 mb-3">
            <button
              className={`btn btn-sm ${
                tagFilter === "" ? "btn-primary" : "btn-outline-primary"
              }`}
              onClick={() => setTagFilter("")}
            >
              All
            </button>
            {allTags.map((t) => (
              <button
                key={t}
                className={`btn btn-sm ${
                  tagFilter === t ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setTagFilter(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="row g-3">
            {filtered().length === 0 && (
              <div className="col-12">
                <div className="alert alert-info">No notes yet — create one!</div>
              </div>
            )}

            {filtered().map((note) => (
              <div className="col-md-6" key={note.id}>
                <div className="card h-100 shadow-sm">
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div>
                        <h5 className="card-title mb-1">{note.title}</h5>
                        <div className="small text-muted">
                          {new Date(note.updatedAt).toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <button
                          className="btn btn-sm btn-light me-1"
                          onClick={() => toggleFavorite(note.id)}
                        >
                          {note.favorite ? (
                            <i className="fa-solid fa-star text-warning"></i>
                          ) : (
                            <i className="fa-regular fa-star"></i>
                          )}
                        </button>
                        <button
                          className="btn btn-sm btn-outline-secondary me-1"
                          onClick={() => handleEdit(note)}
                        >
                          <i className="fa-solid fa-pen"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(note.id)}
                        >
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    </div>

                    <div
                      className="mb-2"
                      dangerouslySetInnerHTML={{
                        __html: markdownLite(note.content),
                      }}
                    ></div>

                    <div className="mt-auto d-flex justify-content-between align-items-center small">
                      <div>
                        {note.tags.map((t) => (
                          <span
                            key={t}
                            className="badge bg-secondary me-1"
                            style={{ cursor: "pointer" }}
                            onClick={() => setTagFilter(t)}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="text-muted">
                        {note.createdAt !== note.updatedAt
                          ? "Edited"
                          : "Created"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="mt-4 text-center small text-muted">
        Personal Diary • Stored locally in your browser
      </footer>
    </div>
  );
}
