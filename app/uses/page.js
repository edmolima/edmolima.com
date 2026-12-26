import categories from '../../data/uses'
import { pageMetadata } from '../../lib/site'

const description =
  'People often ask what I work with. This is the list.'

export const metadata = pageMetadata({
  title: 'Uses: the tools Edmo Lima works with',
  description,
  path: '/uses',
  og: 'uses',
})

export default function Uses() {
  return (
    <>
      <h1>Uses</h1>
      <p className="lead">{description}</p>
      <div className="sections">
        {categories.map(category => (
          <section key={category.name}>
            <h2>{category.name}</h2>
            <ul className="list">
              {category.items.map(item => (
                <li className="row" key={item.title}>
                  <div>
                    <a href={item.url}>{item.title}</a>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
