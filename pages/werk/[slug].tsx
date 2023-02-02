import { NextPage } from "next"
import Head from "next/head"
import Footer from "../../components/footer"
import ResponsiveAppBar from "../../components/responsiveAppBar"
import styles from '../../styles/Home.module.css'
import { client } from "../../utility/useContentful"
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'

export async function getStaticPaths() {
    const cases = await client.getEntries({
        content_type: "cases",
      });

    const paths = cases.items.map((item:any) => {
      console.log(item)
      return {
        params: {
          slug: item.fields.slug 
        }
      }
    })

    return {
        paths,
        fallback: false
    }
}

export async function getStaticProps({ params }:any) {
    const { items } = await client.getEntries({
        content_type: "cases",
        'fields.slug': params.slug
      });

      return {
        props: { cases: items[0] }
      }
}


const Werk: NextPage = ({cases}:any) => {  

    const { title, category, customerName, caseDescription, image, introShort, slug, websiteUrl } = cases.fields

    console.log(cases)
    let url = "https://vedr.nl/werk/" + slug
    let ogTitle = title + " | Vedr - Internetbureau in Zeeland"
    return (
      <div className={styles.container}>
      <Head>
        <title>{title} | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content={ogTitle}/>
        <meta property="og:description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta property="og:url" content={url}/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href={url}></link>
        <link rel="icon" href="/icon-rond.svg" />
        </Head>
      <ResponsiveAppBar/>
  
        <main className={styles.main}>

          {documentToReactComponents(caseDescription)}
        
        </main>

        <footer>
        <Footer/>
      </footer>
  
      </div>
    )
  }
  
  export default Werk