import { Ornament } from "./Brand";
export function PageIntro({eyebrow,title,accent,description}:{eyebrow:string;title:string;accent?:string;description:string}) {
 return <section className="page-intro"><nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Kundan Bagh</a><span aria-hidden="true">/</span><span aria-current="page">{eyebrow}</span></nav><p className="eyebrow">{eyebrow}</p><h1>{title}{accent&&<><br/><em>{accent}</em></>}</h1><p className="intro-description">{description}</p><Ornament/></section>;
}
