import { useAppSelector } from "../../../shared/hooks/hooks";
import { useMeQuery } from "../../auth/api/authApi";

export const HomePage = () => {
  const { token, user } = useAppSelector((state) => state.auth);
  const { me, isLoading, error } = useMeQuery(undefined, {
    skip: !token,
  });

  const displayUser = me?.user || user;
  console.log("displayUser:", displayUser);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading users</div>;

  return (
    <div>
      <h1>Home</h1>
      <p>Welcome {displayUser?.firstName} ! You are logged in.</p>
      <button onClick={() => (window.location.href = "/dashboard")}>
        Go to Dashboard
      </button>
      <br />
      <br />
      <button
        onClick={() => {
          // Simulate logout
          localStorage.removeItem("token");
          window.location.href = "/login";
        }}
        style={{ color: "red" }}
      >
        Logout
      </button>
    </div>
  );
};
