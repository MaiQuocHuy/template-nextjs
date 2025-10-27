import { gql } from "graphql-tag";

const GET_COLLECTIONS = gql`
  query GetCollections(
    $where: CollectionCreated_filter
    $first: Int = 20
    $skip: Int = 0
    $orderBy: CollectionCreated_orderBy = blockTimestamp
    $orderDirection: OrderDirection = desc
  ) {
    collectionCreateds(
      where: $where
      first: $first
      skip: $skip
      orderBy: $orderBy
      orderDirection: $orderDirection
    ) {
      id
      avatarCollection
      blockNumber
      blockTimestamp
      collection
      creator
      description
      name
      maxSupply
      symbol
      transactionHash
    }
  }
`;

export { GET_COLLECTIONS };
