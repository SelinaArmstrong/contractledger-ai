import Script from 'next/script';

const measurementId = 'G-CJ7W7K1KVY';
const publicPage = 'https://contractledger.selinaq.com/about';

export function AboutAnalytics() {
  return (
    <Script id="contractledger-analytics" strategy="afterInteractive">
      {`
        if (window.location.origin + window.location.pathname === ${JSON.stringify(publicPage)}) {
          window.dataLayer = window.dataLayer || [];
          function gtag() { window.dataLayer.push(arguments); }
          gtag('js', new Date());
          gtag('config', ${JSON.stringify(measurementId)}, {
            page_location: ${JSON.stringify(publicPage)},
            page_referrer: document.referrer ? new URL(document.referrer).origin : '',
            allow_google_signals: false,
            allow_ad_personalization_signals: false
          });

          const tag = document.createElement('script');
          tag.async = true;
          tag.src = ${JSON.stringify(`https://www.googletagmanager.com/gtag/js?id=${measurementId}`)};
          document.head.appendChild(tag);
        }
      `}
    </Script>
  );
}
