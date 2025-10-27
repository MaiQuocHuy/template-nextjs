import { GraphQLClient } from "graphql-request";

const endpoint = process.env.NEXT_PUBLIC_SUBGRAPH_URL;

if (!endpoint) {
  throw new Error("NEXT_PUBLIC_SUBGRAPH_URL is not set");
}

export const subgraphClient = new GraphQLClient(endpoint);
