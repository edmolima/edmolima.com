# edmolima.com

> My personal website <3

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%edmolima%edmolima.com)

## Technology stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router) and [React](https://react.dev/)
- **Styling:** plain CSS, in `app/globals.css`
- **Content:** Markdown, highlighted at build time with [Shiki](https://shiki.style/)
- **Email:** [Resend](https://resend.com/)
- **Deployment:** [Vercel](https://vercel.com/)

## Running locally

1. Clone this repo:

```sh
$ git clone https://github.com/edmolima/edmolima.com.git
```

2. Then go to the project's folder:

```sh
cd edmolima.com
```

3. Install all dependencies:

```sh
npm install
```

4. Run locally:

```sh
npm run dev
```

The contact form needs two variables in `.env`: `RESEND_API_KEY` and `RESEND_DESTINATION_EMAIL`.

## File structure

- `app`: pages, layout and global styles
- `articles`: one Markdown file per post
- `components`: header controls, quick menu and contact form
- `data`: career, projects, talks and uses
- `lib`: Markdown pipeline, metadata and structured data
- `public`: images and fonts

### Article frontmatter

| Field | Use |
| --- | --- |
| `title`, `description`, `date`, `image` | Required |
| `lang` | `en` (default) or `pt-BR` |
| `canonical_url` | Original URL, when first published in Creditas Tech |
| `notice` | Optional note shown above the text |

## License

[MIT License](http://edmolima.mit-license.org/) ©Edmo Lima
