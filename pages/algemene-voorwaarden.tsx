import type { NextPage } from 'next'
import Head from 'next/head'
import React from 'react';

import ResponsiveAppBar from '../components/responsiveAppBar'
import styles from '../styles/Home.module.css'
import  TitleText  from '../components/title-text'
import Footer from '../components/footer'
import { client } from '../utility/useContentful';

export async function getStaticProps() {
  const legalterms = await client.getEntries({
    content_type: "legalterms",
  });


  return {
    props: {
      legalterms: legalterms.items,
    },
  };
}

const Voorwaarden: NextPage = ({legalterms}:any) => {

console.log(legalterms);





    return (
        <div className={styles.container}>
        <Head>
          <title>Algemene voorwaarden | Vedr - Internetbureau in Zeeland</title>
          <meta name="description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
          <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
          <meta property="og:locale" content="nl_NL"/>
          <meta property="og:type" content="website"/>
          <meta property="og:title" content="Algemene voorwaarden | Vedr - Internetbureau in Zeeland"/>
          <meta property="og:description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
          <meta property="og:url" content="https://vedr.nl/algemene-voorwaarden"/>
          <meta property="og:site_name" content="Vedr"/>
          <meta property="og:image" content="/icon-rond.svg"/>
          <meta property="og:image:secure_url" content="/icon-rond.svg"/>
          <meta property="og:image:width" content="500"/>
          <meta property="og:image:height" content="500"/>
          <meta property="og:image:alt" content="Logo Vedr Rond"/>
          <meta property="og:image:type" content="vector"/>
          <link rel="canonical" href="https://vedr.nl/algemene-voorwaarden"></link>
          <link rel="icon" href="/icon-rond.svg" />
          </Head>
        <ResponsiveAppBar/>
    
          <main className={styles.main}>
          
          <TitleText content={legalterms[0].fields} />
    
          </main>
  
          <footer>
          <Footer/>
        </footer>
    
        </div>
      )
    }


export default Voorwaarden