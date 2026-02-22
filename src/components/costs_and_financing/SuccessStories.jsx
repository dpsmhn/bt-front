import React from 'react'
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';
import Step1 from '../../assets/costs_and_financing/step1.png'

const SuccessStories = () => {
  return (
    <div className="bg-[#FFFCEC] h-[100dvh] flex items-center justify-center">
      <div className="flex items-center gap-10 w-4/5 mx-auto">
        <div className="flex flex-col gap-2 w-[20%]">
          <h3 className="uppercase font-semibold text-4xl">Success Stories</h3>
          <p className="opacity-70">5.9 Lakh+ Advertisers</p>
          <Button>See All Stories</Button>
        </div>

        <div className="grid grid-cols-3 gap-4 w-[80%]">
            {
                Array.from({length : 3}).map((_,index)=>{
                    return (
                      <div key={index} className="flex flex-col gap-3 border rounded-lg">
                        <img
                          src={Step1}
                          alt="image"
                          className="object-cover w-full rounded-lg"
                        />
                        <div className="px-4 py-3 flex flex-col gap-2">
                          <div>
                            <h3 className="uppercase text-3xl font-semibold">
                              Adamhud
                            </h3>
                            <p>Chhabria and Sons</p>
                            <p>Designer Tile Dealers</p>
                          </div>

                          <div>
                            <h4 className='text-2xl font-normal'>Customer since 12 years</h4>
                            <Link className="text-primary" to={"#"}>
                              Visit Business
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                })
            }
          
        </div>
      </div>
    </div>
  );
}

export default SuccessStories
