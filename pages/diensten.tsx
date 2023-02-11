import type { NextPage } from 'next'
import Head from 'next/head'
import { client } from "../utility/useContentful";
import styles from '../styles/Home.module.css'

import ResponsiveAppBar from '../components/responsiveAppBar'
import { Expertises, Hero } from '../sections/diensten'
import Footer from '../components/footer'
import { HelpCompanyFurther } from '../sections/home';
import React from 'react';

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

const Diensten: NextPage = ({reviews}:any) => {  

  const heroContent = {
    title: "Wij zijn goed in het creëren van prachtige websites, webshops en kwalitatieve webapplicaties.",
  };

  const expertisesContent = {
    expertises: [
      {
        id: "websites",
        image: {src: "/icons/website-icon.svg", alt:"Website icon"},
        title: "Website ontwikkeling",
        description: "Tegenwoordig is een website cruciaal om te hebben voor je bedrijf. Het is het nieuwe visitekaartje, maar dan digitaal! Neem een kijkje bij ons aanbod.",
        pageItems: [
          {label: "Op maat", url: "/website/op-maat"},
          {label: "Wordpress", url: "/website/wordpress"}
        ],
      },
      {
        id: "webshops",
        image: {src: "/icons/webshop-icon.svg", alt:"Webshop icon"},
        title: "Webshop ontwikkeling",
        description: "Producten online verkopen? Dan ben je waarschijnlijk op zoek naar een mooie webshop! Wij bouwen de mooiste webshops met WooCommerce of Shopify.",
        pageItems: [
          {label: "WooCommerce", url: "/webshop/woocommerce"},
          {label: "Shopify", url: "/webshop/shopify"}
        ],
      },
      {
        id: "webbeheer",
        image: {src: "/icons/webmaster-icon.svg", alt:"Webmaster icon"},
        title: "Website beheer",
        description: "Wij helpen jou met het beheren van je website. We zijn verantwoordelijk voor de oplossing van technische problemen van de site.",
        pageItems: [
          {label: "Webbeheer", url: "/website/webbeheer"}
        ],
      },
      {
        id: "applicaties",
        image: {src: "/icons/webdevelopment-icon.svg", alt:"Web Development icon"},
        title: "Web development",
        description: "Heb jij een idee voor een digitaal product of oplossing dat je wilt laten uitwerken tot werkelijkheid? Wij van Vedr helpen je graag verder. ",
        pageItems: [
          {label: "Applicatie op maat", url: "/applicaties/op-maat"}
        ],
      },
      {
        id: "webdesign",
        image: {src: "/icons/webdesign-icon.svg", alt:"Webdesign icon"},
        title: "Webdesign",
        description: "Het ontwerpen van een website doen wij graag. We houden rekening met de laatste trends en zorgen voor een hoge gebruiksvriendelijkheid.",
        pageItems: [
          {label: "Website design", url: "/website/webdesign"}
        ],
      },
      {
        id: "hosting",
        image: {src: "/icons/hosting-icon.svg", alt:"Hosting icon"},
        title: "Webhosting",
        description: "Om bezoekers je website te kunnen laten zien, moet deze online staan. Wij bieden verschillende plannen aan, waar je jouw website op kan hosten voor een lage prijs!",
        pageItems: [
          {label: "Website hosting", url: "/website/hosting"}
        ],
      },
    ]
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Wat we voor je kunnen doen | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Wat we voor je kunnen doen | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta property="og:url" content="https://vedr.nl/diensten"/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href="https://vedr.nl/diensten"></link>
        <link rel="icon" href="/icon-rond.svg" />
        </Head>
      <ResponsiveAppBar/>

      <main className={styles.main}>
        <Hero content={heroContent} />
        <Expertises content={expertisesContent} />
        <HelpCompanyFurther content={reviews} />
      </main>

      <footer>
        <Footer/>
      </footer>
    </div>
  )
}

export default Diensten
