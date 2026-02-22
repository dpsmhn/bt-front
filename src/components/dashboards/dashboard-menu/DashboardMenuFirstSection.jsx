import { Eye, MessageCircleMore, MessageSquarePlus } from 'lucide-react';
import React from 'react'

const DashboardMenuFirstSection = () => {
    const items = [
      {
        id: 1,
        count: 0,
        name: "Total Reviews",
        color: "bg-orange-100",
        icon: MessageSquarePlus,
        icon_color: "text-orange-500",
      },
      {
        id: 2,
        count: 0,
        name: "Leads",
        color: "bg-green-100",
        icon: MessageCircleMore,
        icon_color: "text-green-500",
      },
      {
        id: 3,
        count: 21,
        name: "Page Visits",
        color: "bg-purple-100",
        icon: Eye,
        icon_color: "text-purple-500",
      },
    ];
  return (
    <div className='grid grid-cols-3 gap-3'>
      {
        items.map((item, index) => (
          <div key={index} className={`${item.color} flex items-center justify-center gap-5 rounded-md py-4`}>
            <div className='size-20 bg-white flex justify-center items-center rounded-full'>
              <item.icon size={28}  className={`${item.icon_color}`}/>
            </div>

            <div className='flex flex-col gap-2'>
                <p className='text-4xl font-bold'>{item.count}</p>
                <p className='opacity-80 text-sm'>{item.name}</p>
            </div>
          </div>
        ))
      }
    </div>
  )
}

export default DashboardMenuFirstSection
