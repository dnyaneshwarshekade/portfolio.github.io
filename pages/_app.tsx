import "animate.css";
import "tippy.js/dist/tippy.css";
import "styles/globals.css";

import Navigation from "components/Navigation";
import NoSSR from "components/NoSSR";
import ThemeProvider from "contexts/ThemeProvider";
import type { AppProps } from "next/app";
import Head from "next/head";
import { useRouter } from "next/router";

const App = ({ Component, pageProps }: AppProps) => {
  const router = useRouter();

  return (
    <>
      <Head>
      <title>Dnyaneshwar Shekade&apos;s - Portfolio</title>
      </Head>

      <ThemeProvider>
        <Component {...pageProps} />

        {router.pathname === "/" && (
          <NoSSR>
            <Navigation />
          </NoSSR>
        )}
      </ThemeProvider>
    </>
  );
};

export default App;