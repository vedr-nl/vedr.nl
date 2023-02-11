import type { NextPage } from 'next'
import Head from 'next/head'
import ResponsiveAppBar from '../components/responsiveAppBar'
import styles from '../styles/Home.module.css'
import Footer from '../components/footer'
import Cases from '../sections/werk/cases'
import { Hero } from '../sections/diensten'
import React from 'react'
import { client } from '../utility/useContentful'
import { HelpCompanyFurther } from '../sections/home'

export async function getStaticProps() {
  const cases = await client.getEntries({
    content_type: "cases",
  });
  const reviews = await client.getEntries({
    content_type: "reviews",
  });

  return {
    props: {
      cases: cases.items,
      reviews: reviews.items,
    },
  };
}

const Werk: NextPage = ({cases, reviews}:any) => {

  const heroContent = {
    title: "Graag delen we onze gemaakte projecten met jou! Neem een kijkje hieronder om te ontdekken of wij misschien ook voor jou iets kunnen betekenen.",
  };    
 
    return (
      <div className={styles.container}>
      <Head>
        <title>Deze projecten gingen jou voor | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Deze projecten gingen jou voor | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta property="og:url" content="https://vedr.nl/werk"/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href="https://vedr.nl/werk"></link>
        <link rel="icon" href="/icon-rond.svg" />
        </Head>
      <ResponsiveAppBar/>
  
        <main className={styles.main}>
        
        <Hero content={heroContent}/>
        <Cases cases={cases} />
        <HelpCompanyFurther content={reviews}/>
  
  
        </main>

        <footer>
        <Footer/>
      </footer>
  
      </div>
    )
  }
  
  export default Werk