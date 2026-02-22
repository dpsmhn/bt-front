import React from 'react'
import { Button } from '../../ui/button';
import upgradeAccount from '../../../assets/dashboard/upgrade_account.png';

const UpgradeAccountSection = () => {
  return (
    <div className="border bg-green-100 flex items-center gap-5 rounded-lg p-5">
        <img src={upgradeAccount} alt="" />
      <div className="flex flex-col gap-2">
        <p className="text-green-500 font-semibold text-lg">
          Get your business noticed with a Builder talks account
        </p>
        <p className='text-sm opacity-70'>
          Getting exposure for your business can be tricky. Luckily, Builder
          talks is here to help. Target more areas with customized service
          areas, find new leads with more categories and improve your online
          presence with a personalized profile.
        </p>

        <div className='flex items-center gap-4 mt-2'>
            <Button className='border-green-500 hover:text-green-600 text-green-500' variant={'outline'}>See Preview</Button>
            <Button className='bg-green-500 hover:bg-green-600'>Upgrade Account</Button>
        </div>
      </div>
    </div>
  );
}

export default UpgradeAccountSection
