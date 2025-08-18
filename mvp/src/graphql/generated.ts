import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
};

export type Availability = {
  __typename?: 'Availability';
  date: Scalars['DateTime']['output'];
  educator: User;
  endTime: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  startTime: Scalars['DateTime']['output'];
};

export type Feedback = {
  __typename?: 'Feedback';
  content: Scalars['String']['output'];
  educator: User;
  id: Scalars['ID']['output'];
  submission: Submission;
};

export type Mutation = {
  __typename?: 'Mutation';
  createProject: Project;
  createSessionRequest: SessionRequest;
};


export type MutationCreateProjectArgs = {
  description?: InputMaybe<Scalars['String']['input']>;
  educatorId: Scalars['ID']['input'];
  requirement: Scalars['String']['input'];
  title: Scalars['String']['input'];
};


export type MutationCreateSessionRequestArgs = {
  educatorId: Scalars['ID']['input'];
  studentId: Scalars['ID']['input'];
};

export type Project = {
  __typename?: 'Project';
  description?: Maybe<Scalars['String']['output']>;
  educator: User;
  id: Scalars['ID']['output'];
  requirement: Scalars['String']['output'];
  submissions: Array<Submission>;
  title: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  projects: Array<Project>;
  sessionRequests: Array<SessionRequest>;
  users: Array<User>;
};

export enum Role {
  Educator = 'EDUCATOR',
  Student = 'STUDENT'
}

export type SessionRequest = {
  __typename?: 'SessionRequest';
  educator: User;
  id: Scalars['ID']['output'];
  status: SessionStatus;
  student: User;
};

export enum SessionStatus {
  Accepted = 'ACCEPTED',
  Pending = 'PENDING',
  Rejected = 'REJECTED'
}

export type Submission = {
  __typename?: 'Submission';
  content?: Maybe<Scalars['String']['output']>;
  feedback?: Maybe<Feedback>;
  fileUrl?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  project: Project;
  student: User;
};

export type User = {
  __typename?: 'User';
  availability: Array<Availability>;
  expertise?: Maybe<Scalars['String']['output']>;
  feedbacks: Array<Feedback>;
  fullName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  projects: Array<Project>;
  role: Role;
  sessionRequestsRecv: Array<SessionRequest>;
  sessionRequestsSent: Array<SessionRequest>;
  submissions: Array<Submission>;
};

export type CreateProjectMutationVariables = Exact<{
  title: Scalars['String']['input'];
  requirement: Scalars['String']['input'];
  description: Scalars['String']['input'];
  educatorId: Scalars['ID']['input'];
}>;


export type CreateProjectMutation = { __typename?: 'Mutation', createProject: { __typename?: 'Project', id: string, title: string, description?: string | null } };

export type CreateSessionRequestMutationVariables = Exact<{
  studentId: Scalars['ID']['input'];
  educatorId: Scalars['ID']['input'];
}>;


export type CreateSessionRequestMutation = { __typename?: 'Mutation', createSessionRequest: { __typename?: 'SessionRequest', id: string, status: SessionStatus } };

export type GetProjectsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetProjectsQuery = { __typename?: 'Query', projects: Array<{ __typename?: 'Project', id: string, title: string, description?: string | null }> };

export type GetSessionRequestsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetSessionRequestsQuery = { __typename?: 'Query', sessionRequests: Array<{ __typename?: 'SessionRequest', id: string, status: SessionStatus, student: { __typename?: 'User', id: string, fullName: string }, educator: { __typename?: 'User', id: string, fullName: string } }> };

export type GetUsersQueryVariables = Exact<{ [key: string]: never; }>;


export type GetUsersQuery = { __typename?: 'Query', users: Array<{ __typename?: 'User', id: string, fullName: string, role: Role, expertise?: string | null }> };


export const CreateProjectDocument = gql`
    mutation CreateProject($title: String!, $requirement: String!, $description: String!, $educatorId: ID!) {
  createProject(
    title: $title
    requirement: $requirement
    description: $description
    educatorId: $educatorId
  ) {
    id
    title
    description
  }
}
    `;
export type CreateProjectMutationFn = Apollo.MutationFunction<CreateProjectMutation, CreateProjectMutationVariables>;

/**
 * __useCreateProjectMutation__
 *
 * To run a mutation, you first call `useCreateProjectMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateProjectMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createProjectMutation, { data, loading, error }] = useCreateProjectMutation({
 *   variables: {
 *      title: // value for 'title'
 *      requirement: // value for 'requirement'
 *      description: // value for 'description'
 *      educatorId: // value for 'educatorId'
 *   },
 * });
 */
export function useCreateProjectMutation(baseOptions?: Apollo.MutationHookOptions<CreateProjectMutation, CreateProjectMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateProjectMutation, CreateProjectMutationVariables>(CreateProjectDocument, options);
      }
export type CreateProjectMutationHookResult = ReturnType<typeof useCreateProjectMutation>;
export type CreateProjectMutationResult = Apollo.MutationResult<CreateProjectMutation>;
export type CreateProjectMutationOptions = Apollo.BaseMutationOptions<CreateProjectMutation, CreateProjectMutationVariables>;
export const CreateSessionRequestDocument = gql`
    mutation CreateSessionRequest($studentId: ID!, $educatorId: ID!) {
  createSessionRequest(studentId: $studentId, educatorId: $educatorId) {
    id
    status
  }
}
    `;
export type CreateSessionRequestMutationFn = Apollo.MutationFunction<CreateSessionRequestMutation, CreateSessionRequestMutationVariables>;

/**
 * __useCreateSessionRequestMutation__
 *
 * To run a mutation, you first call `useCreateSessionRequestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateSessionRequestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createSessionRequestMutation, { data, loading, error }] = useCreateSessionRequestMutation({
 *   variables: {
 *      studentId: // value for 'studentId'
 *      educatorId: // value for 'educatorId'
 *   },
 * });
 */
export function useCreateSessionRequestMutation(baseOptions?: Apollo.MutationHookOptions<CreateSessionRequestMutation, CreateSessionRequestMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateSessionRequestMutation, CreateSessionRequestMutationVariables>(CreateSessionRequestDocument, options);
      }
export type CreateSessionRequestMutationHookResult = ReturnType<typeof useCreateSessionRequestMutation>;
export type CreateSessionRequestMutationResult = Apollo.MutationResult<CreateSessionRequestMutation>;
export type CreateSessionRequestMutationOptions = Apollo.BaseMutationOptions<CreateSessionRequestMutation, CreateSessionRequestMutationVariables>;
export const GetProjectsDocument = gql`
    query GetProjects {
  projects {
    id
    title
    description
  }
}
    `;

/**
 * __useGetProjectsQuery__
 *
 * To run a query within a React component, call `useGetProjectsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetProjectsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetProjectsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetProjectsQuery(baseOptions?: Apollo.QueryHookOptions<GetProjectsQuery, GetProjectsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetProjectsQuery, GetProjectsQueryVariables>(GetProjectsDocument, options);
      }
export function useGetProjectsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetProjectsQuery, GetProjectsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetProjectsQuery, GetProjectsQueryVariables>(GetProjectsDocument, options);
        }
export function useGetProjectsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetProjectsQuery, GetProjectsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetProjectsQuery, GetProjectsQueryVariables>(GetProjectsDocument, options);
        }
export type GetProjectsQueryHookResult = ReturnType<typeof useGetProjectsQuery>;
export type GetProjectsLazyQueryHookResult = ReturnType<typeof useGetProjectsLazyQuery>;
export type GetProjectsSuspenseQueryHookResult = ReturnType<typeof useGetProjectsSuspenseQuery>;
export type GetProjectsQueryResult = Apollo.QueryResult<GetProjectsQuery, GetProjectsQueryVariables>;
export const GetSessionRequestsDocument = gql`
    query GetSessionRequests {
  sessionRequests {
    id
    status
    student {
      id
      fullName
    }
    educator {
      id
      fullName
    }
  }
}
    `;

/**
 * __useGetSessionRequestsQuery__
 *
 * To run a query within a React component, call `useGetSessionRequestsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetSessionRequestsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetSessionRequestsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetSessionRequestsQuery(baseOptions?: Apollo.QueryHookOptions<GetSessionRequestsQuery, GetSessionRequestsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetSessionRequestsQuery, GetSessionRequestsQueryVariables>(GetSessionRequestsDocument, options);
      }
export function useGetSessionRequestsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetSessionRequestsQuery, GetSessionRequestsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetSessionRequestsQuery, GetSessionRequestsQueryVariables>(GetSessionRequestsDocument, options);
        }
export function useGetSessionRequestsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetSessionRequestsQuery, GetSessionRequestsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetSessionRequestsQuery, GetSessionRequestsQueryVariables>(GetSessionRequestsDocument, options);
        }
export type GetSessionRequestsQueryHookResult = ReturnType<typeof useGetSessionRequestsQuery>;
export type GetSessionRequestsLazyQueryHookResult = ReturnType<typeof useGetSessionRequestsLazyQuery>;
export type GetSessionRequestsSuspenseQueryHookResult = ReturnType<typeof useGetSessionRequestsSuspenseQuery>;
export type GetSessionRequestsQueryResult = Apollo.QueryResult<GetSessionRequestsQuery, GetSessionRequestsQueryVariables>;
export const GetUsersDocument = gql`
    query GetUsers {
  users {
    id
    fullName
    role
    expertise
  }
}
    `;

/**
 * __useGetUsersQuery__
 *
 * To run a query within a React component, call `useGetUsersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetUsersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetUsersQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetUsersQuery(baseOptions?: Apollo.QueryHookOptions<GetUsersQuery, GetUsersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetUsersQuery, GetUsersQueryVariables>(GetUsersDocument, options);
      }
export function useGetUsersLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetUsersQuery, GetUsersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetUsersQuery, GetUsersQueryVariables>(GetUsersDocument, options);
        }
export function useGetUsersSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetUsersQuery, GetUsersQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetUsersQuery, GetUsersQueryVariables>(GetUsersDocument, options);
        }
export type GetUsersQueryHookResult = ReturnType<typeof useGetUsersQuery>;
export type GetUsersLazyQueryHookResult = ReturnType<typeof useGetUsersLazyQuery>;
export type GetUsersSuspenseQueryHookResult = ReturnType<typeof useGetUsersSuspenseQuery>;
export type GetUsersQueryResult = Apollo.QueryResult<GetUsersQuery, GetUsersQueryVariables>;