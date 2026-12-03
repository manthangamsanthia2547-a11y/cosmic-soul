import { appAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'
import DashboardClient from '@/components/cosmic/DashboardClient'

export default async function DashboardPage() {
  const user = await appAuth.currentUser()
  if (!user) return <DashboardClient user={null} readings={[]} />
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'readings',
    overrideAccess: false,
    user,
    limit: 30,
    sort: '-createdAt',
  })
  return (
    <DashboardClient
      user={{
        displayName: user.displayName,
        email: user.email,
        birthDate: user.birthDate,
      }}
      readings={docs.map((doc) => ({
        id: String(doc.id),
        title: doc.title,
        type: doc.type,
        summary: doc.summary,
        createdAt: doc.createdAt,
        favorite: Boolean(doc.favorite),
      }))}
    />
  )
}
