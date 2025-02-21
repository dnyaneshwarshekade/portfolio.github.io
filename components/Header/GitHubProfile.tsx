import { useEffect, useState } from "react";

const GitHubProfile = () => {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("https://api.github.com/users/dnyaneshwarshekade")
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API error");
        return res.json();
      })
      .then((data) => setProfileImage(data.avatar_url))
      .catch(() => setError(true));
  }, []);

  if (error) return <p className="text-red-500 text-center">⚠️ Failed to load profile image.</p>;
  if (!profileImage) return <p className="text-gray-500 text-center">⏳ Loading...</p>;

  return (
    <div className="flex justify-center mt-5">
      <img
        src={profileImage}
        alt="GitHub Avatar"
        className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-gray-500 shadow-lg"
      />
    </div>
  );
};

export default GitHubProfile;