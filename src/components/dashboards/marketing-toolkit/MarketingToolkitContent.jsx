import React from 'react'
import UpgradeAccountSection from '../dashboard-menu/UpgradeAccountSection'
import logo from '../../../assets/builder_talks_logo.png'

const MarketingToolkitContent = () => {
    const steps = [
      {
        id: 1,
        title: "Step 1 : Update your company listing regularly",
        description:
          "Add new photos, Edit Your Listing to tell your company’s story. The more you post, the more page views you’ll get.",
      },
      {
        id: 2,
        title: "Step 2: Download the Builder talks for Business App.",
        description:
          "Use the Request A Review tool and download the Builder talks for Business App to quickly respond to homeowner messages and request reviews on the go. Incorporate the Builder talks logo on business cards, invoices and warranties to remind satisfied customers to write a review.",
      },
      {
        id: 3,
        title: "Step 3: Respond to your customer reviews.",
        description:
          "Companies who thank reviewers are seen to be more reputable. Praise your advocates and respond to reviews to turn a bad experience into a good outcome. Watch your reputation grow with every response.",
      },
      {
        id: 4,
        title: "Step 4:  Drive prospects to your reviews.",
        description:
          "There is no better endorsement than getting a great review. Put the Builder talks logo on brochures, flyers and advertising and add our Company Link to your web site. The more you promote your reputation, the more traffic you’ll generate.",
      },
    ];
  return (
    <div className="space-y-6">
      <UpgradeAccountSection />
      <div className="flex flex-col gap-12">
        <h3 className="text-3xl font-semibold uppercase">Marketing Toolkit</h3>
        <p>Generate Referrals Faster</p>

        {/* steps */}
        <div className="space-y-4">
          {steps.map((step, index) => {
            return (
              <div className="space-y-0.5">
                <p className="text-lg">
                  {step.title}
                </p>
                <p className="text-sm opacity-70">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* listing your builder talks profile */}
        <div className="space-y-1 mt-6">
          <p className="font-[500]">Listing your Builder talks profile</p>
          <p className="font-semibold text-lg">
            Getting satisfied customers to write reviews is easy with Builder
            talks!
          </p>
          <p className="text-sm opacity-70">
            Add a HomeStars seal to all printed materials and experience an
            increase in review volume and your ranking. The best materials to
            add the HomeStars seal are places where customers are sure to see
            it: your business card, invoices, estimate or quotation form, or
            sales literature.
          </p>
        </div>

        {/* read our reviews */}
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold">"Read our Reviews"</h3>
          <div className="flex items-center gap-3">
            <p>100x60</p>
            <p>400x200</p>
            <p>700x400</p>
            <p>.eps</p>
            <p>.pdf</p>
          </div>
          <img src={logo} alt="" className="w-[50%]" />
        </div>

        {/* social */}
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold">"Social"</h3>
          <div className="flex items-center gap-3">
            <p>16x16</p>
            <p>24x24</p>
            <p>32x32</p>
            <p>64x64</p>
            <p>128x128</p>
          </div>
          <img src={logo} alt="" className="w-[30%]" />
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-semibold">"Review Our Work"</h3>
          <div className="flex items-center gap-3">
            <p>200x43</p>
            <p>400x86</p>
            <p>600x129</p>
            <p>.eps</p>
            <p>.pdf</p>
          </div>
        </div>

        <div className="space-y-1">
          <p className='font-semibold'>Grow your reputation</p>
          <p className='text-sm opacity-70'>
            Highly-rated companies generate better ROI, experience greater
            customer satisfaction and repeat business. Drive visitors from your
            company website to your reviews on HomeStars with our "Reviews
            Widget".
          </p>
        </div>

        {/* options */}
        <div className='space-y-16 text-lg'>
          <p className='uppercase font-semibold'>Option 1 : Small Reviews Widget</p>
          <p className='uppercase font-semibold'>Option 2 : Large Reviews Widget</p>
          <p className='uppercase font-semibold'>Option 3 : Plain Link with no graphic</p>
          <p className='uppercase font-semibold'>Option 4 : Read our Reviews button</p>
          <p className='uppercase font-semibold'>Option 5 : Builder talks review our work button</p>
        </div>
      </div>
    </div>
  );
}

export default MarketingToolkitContent
