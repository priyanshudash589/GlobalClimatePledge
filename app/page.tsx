import MetricsSection from '@/components/metricsSection'
import PledgeCard from '@/components/pledgeCard'
import PledgeForm from '@/components/pledgeForm'
import PledgeWall from './pledge-wall/page'

export default function Home() {
  return (
    <main>
      <PledgeForm />
      <MetricsSection/>
      <PledgeWall/>
    </main>
  )
}
