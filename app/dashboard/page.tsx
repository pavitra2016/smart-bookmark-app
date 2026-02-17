"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabaseClient"

export default function Dashboard() {

  const [title, setTitle] = useState("")
  const [url, setUrl] = useState("")
  const [bookmarks, setBookmarks] = useState<any[]>([])

  useEffect(() => {
    fetchBookmarks()

    const channel = supabase
      .channel("bookmarks-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "bookmarks" },
        () => {
          fetchBookmarks()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  async function fetchBookmarks() {
    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .order("created_at", { ascending: false })

    setBookmarks(data || [])
  }

  async function addBookmark() {
    if (!title || !url) {
      alert("Please enter both title and URL")
      return
    }

    const { data: userData } = await supabase.auth.getUser()

    await supabase.from("bookmarks").insert({
      title,
      url,
      user_id: userData.user?.id
    })

    setTitle("")
    setUrl("")
  }

  async function deleteBookmark(id: string) {
    await supabase.from("bookmarks").delete().eq("id", id)
  }

  async function logout() {
    await supabase.auth.signOut()
    window.location.href = "/"
  }

  return (
    <div className="min-h-screen bg-red-500 flex justify-center pt-10">

      <div className="bg-white w-full max-w-md p-4 rounded-lg shadow-md">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">My Bookmarks</h1>

          <button
            onClick={logout}
           className="bg-green-600 text-white px-3 py-1 rounded text-sm"

          >
            Logout
          </button>
        </div>

        {/* Inputs */}
        <div className="flex gap-2 mb-4">
          <input
            className="border p-2 w-1/2"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
           className="border p-2 text-sm w-1/2 rounded"
            placeholder="URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />

          <button
            onClick={addBookmark}
            className="bg-green-600 text-white px-4"
          >
            Add
          </button>
        </div>

        {/* Empty State */}
        {bookmarks.length === 0 && (
          <p className="text-gray-500 text-center">
            No bookmarks yet. Add your first one!
          </p>
        )}

        {/* List */}
        {bookmarks.map((b) => (
          <div
            key={b.id}
            className="flex justify-between border p-2 mb-2"
          >
            <a
              href={b.url}
              target="_blank"
              className="text-blue-600 underline"
            >
              {b.title}
            </a>

            <button
              onClick={() => deleteBookmark(b.id)}
              className="text-red-600"
            >
              Delete
            </button>
          </div>
        ))}

      </div>

    </div>
  )
}
