import { useState, useEffect } from "react";

const TITLES = ["Designer", "Engineer", "Marketer", "Developer", "Analyst", "Manager"];
const nationEmoji = (n) =>
  ({ US: "🇺🇸", GB: "🇬🇧", CA: "🇨🇦", AU: "🇦🇺", DE: "🇩🇪", FR: "🇫🇷" }[n] ?? "🌍");

function SkeletonCard() {
  return (
    <div className="bg-[#16161a] border border-[#1f1f26] rounded-2xl p-6 flex flex-col gap-4 animate-pulse">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-[#1f1f26]" />
        <div className="flex flex-col gap-2">
          <div className="w-28 h-3 rounded bg-[#1f1f26]" />
          <div className="w-20 h-2.5 rounded bg-[#1f1f26]" />
        </div>
      </div>
      <div className="h-px bg-[#1f1f26]" />
      <div className="w-full h-3 rounded bg-[#1f1f26]" />
      <div className="flex justify-between">
        <div className="w-16 h-6 rounded-full bg-[#1f1f26]" />
        <div className="w-16 h-7 rounded-lg bg-[#1f1f26]" />
      </div>
    </div>
  );
}

function UserCard({ person, index }) {
  return (
    <div
      className="bg-[#16161a] border border-[#1f1f26] rounded-2xl p-6 flex flex-col gap-4 hover:-translate-y-1 hover:border-[#2a2a35] hover:shadow-2xl transition-all duration-300"
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          <img
            src={person.picture.medium}
            alt={person.name.first}
            className="w-14 h-14 rounded-full object-cover border-2 border-[#1f1f26]"
          />
          <span className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-green-400 border-2 border-[#16161a] rounded-full" />
        </div>
        <div className="min-w-0">
          <p className="font-bold text-[#f5f0e8] truncate" style={{ fontFamily: "'Playfair Display', serif" }}>
            {person.name.first} {person.name.last}
          </p>
          <p className="text-xs text-[#555] mt-0.5">
            {nationEmoji(person.nat)} {person.location.city}, {person.location.country}
          </p>
        </div>
      </div>

      <div className="h-px bg-[#1f1f26]" />

      <div className="flex items-center gap-2 text-[#888] text-xs overflow-hidden">
        <svg className="shrink-0 text-[#c8a96e]" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m2 7 10 7 10-7" />
        </svg>
        <span className="truncate">{person.email}</span>
      </div>

      <div className="flex items-center justify-between mt-1">
        <span className="text-[10px] font-medium tracking-widest uppercase text-[#c8a96e] bg-[#c8a96e14] border border-[#c8a96e22] px-3 py-1 rounded-full">
          {TITLES[index % TITLES.length]}
        </span>
        <button className="text-xs font-medium text-[#f5f0e8] border border-[#2a2a35] rounded-lg px-4 py-1.5 hover:bg-[#1f1f26] transition-colors cursor-pointer">
          View
        </button>
      </div>
    </div>
  );
}

export default function Users() {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=10")
      .then((r) => r.json())
      .then((data) => { setPeople(data.results); setLoading(false); })
      .catch(() => { setError("Failed to load users."); setLoading(false); });
  }, []);

  return (
    <div className="min-h-screen bg-[#0d0d0f] text-white px-6 py-14">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#c8a96e] mb-2">Directory</p>
          <h1 className="text-5xl font-bold text-[#f5f0e8]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our <em className="text-[#c8a96e]">Users</em>
          </h1>
          <p className="text-sm text-[#555] font-light mt-2">10 people from around the world</p>
          <div className="w-12 h-0.5 mt-5" style={{ background: "linear-gradient(90deg, #c8a96e, transparent)" }} />
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading && Array.from({ length: 10 }).map((_, i) => <SkeletonCard key={i} />)}
          {error && <p className="col-span-full text-center text-red-400 py-12">{error}</p>}
          {people.map((person, i) => (
            <UserCard key={person.login.uuid} person={person} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}