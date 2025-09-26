import React from 'react'
import Title from '../components/Title';
import { assets } from '../assets/assets';
import NewsletterBox from '../components/NewsletterBox';

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit beatae deserunt dignissimos ipsam ex sequi quae dolorem alias corporis eos illum, porro deleniti quas repellendus blanditiis obcaecati, quod, quam reprehenderit! A tempora quod molestiae sapiente?</p>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Minus, nobis? Omnis, asperiores doloribus optio culpa cum, tempore magni soluta laudantium similique voluptatum atque necessitatibus quibusdam saepe minus nihil vitae officiis dicta exercitationem excepturi eligendi nisi?</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, tempore itaque voluptatem explicabo optio, culpa, beatae doloribus ipsam reiciendis labore odit pariatur tempora facere repudiandae.</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Quality Assuarance:</b>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nemo similique ullam aperiam praesentium vero eveniet quam, id qui quas earum omnis ea impedit, voluptatem vitae!</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Convenience:</b>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, velit. Maiores voluptate doloremque reiciendis libero nulla dolor! Quam excepturi at obcaecati quis quae voluptatem blanditiis ea. Molestias?</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Exceptional Customer Service:</b>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Impedit vel maiores quaerat officiis dicta! In sunt consequuntur mollitia porro saepe facilis accusamus pariatur labore sed? Rem consequuntur et perferendis dignissimos?</p>
        </div>
      </div>

      <NewsletterBox />

    </div>
  )
}

export default About
