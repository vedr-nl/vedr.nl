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

const WebDesign: NextPage = ({reviews}:any) => {  

  const heroContent = {
    title: "Webdesign",
    description: "Een sterk design bepaald de kwaliteit van jouw website, laat ons je helpen",
  };

  const informationContent = {
    titleLeft: "Wat we doen",
    descriptionLeft: `Samen met jou bespreken we wat je graag wilt hebben op de website en maken wij hiervoor een design. Hierbij zorgen we voor een design dat aansluit bij jouw huisstijl, maar ook rekening houd met de laatste trends.\n
    Het is ook erg belangrijk dat je website duidelijk is opgebouwd, zodat bezoekers snel zien wat je aanbied en wat je voor ze kunt betekenen. We werken in meerdere opleverrondes, zodat het design uiteindelijk helemaal naar wens is!
    `,
    titleRight: "Voor wie",
    descriptionRight: "Ideaal voor ondernemers die een nieuwe site willen laten bouwen die uniek is en geheel aansluit bij de manier waarop je je bedrijf wilt uiten. We denken graag met je mee om de mooiste resultaten te realiseren.",
  };
  
  return (
    <div className={styles.container}>
      <Head>
        <title>Website design | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Website design | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta property="og:url" content="https://vedr.nl/website/webdesign"/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href="https://vedr.nl/website/webdesign"></link>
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

export default WebDesign
