import type { NextPage } from 'next'
import Head from 'next/head'
import React from 'react';

import ResponsiveAppBar from '../components/responsiveAppBar'
import styles from '../styles/Home.module.css'
import { Aangenaam, Aanpak, VisieMissie } from '../sections/over-ons'
import Footer from '../components/footer'

const OverOns: NextPage = () => {

  const aangenaamContent = {
    title: "Aangenaam",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla. ",
    employees: [
      {name: "Jarno Bakker", description: "Deze tekst toont alleen als je over de foto heen hovert."},
      {name: "Joey de Jonge", description: "Deze tekst toont alleen als je over de foto heen hovert."}
    ]
  };

  const visieMissieContent = {
    values: [
      {title: "Onze missie", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla."},
      {title: "Onze visie", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla."}
  ]};

  const aanpakContent = {
    image: { src: "/aanpak.svg", alt: "Aanpak bij Vedr" },
    intro: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium.",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla.",
    points: [
      { title: "1. Analyseren", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla. " },
      { title: "2. Gesprek", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla. " },
      { title: "3. Realisatie", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla. " },
      { title: "4. Oplevering", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla. " },
    ]
  }

  
    return (
      <div className={styles.container}>
      <Head>
        <title>Over ons | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Over ons | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta property="og:url" content="https://vedr.nl/over-ons"/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href="https://vedr.nl/over-ons"></link>
        <link rel="icon" href="/icon-rond.svg" />
        </Head>
      <ResponsiveAppBar/>
  
        <main className={styles.main}>
        
        <Aangenaam content={aangenaamContent} />
        <VisieMissie content={visieMissieContent}/>
        <Aanpak content={aanpakContent} /> 
  
        </main>

        <footer>
        <Footer/>
      </footer>
  
      </div>
    )
  }
  
  export default OverOns