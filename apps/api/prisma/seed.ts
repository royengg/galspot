import { prisma } from '../src/lib/prisma';

async function main() {
  await prisma.user.upsert({
    where: { id: 'user_demo_1' },
    update: {
      email: 'ria@galspot.app',
      username: 'ria',
    },
    create: {
      id: 'user_demo_1',
      email: 'ria@galspot.app',
      username: 'ria',
    },
  });

  await prisma.user.upsert({
    where: { id: 'user_demo_2' },
    update: {
      email: 'sana@galspot.app',
      username: 'sana',
    },
    create: {
      id: 'user_demo_2',
      email: 'sana@galspot.app',
      username: 'sana',
    },
  });

  await prisma.profile.upsert({
    where: { id: 'profile_demo_1' },
    update: {
      displayName: 'Ria Kapoor',
      bio: 'Building the first closed-network girls club.',
      avatarUrl:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80',
    },
    create: {
      id: 'profile_demo_1',
      userId: 'user_demo_1',
      displayName: 'Ria Kapoor',
      bio: 'Building the first closed-network girls club.',
      avatarUrl:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80',
      isPrivate: true,
    },
  });

  await prisma.profile.upsert({
    where: { id: 'profile_demo_2' },
    update: {
      displayName: 'Sana Mir',
      bio: 'Timeline regular. Feed maximalist.',
      avatarUrl:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80',
    },
    create: {
      id: 'profile_demo_2',
      userId: 'user_demo_2',
      displayName: 'Sana Mir',
      bio: 'Timeline regular. Feed maximalist.',
      avatarUrl:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80',
      isPrivate: true,
    },
  });

  await prisma.timelinePost.upsert({
    where: { id: 'post_demo_1' },
    update: {
      body: 'Starter timeline post seeded for local development.',
      topic: 'Rants',
      mediaUrl:
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    },
    create: {
      id: 'post_demo_1',
      authorId: 'user_demo_1',
      body: 'Starter timeline post seeded for local development.',
      topic: 'Rants',
      mediaUrl:
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    },
  });

  await prisma.timelinePost.upsert({
    where: { id: 'post_demo_2' },
    update: {
      body: 'Second seeded post to make the timeline feel alive.',
      topic: 'Dating',
      mediaUrl: null,
    },
    create: {
      id: 'post_demo_2',
      authorId: 'user_demo_2',
      body: 'Second seeded post to make the timeline feel alive.',
      topic: 'Dating',
      mediaUrl: null,
    },
  });

  await prisma.story.upsert({
    where: { id: 'story_demo_1' },
    update: {
      authorId: 'user_demo_1',
      imageUrl:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
    create: {
      id: 'story_demo_1',
      authorId: 'user_demo_1',
      imageUrl:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
  });

  await prisma.conversation.upsert({
    where: { id: 'conversation_demo_1' },
    update: {},
    create: {
      id: 'conversation_demo_1',
    },
  });

  await prisma.conversationMember.upsert({
    where: {
      conversationId_userId: {
        conversationId: 'conversation_demo_1',
        userId: 'user_demo_1',
      },
    },
    update: {},
    create: {
      id: 'conversation_member_demo_1',
      conversationId: 'conversation_demo_1',
      userId: 'user_demo_1',
    },
  });

  await prisma.conversationMember.upsert({
    where: {
      conversationId_userId: {
        conversationId: 'conversation_demo_1',
        userId: 'user_demo_2',
      },
    },
    update: {},
    create: {
      id: 'conversation_member_demo_2',
      conversationId: 'conversation_demo_1',
      userId: 'user_demo_2',
    },
  });

  await prisma.message.upsert({
    where: { id: 'message_demo_1' },
    update: {
      body: 'Reached home? Call me when free.',
    },
    create: {
      id: 'message_demo_1',
      conversationId: 'conversation_demo_1',
      senderId: 'user_demo_2',
      body: 'Reached home? Call me when free.',
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
