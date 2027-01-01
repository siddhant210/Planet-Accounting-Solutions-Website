// The picture under the headline: an invoice on a computer and the same invoice on WhatsApp.
// Built from normal page elements so it stays sharp at every size. All names and amounts are samples.
const list = [["0142", "Sample Traders", "11,800", "Sent"], ["0141", "Example Foods", "24,190", "Paid"], ["0140", "Demo Textiles", "8,260", "Paid"], ["0139", "Sample Motors", "52,510", "Paid"], ["0138", "Example Pharma", "17,346", "Paid"], ["0137", "Demo Hardware", "6,490", "Paid"]];

export default function HeroScene() {
  return (
    <div className="scene" aria-hidden="true">
      <svg className="scene-o" viewBox="-600 -300 1200 600"><g fill="none" strokeWidth="1.2"><ellipse rx="590" ry="190" transform="rotate(-18)" /><ellipse rx="590" ry="190" transform="rotate(18)" /><ellipse className="hot" rx="590" ry="150" /></g></svg>
      <div className="win">
        <div className="win-l">
          <b>Sales invoices</b>
          {list.map(([no, who, amt, st], i) => <div key={no} className={i ? "" : "on"}><span>{who}<small>Invoice {no}</small></span><span>₹{amt}<small>{st}</small></span></div>)}
        </div>
        <div className="win-r">
          <div className="inv-h"><span><b>Tax invoice</b><small>No. 0142</small></span><span><small>Billed to</small>Sample Traders</span><span><small>E-invoice</small>IRN generated</span></div>
          <div className="inv-t">
            <i>Item</i><i>Qty</i><i>Rate</i><i>Amount</i>
            <span>Steel brackets</span><span>200</span><span>45.00</span><span>9,000.00</span>
            <span>Delivery</span><span>1</span><span>1,000.00</span><span>1,000.00</span>
          </div>
          <div className="inv-s"><span>Taxable value</span><span>₹10,000.00</span><span>CGST 9%</span><span>₹900.00</span><span>SGST 9%</span><span>₹900.00</span><b>Total</b><b>₹11,800.00</b></div>
        </div>
      </div>
      <div className="ph-1"><div>
        <div className="ph-h"><i>S</i><span>Sample Traders<small>WhatsApp</small></span></div>
        <div className="ph-b">
          <div className="msg out"><span className="doc"><i>PDF</i><span>Invoice 0142<small>1 page</small></span></span>Your invoice for ₹11,800 is attached.<small>10:42</small></div>
          <div className="msg out pay">Pay by UPI</div>
          <div className="msg">Received, paying now.<small>10:45</small></div>
        </div>
      </div></div>
    </div>
  );
}
