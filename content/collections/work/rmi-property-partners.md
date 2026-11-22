---
id: b5f6d2a3-7c81-4e92-a3f5-91e2bc83d4f1
blueprint: work
title: 'RMI Property Partners'
meta_title: 'RMI Property Partners - Bespoke Statamic Website | We Are Jungle'
meta_description: 'Bespoke Statamic website for property services firm RMI Property Partners in Portsmouth, with case study filtering, a Health Score tool and bot-protected forms.'
preview_text:
  -
    type: paragraph
    content:
      -
        type: text
        text: 'A bespoke Statamic website for Portsmouth property services firm RMI Property Partners, with a filterable case studies browser, an animated Property Health Score gauge and bot-protected enquiry forms.'
author: 58fc95e0-3fe5-49b8-aa57-e8aa20e69afa
use_meta_keywords: false
no_index_page: false
no_follow_links: false
sitemap_priority: '0.5'
sitemap_changefreq: daily
override_twitter_settings: false
hero_background_colour: brand-dark-blue
work_type:
  - web-design
  - web-development
  - hosting
sectors:
  - construction
website_url: 'https://rmipropertypartners.co.uk'
overview_heading: 'A property services website with the tools the team actually needs.'
overview_body:
  -
    type: paragraph
    content:
      -
        type: text
        text: 'RMI Property Partners Ltd is a Portsmouth-based property services firm, rebranded from QCom. Everything they do sits under three pillars: Repair, Maintain and Improve. On top of that they run four flagship propositions, a Property Audit, a Property Health Score, a Property Passport and a working demonstration property called Ocean Court.'
  -
    type: paragraph
    content:
      -
        type: text
        text: 'The brief was a flexible marketing site with a CMS a non-technical team could actually run, proper SEO, privacy compliance that is not a bolted-on afterthought, serious bot protection on the forms and a case studies system that could carry its weight across the site. Not a static brochure. Something that still makes sense in two years when the team has added forty new case studies and decided they want a fifth product page.'
  -
    type: paragraph
    content:
      -
        type: text
        text: 'We designed and built a fully bespoke website on '
      -
        type: text
        marks:
          -
            type: link
            attrs:
              href: /services/statamic-websites
        text: Statamic
      -
        type: text
        text: ', with a page-builder made of 30+ custom partials, a filterable case studies browser feeding pillar pages and the home proof section, plus the Property Health Score and Ocean Court tools built as proper interactive sections rather than static images with a caption.'
feature_list:
  -
    id: rmi_fl1
    fa_icon: cube
    label: 'Bespoke Statamic Build'
    description: 'A ground-up build on Statamic 6 and Laravel, with 30+ custom Antlers partials behind a page builder that composes 40+ pages without a template in sight.'
    type: new_set
    enabled: true
  -
    id: rmi_fl2
    fa_icon: layer-group
    label: 'Filterable Case Studies System'
    description: 'A dedicated case studies collection with pillar pills, sector filtering, load-more pagination and before/after sliders when a before photo is uploaded.'
    type: new_set
    enabled: true
  -
    id: rmi_fl3
    fa_icon: gauge-high
    label: 'Property Health Score Gauge'
    description: 'A progressive tick-fill gauge that animates on scroll, reading a score out of 100 and showing the matching ticks green as the section enters view.'
    type: new_set
    enabled: true
  -
    id: rmi_fl4
    fa_icon: building
    label: 'Ocean Court Demonstration Page'
    description: 'A fully interactive demonstration property page with chapter-anchored sticky navigation, hotspot findings on the building photo and tabbed panels for roof, lift, fire safety, drainage, communal areas, actions and budgets.'
    type: new_set
    enabled: true
  -
    id: rmi_fl5
    fa_icon: shield-halved
    label: 'Bot-Protected Forms'
    description: 'Statamic Forms for Contact and Book-an-Audit, routed to the inbox with reply-to set to the submitter, gated by a honeypot and a Cloudflare Turnstile widget verified through a dedicated managed worker.'
    type: new_set
    enabled: true
show_before_after: false
what_we_did_heading: 'A bespoke Statamic build with a case studies system of its own.'
what_we_did_body:
  -
    type: paragraph
    content:
      -
        type: text
        text: 'The site runs on Statamic 6 and Laravel, with flat-file content versioned in Git so every edit is reviewable and reversible. The editor experience was a priority, not an afterthought. Global fieldsets for Brand, Header and Footer. One reusable page builder across every content type. Link fields normalised so editors never see Statamic internals. Every image upload carrying exact pixel and format guidance so the content stays consistent after we hand it over.'
  -
    type: paragraph
    content:
      -
        type: text
        text: 'The case studies system does more work than the usual blog-style setup. A dedicated collection carries each case with its pillar, sector, property type, problem, outcome and optional before photo. The /case-studies index is filterable by pillar and sector with real load-more pagination. Pillar pages at /services/repair, /maintain and /improve auto-pull matching cases from the same collection, and the home page proof section does the same. Case cards double as before/after sliders where a before photo exists, and the detail pages are deliberately noindexed so the cards act as presentational tiles without inviting search engines to crawl thin content.'
  -
    type: paragraph
    content:
      -
        type: text
        text: 'The flagship product pages have their own set-pieces. The Property Health Score renders as a tick-fill gauge that animates on scroll, filling the matching proportion of 60 ticks green when the section enters the viewport. Ocean Court is a fully interactive demonstration property page with chapter-anchored sticky navigation, hotspot findings pinned to the building photo and tabbed panels covering the roof, lift, fire safety, drainage, communal areas, remedial actions and budgets. Score cards sit overlapping the building photo on the home, Property Passport, Health Score and Property Audit pages so the visual treatment stays consistent across every surface.'
  -
    type: paragraph
    content:
      -
        type: text
        text: 'Forms carry serious bot protection. Both the Contact and Book-an-Audit forms run through Statamic Forms, with the submission emailed to RMI, the reply-to set to the submitter and a copy archived in the CMS inbox. Each form has a honeypot on the way in and a Cloudflare Turnstile widget that validates against a dedicated managed worker before the submission is ever accepted. The privacy layer is just as considered: a fully branded cookie consent widget with three groups, scripts gated by consent group so analytics and marketing tags only load with permission and a fresh revision key so wording changes re-prompt returning visitors rather than rely on stale consent.'
what_we_did_features_heading: 'Key Enhancements:'
what_we_did_features:
  -
    id: rmi_wwd1
    label: 'Bespoke Statamic 6 Build'
    description: 'A fully bespoke build on Statamic 6, Laravel 13 and PHP 8.5, with flat-file content versioned in Git. No template, no theme shortcuts.'
    type: new_set
    enabled: true
  -
    id: rmi_wwd2
    label: 'Editor-First CMS'
    description: '30+ custom Antlers partials behind one reusable page builder, global fieldsets for Brand, Header and Footer, plus per-image guidance that keeps the content consistent after handover.'
    type: new_set
    enabled: true
  -
    id: rmi_wwd3
    label: 'Case Studies System'
    description: 'A filterable browser with pillar pills, sector dropdown and load-more pagination, pillar pages that auto-pull matching cases and case cards that double as before/after sliders.'
    type: new_set
    enabled: true
  -
    id: rmi_wwd4
    label: 'Property Health Score Gauge'
    description: 'A progressive tick-fill gauge that animates on scroll, reading a clean percentage score and matching ticks across home, Property Passport, Health Score and Property Audit pages.'
    type: new_set
    enabled: true
  -
    id: rmi_wwd5
    label: 'Ocean Court Demonstration Page'
    description: 'Chapter-anchored sticky nav, hotspot findings on the building photo and tabbed panels for roof, lift, fire safety, drainage, communal areas, actions and budgets.'
    type: new_set
    enabled: true
  -
    id: rmi_wwd6
    label: 'Bot Protection End-to-End'
    description: 'Honeypot field, Cloudflare Turnstile managed widget and a dedicated verification worker deployed via Wrangler, with inline error messaging and a sending state on the button.'
    type: new_set
    enabled: true
  -
    id: rmi_wwd7
    label: 'Privacy-First Cookie Consent'
    description: 'Fully branded three-group consent widget (Necessary, Analytics, Marketing) with scripts gated by consent group and a revision key that re-prompts returning visitors when the wording changes.'
    type: new_set
    enabled: true
  -
    id: rmi_wwd8
    label: 'Full Schema SEO'
    description: 'Aardvark SEO in place, per-page editable meta and JSON-LD for Organization, ProfessionalService, WebSite and WebPage on the home page including NAP and the RICS, SafeContractor and Alcumus accreditations.'
    type: new_set
    enabled: true
  -
    id: rmi_wwd9
    label: 'Image and Performance Optimisation'
    description: 'Hero and Ocean Court photos converted PNG to WebP at 1600px wide, cutting 3.4 MB files down to 340 KB. Vite code-splits non-critical JS and the Statamic Stache keeps the back end snappy.'
    type: new_set
    enabled: true
result_heading: 'A marketing site a non-technical team can actually run.'
result_body:
  -
    type: paragraph
    content:
      -
        type: text
        text: 'RMI Property Partners now has a fully bespoke website built around how the team actually works. The page builder gives them a block library they compose new pages from. The case studies system fills the pillar pages and home proof section as new work is published. And the Property Health Score and Ocean Court tools give the flagship products a treatment that reflects how much thought has gone into them.'
  -
    type: paragraph
    content:
      -
        type: text
        text: 'Underneath all of that, the plumbing has been handled properly. Forms land in the inbox and the CMS, protected by two separate layers before a submission is ever accepted. Analytics and marketing tags only fire when a visitor agrees to them. The schema on the home page gives Google the full picture of the business, including the accreditations that matter in property services. And the whole site is built to grow without a rebuild the next time the team wants to add a service or a case study.'
result_cards:
  -
    id: rmi_rc1
    fa_icon: cube
    statement: 'A fully bespoke Statamic 6 build with no template and no page-builder shortcuts.'
    type: new_set
    enabled: true
  -
    id: rmi_rc2
    fa_icon: layer-group
    statement: 'A case studies system that powers the index, pillar pages and home proof section from one collection.'
    type: new_set
    enabled: true
  -
    id: rmi_rc3
    fa_icon: shield-halved
    statement: 'Forms protected by a honeypot and a dedicated Turnstile verification worker.'
    type: new_set
    enabled: true
  -
    id: rmi_rc4
    fa_icon: magnifying-glass-chart
    statement: 'Full JSON-LD schema, privacy-first consent and a 90% reduction in hero image weight.'
    type: new_set
    enabled: true
intro_card_text: 'A bespoke Statamic website for Portsmouth property services firm RMI Property Partners, with a filterable case studies browser, a Property Health Score gauge and bot-protected forms.'
card_text_2:
  -
    type: paragraph
    content:
      -
        type: text
        text: '30+ custom Antlers partials, 40+ pages composed from a single page builder, a case studies system that powers the pillar pages and a Cloudflare Turnstile verification worker on every form.'
page_builder:
  -
    id: work_cta_rmi_property
    above_title: 'Have a project like this?'
    above_title_variant: above-title--secondary
    title: 'A Property Services Website Built to Grow'
    text:
      -
        type: paragraph
        content:
          -
            type: text
            text: 'If you need a bespoke site that gives a non-technical team the tools to run it, with a case studies system, proper bot protection and privacy compliance baked in, we would love to hear from you.'
    cta: /contact
    cta_title: 'Start your project'
    cta_classes: button--primary
    book_appointment: false
    cta_2_title: 'Book a meeting'
    cta_2_classes: button--light-blue
    book_appointment_2: true
    illustration: julius-ipad.svg
    type: cta_block
    enabled: true
updated_by: 58fc95e0-3fe5-49b8-aa57-e8aa20e69afa
updated_at: 1796150400
---
