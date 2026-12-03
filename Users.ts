import type { CollectionConfig } from 'payload'

const isAppUser = (user: unknown): user is { id: string | number; collection: 'users' } =>
  Boolean(
    user &&
    typeof user === 'object' &&
    'collection' in user &&
    user.collection === 'users' &&
    'id' in user,
  )

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    tokenExpiration: 60 * 60 * 24 * 7,
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
  },
  access: {
    create: () => true,
    read: ({ req }) => (isAppUser(req.user) ? { id: { equals: req.user.id } } : false),
    update: ({ req }) => (isAppUser(req.user) ? { id: { equals: req.user.id } } : false),
    delete: ({ req }) => (isAppUser(req.user) ? { id: { equals: req.user.id } } : false),
  },
  admin: {
    hidden: true,
    useAsTitle: 'email',
  },
  fields: [
    {
      name: 'displayName',
      type: 'text',
      required: true,
      maxLength: 80,
    },
    {
      name: 'birthDate',
      type: 'date',
    },
    {
      name: 'notifications',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
