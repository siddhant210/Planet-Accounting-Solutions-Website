import QuoteForm from "./QuoteForm";

export default function QuoteSection() {
  return (
    <section id="quote"><div className="w qg">
      <div>
        <div className="eb">Request a quote</div><h2>Need a free quote? Contact us.</h2>
        <p className="sub">Choose a service and team size. Your request opens as a ready-made email to our team with the details filled in. We reply within 24 hours.</p>
      </div>
      <QuoteForm />
    </div></section>
  );
}