import { gql } from "graphql-tag";

const GET_ITEM_LISTINGS = gql`
  query GetItemListings(
    $where: ItemListed_filter
    $first: Int = 20
    $skip: Int = 0
    $orderBy: CollectionCreated_orderBy = blockTimestamp
    $orderDirection: OrderDirection = desc
  ) {
    itemListeds(
      where: $where
      first: $first
      skip: $skip
      orderBy: $orderBy
      orderDirection: $orderDirection
    ) {
      id
      blockNumber
      blockTimestamp
      listingId
      nftContract
      paymentToken
      price
      seller
      tokenId
      transactionHash
    }
  }
`;

export { GET_ITEM_LISTINGS };
