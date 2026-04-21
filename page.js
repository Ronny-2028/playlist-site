import React, { useState } from "react";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [venues, setVenues] = useState([
    {
      name: "Joe's Bar",
      city: "Detroit, MI",
      playlist: "https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M",
    },
    {
      name: "Downtown Club",
      city: "Detroit, MI",
      playlist: "https://open.spotify.com/embed/playlist/37i9dQZF1DX0XUsuxWHRQ",
    },
    {
      name: "Chill Cafe",
      city: "Ann Arbor, MI",
      playlist: "https://open.spotify.com/embed/playlist/37i9dQZF1DX4WYpdgoIcn6",
    },
  ]);

  const [form, setForm] = useState({ name: "", city: "", playlist: "" });

  const filteredVenues = venues.filter((v) =>
    (v.name + v.city).toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.city || !form.playlist) return;

    let embedUrl = form.playlist;

    // Fix Spotify link formats
    if (embedUrl.includes("spotify.com/playlist")) {
      const idMatch = embedUrl.match(/playlist\/([a-zA-Z0-9]+)/);
      if (idMatch) {
        embedUrl = `https://open.spotify.com/embed/playlist/${idMatch[1]}`;
      }
    }

    setVenues([
      ...venues,
      {
        name: form.name,
        city: form.city,
        playlist: embedUrl,
      },
    ]);

    setForm({ name: "", city: "", playlist: "" });
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* Header */}
      <header className="bg-black text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">VibeVenue</h1>
        <input
          type="text"
          placeholder="Search bars, restaurants, clubs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 rounded text-black w-1/2"
        />
      </header>

      {/* Hero Section */}
      <section className="p-10 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Find the Sound of Your Favorite Spots
        </h2>
        <p className="text-lg text-gray-600">
          Discover playlists from bars, restaurants, and clubs near you.
        </p>
      </section>

      {/* Submission Form */}
      <section className="p-6 max-w-xl mx-auto">
        <h3 className="text-2xl font-semibold mb-4">Submit a Playlist</h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Venue Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            placeholder="City"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            placeholder="Spotify Playlist Link"
            value={form.playlist}
            onChange={(e) => setForm({ ...form, playlist: e.target.value })}
            className="w-full p-2 border rounded"
          />
          <button className="bg-black text-white px-4 py-2 rounded w-full">
            Submit
          </button>
        </form>
      </section>

      {/* Venue Results */}
      <section className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredVenues.map((venue, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow p-4 hover:shadow-xl transition"
          >
            <h3 className="text-xl font-semibold mb-2">{venue.name}</h3>
            <p className="text-gray-500 mb-4">{venue.city}</p>

            <iframe
              src={venue.playlist}
              width="100%"
              height="80"
              allow="encrypted-media"
            ></iframe>
          </div>
        ))}
      </section>

      {/* AdSense Section */}
      <section className="p-6">
        <div className="bg-gray-300 h-24 flex items-center justify-center rounded">
          Replace this with Google AdSense code
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center p-4 mt-10">
        © 2026 VibeVenue
      </footer>
    </div>
  );
}
