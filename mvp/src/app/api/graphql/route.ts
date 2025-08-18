import { prisma } from '@/lib/prisma';
import { DateTimeResolver } from 'graphql-scalars';
import { createSchema, createYoga } from 'graphql-yoga';

const schema = createSchema({
  typeDefs: /* GraphQL */ `
    scalar DateTime

    type User {
      id: ID!
      fullName: String!
      role: Role!
      expertise: String
      availability: [Availability!]!
      projects: [Project!]!
      submissions: [Submission!]!
      feedbacks: [Feedback!]!
      sessionRequestsSent: [SessionRequest!]!
      sessionRequestsRecv: [SessionRequest!]!
    }

    type Availability {
      id: ID!
      date: DateTime!
      startTime: DateTime!
      endTime: DateTime!
      educator: User!
    }

    type Project {
      id: ID!
      title: String!
      requirement: String!
      description: String 
      submissions: [Submission!]!
      educator: User!
    }

    type Submission {
      id: ID!
      content: String
      fileUrl: String
      feedback: Feedback
      student: User!
      project: Project!
    }

    type Feedback {
      id: ID!
      content: String!
      educator: User!
      submission: Submission!
    }

    type SessionRequest {
      id: ID!
      status: SessionStatus!
      student: User!
      educator: User!
    }

    enum Role {
      STUDENT
      EDUCATOR
    }

    enum SessionStatus {
      PENDING
      ACCEPTED
      REJECTED
    }

    type Query {
      users: [User!]!
      projects: [Project!]!
      sessionRequests: [SessionRequest!]!
      submissions: [Submission!]!
    }

    type Mutation {
      createProject(title: String!, requirement: String!, description: String, educatorId: ID!): Project!
      createSessionRequest(studentId: ID!, educatorId: ID!): SessionRequest!
      createSubmission(studentId: ID!, projectId: ID!, content: String, fileUrl: String): Submission!
      respondToSessionRequest(requestId: ID!, status: SessionStatus!): SessionRequest!
    }
  `,
  resolvers: {
    DateTime: DateTimeResolver,
    Query: {
      users: () =>
        prisma.user.findMany({
          include: {
            availability: true,
            projects: true,
            submissions: true,
            feedbacks: true,
            sessionRequestsSent: true,
            sessionRequestsRecv: true,
          },
        }),
      projects: () =>
        prisma.project.findMany({
          include: { submissions: true, educator: true },
        }),
      sessionRequests: () =>
        prisma.sessionRequest.findMany({
          include: { student: true, educator: true },
        }),
      submissions: () =>
        prisma.submission.findMany({
          include: { student: true, project: true, feedback: true },
        }),
    },
    Mutation: {
      createProject: async (
            _: unknown,
            { title, requirement, description, educatorId }:
            { title: string; requirement: string; description?: string; educatorId: string }
            ) => {
            return prisma.project.create({
                data: { title, requirement, description, educatorId },
                include: { educator: true, submissions: true },
            })
      },

      createSessionRequest: async (_: unknown, { studentId, educatorId }: { studentId: string; educatorId: string }) => {
        return prisma.sessionRequest.create({
          data: { studentId, educatorId },
          include: { student: true, educator: true },
        })
      },

      createSubmission: async (
        _: unknown,
        { studentId, projectId, content, fileUrl }:
        { studentId: string; projectId: string; content?: string; fileUrl?: string }
      ) => {
        return prisma.submission.create({
          data: { studentId, projectId, content, fileUrl },
          include: { student: true, project: true, feedback: true },
        })
      },

      respondToSessionRequest: async (
        _: unknown,
        { requestId, status }: { requestId: string; status: 'PENDING' | 'ACCEPTED' | 'REJECTED' }
      ) => {
        return prisma.sessionRequest.update({
          where: { id: requestId },
          data: { status },
          include: { student: true, educator: true },
        })
      },
    },
  },
})

const yoga = createYoga({
  schema,
  graphqlEndpoint: '/api/graphql',
})

export { yoga as GET, yoga as POST };
