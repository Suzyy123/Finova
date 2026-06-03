import React from 'react'
import { StatCard } from './StatCard';
import { ActivityGraph } from '../ActivityGraph';
import UsageRadar from './UsageRadar';
import { RecentTransaction } from './RecentTransaction';

const Grid = () => {
  return (
    <div className='px-4 grid gap-3 grid-cols-12'>
    <StatCard/>
    <ActivityGraph/>
    <UsageRadar/>
    <RecentTransaction/>
    </div>
  )
}

export default Grid;
