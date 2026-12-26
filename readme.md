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

The contact form needs these variables:

| Variable | Use |
| --- | --- |
| `RESEND_API_KEY`, `RESEND_DESTINATION_EMAIL` | Sending the email |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Spam protection with [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/) |

In development, Turnstile uses Cloudflare's test keys. In production, the form refuses every message until both keys are set. The site key is read at build time, so redeploy after changing it.

## File structure

- `assets`: font for the social images
- `app`: pages, layout and global styles
- `articles`: one Markdown file per post kept on this site. New posts live on
  blog.edmolima.com and are listed here from its RSS feed, refreshed hourly
- `components`: header controls, quick menu and contact form
- `data`: projects, talks and uses
- `lib`: Markdown pipeline, metadata and structured data
- `public`: images and fonts

### Article frontmatter

| Field | Use |
| --- | --- |
| `title`, `description`, `date` | Required |
| `lang` | `en` (default) or `pt-BR` |
| `updated` | Date of the last relevant change to the text |
| `original_url` | Where it was first published, in Creditas Tech |
| `notice` | Optional note shown above the text |

## License

[MIT License](http://edmolima.mit-license.org/) ©Edmo Lima
