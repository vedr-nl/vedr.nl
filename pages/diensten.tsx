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
    title: "Als internetbureau zijn wij thuis in het realiseren van websites en webshops, het designen en onderhouden van websites en we bieden een sterke webhosting aan.",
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
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla.",
        pageItems: [
          {label: "WooCommerce", url: "/webshop/woocommerce"},
          {label: "Shopify", url: "/webshop/shopify"}
        ],
      },
      {
        id: "webbeheer",
        image: {src: "/icons/webmaster-icon.svg", alt:"Webmaster icon"},
        title: "Website beheer",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla.",
        pageItems: [
          {label: "Webbeheer", url: "/website/webbeheer"}
        ],
      },
      {
        id: "applicaties",
        image: {src: "/icons/webdevelopment-icon.svg", alt:"Web Development icon"},
        title: "Web development",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla.",
        pageItems: [
          {label: "Applicatie op maat", url: "/applicaties/op-maat"}
        ],
      },
      {
        id: "webdesign",
        image: {src: "/icons/webdesign-icon.svg", alt:"Webdesign icon"},
        title: "Webdesign",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla.",
        pageItems: [
          {label: "Website design", url: "/website/webdesign"}
        ],
      },
      {
        id: "hosting",
        image: {src: "/icons/hosting-icon.svg", alt:"Hosting icon"},
        title: "Webhosting",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla.",
        pageItems: [
          {label: "Website hosting", url: "/website/hosting"}
        ],
      },
    ]
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Diensten | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Diensten | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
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
