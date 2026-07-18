import "./App.css";
import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";

const GET_USERS = gql`
  query GetUsers {
    getUsers {
      isMarried
    }
  }
`;

const GET_USRE_BY_ID = gql`
  query GetUserById($id: ID!){
    get
  }
`

function App() {
  const { data, error, loading } = useQuery(GET_USERS);
  console.log(data);

  if (loading) return <p>Loading</p>;
  if (error) return <p>Error : {error.message}</p>;
  return (
    <div>
      <h1>Users</h1>
      <div>
        {data.getUsers.map((user) => (
          <div key={user.name}>
            {user.name && `Name: ${user.name}`}{" "}
            {user.age && `Age: ${user.age}`}{" "}
            {user.isMarried && `Married: ${user.isMarried ? "Yes" : "No"}`}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
