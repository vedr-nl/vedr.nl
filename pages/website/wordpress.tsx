import type { NextPage } from 'next'
import Head from 'next/head'
import styles from '../../styles/Home.module.css'
import { client } from "../../utility/useContentful";
import React from 'react';

import ResponsiveAppBar from '../../components/responsiveAppBar'
import Footer from '../../components/footer'
import Hero from '../../sections/general/hero'
import Information from '../../sections/general/information'
import HelpCompanyFurther from '../../sections/home/help-company-further';

export async function getStaticProps() {
  const reviews = await client.getEntries({
    content_type: "reviews",
  });

  return {
    props: {
      reviews: reviews.items,
    },
  };
}

const Wordpress: NextPage = ({reviews}:any) => {  

  const heroContent = {
    title: "Wordpress website",
    description: "Een van de meest gebruikte opties voor het realiseren van websites",
  };

  const informationContent = {
    titleLeft: "Wat we doen",
    descriptionLeft: 
    `Het voordeel van een WordPress website is, is dat deze beheerbaar is. Wat wil dat zeggen? Na het opleveren van de website kun je zelf erg gemakkelijk zonder programmeerkunsten tekst aanpassen of afbeeldingen wijzigen.\n
    Met WordPress bouwen wij overigens ook in korte tijd kwalitatieve websites voor een laag tarief. We geven je dan keuze uit een groot aantal templates, dit zijn vooraf gemaakte websites, die we dan voor jou aanpassen naar wens.\n
    Wil je liever een wat geavanceerdere website, die er net een tikje meer uitspringt dan de normale websites, dan kun je ook kiezen om samen met ons je website geheel naar wens te designen. We bouwen dan deze vanaf nul op tot een prachtige website!\n
    Klinkt dit voor jou interessant? Neem dan nu contact met ons op om een vrijblijvende offerte te ontvangen!
    `,
    titleRight: "Voor wie",
    descriptionRight: "Een Wordpress website is de beste optie voor ondernemers die graag zelf hun website willen onderhouden. Het is daarnaast ook de goedkoopste optie met de snelste levertijd.",
  };
  
  return (
    <div className={styles.container}>
      <Head>
        <title>Wordpress website | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Wordpress website | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta property="og:url" content="https://vedr.nl/website/wordpress"/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href="https://vedr.nl/website/wordpress"></link>
        <link rel="icon" href="/icon-rond.svg" />
        </Head>
      <ResponsiveAppBar/>

      <main className={styles.main}>
        <Hero content={heroContent}></Hero>
        <Information content={informationContent} />
        <HelpCompanyFurther content={reviews} />
      </main>

      <footer>
        <Footer/>
      </footer>
    </div>
  )
}

export default Wordpress
