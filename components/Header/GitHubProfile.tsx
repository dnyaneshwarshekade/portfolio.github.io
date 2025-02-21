import { useEffect, useState } from "react";

interface GitHubProfileProps {
  size?: number; // ✅ Added optional size prop
}

const GitHubProfile: React.FC<GitHubProfileProps> = ({ size = 300 }) => {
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
        className="rounded-full border border-gray-500 shadow-lg"
        style={{ width: size, height: size }} // ✅ Dynamic size based on prop
      />
    </div>
  );
};

export default GitHubProfile;