import { Plus } from "lucide-react";
import { verifiedFaqs } from "@/config/business";
export function Faq() {
 return <section className="faq-section section-wrap" aria-labelledby="faq-title"><div><p className="eyebrow">A FEW THINGS TO KNOW</p><h2 id="faq-title">Before you <br/><em>join us.</em></h2><p>Helpful details for a little less planning<br className="desktop-only"/> and a little more looking forward.</p></div><div className="faq-list">{verifiedFaqs.filter(f=>f.verified).map(f=><details key={f.id}><summary>{f.question}<Plus size={19} aria-hidden="true"/></summary><p>{f.answer}</p></details>)}</div></section>;
}
