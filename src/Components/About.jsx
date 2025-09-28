import { useGSAP } from '@gsap/react'
import React from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import AnimatedTitle from './AnimatedTitle';

gsap.registerPlugin(ScrollTrigger);

const About = () => {


    useGSAP(() => {
        const clipanimation =gsap.timeline({
            scrollTrigger: {
                trigger: '#clip',
                start: 'center center',
                end: '+=800 center',
                scrub: 0.5,
                pin: true,
                pinSpacing: true,
            }
        })
        clipanimation.to('.mask-clip-path', {
            width: '100vw',
            height: '100vh',
            borderRadius: '0',
        })
    })

  return (
    <div id="about" className='min-h-screen w-screen'>
        <div className='relative mb-8 mt-36 flex flex-col items-center gap-5'>
            <h2 className='font-general text-sm uppercase md:text-[10px]'>
                WelCome to DilKash GaMing
            </h2>
            <AnimatedTitle
          title="Disc<b>o</b>ver the world's <br/> largest shared <b>a</b>dventure"
          containerClass="mt-5 !text-black text-center"
        />
            
            <div className='absolute bottom-[-80dvh] left-1/2 w-full max-w-96 -translate-x-1/2 text-center font-circular-web text-lg md:max-w-[34rem]'>
                <p>The Game of Games begins-your life, now an epic Moment</p>

                <p>
                    Dilkash unites every player from countless games and platforms
                </p>

            </div>
            
        </div>
        <div className='h-dvh w-screen' id="clip">
            <div className='mask-clip-path about-image'>
                <img 
                src='img/about.webp'
                alt='Background'
                className='absolute left-0 top-0 size-full
                object-cover '/>
            </div>

        </div>
    </div>
  )
}

export default About