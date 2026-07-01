import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import api from "../services/api";

function Profile() {

  const [user, setUser] = useState({});

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await api.get("/profile");
      setUser(res.data.user);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DashboardLayout>

      <div className="bg-white rounded-xl shadow p-8 max-w-xl">

        <h1 className="text-3xl font-bold mb-6">
          My Profile
        </h1>

        <p>
          <strong>Name:</strong> {user.name}
        </p>

        <p className="mt-3">
          <strong>Email:</strong> {user.email}
        </p>

        <p className="mt-3">
          <strong>Role:</strong> {user.role}
        </p>

      </div>

    </DashboardLayout>
  );

}

export default Profile;