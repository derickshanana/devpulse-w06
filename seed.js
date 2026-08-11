require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Category = require('./models/Category');
const Post = require('./models/Post');
const Comment = require('./models/Comment');

const users = [
  { username: 'jchen', email: 'jchen@example.com', displayName: 'Jamie Chen', avatarUrl: 'https://example.com/avatars/jchen.png', bio: 'Writes about backend architecture and databases.' },
  { username: 'mtorres', email: 'mtorres@example.com', displayName: 'Marco Torres', avatarUrl: 'https://example.com/avatars/mtorres.png', bio: 'Frontend engineer, occasional blogger.' },
  { username: 'apatel', email: 'apatel@example.com', displayName: 'Anika Patel', avatarUrl: 'https://example.com/avatars/apatel.png', bio: 'DevOps and cloud infrastructure enthusiast.' }
];

const categories = [
  { name: 'Backend Development', description: 'APIs, databases, and server architecture.', slug: 'backend-development' },
  { name: 'Frontend Development', description: 'UI, UX, and client-side frameworks.', slug: 'frontend-development' },
  { name: 'DevOps', description: 'Deployment, CI/CD, and infrastructure.', slug: 'devops' }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const userDocs = await User.insertMany(users);
    console.log(`${userDocs.length} users inserted`);

    const categoryDocs = await Category.insertMany(categories);
    console.log(`${categoryDocs.length} categories inserted`);

    const posts = [
      {
        title: 'Getting Started with Mongoose',
        content: 'A walkthrough of schemas, models, and validation in Mongoose.',
        authorId: userDocs[0]._id,
        categoryId: categoryDocs[0]._id,
        tags: ['mongoose', 'mongodb', 'nodejs'],
        likesCount: 12
      },
      {
        title: 'Why I Switched to a Component Library',
        content: 'Lessons learned adopting a design system across a large frontend codebase.',
        authorId: userDocs[1]._id,
        categoryId: categoryDocs[1]._id,
        tags: ['frontend', 'design-systems'],
        likesCount: 8
      },
      {
        title: 'Zero-Downtime Deploys on Render',
        content: 'How we configured health checks and rolling deploys for our API.',
        authorId: userDocs[2]._id,
        categoryId: categoryDocs[2]._id,
        tags: ['devops', 'render', 'deployment'],
        likesCount: 5
      }
    ];

    const postDocs = await Post.insertMany(posts);
    console.log(`${postDocs.length} posts inserted`);

    const comments = [
      { postId: postDocs[0]._id, authorId: userDocs[1]._id, content: 'This helped me finally understand schema validation, thanks!' },
      { postId: postDocs[0]._id, authorId: userDocs[2]._id, content: 'Great breakdown, would love a follow-up on population.' },
      { postId: postDocs[1]._id, authorId: userDocs[0]._id, content: 'We just adopted the same approach on our team, solid write-up.' }
    ];

    const commentDocs = await Comment.insertMany(comments);
    console.log(`${commentDocs.length} comments inserted`);
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
