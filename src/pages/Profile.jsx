import { useEffect, useState } from "react";
import API from "../api";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get("/profile")
      .then((res) => setUser(res.data.user))
      .catch(() => alert("Unauthorized or token missing"));
  }, []);

  return (
    <div>
      <h2>Profile</h2>
      {user && (
        <>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </>
      )}
    </div>
  );
}

export default Profile;
