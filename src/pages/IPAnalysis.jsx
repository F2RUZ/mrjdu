import React, { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "../components/ui/pagination";
import { FaGlobe, FaSearch, FaShieldAlt, FaBan, FaEye } from "react-icons/fa";

// 500 ta random IP ma'lumotlari
const ipData = Array.from({ length: 500 }, (_, i) => {
  const randomIP = () =>
    Array.from({ length: 4 }, () => Math.floor(Math.random() * 255) + 1).join(
      "."
    );
  const countries = [
    "USA",
    "Germany",
    "Uzbekistan",
    "India",
    "Russia",
    "China",
    "UK",
    "France",
    "Japan",
    "Canada",
  ];
  const statuses = ["Active", "Blocked", "Suspicious"];
  return {
    id: i + 1,
    ip: randomIP(),
    country: countries[Math.floor(Math.random() * countries.length)],
    requests: Math.floor(Math.random() * 1000) + 1,
    status: statuses[Math.floor(Math.random() * statuses.length)],
  };
});

const ITEMS_PER_PAGE = 7;

const IPAnalysis = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const filteredData = ipData.filter((item) =>
    item.ip.toLowerCase().includes(search.toLowerCase())
  );

  const paginatedData = filteredData.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  // Statistikalar
  const totalIPs = filteredData.length;
  const activeCount = filteredData.filter((d) => d.status === "Active").length;
  const blockedCount = filteredData.filter(
    (d) => d.status === "Blocked"
  ).length;
  const suspiciousCount = filteredData.filter(
    (d) => d.status === "Suspicious"
  ).length;

  return (
    <div className="p-6 text-white">
      {/* Page Title */}
      <div className="flex items-center gap-3 mb-6">
        <FaGlobe className="text-2xl text-blue-400" />
        <h1 className="text-2xl font-semibold">IP Analysis Dashboard</h1>
      </div>

      {/* Statistik Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="bg-green-700 text-white">
          <CardContent className="p-4">
            <p className="text-sm">Active</p>
            <p className="text-2xl font-bold">{activeCount}</p>
          </CardContent>
        </Card>
        <Card className="bg-red-700 text-white">
          <CardContent className="p-4">
            <p className="text-sm">Blocked</p>
            <p className="text-2xl font-bold">{blockedCount}</p>
          </CardContent>
        </Card>
        <Card className="bg-yellow-600 text-white">
          <CardContent className="p-4">
            <p className="text-sm">Suspicious</p>
            <p className="text-2xl font-bold">{suspiciousCount}</p>
          </CardContent>
        </Card>
        <Card className="bg-blue-700 text-white">
          <CardContent className="p-4">
            <p className="text-sm">Total IPs</p>
            <p className="text-2xl font-bold">{totalIPs}</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search IP Address..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full p-3 pl-10 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none"
          />
          <FaSearch className="absolute top-3 left-3 text-gray-400" />
        </div>
      </div>

      {/* IP List */}
      <div className="grid gap-4">
        {paginatedData.map((item) => (
          <Card key={item.id} className="bg-slate-800 text-white">
            <CardContent className="p-4 flex justify-between items-center">
              <div>
                <p className="text-lg font-bold">{item.ip}</p>
                <p className="text-sm text-gray-400">{item.country}</p>
              </div>
              <div className="text-right">
                <p className="text-sm">Requests: {item.requests}</p>
                <p
                  className={`text-sm font-semibold ${
                    item.status === "Blocked"
                      ? "text-red-500"
                      : item.status === "Suspicious"
                      ? "text-yellow-400"
                      : "text-green-400"
                  }`}
                >
                  {item.status}
                </p>
              </div>
              <div className="flex items-center gap-3 ml-4">
                <FaEye className="text-blue-400 cursor-pointer" title="View" />
                <FaShieldAlt
                  className="text-green-400 cursor-pointer"
                  title="Trust"
                />
                <FaBan className="text-red-400 cursor-pointer" title="Block" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <Pagination className="mt-6">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              className="cursor-pointer"
            />
          </PaginationItem>
          <PaginationItem>
            <span className="text-white px-4">
              Page {page} of {Math.ceil(filteredData.length / ITEMS_PER_PAGE)}
            </span>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              onClick={() =>
                setPage((prev) =>
                  Math.min(
                    prev + 1,
                    Math.ceil(filteredData.length / ITEMS_PER_PAGE)
                  )
                )
              }
              className="cursor-pointer"
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};

export default IPAnalysis;
