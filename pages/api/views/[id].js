const { google } = require('googleapis')

let jwt

try {
  const scopes = 'https://www.googleapis.com/auth/analytics.readonly'
  const auth = require('../../../auth.json')
  jwt = new google.auth.JWT(auth.client_email, null, auth.private_key, scopes)
} catch (e) {
  console.error(
    'Google Analytics API disabled due to missing Service Account Credentials'
  )
}

async function getData(id) {
  await jwt.authorize()

  const analyticsData = google.analyticsdata('v4')
  const propertyId = '9947637706'

  const result = await analyticsData.runReport({
    auth: jwt,
    property: `properties/${propertyId}`,
    requestBody: {
      dateRanges: [{ startDate: '2009-07-02', endDate: 'today' }],
      metrics: [{ name: 'screenPageViews' }],
      dimensions: [{ name: 'pagePath' }],
      dimensionFilter: {
        orGroup: {
          filters: [
            {
              fieldName: 'pagePath',
              stringFilter: {
                matchType: 'EXACT',
                value: `/${id}`,
              },
            },
            {
              fieldName: 'pagePath',
              stringFilter: {
                matchType: 'EXACT',
                value: `/${id}/`,
              },
            },
          ],
        },
      },
    },
  })

  // Aggregate the results
  const rows = result.data.rows || []
  const totalViews = rows.reduce((total, row) => {
    const value = parseInt(row.metricValues[0].value, 10) || 0
    return total + value
  }, 0)

  return totalViews
}

export default async function getViews({ query: { id } }, res) {
  try {
    const views = await getData(id)
    res.status(200).json({ views })
  } catch (e) {
    console.error('Error fetching views:', e.message)
    res.status(500).json({ message: e.message })
  }
}
