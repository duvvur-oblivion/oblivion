import React, {useState} from 'react';
import {cx} from '../utils';
import {Button, Link} from './actions';
import {Badge} from './display';
import {Accordion} from './navigation';
import {TextField} from './forms';
import {Checkbox} from './forms';
import {Identity} from './data';

// Page sections share one rhythm: --ob-space-layout-section between sections, --ob-space-layout-page-margin at the edges,
// --ob-space-layout-gutter between columns. All three grow with the window (Layout tokens).

// ---------- Page structure ----------
export const PageHeader: React.FC<{eyebrow?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; actions?: React.ReactNode; align?: 'left' | 'center'}> = ({eyebrow, title, description, actions, align = 'left'}) => (
  <header className={cx('ob-pagehead', `ob-pagehead--${align}`)}>
    {eyebrow && <div className="ob-eyebrow">{eyebrow}</div>}
    <h1 className="ob-text-display-medium">{title}</h1>
    {description && <p className="ob-lead">{description}</p>}
    {actions && <div className="ob-pagehead__actions">{actions}</div>}
  </header>
);
export const PageColumns: React.FC<{aside?: React.ReactNode; asideSide?: 'left' | 'right'; children: React.ReactNode}> = ({aside, asideSide = 'right', children}) => (
  <div className={cx('ob-columns', aside ? `ob-columns--${asideSide}` : '')}>
    {asideSide === 'left' && aside && <aside className="ob-columns__aside">{aside}</aside>}
    <div className="ob-columns__main">{children}</div>
    {asideSide === 'right' && aside && <aside className="ob-columns__aside">{aside}</aside>}
  </div>
);
export const PageAside: React.FC<{children: React.ReactNode; sticky?: boolean}> = ({children, sticky = true}) => <div className={cx('ob-pageaside', sticky && 'ob-pageaside--sticky')}>{children}</div>;
export const PageGrid: React.FC<{cols?: 2 | 3 | 4; children: React.ReactNode}> = ({cols = 3, children}) => <div className={cx('ob-grid', `ob-grid--${cols}`)}>{children}</div>;
export const PageCard: React.FC<{icon?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; href?: string; meta?: React.ReactNode}> = ({icon, title, description, href, meta}) => {
  const C = href ? 'a' : 'div';
  return (
    <C href={href} className={cx('ob-pagecard', href && 'ob-pagecard--link')}>
      {icon && <span className="ob-pagecard__icon">{icon}</span>}
      <b className="ob-text-heading-small">{title}</b>
      {description && <span className="ob-muted">{description}</span>}
      {meta && <span className="ob-pagecard__meta">{meta}</span>}
    </C>
  );
};
export const PageFeature: React.FC<{icon?: React.ReactNode; title: React.ReactNode; description: React.ReactNode}> = ({icon, title, description}) => (
  <div className="ob-feature">
    {icon && <span className="ob-pagecard__icon">{icon}</span>}
    <b>{title}</b>
    <span className="ob-muted">{description}</span>
  </div>
);
export const PageLinks: React.FC<{title?: string; links: Array<{label: string; href: string}>}> = ({title, links}) => (
  <nav className="ob-pagelinks" aria-label={title ?? 'Links'}>
    {title && <div className="ob-sidebar__title" style={{paddingLeft: 0}}>{title}</div>}
    {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
  </nav>
);

// ---------- Marketing sections ----------
export const HeroSection: React.FC<{eyebrow?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; actions?: React.ReactNode; media?: React.ReactNode}> = ({eyebrow, title, description, actions, media}) => (
  <section className={cx('ob-section', 'ob-hero', media && 'ob-hero--split')}>
    <div className="ob-hero__text">
      {eyebrow && <div className="ob-eyebrow">{eyebrow}</div>}
      <h1 className="ob-text-display-large">{title}</h1>
      {description && <p className="ob-lead">{description}</p>}
      {actions && <div className="ob-pagehead__actions">{actions}</div>}
    </div>
    {media && <div className="ob-hero__media">{media}</div>}
  </section>
);
export const FeatureSection: React.FC<{title: React.ReactNode; description?: React.ReactNode; features: Array<{icon?: React.ReactNode; title: React.ReactNode; description: React.ReactNode}>; cols?: 2 | 3 | 4}> = ({title, description, features, cols = 3}) => (
  <section className="ob-section">
    <PageHeader title={title} description={description} />
    <PageGrid cols={cols}>{features.map((f, i) => <PageFeature key={i} {...f} />)}</PageGrid>
  </section>
);
export const CallToActionSection: React.FC<{title: React.ReactNode; description?: React.ReactNode; actions: React.ReactNode}> = ({title, description, actions}) => (
  <section className="ob-section ob-cta">
    <div><h2 className="ob-text-heading-large">{title}</h2>{description && <p className="ob-muted">{description}</p>}</div>
    <div className="ob-pagehead__actions">{actions}</div>
  </section>
);
export const LogoStrip: React.FC<{title?: React.ReactNode; logos: Array<{name: string; src?: string}>}> = ({title, logos}) => (
  <section className="ob-logos">
    {title && <div className="ob-muted ob-logos__title">{title}</div>}
    <div className="ob-logos__row">{logos.map((l) => l.src ? <img key={l.name} src={l.src} alt={l.name} /> : <span key={l.name} className="ob-logos__word">{l.name}</span>)}</div>
  </section>
);
export const FAQ: React.FC<{title?: React.ReactNode; items: Array<{q: React.ReactNode; a: React.ReactNode}>}> = ({title = 'Questions', items}) => (
  <section className="ob-section ob-faq">
    <h2 className="ob-text-heading-large">{title}</h2>
    <Accordion items={items.map((i) => ({title: i.q, content: i.a}))} />
  </section>
);

// ---------- Pricing ----------
export interface Plan {name: string; price: string; period?: string; description?: string; features: string[]; cta: string; featured?: boolean; badge?: string; onSelect?: () => void}
export const PricingPlan: React.FC<{plan: Plan}> = ({plan}) => (
  <div className={cx('ob-plan', plan.featured && 'ob-plan--featured')}>
    <div className="ob-plan__top"><b className="ob-text-heading-small">{plan.name}</b>{plan.badge && <Badge intent="primary">{plan.badge}</Badge>}</div>
    {plan.description && <p className="ob-muted">{plan.description}</p>}
    <div className="ob-plan__price"><span className="ob-text-display-medium">{plan.price}</span>{plan.period && <span className="ob-muted">/ {plan.period}</span>}</div>
    <Button appearance={plan.featured ? 'filled' : 'outlined'} intent={plan.featured ? 'primary' : 'neutral'} size="lg" onClick={plan.onSelect}>{plan.cta}</Button>
    <ul className="ob-plan__list">{plan.features.map((f) => <li key={f}>{f}</li>)}</ul>
  </div>
);
export const PricingPlans: React.FC<{plans: Plan[]; billing?: {value: 'monthly' | 'yearly'; onChange: (v: 'monthly' | 'yearly') => void; note?: string}}> = ({plans, billing}) => (
  <section className="ob-section">
    {billing && (
      <div className="ob-plan__billing">
        <div role="radiogroup" className="ob-segment">
          {(['monthly', 'yearly'] as const).map((v) => <button key={v} type="button" role="radio" aria-checked={billing.value === v} className="ob-segment__opt" onClick={() => billing.onChange(v)}>{v === 'monthly' ? 'Monthly' : 'Yearly'}</button>)}
        </div>
        {billing.note && <span className="ob-muted">{billing.note}</span>}
      </div>
    )}
    <div className={cx('ob-grid', `ob-grid--${Math.min(4, plans.length) as 2 | 3 | 4}`)}>{plans.map((p) => <PricingPlan key={p.name} plan={p} />)}</div>
  </section>
);
export const PricingTable: React.FC<{plans: string[]; rows: Array<{feature: string; values: Array<boolean | string>}>}> = ({plans, rows}) => (
  <div className="ob-table-wrap">
    <table className="ob-table ob-pricetable">
      <thead><tr><th>Feature</th>{plans.map((p) => <th key={p} style={{textAlign: 'center'}}>{p}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.feature}><td>{r.feature}</td>{r.values.map((v, i) => <td key={i} style={{textAlign: 'center'}}>{v === true ? <span className="ob-yes" aria-label="Included">✓</span> : v === false ? <span className="ob-muted" aria-label="Not included">—</span> : v}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

// ---------- Blog & changelog ----------
export interface Post {title: string; excerpt?: string; href: string; date: string; author?: string; tag?: string; cover?: string}
export const BlogPost: React.FC<{post: Post}> = ({post}) => (
  <a href={post.href} className="ob-post">
    {post.cover && <img src={post.cover} alt="" className="ob-post__cover" />}
    <div className="ob-post__meta">{post.tag && <Badge size="sm">{post.tag}</Badge>}<time className="ob-muted">{post.date}</time></div>
    <b className="ob-text-heading-small">{post.title}</b>
    {post.excerpt && <span className="ob-muted">{post.excerpt}</span>}
    {post.author && <Identity name={post.author} size="sm" />}
  </a>
);
export const BlogPosts: React.FC<{posts: Post[]; cols?: 2 | 3}> = ({posts, cols = 3}) => <PageGrid cols={cols}>{posts.map((p) => <BlogPost key={p.href} post={p} />)}</PageGrid>;
export interface Release {version: string; date: string; title?: string; changes: Array<{type: 'added' | 'changed' | 'fixed' | 'removed'; text: React.ReactNode}>}
const TYPE_INTENT = {added: 'success', changed: 'info', fixed: 'warning', removed: 'danger'} as const;
export const ChangelogVersion: React.FC<{release: Release}> = ({release}) => (
  <article className="ob-release">
    <div className="ob-release__side"><b>{release.version}</b><time className="ob-muted">{release.date}</time></div>
    <div className="ob-release__body">
      {release.title && <h3 className="ob-text-heading-small">{release.title}</h3>}
      <ul>{release.changes.map((c, i) => <li key={i}><Badge size="sm" intent={TYPE_INTENT[c.type]}>{c.type}</Badge><span>{c.text}</span></li>)}</ul>
    </div>
  </article>
);
export const ChangelogVersions: React.FC<{releases: Release[]}> = ({releases}) => <div className="ob-releases">{releases.map((r) => <ChangelogVersion key={r.version} release={r} />)}</div>;

// ---------- Footer ----------
export const FooterColumns: React.FC<{columns: Array<{title: string; links: Array<{label: string; href: string}>}>}> = ({columns}) => (
  <div className="ob-footer__cols">{columns.map((c) => <PageLinks key={c.title} title={c.title} links={c.links} />)}</div>
);
export const Footer: React.FC<{brand?: React.ReactNode; columns?: Array<{title: string; links: Array<{label: string; href: string}>}>; bottom?: React.ReactNode}> = ({brand, columns, bottom}) => (
  <footer className="ob-footer">
    <div className="ob-footer__top">{brand && <div className="ob-footer__brand">{brand}</div>}{columns && <FooterColumns columns={columns} />}</div>
    {bottom && <div className="ob-footer__bottom">{bottom}</div>}
  </footer>
);

// ---------- Sign-in form & error page ----------
export const SignInForm: React.FC<{onSubmit: (v: {email: string; password: string; remember: boolean}) => void; providers?: React.ReactNode; forgotHref?: string; signUpHref?: string; error?: string}> = ({onSubmit, providers, forgotHref = '#', signUpHref, error}) => {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [remember, setRemember] = useState(true);
  return (
    <form className="ob-signin" onSubmit={(e) => { e.preventDefault(); onSubmit({email, password, remember}); }}>
      <h1 className="ob-text-heading-large">Sign in</h1>
      {providers && <div className="ob-signin__providers">{providers}</div>}
      <TextField label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      <TextField label="Password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} error={error} />
      <div className="ob-signin__row"><Checkbox label="Keep me signed in" checked={remember} onChange={(e) => setRemember(e.target.checked)} /><Link href={forgotHref}>Forgot password?</Link></div>
      <Button type="submit" size="lg">Sign in</Button>
      {signUpHref && <p className="ob-muted" style={{textAlign: 'center'}}>New here? <Link href={signUpHref}>Create an account</Link></p>}
    </form>
  );
};
export const ErrorPage: React.FC<{code: string | number; title: React.ReactNode; description?: React.ReactNode; actions?: React.ReactNode}> = ({code, title, description, actions}) => (
  <section className="ob-error">
    <div className="ob-error__code">{code}</div>
    <h1 className="ob-text-heading-large">{title}</h1>
    {description && <p className="ob-muted">{description}</p>}
    {actions && <div className="ob-pagehead__actions">{actions}</div>}
  </section>
);
