import type { NextPage } from 'next'
import Head from 'next/head'
import ResponsiveAppBar from '../components/responsiveAppBar'
import styles from '../styles/Home.module.css'
import Hero from '../sections/werk/hero'
import Cases from '../sections/werk/cases'
import Footer from '../components/footer'

const Werk: NextPage = () => {

    const casesContent = {
        image: { src: "/cases.svg", alt: "Cases bij Vedr" },
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla.",
        bekijken: [{label:'Websites', link:'/diensten#websites'}]

      }
    
 
    return (
      <div className={styles.container}>
      <Head>
        <title>Werk | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Werk | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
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
        
        <Hero />
        <Cases content={casesContent} />
  
  
        </main>

        <footer>
        <Footer/>
      </footer>
  
      </div>
    )
  }
  
  export default Werk