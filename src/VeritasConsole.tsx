import { useRef, useState, type FormEvent } from "react"
import { SAMPLE_HASH, verifyTransaction, weiToEth, type Report } from "./evidence"

const labels = {
  provider_agreement: "Provider agreement",
  provider_disagreement: "Provider disagreement",
  single_provider_only: "Single source only",
  pending_observed: "Pending observed",
  not_observed: "Not observed",
  insufficient_evidence: "Insufficient evidence",
}

export default function VeritasConsole() {
  const [input,setInput]=useState("")
  const [report,setReport]=useState<Report|null>(null)
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState("")
  const [copied,setCopied]=useState(false)
  const [copyError,setCopyError]=useState("")
  const seq=useRef(0)
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault()
    const id=++seq.current
    setBusy(true);setReport(null);setError("");setCopied(false);setCopyError("")
    try {
      const next=await verifyTransaction(input)
      if(id===seq.current)setReport(next)
    }catch(e){if(id===seq.current)setError(e instanceof Error?e.message:"Verification request failed.")}
    finally{if(id===seq.current)setBusy(false)}
  }
  async function copyReport(){
    if(!report)return
    try{await navigator.clipboard.writeText(JSON.stringify(report,null,2));setCopied(true);setCopyError("")}
    catch{setCopied(false);setCopyError("Clipboard unavailable. Download the report instead.")}
  }
  function download(){
    if(!report)return
    const url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)+"\n"],{type:"application/json"}))
    const a=document.createElement("a");a.href=url;a.download="veritas-"+report.transaction_hash.slice(2,14)+".json";a.click()
    setTimeout(()=>URL.revokeObjectURL(url),1000)
  }
  return (
    <section className="ctl-sec veritas-sec" data-sec="console" id="veritas-console" aria-labelledby="veritas-heading">
      <div className="ctl-wrap">
        <div className="veritas-heading" data-rv="">
          <div><span className="ctl-kicker">Veritas Console</span><h2 className="ctl-h2" id="veritas-heading">The evidence, <em>unfiltered.</em></h2></div>
          <p className="ctl-lede">Verify a Robinhood Chain transaction against two public RPC endpoints. No wallet or API key required.</p>
        </div>
        <div className="veritas-desk" data-rv="">
          <div className="veritas-rail"><span>TRANSACTION EVIDENCE</span><span>ROBINHOOD MAINNET / 4663</span></div>
          <form className="veritas-form" onSubmit={submit}>
            <label htmlFor="transaction-hash">Transaction hash</label>
            <div className="veritas-inputrow">
              <input id="transaction-hash" value={input} onChange={e=>setInput(e.target.value)} placeholder="0x…" autoComplete="off" spellCheck={false} disabled={busy} aria-invalid={!!error}/>
              <button className="ctl-btn" type="submit" disabled={busy||!input.trim()}>{busy?"Checking…":"Verify transaction"}</button>
            </div>
            <div className="veritas-meta"><button className="veritas-link" type="button" disabled={busy} onClick={()=>{setInput(SAMPLE_HASH);setError("");setReport(null)}}>Use a real sample transaction</button><span>Read-only · direct browser RPC</span></div>
          </form>
          {busy&&<div className="veritas-progress" role="status"><span className="veritas-spinner"/> Requesting receipts and block data from Robinhood and PublicNode…</div>}
          {error&&<p className="veritas-error" role="alert">{error}</p>}
          {report&&<div className="veritas-report" aria-live="polite">
            <div className="veritas-verdict">
              <div><span className="veritas-label">Evidence verdict</span><h3>{labels[report.verdict]}</h3></div>
              <span className="veritas-count">{report.summary.observed_receipts}/{report.summary.total_providers} receipts</span>
            </div>
            <dl className="veritas-facts">
              <div><dt>Receipt status</dt><dd className="veritas-status">{report.summary.receipt_status??"Undetermined"}</dd></div>
              <div><dt>Requested native value</dt><dd>{report.summary.transaction_value_wei!==null?`${weiToEth(report.summary.transaction_value_wei)} ETH`:"Undetermined"}{report.summary.transaction_value_wei!==null&&<small>{report.summary.transaction_value_wei} wei</small>}</dd></div>
              <div><dt>Block</dt><dd>{report.summary.block_number??"—"}</dd></div>
              <div><dt>Finality</dt><dd>Not evaluated</dd></div>
            </dl>
            <h4>Provider observations</h4>
            <ul className="veritas-providers">{report.observations.map(o=><li key={o.provider}><span>{o.provider==="robinhood"?"Robinhood RPC":"PublicNode RPC"}</span><strong>{o.state==="observed"?o.evidence.status:o.state.replaceAll("_"," ")}</strong>{o.state==="unavailable"&&<small>{o.error}</small>}</li>)}</ul>
            <details className="veritas-details">
              <summary>Inspect raw evidence and report digest</summary>
              <code className="veritas-digest">{report.report_sha256}</code>
              <pre>{JSON.stringify(report,null,2)}</pre>
            </details>
            <div className="veritas-actions"><button className="ctl-btn" type="button" onClick={download}>Download JSON</button><button className="veritas-link" type="button" onClick={copyReport}>{copied?"Copied":"Copy report"}</button>{copyError&&<span role="status">{copyError}</span>}</div>
          </div>}
          <p className="veritas-limit">RPC agreement is corroboration, not cryptographic proof. A receipt does not prove finality or bridge settlement. Transaction hashes are sent to the two RPC providers only when you verify.</p>
        </div>
      </div>
    </section>
  )
}
