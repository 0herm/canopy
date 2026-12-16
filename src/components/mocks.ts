export const heroWindow = `<div class="hero-row" aria-hidden="true">
          <div class="mini__win"><div class="mini__bar"><i></i><i></i><i></i><b>Attack</b> · terminal</div><div class="mini__body"><span class="ln"><span class="g">$</span> nmap -sV target</span><span class="ln"><span class="a">443/tcp open https</span></span><span class="ln"><span class="g">$</span> jwt_tool -X k</span><span class="ln hl key ph"><span class="k">+</span> RS256 → HS256</span><span class="ln"><span class="g">$</span> curl …/v2/admin</span><span class="ln ph"><span class="g">HTTP/2 200</span> <span class="p">admin</span></span></div></div>
          <div class="mini__win"><div class="mini__bar"><i></i><i></i><i></i><b>Defend</b> · Wazuh</div><div class="mini__body"><span class="ln"><span class="k">level 10</span> · rule 5712</span><span class="ln ph">sshd brute force</span><span class="ln"><span class="a">41 tries · T1110</span></span><span class="ln"><span class="a">none got in</span></span><span class="ln hl key ph"><span class="g">closed by 0herm</span></span><span class="ln"><span class="a">web-01 · 2m ago</span></span></div></div>
          <div class="mini__win"><div class="mini__bar"><i></i><i></i><i></i><b>Reverse</b> · IDA</div><div class="mini__body"><span class="ln"><span class="a">00403149</span> <span class="k">call</span> fopen</span><span class="ln"><span class="a">0040314E</span> <span class="k">add</span> esp,18h</span><span class="ln hl key ph"><span class="a">00403151</span> <span class="k">mov</span> ebx,eax</span><span class="ln"><span class="a">00403153</span> <span class="k">or</span>  ebx,ebx</span><span class="ln"><span class="a">00403155</span> <span class="k">jz</span>  4031CD</span><span class="ln ph"><span class="a">; handle kept in ebx</span></span></div></div>
        </div>`

export const findingsApp = `<div class="app__pane app__pane--list">
          <div class="ui ui-panel ui-win" data-ui="window" data-ui-still data-open="Open" data-work="Working" data-done="Solved">
            <div class="ui-win__bar">
              <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="ui-win__crumb">IIK3100 <i>/</i> <b>Final tasks</b></span>
              <span class="ui-spacer"></span>
              <span class="ui-win__search" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">Search</span><span class="ui-kbd">/</span></span>
            </div>
            <div class="ui-win__body">
              <nav class="ui-win__side" aria-hidden="true">
                <span class="ui-win__nav is-on">All</span>
                <span class="ui-win__nav">Solved</span>
                <span class="ui-win__label">Area</span>
                <span class="ui-win__nav"><span class="ui-win__hash">#</span>OSINT</span>
                <span class="ui-win__nav"><span class="ui-win__hash">#</span>Web</span>
                <span class="ui-win__nav"><span class="ui-win__hash">#</span>Binary</span>
              </nav>
              <div class="ui-win__main">
                <div class="ui-win__cols" aria-hidden="true"><span>Area</span><span>Task</span><span>Status</span><span>No.</span></div>
                <ul class="ui-win__rows">
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="4">WE</span><span class="ui-win__who">ApexAPI</span><span class="ui-win__sub">JWT algorithm confusion, gateway bypass</span><span class="ui-win__st is-done" data-st>Solved</span><span class="ui-win__age">6</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="1">OS</span><span class="ui-win__who">PHP2Shell In NTNU</span><span class="ui-win__sub">Passive recon with Shodan</span><span class="ui-win__st is-done" data-st>Solved</span><span class="ui-win__age">2</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="3">CR</span><span class="ui-win__who">CryptoWatch</span><span class="ui-win__sub">X.509 analysis, XOR-decrypted flag</span><span class="ui-win__st is-done" data-st>Solved</span><span class="ui-win__age">3</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="4">WE</span><span class="ui-win__who">QueryTrace</span><span class="ui-win__sub">SQLite breach forensics past a WAF</span><span class="ui-win__st is-done" data-st>Solved</span><span class="ui-win__age">4</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="1">OS</span><span class="ui-win__who">ShadowDNS</span><span class="ui-win__sub">Split-horizon DNS recon</span><span class="ui-win__st is-done" data-st>Solved</span><span class="ui-win__age">5</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="2">BI</span><span class="ui-win__who">GhostProtocol v3.0</span><span class="ui-win__sub">Buffer overflow to a hidden function</span><span class="ui-win__st is-done" data-st>Solved</span><span class="ui-win__age">8</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="5">FO</span><span class="ui-win__who">Reconstruction</span><span class="ui-win__sub">PCAP: ARP, Nmap, vsftpd backdoor</span><span class="ui-win__st is-done" data-st>Solved</span><span class="ui-win__age">11</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="2">BI</span><span class="ui-win__who">SecureAuth</span><span class="ui-win__sub">Logic backdoor in a patched daemon</span><span class="ui-win__st is-done" data-st>Solved</span><span class="ui-win__age">12</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="1">OS</span><span class="ui-win__who">ShadowCorp Breach</span><span class="ui-win__sub">OSINT correlation, the true insider</span><span class="ui-win__st is-done" data-st>Solved</span><span class="ui-win__age">7</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="3">ST</span><span class="ui-win__who">What the Caterpillar is Hiding?</span><span class="ui-win__sub">LSB steganography</span><span class="ui-win__st is-done" data-st>Solved</span><span class="ui-win__age">1</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div class="app__pane app__pane--open">
          <div class="ui ui-doc" data-ui="doc">
            <article class="ui-doc__page">
              <div class="ui-doc__label">IIK3100 final task report, task 6</div>
              <div class="ui-doc__title">ApexAPI: bypassing a multi-tier API gateway</div>
              <div class="ui-doc__text">The gateway signs its tokens with RS256 but <mark class="ui-doc__mark is-on">also accepts HS256</mark>, so a token signed with the public key as an HMAC secret passes as valid.</div>
              <div class="ui-doc__text">With the forged token, a <mark class="ui-doc__mark" data-kind="Evidence" data-msg="The legacy tier answered with the admin route's data." data-where="Request and response in the appendix">client-set migration header</mark> sends the request past the second tier to the legacy API.</div>
              <div class="ui-doc__text">Impact: any user can reach admin routes. Fix: pin the signing algorithm and strip the migration header at the edge.</div>
              <div class="ui-doc__text">Recon first mapped the three tiers and the token format; each step is reproduced with its request in the appendix, so the result can be checked without the lab.</div>
              <div class="ui-doc__text">Status: solved. Severity: high.</div>
            </article>
            <aside class="ui-doc__note ui-panel is-on" aria-live="polite">
              <div class="ui-doc__kind"><span class="ui-doc__dot"></span><span data-doc-kind>Root cause</span></div>
              <div class="ui-doc__msg" data-doc-msg>The verifier trusts the token's own alg field.</div>
              <div class="ui-doc__where" data-doc-where>Section 2.6, ApexAPI</div>
            </aside>
          </div>
        </div>`

export const cardPanels = [
    `<div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:380px;--ax:32px;--ay:calc(100% - 200px);--ay-sm:24px">
                <div class="ui ui-notify" data-ui="notify">
                  <ul class="ui-notify__list" data-notify-list>
                    <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M8 2.5 13 5v3.5c0 2.8-2.1 4.6-5 5.5-2.9-.9-5-2.7-5-5.5V5z"/></svg></span><span class="ui-note__text"><span class="ui-note__title">SSH brute force on web-01<time>now</time></span><span class="ui-note__body">41 failed logins, source blocked</span></span><span class="ui-btn ui-btn--sm ui-note__btn">Open</span></li>
                    <li class="ui-note"><span class="ui-avatar ui-note__av" data-tone="4">0h</span><span class="ui-note__text"><span class="ui-note__title">New admin token in API log<time>6m</time></span><span class="ui-note__body">Matched by the audit rule, expected</span></span></li>
                    <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg></span><span class="ui-note__text"><span class="ui-note__title">12 alerts closed<time>1h</time></span><span class="ui-note__body">False positives, two rules tuned</span></span></li>
                  </ul>
                </div>
              </div></div>`,
    `<div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:340px;--ax:max(24px, 50% - 170px);--ay:calc(100% - 180px);--ay-sm:24px">
                <div class="ui ui-panel ui-checks" data-ui="checklist">
                  <div class="ui-checks__head">
                    <div class="ui-title">Security SOPs</div>
                    <span class="ui-spacer"></span>
                    <div class="ui-meta" data-checks-count>2 of 5</div>
                  </div>
                  <div class="ui-checks__bar"><i data-checks-bar style="--k:0.4"></i></div>
                  <ul class="ui-checks__list">
                    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Access review</span></li>
                    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Endpoint onboarding</span></li>
                    <li class="ui-check"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Patch management</span></li>
                    <li class="ui-check"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Log retention</span></li>
                    <li class="ui-check"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Incident handover</span></li>
                  </ul>
                </div>
              </div></div>`,
    '<div class="dg" data-dg-still data-diagram=\'{"layout":"hub","alt":"Login&#39;s cluster: k3s on NixOS, deployed by Argo CD, behind Traefik, with Postgres and DNS managed in OpenTofu.","center":{"label":"Login cluster","icon":"ui:server"},"spokes":[{"label":"NixOS","icon":"si:nixos"},{"label":"Kubernetes","icon":"kubernetes"},{"label":"Argo CD","icon":"argo"},{"label":"Traefik","icon":"traefik-proxy"},{"label":"PostgreSQL","icon":"postgres"},{"label":"OpenTofu","icon":"si:opentofu"}]}\'></div>',
    `<div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:440px;--ax:max(24px, 50% - 220px);--ay:48px;--ay-sm:24px">
              <div class="ui ui-panel ui-term" data-ui="terminal-run">
                <div class="ui-term__head">
                  <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                  <span class="ui-term__title">security/checks</span>
                  <span class="ui-meta">bash</span>
                  <span class="ui-spacer"></span>
                  <span class="ui-chip ui-chip--plain ui-term__branch"><svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="3.5" r="1.5"/><circle cx="5" cy="12.5" r="1.5"/><circle cx="11" cy="5.5" r="1.5"/><path d="M5 5v6M11 7c0 2.6-6 1.8-6 4"/></svg>main</span>
                </div>
                <div class="ui-term__screen" data-term-screen>
                  <div class="ui-term__track" data-term-track>
                    <div class="ui-term__ln ui-term__cmd"><span class="ui-term__cwd">~/<span class="ui-term__up">security/</span>checks</span><span class="ui-term__sig">$</span><span class="ui-term__typed" data-term-cmd>bun run nightly</span></div>
                    <div class="ui-term__ln ui-term__meter" data-term-out data-term-meter><span class="ui-term__bar" style="--p:1"><i></i></span><span class="ui-term__count" data-term-count>4 of 4 checks</span></div>
                    <div class="ui-term__ln ui-term__log" data-term-out data-term-step><svg class="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg><span class="ui-term__path">tls/expiry.ts</span><span class="ui-term__n">14 hosts</span><span class="ui-term__t">2.1s</span></div>
                    <div class="ui-term__ln ui-term__log" data-term-out data-term-step><svg class="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg><span class="ui-term__path">headers/csp.ts</span><span class="ui-term__n">9 apps</span><span class="ui-term__t">860ms</span></div>
                    <div class="ui-term__ln ui-term__log" data-term-out data-term-step><svg class="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg><span class="ui-term__path">deps/audit.ts</span><span class="ui-term__n">212 packages</span><span class="ui-term__t">3.4s</span></div>
                    <div class="ui-term__ln ui-term__log" data-term-out data-term-step><svg class="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg><span class="ui-term__path">buckets/public.ts</span><span class="ui-term__n">31 buckets</span><span class="ui-term__t">1.2s</span></div>
                    <div class="ui-term__ln ui-term__gap" data-term-out aria-hidden="true"></div>
                    <div class="ui-term__ln ui-term__sum" data-term-out><span class="ui-term__key">Checks</span><span class="ui-term__val">4 passed</span><span class="ui-term__dim">(4)</span></div>
                    <div class="ui-term__ln ui-term__sum" data-term-out><span class="ui-term__key">Findings</span><span class="ui-term__val">0 new</span><span class="ui-term__dim">(0)</span></div>
                    <div class="ui-term__ln ui-term__done" data-term-out data-term-done><span class="ui-term__ok"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.3 2.4 2.4 4.6-5"/></svg></span><b>Done</b><span class="ui-term__dim">in 7.6s</span></div>
                    <div class="ui-term__ln ui-term__cmd" data-term-next><span class="ui-term__cwd">~/<span class="ui-term__up">security/</span>checks</span><span class="ui-term__sig">$</span><span class="ui-term__typed"></span><i class="ui-term__caret" aria-hidden="true"></i></div>
                  </div>
                </div>
              </div>
            </div></div>`,
]

export const schoolWindow = `<div class="mini" aria-hidden="true"><div class="mini__win"><div class="mini__bar"><i></i><i></i><i></i>PEStudio · assignment.exe</div><div class="mini__body"><span class="a">imports      flagged</span>
<span class="hl"><span class="k">GetAsyncKeyState</span>  <span class="y">keylogger</span></span><span class="k">GetKeyState</span>       <span class="y">keylogger</span>
<span class="hl"><span class="k">RegCreateKeyExA</span>   <span class="y">persistence</span></span><span class="k">RegSetValueExA</span>    <span class="y">persistence</span>
<span class="k">FindFirstFileA</span>    file search
<span class="k">ReadFile</span>          file read</div></div></div>`

export const railWindows = [
    `<div class="mini__win" aria-hidden="true"><div class="mini__bar"><i></i><i></i><i></i>IDA · assignment.exe</div><div class="mini__body"><span class="a">00403149</span> <span class="k">call</span> fopen
<span class="a">0040314E</span> <span class="k">add</span>  esp, 18h
<span class="hl"><span class="a">00403151</span> <span class="k">mov</span>  ebx, eax</span><span class="a">00403153</span> <span class="k">or</span>   ebx, ebx
<span class="a">00403155</span> <span class="k">jz</span>   loc_4031CD</div></div>`,
    `<div class="mini__win" aria-hidden="true"><div class="mini__bar"><i></i><i></i><i></i>Argo CD · apiary</div><div class="mini__body">beehive     <span class="chip">Synced</span>
queenbee    <span class="chip">Synced</span>
beeformed   <span class="chip chip--y">Syncing</span>
studentbee  <span class="chip">Synced</span>
authentik   <span class="chip">Synced</span></div></div>`,
    `<div class="mini__win" aria-hidden="true"><div class="mini__bar"><i></i><i></i><i></i>apiary · base</div><div class="mini__body"><span class="k">kind</span>: NetworkPolicy
<span class="k">spec</span>:
  <span class="k">podSelector</span>: {}
  <span class="k">policyTypes</span>:
    - Ingress
<span class="hl"><span class="a">pod-security</span>: <span class="g">restricted</span></span></div></div>`,
    `<div class="mini__win" aria-hidden="true"><div class="mini__bar"><i></i><i></i><i></i>Elastic · Discover</div><div class="mini__body"><span class="k">event.outcome</span> : failure
<span class="k">and</span> <span class="k">event.category</span> :
  authentication
<span class="a">────────────────</span>
<span class="y">312 hits</span> <span class="a">· last 24 h</span></div></div>`,
]

export const navCardWindow = `<div class="mini__win"><div class="mini__bar"><i></i><i></i><i></i>Argo CD · apiary</div><div class="mini__body">beehive    <span class="chip">Synced</span>
queenbee   <span class="chip">Synced</span></div></div>`
