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

const Shopify: NextPage = ({reviews}:any) => {  

  const heroContent = {
    title: "Shopify webshop",
    description: "Zonder zorgen starten met een webshop",
  };

  const informationContent = {
    titleLeft: "Wat we doen",
    descriptionLeft: 
    `Ben jij een beginnend ondernemer die online wilt gaan verkopen? Dan is Shopify misschien wel interessant voor jou! Eenvoudig, snel en overzichtelijk, dat is waar je aan moet denken bij Shopify. We maken onze webshops instapklaar, zo kan je gelijk live na oplevering!.\n
    Het enige wat we van jou is een mening, wij geven namelijk een honderdtal template opties waar je uit kan kiezen. Dit zal de globale uitstraling beslissen van de webshop. Wij werken met templates, omdat dit snel resultaat bied en jij minder betaald. Heb je toch liever een webshop die geheel naar eigen design is, volledig is opgebouwd door ons? Bekijk dan eens onze dienst Woocommerce.\n
    Heb jij een webshop nodig met niet al teveel fancy functionaliteiten, dan is Shopify de beste keuze voor jou! Wil je graag nog eens wat meer info horen over de verschillen tussen WooCommerce en Shopify? Neem dan contact met ons op, wij geven je graag meer informatie.\n
    Ben je benieuwd wat we voor je kunnen betekenen? Neem dan nu contact met ons op om een vrijblijvende offerte te ontvangen!
    `,       
    titleRight: "Voor wie",
    descriptionRight: "Ben jij een startende ondernemer en wil je graag een kleine webshop beginnen? Dan is Shopify de beste optie voor jou. Door de gemakkelijke gebruiksvriendelijkheid voeg jij zonder probleem nieuwe producten toe en is het bijhouden van de voorraad geen enkel probleem.",
  };
  
  
  return (
    <div className={styles.container}>
      <Head>
        <title>Shopify webshop | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Shopify webshop | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta property="og:url" content="https://vedr.nl/webshop/shopify"/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href="https://vedr.nl/webshop/shopify"></link>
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

export default Shopify
