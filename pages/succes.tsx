import type { NextPage } from 'next'
import Head from 'next/head'
import ResponsiveAppBar from '../components/responsiveAppBar'
import styles from '../styles/Home.module.css'
import Footer from '../components/footer'
import React from 'react';
import { Button, Typography } from '@mui/material'
import * as Unicons from '@iconscout/react-unicons';

const Succes: NextPage = () => {

 
    return (
      <div className={styles.container}>
      <Head>
        <title>Gelukt! | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Gelukt! | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta property="og:url" content="https://vedr.nl/succes"/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <meta name="robots" content="noindex"/>
        <link rel="canonical" href="https://vedr.nl/succes"></link>
        <link rel="icon" href="/icon-rond.svg" />
        </Head>
      <ResponsiveAppBar/>
  
        <main className={styles.main}>
        
        <Unicons.UilCheckCircle width="125px" height="125px" style={{ color: "#FF6565" }} />
        <Typography variant='h1'>Succes!</Typography>
        <br/>
        <Button variant='dark'>Keer terug naar home</Button>

        </main>

        <footer>
        <Footer/>
      </footer>
  
      </div>
    )
  }
  
  export default Succes