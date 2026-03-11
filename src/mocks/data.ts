import type { User, Post, Comment } from '@/types'

// Mock 사용자
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'user1@example.com',
    name: '사용자 1',
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    email: 'user2@example.com',
    name: '사용자 2',
    createdAt: new Date('2024-01-02'),
  },
  {
    id: '3',
    email: 'user3@example.com',
    name: '사용자 3',
    createdAt: new Date('2024-01-03'),
  },
]

// Mock 댓글
export const mockComments: Comment[] = [
  {
    id: '1',
    postId: '1',
    userId: '2',
    userName: '사용자 2',
    content: '좋은 글이네요!',
    createdAt: new Date('2024-03-10'),
    depth: 0,
  },
  {
    id: '2',
    postId: '1',
    parentCommentId: '1',
    userId: '3',
    userName: '사용자 3',
    content: '동의합니다!',
    createdAt: new Date('2024-03-10'),
    depth: 1,
  },
  {
    id: '3',
    postId: '1',
    userId: '1',
    userName: '사용자 1',
    content: '감사합니다!',
    createdAt: new Date('2024-03-10'),
    depth: 0,
  },
  {
    id: '4',
    postId: '2',
    userId: '1',
    userName: '사용자 1',
    content: '첫 번째 댓글',
    createdAt: new Date('2024-03-09'),
    depth: 0,
  },
]

// Mock 게시글
export const mockPosts: Post[] = [
  {
    id: '1',
    userId: '1',
    userName: '사용자 1',
    title: 'Vue3 스타터킷 시작하기',
    content: 'Vue3, Quasar, Pinia를 사용한 스타터킷입니다.',
    likes: 5,
    commentsCount: 3,
    createdAt: new Date('2024-03-11'),
    updatedAt: new Date('2024-03-11'),
    isLiked: false,
  },
  {
    id: '2',
    userId: '2',
    userName: '사용자 2',
    title: 'TypeScript 학습 기록',
    content: 'TypeScript의 기본 개념을 정리해봤습니다.',
    likes: 3,
    commentsCount: 1,
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-03-10'),
    isLiked: false,
  },
  {
    id: '3',
    userId: '3',
    userName: '사용자 3',
    title: 'Quasar Framework 소개',
    content: 'Quasar의 강력한 기능들을 소개합니다.',
    likes: 7,
    commentsCount: 0,
    createdAt: new Date('2024-03-09'),
    updatedAt: new Date('2024-03-09'),
    isLiked: false,
  },
]
