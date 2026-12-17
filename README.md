<div align="center">

<h1>Canopy</h1>

<p>
  <sub><code>/ˈkænəpi/</code> &nbsp;·&nbsp; <i>KAN-uh-pee</i>. The leafy upper layer of the forest, the part you see first,<br/>
  which is fitting for the site that's my public face on the web.</sub>
</p>

<p>
  <b>My personal website.</b><br/>
  Who I am, where I've been, and how to get in touch.
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-599459?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-599459?style=flat-square&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-599459?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Bun-599459?style=flat-square&logo=bun&logoColor=white" alt="Bun" />
  <img src="https://img.shields.io/badge/Cloudflare-599459?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare" />
  <img src="https://img.shields.io/badge/Docker-599459?style=flat-square&logo=docker&logoColor=white" alt="Docker" />
</p>

</div>

---

### ✨ Features

- **What I do.** Pentest labs, alert triage, security procedures and infrastructure, shown in the tools I use.
- **The path so far.** A timeline of work and education, with the highlights of each role.
- **What I study.** The security courses behind the work, from malware analysis to infrastructure as code.
- **Say hi.** A contact section with links to GitHub, LinkedIn, and email.
- **Pick your language.** The whole site is bilingual, English and Norwegian, with a one-tap toggle.
- **Dark by design.** One dark theme, built with a design kit served from `public/assets`.
- **Just static files.** Next.js exports plain HTML, served by a Cloudflare Worker or by Caddy in a Docker container.

### ☁️ Deploy to Cloudflare
The text in `dictionaries/` and the share image in `public/share.jpg` are gitignored, so deploy from a checkout that has them.

Log in with only the scopes a deploy needs:

~~~
bunx wrangler login --scopes account:read user:read workers_scripts:write
~~~

Build and upload:

~~~
bun run deploy
~~~

The `workers.dev` address is turned off in `wrangler.jsonc`, so the first time, add your domain to the canopy Worker in the Cloudflare dashboard, under Settings, Domains & Routes.

### 🐳 Install with Docker
Build and start the container:

~~~
docker compose up -d --build
~~~

Then go to http://localhost:3001
