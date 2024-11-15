export const GA_TRACKING_ID = 'G-BYJH6LDG8H'

export const pageview = url => {
  window.gtag('config', GA_TRACKING_ID, {
    page_path: url,
  })
}
