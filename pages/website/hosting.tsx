import type { NextPage } from 'next'
import Head from 'next/head'
import styles from '../../styles/Home.module.css'
import { client } from "../../utility/useContentful";

import ResponsiveAppBar from '../../components/responsiveAppBar'
import Footer from '../../components/footer'
import Hero from '../../sections/general/hero';
import Information from '../../sections/general/information';
import PriceCard from '../../components/priceCard';
import * as Unicons from '@iconscout/react-unicons';
import { Box } from '@mui/material';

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

const Hosting: NextPage = () => {  
  const iconSize = '30px';
  const iconColor = '#FF6565';

  const heroContent = {
    title: "Hosting",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla.",
  };

  const informationContent = {
    titleLeft: "Wat we doen",
    descriptionLeft: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla.",
    titleRight: "Voor wie",
    descriptionRight: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla.",
  };

  const priceCardContent = {
    cards : [
      {
        title: "Vedr Starter",
        description: "Ideaal voor kleinschalige websites (Ook voor WordPress blogs)",
        price: "4,99",
        primarySpecifications: [
          {
            icon: <Unicons.UilCloudCheck width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "2GB SSD Opslag"
          },
          {
            icon: <Unicons.UilGlobe width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Plaats voor 1 domein"
          },
          {
            icon: <Unicons.UilEnvelope width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Inclusief zakelijke e-mail"
          },
          {
            icon: <Unicons.UilCommentAltQuestion width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Actieve support"
          },
          {
            icon: <Unicons.UilTruck width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Gratis verhuisservice"
          },
          {
            icon: <Unicons.UilLock width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Inclusief SSL"
          },
        ],
        secondarySpecifications: [
          {
            icon: <Unicons.UilEnvelopes width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "10 e-mailadressen"
          },
          {
            icon: <Unicons.UilExchangeAlt width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "25GB dataverkeer"
          },
          {
            icon: <Unicons.UilFolderPlus width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "10 subdomeinen"
          },
          {
            icon: <Unicons.UilDatabase width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "1 database"
          },
          {
            icon: <Unicons.UilCube width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Alle CMS installatie met 1 klik"
          },
          {
            icon: <Unicons.UilLockAccess width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "DDoS protectie"
          },
        ],
      },
      {
        title: "Vedr Medium",
        description: "Perfect voor professionelere websites of kleine webshops",
        price: "9,99",
        primarySpecifications: [
          {
            icon: <Unicons.UilCloudCheck width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "5GB SSD Opslag"
          },
          {
            icon: <Unicons.UilGlobe width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Plaats voor 3 domein"
          },
          {
            icon: <Unicons.UilEnvelope width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Inclusief zakelijke e-mail"
          },
          {
            icon: <Unicons.UilCommentAltQuestion width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Actieve support"
          },
          {
            icon: <Unicons.UilTruck width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Gratis verhuisservice"
          },
          {
            icon: <Unicons.UilLock width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Inclusief SSL"
          },
        ],
        secondarySpecifications: [
          {
            icon: <Unicons.UilEnvelopes width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "20 e-mailadressen"
          },
          {
            icon: <Unicons.UilExchangeAlt width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "250GB dataverkeer"
          },
          {
            icon: <Unicons.UilFolderPlus width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "50 subdomeinen"
          },
          {
            icon: <Unicons.UilDatabase width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "3 database"
          },
          {
            icon: <Unicons.UilCube width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Alle CMS installatie met 1 klik"
          },
          {
            icon: <Unicons.UilLockAccess width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "DDoS protectie"
          },
        ],
      },
      {
        title: "Vedr Pro",
        description: "Voor de complexere websites of de grotere webshops",
        price: "14,99",
        primarySpecifications: [
          {
            icon: <Unicons.UilCloudCheck width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "10GB SSD Opslag"
          },
          {
            icon: <Unicons.UilGlobe width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Plaats voor 5 domein"
          },
          {
            icon: <Unicons.UilEnvelope width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Inclusief zakelijke e-mail"
          },
          {
            icon: <Unicons.UilCommentAltQuestion width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Actieve support"
          },
          {
            icon: <Unicons.UilTruck width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Gratis verhuisservice"
          },
          {
            icon: <Unicons.UilLock width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Inclusief SSL"
          },
        ],
        secondarySpecifications: [
          {
            icon: <Unicons.UilEnvelopes width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "40 e-mailadressen"
          },
          {
            icon: <Unicons.UilExchangeAlt width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Onbeperkt dataverkeer"
          },
          {
            icon: <Unicons.UilFolderPlus width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "100 subdomeinen"
          },
          {
            icon: <Unicons.UilDatabase width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "4 database"
          },
          {
            icon: <Unicons.UilCube width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Alle CMS installatie met 1 klik"
          },
          {
            icon: <Unicons.UilLockAccess width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "DDoS protectie"
          },
        ],
      },
    ]
  }
  
  return (
    <div className={styles.container}>
      <Head>
        <title>Hosting | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Hosting | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta property="og:url" content="https://vedr.nl/website/hosting"/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href="https://vedr.nl/website/hosting"></link>
        <link rel="icon" href="/icon-rond.svg" />
        </Head>
      <ResponsiveAppBar/>

      <main className={styles.main}>
        <Hero content={heroContent}></Hero>
        <Information content={informationContent} />


        <Box
        sx={{
          marginTop: '8rem',
          display: 'flex',
          flexDirection: {xs: 'column', md: 'row'},
          pl: {xs: '20px', lg: '120px'},
          pr: {xs: '20px', lg: '120px' }
        }}>
        {priceCardContent.cards.map((card:any) => (
            <PriceCard content={card} key={card.title} />
            ))}
        </Box>

      </main>

      <footer>
        <Footer/>
      </footer>
    </div>
  )
}

export default Hosting
