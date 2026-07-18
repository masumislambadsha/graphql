import { gql } from "apollo-server";

export const typeDefs =  gql`
  type Task {
    id: ID!
    title: String!
    description: String
    status: String!
    createdAt: String!
    updatedAt: String!
  }

  type Query {
    tasks: [Task!]!
    task(id: ID!): Task
  }

  type Mutation {
    createTask(title: String!, description: String): Task!
    updateTask(id: ID!, title: String, description: String, status: String): Task!
    deleteTask(id: ID!): Boolean!
  }

`
