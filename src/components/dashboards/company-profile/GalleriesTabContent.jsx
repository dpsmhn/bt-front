import React from 'react'
import { Card, CardContent, CardHeader } from '../../ui/card'
import { Warning } from '@phosphor-icons/react';

const GalleriesTabContent = () => {
  return (
    <Card className="min-h-[250px] flex items-center justify-center">
      <div className='flex flex-col items-center justify-center gap-2'>
        <Warning size={60} className='text-gray-400' weight='fill'/>
        <p className="text-subtext text-center">
          Media galleries are not included in the basic plan <br /> <br />
          Consider the benefits of upgrading to a <br />{" "}
          <span className="text-primary">
            Premium Profile on Builder talks.
          </span>
        </p>
      </div>
    </Card>
  );
}

export default GalleriesTabContent
