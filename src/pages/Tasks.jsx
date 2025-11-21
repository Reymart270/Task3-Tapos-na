import React, { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editDesc, setEditDesc] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(stored);
  }, []);

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title || "");
    setEditDate(task.date || "");
    setEditDesc(task.desc || task.details || "");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
    setEditDate("");
    setEditDesc("");
  };

  const saveEdit = (id) => {
    const updated = tasks.map((t) =>
      t.id === id ? { ...t, title: editTitle, date: editDate, details: editDesc } : t
    );
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
    cancelEdit();
  };

  const deleteTask = (id) => {
    const updated = tasks.filter((t) => t.id !== id);
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  // sort tasks by date (earliest first). If date missing or invalid, keep original order.
  const sortedTasks = [...tasks].sort((a, b) => {
    const da = a?.date ? new Date(a.date) : null;
    const db = b?.date ? new Date(b.date) : null;
    if (!da && !db) return 0;
    if (!da) return 1;
    if (!db) return -1;
    return da - db;
  });

  return (
    <div>
      <nav className="w-full bg-blue-500 h-17 shadow-sm hover-shadow-md transition-">
        <div className="h-12 flex items-start justify-start">
          <h1 className="text-white ml-4 text-lg  mt-2 font-bold px-4 pt-2">
            Task App
          </h1>
          <div className="h-12 flex items-start justify-start">
            <h1 className="text-white text-lg ml-290 hover:underline mt-2 font-bold px-4 pt-2">
              All Task
            </h1>
          </div>
        </div>
      </nav>
      <div className="flex items-center justify-center mt-5">
            <h1 className="text-3xl font-medium">Task List</h1>
          </div>

      <div className="w-full max-w-3xl mx-auto mt-12">
        <div className="bg-amber-500 p-8 rounded-xl shadow">
          {sortedTasks.length === 0 ? (
            <p className="text-gray-700 text-center py-8">No Tasks yet</p>
          ) : (
            <div className="w-full flex flex-col space-y-3">
              {/* Inline edit form shown when editingId is set */}
              {editingId !== null && (
                <div className="bg-white rounded p-4">
                  <input
                    className="w-full px-3 py-2 border rounded mb-3"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    placeholder="Title"
                  />
                  <input
                    className="w-full px-3 py-2 border rounded mb-3"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    type="date"
                    placeholder="Date"
                  />
                  <textarea
                    className="w-full px-3 py-2 border rounded mb-3"
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    placeholder="Description"
                  />
                  <div className="flex justify-end items-center gap-4">
                    <button
                      onClick={() => saveEdit(editingId)}
                      className="text-green-600 text-sm"
                    >
                      Save
                    </button>
                    <button onClick={cancelEdit} className="text-gray-600 text-sm">
                      Cancel
                    </button>
                  </div>
                </div>
              )}
              {sortedTasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-white rounded-lg px-4 py-3 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow"
                >
                  <Link
                    to={`/all-tasks/${task.id}`}
                    state={{ task }}
                    className="font-semibold text-sm text-blue-700 cursor-pointer hover:underline"
                  >
                    {task.title}
                  </Link>
                  <div className="flex items-center gap-4">
                    <div className="flex text-xs text-gray-500">
                      <span className="text-black font-bold px-2">Due Date:</span>
                      <span>{task.date}</span>
                    </div>
                    <button
                      onClick={() => startEdit(task)}
                      className="text-gray-600 hover:text-gray-800 text-lg cursor-pointer transition-colors"
                      title="Edit task"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-gray-600 hover:text-gray-800 text-lg cursor-pointer transition-colors"
                      title="Delete task"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-7 text-center">
        <Link
          to="/"
          className="bg-blue-500 text-white rounded-lg px-10 py-3 w-full text-center font-semibold hover:bg-blue-700"
        >
          Back to Home
        </Link>
      </div>

      <Outlet />
    </div>
  );
}

export default Tasks;
