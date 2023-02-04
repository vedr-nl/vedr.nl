import type { NextPage } from 'next'
import Head from 'next/head'
import { client } from "../utility/useContentful";
import styles from '../styles/Home.module.css'
import React from 'react';

import ResponsiveAppBar from '../components/responsiveAppBar'
import { Hero, DigitalArt, HelpCompanyFurther, ImportantCards } from '../sections/home'
import Footer from '../components/footer'


export async function getStaticProps() {
  const reviews = await client.getEntries({
    content_type: "reviews",
  });

  const cases = await client.getEntries({
    content_type: "cases",
  });

  return {
    props: {
      reviews: reviews.items,
      cases: cases.items,
    },
  };
}

const Home: NextPage = ({reviews, cases}:any) => {  

  const heroContent = {
    title: "Internetbureau in Zeeland om jou verder te helpen",
    underTitle: "Ontdek waar we goed in zijn!"
  };

  const digitalArtContent = {
    image: { src: "/paintings-on-wall.svg", alt: "Bij Vedr maken wij digitale kunstwerken" },
    title: "Wij maken graag digitale",
    description: "Wij maken jouw wensen tot werkelijkheid. Jouw idee is ons streven. Samen gaan we aan de slag om al je wensen te realiseren.",
    buttonText: "Ons verhaal",
    buttonUrl: "/over-ons",
    expertises: [{label:'Websites', link:'/diensten#websites'}, {label:'Webshops', link:'/diensten#webshops'}, {label:'Wordpress', link:'/diensten#websites'}, {label:'Applicaties', link:'/diensten#applicaties'}, {label:'Webbeheer', link:'/diensten#webbeheer'}, {label:'Hosting', link:'/diensten#hosting'}]
  };

  const importantCardsContent = {
    cardContent: [
      {
          title: "Kwaliteit  🚀",
          description: "Wij staan achter ons werk. We bieden je een resultaat waar je blij van wordt.",
          order: 1
      },
      {
          title: "Flexibel  ⏰",
          description: "Werktijden nemen wij niet zo nauw. Als jij ons nodig hebt, staan we voor je klaar.",
          order: 2,
      },
      {
          title: "Net iets meer  💡",
          description: "Wij geven graag net dat ietsje meer, om zo het beste resultaat te behalen.",
          order: 3
      },
  ]}

  return (
    <div className={styles.container}>
      <Head>
        <title>Home | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Home | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta property="og:url" content="https://vedr.nl/"/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href="https://vedr.nl/"></link>
        <link rel="icon" href="/icon-rond.svg" />
        </Head>
      <ResponsiveAppBar/>

      <main className={styles.main}>
      
      <Hero content={heroContent} />
      <DigitalArt content={digitalArtContent} cases={cases} />
      <ImportantCards content={importantCardsContent} />
      <HelpCompanyFurther content={reviews} />
      
      </main>

      <footer>
        <Footer/>
      </footer>

    </div>
  )
}

export default Home
