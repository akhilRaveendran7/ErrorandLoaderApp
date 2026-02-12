import axios from "axios";

export const usersLoader = async () => {
  try {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users",
    );
    return { users: response.data }; // ✅ Return data
  } catch (error) {
    console.log(error);
    // ✅ Throw error for Error component to catch
    throw new Response("Failed to fetch users", {
      status: 500,
      statusText: "Server Error",
    });
  }
};
