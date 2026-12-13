# WAChat: a free tool by Waani

Free, ungated WhatsApp widget generator at https://tools.getwaani.com/.

- Standalone HTML/CSS with a small inline click handler; no external script.
- Optional hosted widget.js; a different popup layout and a WAChat hosting dependency.
- A small "Powered by WAChat" link to tools.getwaani.com is on by default in both modes; users can switch it off. Optional installation/enquiry help links to Waani.
- The guides build either a plain WordPress URL or an HTML link locally. No account is required.
- The website uses Waani’s GA4 stream. Widget code views, copies, guide clicks and trial clicks use fixed event names. Business numbers and message text are excluded. Links to getwaani.com omit campaign parameters so a visitor keeps their original source. No tracking is added to customer embeds.
- One widget per page. The widget opens WhatsApp; it is not a chatbot, shared inbox or API troubleshooting tool.

## Use

Enter your business WhatsApp number with country code, digits only (7–15 digits, no + or spaces). This checks format, not account existence. Customize, copy, and paste before the closing body tag. Test on your own site with a consenting recipient. Site CSP or HTML sanitizers may block inline scripts/handlers.

## Development and checks

No dependencies or build step.

```sh
node test-widget.cjs
python3 -m http.server 8000
```

Regression checks cover quoted/Unicode/multiline inputs, script-closing payloads, HTML escaping, number validation and the optional help CTA. Browser-check both modes, mobile layouts and clipboard behavior before deployment.

MIT
