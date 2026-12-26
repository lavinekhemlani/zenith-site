#!/usr/bin/env python3
"""Zenith thesis pages (26 Dec 2026): static pages at /thesis/ and /thesis/<id>/.
Content: src/content/theses.json. Writes public/thesis/ (kept by every Vite build) and docs/thesis/ (live now).
Run: python3 scripts/build-theses.py"""
import json, html, os, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
P = json.loads((ROOT / "src/content/theses.json").read_text())
SHREYAS = ["S", "Shreyas", "Co-Founder and Head of Capital Markets"]
e = html.escape

CSS = """
:root{--bg:#FBFBF8;--panel:#F4F3F0;--ink:#161616;--mute:#5E5D59;--rule:#CFCDC7}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 Inter,system-ui,sans-serif;overflow-x:clip}
a{color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 20px}
header{border-bottom:1px solid var(--rule)}
header .wrap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding-top:20px;padding-bottom:16px}
.logo{font:500 26px/1 "Playfair Display",Georgia,serif;letter-spacing:-.025em;text-decoration:none}
.top{display:flex;flex-wrap:wrap;gap:18px;font-size:15px}
.top a{text-decoration:none;color:var(--mute)}.top a:hover{color:var(--ink)}
nav.tabs{display:flex;flex-wrap:wrap;gap:6px;padding:18px 0 0}
nav.tabs a{text-decoration:none;font-size:15px;padding:10px 14px;border:1px solid var(--rule);border-radius:999px;min-height:44px;display:inline-flex;align-items:center}
nav.tabs a[aria-current=page]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
a:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:40px;align-items:center;padding:44px 0 36px}
.kicker{font-size:14px;color:var(--mute);margin:0 0 10px}
h1{font-size:clamp(32px,5vw,50px);line-height:1.05;font-weight:600;letter-spacing:-.02em;margin:0 0 18px}
.lede{font-size:18px;color:var(--mute);max-width:34em;margin:0}
svg{width:100%;height:auto;display:block;color:var(--ink)}
svg text{font:500 13px Inter,sans-serif;fill:var(--ink)}
svg .m{fill:var(--mute);font-weight:400;font-size:12px}
section{border-top:1px solid var(--rule);padding:30px 0;display:grid;grid-template-columns:minmax(0,260px) minmax(0,1fr);gap:28px}
h2{font-size:20px;line-height:1.25;font-weight:600;margin:0}
section p{margin:0 0 12px;max-width:42em}
ul.do{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1px;background:var(--rule);border:1px solid var(--rule)}
ul.do li{background:var(--bg);padding:16px 18px}
ul.do b{display:block;font-weight:600;margin-bottom:4px}
ul.do span{color:var(--mute);font-size:15px}
.steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.steps div{border-top:2px solid var(--ink);padding-top:12px}
.steps b{display:block;font-size:17px;margin-bottom:4px}
.steps span{color:var(--mute);font-size:15px}
.proof{background:var(--panel);padding:22px 24px;font-size:19px;line-height:1.45;font-weight:500}
.proof small{display:block;font-size:14px;color:var(--mute);font-weight:400;margin-top:8px}
.lead{display:flex;gap:14px;align-items:center}
.av{width:52px;height:52px;border-radius:50%;background:var(--ink);color:var(--bg);display:grid;place-items:center;font-weight:600}
details{border-bottom:1px solid var(--rule);padding:12px 0}
summary{cursor:pointer;font-weight:500;min-height:28px}
details p{color:var(--mute);margin:8px 0 0}
.cta{display:inline-flex;align-items:center;min-height:44px;padding:10px 18px;background:var(--ink);color:var(--bg);text-decoration:none;border-radius:999px;font-weight:500}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1px;background:var(--rule);border:1px solid var(--rule);margin:8px 0 48px}
.cards a{background:var(--bg);padding:22px;text-decoration:none;display:block}
.cards b{display:block;font-size:20px;line-height:1.2;margin:6px 0 8px}
.cards span{color:var(--mute);font-size:15px}
footer{border-top:1px solid var(--rule);padding:22px 0 40px;font-size:13px;color:var(--mute)}
@media(max-width:760px){.hero,section{grid-template-columns:minmax(0,1fr)}.hero{gap:24px;padding-top:28px}.steps{grid-template-columns:minmax(0,1fr)}}
"""

HEAD = """<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}"><link rel="canonical" href="https://zenithglobal.io{path}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:image" content="https://zenithglobal.io/og-image.png">
<link rel="icon" href="/favicon.png"><link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500&display=swap" rel="stylesheet">
<style>{css}</style></head><body>
<header><div class="wrap"><a class="logo" href="/" aria-label="Zenith home">Zenith</a>
<div class="top"><a href="/investment-banking">Investment Banking</a><a href="/office-of-the-cfo">Office of the CFO</a><a href="/investment-management">Investment Management</a><a href="/thesis/">Theses</a><a href="/contact">Contact</a></div></div></header>
<main class="wrap">"""

FOOT = """</main><footer><div class="wrap">Zenith arranges financing with lending and capital partners, subject to diligence and transaction-specific requirements. Zenith does not currently run a fund. Secondaries are for professional investors only. <a href="/legal">Legal</a></div></footer></body></html>"""


def pic(a, n):
    out = ['<svg viewBox="0 0 520 200" role="img" aria-label="%s"><defs><marker id="h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10" fill="none" stroke="currentColor"/></marker></defs>' % e(" to ".join(a))]
    for i, t in enumerate(a):
        x = 20 + i * 180
        out.append(f'<rect x="{x}" y="50" width="120" height="70" rx="2" fill="none" stroke="currentColor" stroke-width="{2 if i == 1 else 1}"/><text x="{x+60}" y="90" text-anchor="middle">{e(t)}</text><text class="m" x="{x+60}" y="150" text-anchor="middle">{e(n[i])}</text>')
        if i < 2:
            out.append(f'<line x1="{x+126}" y1="85" x2="{x+174}" y2="85" stroke="currentColor" marker-end="url(#h)"/>')
    return "".join(out) + "</svg>"


def tabs(cur):
    return '<nav class="tabs" aria-label="Theses">' + "".join(
        f'<a href="/thesis/{x["id"]}/"{" aria-current=page" if x["id"] == cur else ""}>{e(x["tab"])}</a>' for x in P) + "</nav>"


def page(p):
    l = p.get("lead") or SHREYAS
    tool = f'<small>Check your position: <a href="{e(p["tool"][0])}">{e(p["tool"][1])}</a></small>' if p.get("tool") else ""
    faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]]}
    body = f"""{tabs(p["id"])}
<div class="hero"><div><p class="kicker">{e(p["kicker"])}</p><h1>{e(p["h1"])}</h1><p class="lede">{e(p["lede"])}</p></div>{pic(p["pic"], p["picNote"])}</div>
<section><h2>The gap</h2><div>{"".join(f"<p>{e(g)}</p>" for g in p["gap"])}</div></section>
<section><h2>What we arrange</h2><ul class="do">{"".join(f"<li><b>{e(a)}</b><span>{e(b)}</span></li>" for a, b in p["do"])}</ul></section>
<section><h2>How it works</h2><div class="steps">{"".join(f"<div><b>{e(a)}</b><span>{e(b)}</span></div>" for a, b in p["steps"])}</div></section>
<section><h2>Where we are</h2><div class="proof">{e(p["proof"])}{tool}</div></section>
<section><h2>Who leads it</h2><div class="lead"><div class="av">{e(l[0])}</div><div><b>{e(l[1])}</b><br><span style="color:var(--mute)">{e(l[2])}</span></div></div></section>
<section><h2>Questions</h2><div>{"".join(f"<details><summary>{e(q)}</summary><p>{e(a)}</p></details>" for q, a in p["faq"])}</div></section>
<section><h2>Talk to us</h2><div><a class="cta" href="/contact">Get in touch</a></div></section>
<script type="application/ld+json">{json.dumps(faq_ld)}</script>"""
    title = f'{p["tab"]} | Zenith'
    return HEAD.format(title=e(title), desc=e(p["lede"]), path=f'/thesis/{p["id"]}/', css=CSS) + body + FOOT


def index():
    body = '<div class="hero" style="grid-template-columns:minmax(0,1fr)"><div><p class="kicker">Theses</p><h1>Where we see credit working next.</h1><p class="lede">Four areas where real assets and real cash flows are short of financing, and how we arrange it.</p></div></div><div class="cards">' + "".join(
        f'<a href="/thesis/{p["id"]}/"><span>{e(p["tab"])}</span><b>{e(p["h1"])}</b><span>{e(p["lede"])}</span></a>' for p in P) + "</div>"
    return HEAD.format(title="Theses | Zenith", desc="Zenith's theses on commodities and trade finance, maritime, LP liquidity and secondaries.", path="/thesis/", css=CSS) + body + FOOT


for base in ("public", "docs"):
    d = ROOT / base / "thesis"
    d.mkdir(parents=True, exist_ok=True)
    (d / "index.html").write_text(index())
    for p in P:
        (d / p["id"]).mkdir(exist_ok=True)
        (d / p["id"] / "index.html").write_text(page(p))
print("thesis pages:", ", ".join(p["id"] for p in P))
