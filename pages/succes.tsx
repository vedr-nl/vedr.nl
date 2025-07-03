import type { NextPage } from 'next'
import Head from 'next/head'
import ResponsiveAppBar from '../components/responsiveAppBar'
import styles from '../styles/Home.module.css'
import Footer from '../components/footer'
import React from 'react';
import { Button, Typography } from "@mui/material";
import Link from "next/link";
import { CircleCheck } from "lucide-react";

const Succes: NextPage = () => {
  return (
    <div className={styles.container}>
      <Head>
        <title>Gelukt! | Vedr - Internetbureau in Zeeland</title>
        <meta
          name="description"
          content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"
        />
        <meta
          name="robots"
          content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"
        />
        <meta property="og:locale" content="nl_NL" />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Gelukt! | Vedr - Internetbureau in Zeeland"
        />
        <meta
          property="og:description"
          content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"
        />
        <meta property="og:url" content="https://vedr.nl/succes" />
        <meta property="og:site_name" content="Vedr" />
        <meta name="robots" content="noindex" />
        <link rel="canonical" href="https://vedr.nl/succes"></link>
        <link rel="icon" href="/icon-rond.svg" />
      </Head>
      <ResponsiveAppBar />

      <main className={styles.main}>
        <CircleCheck size={125} style={{ color: "#FF6565" }} />
        <Typography variant="h1">Succes!</Typography>
        <br />
        <Link href="/">
          <Button variant="dark">Keer terug naar home</Button>
        </Link>
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};
  
  export default Succes