import type { Access, CollectionBeforeValidateHook, CollectionConfig } from 'payload'

const ownRecords: Access = ({ req }) => {
  if (req.user?.collection !== 'users') return false
  return { owner: { equals: req.user.id } }
}

const assignOwner: CollectionBeforeValidateHook = ({ data, req, operation }) => {
  if (operation === 'create' && req.user?.collection === 'users') {
    return { ...data, owner: req.user.id }
  }
  return data
}

export const Readings: CollectionConfig = {
  slug: 'readings',
  access: {
    create: ({ req }) => req.user?.collection === 'users',
    read: ownRecords,
    update: ownRecords,
    delete: ownRecords,
  },
  admin: {
    hidden: true,
    useAsTitle: 'title',
  },
  hooks: {
    beforeValidate: [assignOwner],
  },
  fields: [
    {
      name: 'owner',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      index: true,
      access: {
        create: ({ req }) => req.user?.collection === 'users',
        update: () => false,
      },
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: ['zodiac', 'tarot', 'mbti', 'birth', 'love', 'career', 'numerology'],
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      maxLength: 120,
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      maxLength: 1200,
    },
    {
      name: 'cardNames',
      type: 'text',
      hasMany: true,
    },
    {
      name: 'favorite',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
  timestamps: true,
}
