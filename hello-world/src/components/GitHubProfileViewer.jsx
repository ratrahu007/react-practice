import React, { useEffect, useState } from "react";

const GitHubProfileViewer = ({ username }) => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!username) return;

    const fetchProfile = async () => {
      try {
        const res = await fetch(`https://api.github.com/users/${username}`);
        const data = await res.json();

        // ✅ Log the actual data
        console.log("Fetched data:", data);

        setProfile(data);
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };

    fetchProfile();
  }, [username]);

  if (!profile) return <div>Loading...</div>;

  return (
    <div>
      <h2>{profile.login}</h2>
      <img src={profile.avatar_url} alt="avatar" width="100" />
      <p>Followers: {profile.followers}</p>
    </div>
  );
};

export default GitHubProfileViewer;
