"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProtectedRoute from "../../components/ProtectedRoute";
import { useAuth } from "../../context/AuthContext";

interface User {
  _id: string;
  name: string;
  email: string;
}

export default function UsersPage() {
  const { token, logout } = useAuth();
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = async () => {
  	if (!token) return;
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    if (token) fetchUsers();
  }, [token]);

  return (
    <ProtectedRoute>
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">👥 Users</h1>
          <button
            onClick={logout}
            className="text-red-600 underline"
          >
            Logout
          </button>
        </div>

        <Link href="/users/create" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          ➕ Create User
        </Link>

        <ul className="mt-6 space-y-3">
          {users.map((user) => (
            <li key={user._id} className="border p-4 rounded-md bg-gray-50">
              <p className="font-semibold">{user.name}</p>
              <p className="text-gray-500">{user.email}</p>
            </li>
          ))}
        </ul>
      </div>
    </ProtectedRoute>
  );
}