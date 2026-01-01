import { gql } from '@apollo/client';

export const getAllTagsQuery = gql`
  query ($offset: Int, $limit: Int) {
    getTags(offset: $offset, limit: $limit) {
      tag: tag_title
    }
  }
`;

export const getSearchTagsQuery = gql`
  query ($search: String, $offset: Int, $limit: Int) {
    getTags(search: $search, offset: $offset, limit: $limit) {
      id: tag_title
      label: tag_title
    }
  }
`;

export const createTagsMutation = gql`
  mutation CreateTag($input: TagInput!) {
    createTag(input: $input) {
      tag_title
    }
  }
`;

export const addResourceMutation = gql`
  mutation CreateEducationalContent(
    $input: EducationalContentInput!
    $tags: [String]
  ) {
    createEducationalContent(input: $input, tags: $tags) {
      id
    }
  }
`;

export const manageResourcesMutation = gql`
  mutation ManageEducationContent(
    $action: EducationContentActionEnum!
    $content_id: Int!
  ) {
    manageEducationContent(action: $action, content_id: $content_id) {
      status_code
      success
      status_type
      info
    }
  }
`;

export const getResourceListingQuery = gql`
  query (
    $search: String
    $categories: [CategoryEnum]
    $tags: [String]
    $is_archived: Boolean
  ) {
    listProviderContents(
      search: $search
      categories: $categories
      tags: $tags
      is_archived: $is_archived
    ) {
      id
      title
      content: description
      author
      url
      tags
      category
      type
      thumbnail
      myArticle: is_featured
      date: uploaded_at
      uploadedBy: uploaded_by
    }
  }
`;

export const getContentDetailsQuery = gql`
  query ($content_id: Int!) {
    getContent(content_id: $content_id) {
      id
      title
      content: description
      author
      url
      tags
      category
      type
      thumbnail
      myArticle: is_featured
      date: uploaded_at
      uploadedBy: uploaded_by
    }
  }
`;

export const updateResourceMutation = gql`
  mutation UpdateEducationalContent(
    $content_id: Int!
    $input: EducationalContentInput!
    $tags: [String]
  ) {
    updateEducationalContent(
      content_id: $content_id
      input: $input
      tags: $tags
    ) {
      id
    }
  }
`;

export const reorderContentMutation = gql`
  mutation ReorderContent ($from_content: Int! $to_content: Int!) {
    reorderContent(from_content: $from_content, to_content: $to_content)
  }
`;


