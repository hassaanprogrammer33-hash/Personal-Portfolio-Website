
import React, { useState, useEffect } from 'react';
import { Star, GitFork, ExternalLink, FolderGit2 } from 'lucide-react';
import { UseGlobal } from './AppProvider';

// Local GitHub Icon Component
const GithubIcon = ({ className = "w-4 h-4" }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.78.5 12.3c0 5.22 3.3 9.65 7.88 11.22.58.11.79-.26.79-.57v-2.02c-3.2.72-3.88-1.4-3.88-1.4-.53-1.38-1.28-1.75-1.28-1.75-1.05-.74.08-.73.08-.73 1.16.08 1.77 1.23 1.77 1.23 1.03 1.82 2.7 1.3 3.36.99.1-.77.4-1.3.73-1.6-2.55-.3-5.23-1.32-5.23-5.87 0-1.3.45-2.36 1.18-3.2-.12-.3-.51-1.52.11-3.16 0 0 .97-.32 3.17 1.22a10.7 10.7 0 0 1 5.77 0c2.2-1.54 3.17-1.22 3.17-1.22.62 1.64.23 2.86.11 3.16.74.84 1.18 1.9 1.18 3.2 0 4.56-2.69 5.57-5.25 5.86.41.37.78 1.09.78 2.2v3.26c0 .32.21.69.8.57 4.57-1.57 7.86-6 7.86-11.22C23.5 5.78 18.35.5 12 .5Z" />
    </svg>
  );
};

const defaultUser = 'hassaanprogrammer33-hash';

const fallbackRepos = [
  {
    id: 1,
    name: "React-Inputs-CRUD",
    description: "React CRUD application with input fields, data management, update and delete functionality.",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/hassaanprogrammer33-hash/React-Inputs-CRUD"
  },
  {
    id: 2,
    name: "Multi-Controlled-Inputs",
    description: "React project demonstrating controlled form inputs and student profile creation.",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/hassaanprogrammer33-hash/Multi-Controlled-Inputs"
  },
  {
    id: 3,
    name: "Sano-Ecommerence",
    description: "React e-commerce project with reusable components and responsive UI.",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/hassaanprogrammer33-hash/Sano-Ecommerence"
  },
  {
    id: 4,
    name: "Expense-Tracker",
    description: "Expense tracking application using JavaScript and local storage.",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/hassaanprogrammer33-hash/expense-tracker"
  }
];

export const GithubSection = () => {
  const { toggle } = UseGlobal();

  const [username, setUsername] = useState(defaultUser);
  const [inputUsername, setInputUsername] = useState(defaultUser);
  const [repos, setRepos] = useState(fallbackRepos);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const response = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=4`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch repositories');
        }

        const data = await response.json();

        if (!ignore && Array.isArray(data) && data.length > 0) {
          setRepos(data);
        }
      } catch {
        if (!ignore) {
          setRepos(fallbackRepos);
        }
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [username]);

  const handleUpdateUsername = (e) => {
    e.preventDefault();

    if (inputUsername.trim()) {
      setUsername(inputUsername.trim());
    }
  };

  const getLanguageColor = (lang) => {
    switch (lang?.toLowerCase()) {
      case 'javascript':
        return 'bg-amber-500';
      case 'typescript':
        return 'bg-blue-500';
      case 'html':
        return 'bg-rose-500';
      case 'css':
        return 'bg-indigo-500';
      case 'php':
        return 'bg-purple-500';
      default:
        return 'bg-emerald-500';
    }
  };

  return (
    <section
      id="github"
      className={`py-20 lg:py-28 border-b ${
        toggle
          ? "bg-[#FFFFFF] border-[#E8E8E8]"
          : "bg-[#090A0C] border-[#222429]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b gap-6 ${
            toggle ? "border-[#E8E8E8]" : "border-[#222429]"
          }`}
        >

          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-1.5 h-1.5 rounded-full ${
                toggle ? "bg-indigo-600" : "bg-indigo-400"
              }`}></span>

              <span className={`font-mono text-xs font-semibold uppercase tracking-wider ${
                toggle ? "text-gray-500" : "text-[#A1A1AA]"
              }`}>
                Code & Repositories
              </span>
            </div>

            <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${
              toggle ? "text-black" : "text-[#EDEDED]"
            }`}>
              Recent Repositories
            </h2>

            <p className={`text-base mt-2 max-w-xl leading-relaxed ${
              toggle ? "text-gray-500" : "text-[#A1A1AA]"
            }`}>
              Explore public projects, source code, and experiments directly on GitHub.
            </p>
          </div>

          {/* GitHub Username Sync Box */}
          <form
            onSubmit={handleUpdateUsername}
            className={`flex items-center gap-2 p-1.5 rounded-lg ${
              toggle
                ? "bg-gray-100 "
                : "bg-[#131418] border border-[#222429]"
            }`}
          >
            <GithubIcon className={`w-4 h-4 ml-2 ${
              toggle ? "text-gray-700" : "text-[#A1A1AA]"
            }`} />

            <input
              type="text"
              value={inputUsername}
              onChange={(e) => setInputUsername(e.target.value)}
              placeholder="github username"
              className={`bg-transparent text-xs font-mono focus:outline-none w-36 px-1 ${
                toggle ? "text-gray-600 placeholder:text-gray-300" : "text-[#EDEDED]"
              }`}
            />

            <button
              type="submit"
              className={`px-3 py-1 text-xs font-mono font-medium rounded-md transition-colors ${
                toggle
                  ? "text-white bg-black hover:bg-[#262626]"
                  : "text-[#090A0C] bg-[#EDEDED] hover:bg-white"
              }`}
            >
              Sync
            </button>
          </form>
        </div>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {repos.slice(0, 4).map((repo) => (
            <a
              key={repo.id || repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-6 group rounded-xl transition-colors flex flex-col justify-between group shadow-sm ${
                toggle
                  ? "rounded-md bg-[#F7F7F5] border border-transparent  hover:border-indigo-500"
                  : "rounded-xl bg-[#111216] border border-[#222429] hover:border-[#323640]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">

                  <div className="flex items-center gap-2 min-w-0">
                    <FolderGit2 className={`w-4 h-4 shrink-0 transition-colors ${
                      toggle
                        ? "text-indigo-500 group-hover:text-indigo-700 "
                        : "text-indigo-500"
                    }`} />

                    <span className={`font-bold text-base truncate transition-colors ${
                      toggle
                        ? "group-hover:text-indigo-500"
                        : "text-[#EDEDED] group-hover:text-indigo-500"
                    }`}>
                      {repo.name}
                    </span>
                  </div>

                  <ExternalLink className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                    toggle
                      ? "text-gray-600 group-hover:text-gray-700"
                      : "text-[#A1A1AA] group-hover:text-white"
                  }`} />
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed mt-2 line-clamp-2 ${
                  toggle ? "text-gray-500" : "text-[#A1A1AA]"
                }`}>
                  {repo.description || "GitHub project repository."}
                </p>
              </div>

              <div className={`flex items-center justify-between pt-4 mt-4 border-t font-mono text-[11px] ${
                toggle ? "border-[#E5E7EB]" : "border-[#222429]"
              }`}>

                <div className={`flex items-center gap-1.5 ${
                  toggle ? "text-gray-600" : "text-[#EDEDED]"
                }`}>
                  <span className={`w-2 h-2 rounded-full ${getLanguageColor(repo.language)}`} />

                  <span>{repo.language || "Other"}</span>
                </div>

                <div className={`flex items-center gap-4 ${
                  toggle ? "text-gray-600" : "text-[#A1A1AA]"
                }`}>

                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-500" />
                    {repo.stargazers_count || 0}
                  </span>

                  <span className="flex items-center gap-1">
                    <GitFork className="w-3 h-3" />
                    {repo.forks_count || 0}
                  </span>

                </div>
              </div>
            </a>
          ))}

        </div>

        {/* GitHub Direct Link Bar */}
        <div className="mt-8 text-center">
          <a
            href="https://github.com/hassaanprogrammer33-hash"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex max-w-full flex-wrap items-center justify-center gap-2 break-all px-3 py-2.5 text-center text-xs font-mono font-medium transition-colors sm:px-5 ${
              toggle
                ? "text-gray-500 bg-[#F7F7F5] hover:bg-[#EAEAEA] border border-transparent rounded-md"
                : "text-[#EDEDED] bg-[#111216] hover:bg-[#181920] border border-[#222429] rounded-lg"
            }`}
          >
            <GithubIcon className="w-4 h-4" />
            <span>github.com/hassaanprogrammer33-hash</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default GithubSection;
