import {business,customerReviews} from "@/config/business";

function safeSource(value:string){try{return new URL(value).protocol==="https:";}catch{return false;}}
export function Reviews(){
 const reviews=customerReviews.filter(r=>r.verified&&r.permissionBasis.trim()&&safeSource(r.sourceUrl));
 const reviewUrl=business.maps.verified&&business.maps.reviewUrl&&safeSource(business.maps.reviewUrl)?business.maps.reviewUrl:null;
 if(!reviews.length&&!reviewUrl)return null;
 return <section className="reviews-section section-wrap" aria-labelledby="reviews-title"><p className="eyebrow">WORDS FROM THE TABLE</p><h2 id="reviews-title">Moments worth<br/><em>sharing.</em></h2>{!!reviews.length&&<div className="review-quotes">{reviews.map(r=><figure key={r.id}><blockquote><p>“{r.quote}”</p></blockquote><figcaption>{r.author} · <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer">{r.sourceLabel}</a></figcaption></figure>)}</div>}{reviewUrl&&<div className="review-invitation"><p>Visited Kundan Bagh? We’d love to hear about your experience.</p><a className="button button-outline" href={reviewUrl} target="_blank" rel="noopener noreferrer">Share a Google review</a></div>}</section>;
}
