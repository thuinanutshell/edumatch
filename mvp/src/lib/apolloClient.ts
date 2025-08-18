import { ApolloClient, InMemoryCache } from "@apollo/client";

const client = new ApolloClient({
  uri: "/api/graphql", // points to Yoga endpoint
  cache: new InMemoryCache(),
});

export default client;
