import { Fragment } from "react";
import Link from "next/link";
import SiteShell, { AdSlot } from "./SiteShell";
import PageHead from "./PageHead";

export type Item = { title: string; date: string; tag?: string; href?: string };

export default function ListPage({ title, crumb, intro, items }: { title: string; crumb: string; intro?: string; items: Item[] }) {
  return (
    <SiteShell>
      <PageHead title={title} crumb={crumb} intro={intro} />
      <section className="wrap" style={{ marginTop: -28, position: "relative" }}>
        <div className="panel">
          {items.length === 0 && <p style={{ margin: 0, textAlign: "center", color: "#6B5863" }}>এখনো কিছু যোগ করা হয়নি।</p>}
          {items.map((it, i) => (
            <Fragment key={i}>
              <Link href={it.href ?? "#"} className="rw">
                <span>{it.tag && <span className="tg" style={{ marginRight: 10 }}>{it.tag}</span>}{it.title}</span>
                <span className="mu">{it.date}</span>
              </Link>
              {i === 3 && <div style={{ margin: "16px 0" }}><AdSlot /></div>}
            </Fragment>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
