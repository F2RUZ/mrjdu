import React, { useState } from "react";
import { faker } from "@faker-js/faker";
import { FaTrash, FaEdit } from "react-icons/fa";

const generateArticles = (count = 100) =>
  Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    title: faker.lorem.sentence(5),
    author: faker.name.fullName(),
    date: faker.date.past().toLocaleDateString(),
    content: faker.lorem.paragraphs(2),
    image: faker.image.urlPicsumPhotos({ width: 600, height: 400 }),
  }));

export default function Article() {
  const [articles, setArticles] = useState(generateArticles());
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 13;

  const [newArticle, setNewArticle] = useState({
    title: "",
    author: "",
    content: "",
    image: "",
  });

  const handleDelete = (id) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  const handleEdit = (id) => {
    console.log("Edit Article ID:", id);
  };

  const handleAddArticle = () => {
    if (!newArticle.title || !newArticle.author) return;

    const newItem = {
      id: Date.now(),
      title: newArticle.title,
      author: newArticle.author,
      date: new Date().toLocaleDateString(),
      content: newArticle.content || faker.lorem.paragraph(),
      image:
        newArticle.image ||
        faker.image.urlPicsumPhotos({ width: 600, height: 400 }),
    };

    setArticles((prev) => [newItem, ...prev]);
    setNewArticle({ title: "", author: "", content: "", image: "" });
  };

  const totalPages = Math.ceil(articles.length / articlesPerPage);
  const indexOfLast = currentPage * articlesPerPage;
  const indexOfFirst = indexOfLast - articlesPerPage;
  const currentArticles = articles.slice(indexOfFirst, indexOfLast);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Articles Management</h1>
      </header>

      {/* Add New Article */}
      <div className="mb-6 bg-gray-800 p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Add New Article</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Title"
            value={newArticle.title}
            onChange={(e) =>
              setNewArticle({ ...newArticle, title: e.target.value })
            }
            className="p-2 rounded bg-gray-700 text-white"
          />
          <input
            type="text"
            placeholder="Author"
            value={newArticle.author}
            onChange={(e) =>
              setNewArticle({ ...newArticle, author: e.target.value })
            }
            className="p-2 rounded bg-gray-700 text-white"
          />
          <input
            type="text"
            placeholder="Image URL (optional)"
            value={newArticle.image}
            onChange={(e) =>
              setNewArticle({ ...newArticle, image: e.target.value })
            }
            className="p-2 rounded bg-gray-700 text-white"
          />
          <textarea
            placeholder="Content (optional)"
            value={newArticle.content}
            onChange={(e) =>
              setNewArticle({ ...newArticle, content: e.target.value })
            }
            className="p-2 rounded bg-gray-700 text-white md:col-span-2"
          ></textarea>
        </div>
        <button
          onClick={handleAddArticle}
          className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded"
        >
          Add Article
        </button>
      </div>

      {/* Article Table */}
      <div className="overflow-x-auto rounded-lg shadow-lg mb-6">
        <table className="min-w-full bg-gray-800 text-white border border-gray-700">
          <thead>
            <tr className="bg-gray-700">
              <th className="py-2 px-4 border-b border-gray-600">Image</th>
              <th className="py-2 px-4 border-b border-gray-600">Title</th>
              <th className="py-2 px-4 border-b border-gray-600">Author</th>
              <th className="py-2 px-4 border-b border-gray-600">Date</th>
              <th className="py-2 px-4 border-b border-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentArticles.map((article) => (
              <tr
                key={article.id}
                className="hover:bg-gray-700 transition-colors duration-200"
              >
                <td className="py-2 px-4 border-b border-gray-700 text-center">
                  <img
                    src={article.image}
                    alt="Thumbnail"
                    className="w-16 h-10 object-cover rounded mx-auto"
                  />
                </td>
                <td className="py-2 px-4 border-b border-gray-700">
                  {article.title}
                </td>
                <td className="py-2 px-4 border-b border-gray-700">
                  {article.author}
                </td>
                <td className="py-2 px-4 border-b border-gray-700">
                  {article.date}
                </td>
                <td className="py-2 px-4 border-b border-gray-700 text-center">
                  <div className="flex justify-center gap-4">
                    <button
                      onClick={() => handleEdit(article.id)}
                      className="hover:text-yellow-400 text-lg"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(article.id)}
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

      {/* Pagination */}
      <div className="flex justify-center items-center space-x-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
          <button
            key={number}
            onClick={() => paginate(number)}
            className={`px-3 py-1 rounded ${
              currentPage === number
                ? "bg-blue-600 text-white"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {number}
          </button>
        ))}
      </div>
    </div>
  );
}
