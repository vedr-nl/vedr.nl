import type { NextPage } from 'next'
import Head from 'next/head'
import ResponsiveAppBar from '../components/responsiveAppBar'
import styles from '../styles/Home.module.css'
import Hero from '../sections/contact/hero'
import Footer from '../components/footer'
import ContactForm from '../components/contactForm'
import React from 'react';
import * as Unicons from '@iconscout/react-unicons';
import IconNextToText from '../components/icon-next-to-text'

const infoContent = {
  leftIcon: <Unicons.UilEnvelope width={'50px'} height={'50px'} />,
  leftText: 'info@vedr.nl',
  leftUrlKind: 'mailto:',
  rigthIcon: <Unicons.UilPhone width={'50px'} height={'50px'} />,
  rightText: '+31 6 39089284',
  rightUrlKind: 'tel:',
}

const Contact: NextPage = () => {


    return (
      <div className={styles.container}>
      <Head>
        <title>Contact | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Over ons | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta property="og:url" content="https://vedr.nl/contact"/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href="https://vedr.nl/contact"></link>
        <link rel="icon" href="/icon-rond.svg" />
        </Head>
      <ResponsiveAppBar/>
  
        <main className={styles.main}>
        
        <Hero/>
        <IconNextToText content={infoContent}/>    

        <ContactForm/>
        </main>

        <footer>
        <Footer/>
      </footer>
  
      </div>
    )
  }
  
  export default Contact