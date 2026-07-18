import 'dotenv/config';
import { PrismaClient } from './generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

export const resolvers = {
  Query: {
    tasks: () => prisma.task.findMany(),
    task: (_: any, args: { id: number }) => prisma.task.findUnique({ where: { id: args.id } }),
  },
  Mutation: {
    createTask: (_: any, args: { title: string; description?: string }) =>
      prisma.task.create({ data: args }),
    updateTask: (_: any, args: { id: number; title?: string; description?: string; status?: string }) =>
      prisma.task.update({ where: { id: args.id }, data: args }),
    deleteTask: async (_: any, args: { id: number }) => {
      await prisma.task.delete({ where: { id: args.id } });
      return true;
    },
  },
};
