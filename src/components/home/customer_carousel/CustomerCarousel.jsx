import React from "react";
// import { DotButton, useDotButton } from "./EmblaCarouselDotButton";
import {
  PrevButton,
  NextButton,
  usePrevNextButtons,
} from "./CustomerCarouselArrowButtons";
import useEmblaCarousel from "embla-carousel-react";
import './customer_carousel.css'
import image from "../../../assets/builder_talks_hero.jpeg";
import customerProfile from "../../../assets/customer_profile.png";
import quote from "../../../assets/quotes.png";

import customer1 from "../../../assets/customers/customer1.png";
import customer2 from '../../../assets/customers/customer2.png'
import customer3 from "../../../assets/customers/customer3.png";
import customer4 from "../../../assets/customers/customer4.png";
import customer5 from "../../../assets/customers/customer5.png";

const CustomerCarousel = (props) => {
  const { slides, options } = props;
  const [emblaRef, emblaApi] = useEmblaCarousel(options);

//   const { selectedIndex, scrollSnaps, onDotButtonClick } =
//     useDotButton(emblaApi);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  return (
    <section className="customer_carousel">
      <div className="flex items-start mt-6 lg:gap-16">
        <div className="flex flex-col gap-8">
          <img
            src={customer1}
            alt=""
            className="rounded-sm  object-cover hidden lg:block"
          />

          <img
            src={customer2}
            alt=""
            className="w-32 h-20 rounded-lg object-cover mx-10 hidden lg:block"
          />
        </div>
        <div className="embla__viewport" ref={emblaRef}>
          <div className="embla__container">
            {slides.map((index) => (
              <div className="embla__slide" key={index}>
                <div className="embla__slide__number">
                  <div className="lg:ml-8">
                    <div className="lg:w-[70%] py-3">
                      <img
                        src={quote}
                        alt="quotes"
                        className="w-12 h-9 rotate-180"
                      />
                    </div>
                    <div className="flex items-center justify-center lg:justify-start gap-2">
                      <img
                        src={customerProfile}
                        alt="customer profile"
                        className="lg:size-12 size-16 object-cover"
                      />
                      <div>
                        <p className="font-semibold uppercase text-sm">
                          Ed Strickland
                        </p>
                        <p className="opacity-70 text-sm">Calgary, Alberta</p>
                      </div>
                    </div>
                    <p className="mt-3 text-[14px] font-normal text-center lg:text-start lg:text-[20px] lg:w-[70%]">
                      "Picked a plumbing contractor, based on builder talks high
                      ratings, to replace an aging hot water tank...choice did
                      not disappoint, Duke's Plumbing in Calgary provided me
                      with excellent service is all ways!"
                    </p>
                    <div className="lg:w-[70%] py-3 flex items-center justify-end">
                      <img
                        src={quote}
                        alt="quotes"
                        className="lg:w-12 lg:h-9 rotate-0 w-12"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8 items-center justify-center absolute right-5">
          <img
            src={customer3}
            alt=""
            className="size-20  object-cover hidden lg:block rounded-lg"
          />

          <div className="flex items-center gap-10">
            <img
              src={customer4}
              alt=""
              className="size-20  object-cover hidden lg:block rounded-lg"
            />
            <img
              src={customer5}
              alt=""
              className="size-28  object-cover hidden lg:block rounded-lg"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center mt-4 lg:mt-0">
        <div className="flex items-center justify-center gap-8">
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>
      </div>
    </section>
  );
};

export default CustomerCarousel;
