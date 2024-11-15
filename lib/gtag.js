export const GA_TRACKING_ID = 'G-8ZGR1Y8S9G'

export const pageview = url => {
  window.gtag('config', GA_TRACKING_ID, {
    page_path: url,
  })
}
