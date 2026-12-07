<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Extend dropdowns through the existing navigation submenu registry; omit destinations that have not been supplied rather than inventing routes.
- Use the shared Radix Popover for floating contact choices so dismissal, focus management, and collision-aware placement remain consistent.
- Keep the news carousel and formation highlights in focused school components; use Embla for looping and touch navigation, and a shared timing constant for testable autoplay.
- Keep certification, distinctions, allies marquee and closing CTA in src/components/school/institutional-sections.tsx; anchors quienes-somos, plataformas and admisiones live there because nav links target them.
- Define shared desktop/mobile destinations in navigation-settings.ts so both menus keep the same order and typed route targets.
- Keep institutional pillar flips in FormationHighlights with hover and button activation so touch and keyboard users can read the reverse.
- Keep the Conócenos page at /conocenos with SiteLayout and scoped conozcanos styles so its reference design does not change shared pages.
