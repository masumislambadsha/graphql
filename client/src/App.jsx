import "./App.css";
import { useMutation, useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";
import { useState } from "react";

const GET_USERS = gql`
  query GetUsers {
    getUsers {
      name
      age
      isMarried
    }
  }
`;

const GET_USRE_BY_ID = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
      name
      isMarried
    }
  }
`;
const CREATE_USER = gql`
  mutation CreateUser($name: String!, $age: Int!, $isMarried: Boolean!) {
    createUser(name: $name, age: $age, isMarried: $isMarried) {
      name
    }
  }
`;

function App() {
  const [newUser, setNewUser] = useState({});
  const {
    data: users,
    error: usersError,
    loading: usersLoading,
  } = useQuery(GET_USERS);
  const {
    data: user,
    error: userError,
    loading: userLoading,
  } = useQuery(GET_USRE_BY_ID, {
    variables: { id: "2" },
  });

  const [createUser] = useMutation(CREATE_USER);

  if (usersLoading) return <p>Loading</p>;
  if (usersError) return <p>Error : {usersError.message}</p>;
  if (userLoading) return <p>Loading</p>;
  if (userError) return <p>Error : {userError.message}</p>;
  const handleCreateUser = async () => {
    console.log(newUser);

    createUser({
      variables: {
        name: newUser.name,
        age: Number(newUser.age),
        isMarried: false,
      },
    });
  };
  return (
    <div>
      <h1>Create User</h1>
      <div>
        <input
          type="text"
          placeholder="Name"
          onChange={(e) =>
            setNewUser((prev) => ({ ...prev, name: e.target.value }))
          }
        />
        <input
          type="number"
          placeholder="Age"
          onChange={(e) =>
            setNewUser((prev) => ({ ...prev, age: e.target.value }))
          }
        />
        <button onClick={handleCreateUser}>Create User</button>
      </div>
      <h1>Users</h1>
      <div>
        {users.getUsers.map((user) => (
          <div key={user.name}>
            {user.name && `Name: ${user.name}`} {user.age && `Age: ${user.age}`}{" "}
            Married: {user.isMarried ? "Yes" : "No"}
          </div>
        ))}
      </div>

      <h1>GET SINGLE USER</h1>
      <div key={user.getUserById.name}>
        {user.getUserById.name && `Name: ${user.getUserById.name}`}{" "}
        {user.getUserById.age && `Age: ${user.getUserById.age}`} Married:{" "}
        {user.getUserById.isMarried ? "Yes" : "No"}
      </div>
    </div>
  );
}

export default App;
