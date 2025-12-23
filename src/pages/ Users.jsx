import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { faker } from "@faker-js/faker";

// Foydalanuvchilarni generatsiya qilish
const generateUsers = (count = 40) =>
  Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: faker.name.fullName(),
    email: faker.internet.email(),
    role: faker.helpers.arrayElement(["Admin", "User", "Superadmin"]),
    avatar: `https://i.pravatar.cc/150?img=${
      Math.floor(Math.random() * 70) + 1
    }`,
  }));

export default function Users() {
  const [users, setUsers] = useState(generateUsers());
  const [modal, setModal] = useState({
    isOpen: false,
    type: "add",
    data: null,
  });
  const [form, setForm] = useState({ name: "", email: "", role: "User" });

  // === Pagination ===
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 13;

  const totalPages = Math.ceil(users.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const paginatedUsers = users.slice(indexOfFirstUser, indexOfLastUser);

  // Sahifa o'zgartirganda modallar yopilsin
  useEffect(() => {
    if (modal.data) setForm(modal.data);
    else setForm({ name: "", email: "", role: "User" });
  }, [modal]);

  const openAdd = () => setModal({ isOpen: true, type: "add", data: null });
  const openEdit = (u) => setModal({ isOpen: true, type: "edit", data: u });
  const closeModal = () => setModal({ isOpen: false, type: "", data: null });

  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    // Deletiondan keyin currentPage ni tekshirish
    setCurrentPage((prev) =>
      Math.ceil((users.length - 1) / usersPerPage) < prev ? prev - 1 : prev
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updated = {
      ...form,
      id: modal.type === "add" ? Date.now() : form.id,
    };
    if (modal.type === "add") {
      updated.avatar = `https://i.pravatar.cc/150?img=${
        Math.floor(Math.random() * 70) + 1
      }`;
      setUsers([...users, updated]);
    } else {
      setUsers((prev) => prev.map((u) => (u.id === form.id ? updated : u)));
    }
    closeModal();
  };

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      <main className="flex-1 p-6">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Users Management</h1>
          <button
            onClick={openAdd}
            className="bg-green-600 hover:bg-green-700 p-2 rounded flex items-center gap-2"
          >
            <FaPlus /> Add User
          </button>
        </header>

        <div className="overflow-x-auto rounded-lg shadow-lg">
          <table className="min-w-full bg-gray-800 text-white border border-gray-700">
            <thead>
              <tr className="bg-gray-700">
                <th className="py-2 px-4 border-b border-gray-600">Avatar</th>
                <th className="py-2 px-4 border-b border-gray-600">Name</th>
                <th className="py-2 px-4 border-b border-gray-600">Email</th>
                <th className="py-2 px-4 border-b border-gray-600">Role</th>
                <th className="py-2 px-4 border-b border-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.map((u) => (
                <tr
                  key={u.id}
                  className="hover:bg-gray-700 transition-colors duration-200"
                >
                  <td className="py-2 px-4 border-b border-gray-700 text-center">
                    <img
                      src={u.avatar}
                      alt={u.name}
                      className="w-10 h-10 rounded-full mx-auto"
                    />
                  </td>
                  <td className="py-2 px-4 border-b border-gray-700">
                    {u.name}
                  </td>
                  <td className="py-2 px-4 border-b border-gray-700">
                    {u.email}
                  </td>
                  <td className="py-2 px-4 border-b border-gray-700">
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded-full ${
                        u.role === "Admin"
                          ? "bg-blue-600"
                          : u.role === "Superadmin"
                          ? "bg-purple-600"
                          : "bg-gray-600"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="py-2 px-4 border-b border-gray-700 text-center">
                    <div className="flex justify-center gap-4">
                      <button
                        onClick={() => openEdit(u)}
                        className="hover:text-yellow-400 text-lg"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(u.id)}
                        className="hover:text-red-500 text-lg"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* === Pagination controls === */}
        <div className="flex justify-center mt-6 gap-2 flex-wrap">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-600 hover:bg-gray-500 rounded disabled:opacity-50"
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded ${
                currentPage === i + 1
                  ? "bg-blue-600"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-gray-600 hover:bg-gray-500 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>

        {modal.isOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <form
              onSubmit={handleSubmit}
              className="bg-gray-800 p-6 rounded-lg w-full max-w-md"
            >
              <h2 className="text-xl font-bold mb-4">
                {modal.type === "add" ? "Add New User" : "Edit User"}
              </h2>
              <label className="block mb-2">
                Name:
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full mt-1 p-2 bg-gray-700 rounded"
                />
              </label>
              <label className="block mb-2">
                Email:
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full mt-1 p-2 bg-gray-700 rounded"
                />
              </label>
              <label className="block mb-4">
                Role:
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full mt-1 p-2 bg-gray-700 rounded"
                >
                  {["Admin", "Superadmin", "User"].map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>

              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
