import React from 'react'
import Container from './Container'
import FooterTop from './ui/FooterTop'
import Logo from './Logo'
import SocialMedia from './ui/SocialMedia'

const Footer = () => {
  return (
    <footer className='bg-white border-t'>
        <Container>
            <FooterTop />
            <div className='py-12 grd grid-cols-1 lg:grid-cols-4 gap-8'>
              <div className='space-y-4'>
                <Logo />
                <p className='text-gray-600 text-sm'>Discover unique electronics and accessories at ShopFiti</p>
                <SocialMedia className='text-darkColor/50'
                iconClassName='border-darkColor/60 hover:border-shop_light_green hover:text-shop_dark_green'
                tooltipClassName='bg-shop_light_green text-white'
                />
              </div>
              <div></div>
              <div></div>
              <div></div>
            </div>
        </Container>
    </footer>
  )
}

export default Footer


// footer tags are best for seo purposes