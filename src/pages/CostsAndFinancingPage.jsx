import React from 'react'
import CostsAndFinancingHeader from '../components/costs_and_financing/CostsAndFinancingHeader'
import CostsAndFinancingSteps from '../components/costs_and_financing/CostsAndFinancingSteps'
import SuccessStories from '../components/costs_and_financing/SuccessStories'
import ConnectNewCustomers from '../components/costs_and_financing/ConnectNewCustomers'
import CTASection from '../components/costs_and_financing/CTASection'
import QuestionSection from '../components/costs_and_financing/QuestionSection'

const CostsAndFinancingPage = () => {
  return (
    <div className=''>
      <CostsAndFinancingHeader/>
      <CostsAndFinancingSteps/>
      <SuccessStories/>
      <ConnectNewCustomers/>
      <CTASection/>
      <QuestionSection/>
    </div>
  )
}

export default CostsAndFinancingPage
