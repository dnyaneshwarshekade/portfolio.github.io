import { useEffect, useState } from "react";
import { FaGithub, FaUsers, FaCode, FaExternalLinkAlt } from "react-icons/fa";

const GitHubProfile = ({ size = 384 }: { size?: number }) => {
  const [profile, setProfile] = useState<any>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("https://api.github.com/users/dnyaneshwarshekade")
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API error");
        return res.json();
      })
      .then((data) => setProfile(data))
      .catch(() => setError(true));
  }, []);

  if (error) return <p className="text-center text-red-500">Failed to load GitHub profile.</p>;
  if (!profile) return <p className="text-center text-gray-500">Loading GitHub profile...</p>;

  return (
    <div
      className="w-full max-w-md sm:max-w-lg md:max-w-xl mx-auto p-6 border border-gray-300 dark:border-gray-700 
      rounded-lg shadow-lg bg-white dark:bg-gray-900 text-center transition-all duration-300"
      style={{ width: size }}
    >
      {/* Profile Image */}
      <img
        src={profile.avatar_url}
        alt="GitHub Avatar"
        className="w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full border-4 border-gray-300 dark:border-gray-700"
      />

      {/* Profile Info */}
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mt-4">
        {profile.name || "Dnyaneshwar Shekade"}
      </h2>
      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">@{profile.login}</p>
      <p className="text-sm sm:text-base mt-2">{profile.bio || "Passionate Developer & Open Source Contributor"}</p>

      {/* Stats Section */}
      <div className="flex justify-center gap-6 sm:gap-8 mt-4 text-gray-800 dark:text-gray-300">
        <div className="flex flex-col items-center">
          <FaUsers size={20} />
          <p className="text-sm">{profile.followers} Followers</p>
        </div>
        <div className="flex flex-col items-center">
          <FaCode size={20} />
          <p className="text-sm">{profile.public_repos} Repos</p>
        </div>
      </div>

      {/* Open GitHub Profile Button */}
      <a
        href={profile.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-gray-800 dark:bg-gray-200 
        text-white dark:text-gray-900 rounded-lg shadow-md hover:bg-gray-700 dark:hover:bg-gray-300 transition-all duration-300"
      >
        View GitHub Profile <FaExternalLinkAlt />
      </a>
    </div>
  );
};

export default GitHubProfile;