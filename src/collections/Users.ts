import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminField, isAdminOrSelf, isAdminUser } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Pengguna', plural: 'Pengguna' },
  admin: {
    hideAPIURL: true,
    useAsTitle: 'email',
    defaultColumns: ['nama', 'email', 'role'],
    group: 'Admin',
    description: 'Orang yang boleh masuk ke panel admin.',
    // Editor tidak melihat menu Pengguna.
    hidden: ({ user }) => !isAdminUser(user),
  },
  auth: true,
  access: {
    read: isAdminOrSelf,
    create: isAdmin,
    update: isAdminOrSelf,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      // Pengguna pertama otomatis menjadi Admin.
      async ({ data, operation, req }) => {
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', req })
          if (totalDocs === 0) data.role = 'admin'
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'nama',
      type: 'text',
      label: 'Nama',
      admin: { description: 'Nama orang yang memakai akun ini.' },
    },
    {
      name: 'role',
      type: 'select',
      label: 'Peran',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Admin (semua akses, termasuk kelola pengguna)', value: 'admin' },
        { label: 'Editor (hanya mengubah isi website)', value: 'editor' },
      ],
      access: {
        update: isAdminField,
      },
      admin: { description: 'Pilih Editor untuk pengurus yang hanya mengisi konten.' },
    },
  ],
}
