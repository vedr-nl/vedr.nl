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

const WooCommerce: NextPage = ({reviews}:any) => {  

  const heroContent = {
    title: "WooCommerce webshop",
    description: "Ideaal om te gebruiken in combinatie met een Wordpress website",
  };

  const informationContent = {
    titleLeft: "Wat we doen",
    descriptionLeft: 
    `Producten online verkopen? Dan ben je waarschijnlijk op zoek naar een mooie webshop! Wij maken onze webshops instapklaar in WordPress met WooCommerce, zo is de webshop makkelijk te beheren.\n
    Eerst gaan we samen met jou kijken welke stijl je de webshop wilt geven, zodat deze mooi aansluit op je bedrijf. Vervolgens gaan wij nog wat vragen stellen over hoe jij je producten wilt verkopen, zodat wij alle instellingen naar wens kunnen configureren.\n
    Ook zorgen wij dat al je producten netjes op de webshop geplaatst worden en we geven we je een uitleg over de basics. Denk hierbij aan het aanpassen, toevoegen en verwijderen van producten.\n
    Ben je benieuwd wat we voor je kunnen betekenen? Neem dan nu contact met ons op om een vrijblijvende offerte te ontvangen!
    `,    
    titleRight: "Voor wie",
    descriptionRight: "Voor ondernemers die een grote en stabiele webshop willen met een gespecialiseerd design. Daarnaast geef WooCommerce genoeg mogelijkheden om uit te breiden in de toekomst.",
  };
  
  return (
    <div className={styles.container}>
      <Head>
        <title>WooCommerce webshop | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="WooCommerce webshop | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta property="og:url" content="https://vedr.nl/webshop/woocommerce"/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href="https://vedr.nl/webshop/woocommerce"></link>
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

export default WooCommerce
