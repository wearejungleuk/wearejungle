---
id: b4e8d3c1-9f7a-4b25-aef3-2c91d6e8f457
blueprint: work
title: 'Chompr Platform'
meta_title: 'Chompr Platform - Ordering and Loyalty for Cafés | We Are Jungle'
meta_description: 'Chompr is our ordering and loyalty platform for independent cafés, with three ordering channels, Stripe Connect payments, a staff counter app and a customer app.'
preview_text:
  -
    type: paragraph
    content:
      -
        type: text
        text: 'Chompr is our own ordering and loyalty platform for independent cafés. Three ordering channels on every plan, a staff counter app that insists on being heard when a new order lands and a white-label customer app that reskins itself per shop without a rebuild.'
author: 58fc95e0-3fe5-49b8-aa57-e8aa20e69afa
use_meta_keywords: false
no_index_page: false
no_follow_links: false
sitemap_priority: '0.5'
sitemap_changefreq: daily
override_twitter_settings: false
hero_background_colour: black
work_type:
  - web-design
  - web-development
  - hosting
  - e-commerce
sectors:
  - hospitality
website_url: 'https://chompr.co.uk'
overview_heading: 'An ordering and loyalty platform we built for independent cafés.'
overview_body:
  -
    type: paragraph
    content:
      -
        type: text
        text: 'Chompr is our in-house customer growth platform for independent cafés, bakeries and sandwich shops. The idea is simple. Ordering and loyalty are how a customer identifies themselves to a café. The data that produces is how the café understands and keeps them. Identify, understand, retain, grow.'
  -
    type: paragraph
    content:
      -
        type: text
        text: 'We designed and built the whole thing from the Laravel API and admin panels through to the two mobile apps on either side of the counter. Three ordering channels sit on every plan, collection, dine-in QR and kiosk. Payments route through Stripe Connect so the money never passes through us. And each shop gets its own database, its own URL and its own branded customer app without a separate codebase for each one.'
feature_list:
  -
    id: chompr_platform_fl1
    fa_icon: layer-group
    label: 'Three Ordering Channels on Every Plan'
    description: 'Collection, dine-in QR and kiosk, available on every plan rather than ladder-priced. Each shop runs the mix that suits their room.'
    type: new_set
    enabled: true
  -
    id: chompr_platform_fl2
    fa_icon: bell
    label: 'Counter App That Insists on Being Heard'
    description: 'A native iPad and phone app for staff that keeps ringing until an order is acknowledged, even when the device is locked or another app is in the way.'
    type: new_set
    enabled: true
  -
    id: chompr_platform_fl3
    fa_icon: mobile-screen
    label: 'White-Label Customer App per Shop'
    description: 'One codebase, one binary per paying shop. Name, icon, splash and brand colours set per shop, with the menu, prices and theme fetched at runtime.'
    type: new_set
    enabled: true
  -
    id: chompr_platform_fl4
    fa_icon: wallet
    label: 'Loyalty with Apple and Google Wallet'
    description: 'A loyalty scheme that lives on the lock screen. Passes update live when a customer earns a stamp or redeems a reward, no app open required.'
    type: new_set
    enabled: true
  -
    id: chompr_platform_fl5
    fa_icon: cubes-stacked
    label: 'Multi-Tenant by Design'
    description: 'Each shop gets its own database, its own subdomain and its own branded customer app. One platform codebase, one deploy, zero pooled customer data.'
    type: new_set
    enabled: true
show_before_after: false
what_we_did_heading: 'A Laravel platform, two mobile apps and a payment flow that keeps the money with the café.'
what_we_did_body:
  -
    type: paragraph
    content:
      -
        type: text
        text: 'The platform core is built on Laravel with domain-driven boundaries. Ordering, Loyalty, Payments, Customers and Messaging sit as separate domains that communicate through events, so a change to loyalty rules never reaches into the ordering flow. Café owners manage their shop through an admin panel tuned to the shape of the business, and the super admin for our own team sits alongside it in the same look and feel.'
  -
    type: paragraph
    content:
      -
        type: text
        text: 'The staff counter app is the piece that cannot miss. A café iPad runs every other platform the shop is on, so Chompr spends most of a shift in the background. The app is built to keep ringing when a new order lands even if the screen is locked or another app is in front of it, with an alert that persists until a staff member acknowledges it. Native, not a webview, because the thing that loses a shop a customer is a paid order that nobody heard come in.'
  -
    type: paragraph
    content:
      -
        type: text
        text: 'The customer app is a single React Native codebase that ships as a separately branded binary for each paying shop. Name, icon, splash and store listing are per-shop. Everything else, menu, prices, brand colours, opening hours, loyalty rules, is fetched from the API at runtime. A shop changing their brand or menu never triggers a new app release.'
  -
    type: paragraph
    content:
      -
        type: text
        text: 'Money flows through Stripe Connect directly to the café, not to us. Apple Pay and Google Pay are enabled out of the box. Refunds, cancellations and disputes are handled by the café through the admin. And Wallet passes keep loyalty on the lock screen, where the next visit starts.'
what_we_did_features_heading: 'Key Enhancements:'
what_we_did_features:
  -
    id: chompr_platform_wwd1
    label: 'Multi-Tenant Laravel Platform'
    description: 'A Laravel platform with per-tenant databases, Filament admin for café owners and a super admin for our own team, organised by domain rather than by file type.'
    type: new_set
    enabled: true
  -
    id: chompr_platform_wwd2
    label: 'Three Ordering Channels'
    description: 'Collection ahead on a phone, dine-in QR on the table and kiosk mode on a counter tablet, on every plan.'
    type: new_set
    enabled: true
  -
    id: chompr_platform_wwd3
    label: 'Staff Counter App with Loud Alerts'
    description: 'A native staff app that insists on being heard when an order lands, with alerts that survive the app being backgrounded.'
    type: new_set
    enabled: true
  -
    id: chompr_platform_wwd4
    label: 'White-Label Customer App'
    description: 'One React Native codebase, one branded binary per paying shop, with theme and menu fetched live from the API.'
    type: new_set
    enabled: true
  -
    id: chompr_platform_wwd5
    label: 'Stripe Connect Payments and Wallet Loyalty'
    description: 'Money routes directly to the café through Stripe Connect. Loyalty lives on the lock screen with live-updating Apple and Google Wallet passes.'
    type: new_set
    enabled: true
result_heading: 'Our own platform, built the way we build client work.'
result_body:
  -
    type: paragraph
    content:
      -
        type: text
        text: 'Chompr is our in-house product. We designed and built it to prove out the kind of multi-tenant SaaS we talk to clients about every week. The platform core, the admin, the staff counter app and the per-shop customer app all run from the same shop of thinking, so what a café owner sees in their dashboard, what a barista hears when an order lands and what a customer taps on their phone are three faces of the same product.'
  -
    type: paragraph
    content:
      -
        type: text
        text: 'The architecture is built for growth. New ordering channels, new revenue types and new integrations drop into the same domain-driven shape. And because we built it ourselves, the same team that designs the Chompr roadmap can build the one your business needs.'
result_cards:
  -
    id: chompr_platform_rc1
    fa_icon: cubes-stacked
    statement: 'A multi-tenant Laravel platform with per-tenant databases.'
    type: new_set
    enabled: true
  -
    id: chompr_platform_rc2
    fa_icon: bell
    statement: 'A native staff app built to be heard above a busy café.'
    type: new_set
    enabled: true
  -
    id: chompr_platform_rc3
    fa_icon: mobile-screen
    statement: 'A white-label customer app, one branded binary per shop.'
    type: new_set
    enabled: true
  -
    id: chompr_platform_rc4
    fa_icon: wallet
    statement: 'Stripe Connect payments and live-updating Wallet loyalty passes.'
    type: new_set
    enabled: true
intro_card_text: 'Chompr is our ordering and loyalty platform for independent cafés, with three ordering channels, a staff counter app that insists on being heard and a per-shop customer app.'
card_text_2:
  -
    type: paragraph
    content:
      -
        type: text
        text: 'A multi-tenant Laravel platform. Three ordering channels on every plan. A staff counter app built for a noisy café. A per-shop customer app that reskins without a rebuild. Payments routed through Stripe Connect.'
page_builder:
  -
    id: work_cta_chompr_platform
    above_title: 'Thinking about building a platform?'
    above_title_variant: above-title--secondary
    title: 'A Multi-Tenant SaaS, Built the Way You Would Want One Built'
    text:
      -
        type: paragraph
        content:
          -
            type: text
            text: 'If you have a product in your head that wants to be a platform, with mobile apps, admin tools and payments on the inside, we would love to hear from you. We build this kind of thing for our own product, and we build it for clients.'
    cta: /contact
    cta_title: 'Start your project'
    cta_classes: button--primary
    book_appointment: false
    cta_2_title: 'Book a meeting'
    cta_2_classes: button--light-blue
    book_appointment_2: true
    illustration: julius-ipad.svg
    type: cta_block
    julius_variant: macbook
    enabled: true
updated_by: 58fc95e0-3fe5-49b8-aa57-e8aa20e69afa
updated_at: 1795774111
hero_image: chompr-dashbaord.jpg
preview_image: chompr-dashbaord.jpg
preview_background_image: coffee-pastry-pass.jpg
card_image_2: coffee-pastry-pass.jpg
---
