import React from "react"
import { createRoot } from "react-dom/client"
import CobaltToileLanding from "./CobaltToileLanding"
import VeritasConsole from "./VeritasConsole"
import "./style.css"

const repo="https://github.com/tryvarent/veritas"
const docs=repo+"#install-as-a-native-hermes-plugin"
const sampleDate="December 18, 2026"
const CONTRACT_ADDRESS="0xA5b2E1d13BB7A1b6f135eE9f489B438bBd0DccCC"
const logo=<img className="varent-mark" src={import.meta.env.BASE_URL+"varent-logo.webp"} alt="" width="44" height="44"/>

function ContractAddress(){
  const [open,setOpen]=React.useState(false)
  const [feedback,setFeedback]=React.useState("")
  const container=React.useRef<HTMLDivElement>(null)
  const trigger=React.useRef<HTMLButtonElement>(null)
  const panelId=React.useId()
  React.useEffect(()=>{
    if(!open)return
    const closeOutside=(event:PointerEvent)=>{
      if(!container.current?.contains(event.target as Node))setOpen(false)
    }
    const closeOnEscape=(event:KeyboardEvent)=>{
      if(event.key==="Escape"){setOpen(false);trigger.current?.focus()}
    }
    document.addEventListener("pointerdown",closeOutside)
    document.addEventListener("keydown",closeOnEscape)
    return ()=>{
      document.removeEventListener("pointerdown",closeOutside)
      document.removeEventListener("keydown",closeOnEscape)
    }
  },[open])
  const copy=async()=>{
    try{
      await navigator.clipboard.writeText(CONTRACT_ADDRESS)
      setFeedback("Copied")
    }catch{
      setFeedback("Select the address to copy manually")
    }
  }
  return <div className="varent-ca" ref={container}>
    <button ref={trigger} type="button" className="varent-ca-trigger" aria-label="Contract address (Base)" aria-expanded={open} aria-controls={panelId} onClick={()=>{setOpen(!open);setFeedback("")}}>CA</button>
    {open&&<div className="varent-ca-panel" id={panelId}>
      <div className="varent-ca-label">Contract address (Base)</div>
      <code>{CONTRACT_ADDRESS}</code>
      <div className="varent-ca-actions">
        <button type="button" onClick={copy}>{feedback==="Copied"?"Copied":"Copy"}</button>
        <span role="status">{feedback}</span>
      </div>
    </div>}
  </div>
}

function App(){
  return <CobaltToileLanding
    brand="Varent"
    logo={logo}
    monogram="V"
    palette="cobalt"
    paletteSwitcher={false}
    theme="light"
    nav={[{label:"About",href:"#about"},{label:"Veritas",href:"#console"},{label:"Infrastructure",href:"#solutions"},{label:"Documentation",href:"#insights"}]}
    cta={{label:"Open console",href:"#console"}}
    navExtra={<ContractAddress/>}
    hero={{title:"Evidence Before\nIntelligence.",subtitle:"On-chain evidence infrastructure for AI agents. Built for Hermes Agent, Robinhood-first.",action:{label:"Explore Veritas",href:"#console"},est:"VARENT",edition:"VERITAS · V0.9.1"}}
    clientsLabel="Supported by design"
    clients={["Robinhood Chain","Hermes Agent","Model Context Protocol","Ethereum","Base","HyperEVM"]}
    about={{
      kicker:"The principle",
      statement:"Intelligence should begin with *verifiable evidence* — not assumptions about what happened on-chain.",
      body:"Varent develops read-only infrastructure that gives autonomous agents access to transaction receipts, cross-provider observations, and deterministic reports. Veritas is our first evidence engine.",
      stats:[{value:26,label:"Engine unit tests passed"},{value:4,label:"Networks in native engine"},{value:2,label:"Robinhood RPC sources"}],
      seal:"Varent · Evidence Before Intelligence · ",
    }}
    consoleSlot={<VeritasConsole/>}
    solutionsCopy={{kicker:"Infrastructure",title:"Four capabilities, *one evidence layer*",intro:"Purpose-built components for agents and verification workflows."}}
    solutions={[
      {kicker:"Verification",title:"Veritas Engine",quote:"Observe first. Conclude only from evidence.",body:"Read transaction receipts, validate chain identity and block membership, and compare observations from public RPC providers.",points:["Corroborated transaction state","Exact native value in wei","Explicit uncertainty and disagreement"],art:"typewriter",tone:"paper",action:{label:"Run verification",href:"#console"}},
      {kicker:"Agent integration",title:"Hermes Native",quote:"Give the agent evidence, not assumptions.",body:"A native Hermes plugin registers a transaction-verification tool. Use the direct slash command for exact output without model rewriting.",points:["Native tool registration","/txevidence deterministic command","Read-only by design"],art:"steamer",tone:"ink",action:{label:"Installation guide",href:docs}},
      {kicker:"Interoperability",title:"MCP Server",quote:"A common interface for different agents.",body:"Connect a compatible MCP client to Veritas over standard input and output. The tool returns the complete evidence record.",points:["MCP stdio transport","Full provider observations","No wallet signing"],art:"monogram",tone:"paper",action:{label:"MCP setup",href:repo+"#mcp-alternative"}},
      {kicker:"Reporting",title:"Deterministic Evidence",quote:"Facts should survive the summary.",body:"A structured report preserves exact amounts, receipt status, provider verdict and the stated finality limitation independently of AI prose.",points:["Machine-readable JSON","Content SHA-256 identifier","Separation of facts from interpretation"],art:"tower",tone:"ink",action:{label:"Inspect the report",href:"#console"}},
    ]}
    servicesCopy={{kicker:"Verification process",title:"A ledger of *what we check*",intro:"Every conclusion is limited to observations actually returned by the configured endpoints."}}
    services={[
      {title:"Chain identity",summary:"Validate the requested network before interpreting data.",details:"Check the chain ID on each public RPC endpoint before querying transaction evidence.",deliverables:["Expected chain ID","Provider observation"]},
      {title:"Receipt & transaction",summary:"Retrieve and compare the receipt with transaction data.",details:"Validate the transaction hash, sender, recipient, status, and requested native value.",deliverables:["Exact wei value","Receipt status"]},
      {title:"Block corroboration",summary:"Check reported block membership and block hash.",details:"Confirm the receipt and transaction refer to the same block and that the queried transaction hash occurs in that provider's reported block.",deliverables:["Block number","Reported block hash"]},
      {title:"Provider agreement",summary:"Distinguish consistent, conflicting, pending, and missing evidence.",details:"Observe independently across configured endpoints. Conflicting observations do not establish a definitive value or receipt status.",deliverables:["Evidence verdict","Per-provider results"]},
      {title:"Evidence report",summary:"Return deterministic fields instead of relying on AI transcription.",details:"Report status, value, count, and explicit limitations. A report digest identifies content, not authenticity.",deliverables:["JSON report","SHA-256 content identifier"]},
    ]}
    pressCopy={{kicker:"Documentation",title:"Developer records",intro:""}}
    press={[
      {title:"Veritas v0.9.1 — source and installation",source:"Veritas",date:sampleDate,category:"Source",href:repo},
      {title:"Native Hermes integration",source:"Hermes",date:sampleDate,category:"Guide",href:docs},
      {title:"MCP server configuration",source:"MCP",date:sampleDate,category:"Guide",href:repo+"#mcp-alternative"},
      {title:"Architecture and evidence boundaries",source:"Varent",date:sampleDate,category:"Technical",href:repo+"/blob/main/docs/ARCHITECTURE.md"},
      {title:"Recorded live RPC and runtime test results",source:"Veritas",date:sampleDate,category:"Verification",href:repo+"/tree/main/verification"},
    ]}
    notes={[
      {title:"Evidence first",body:"Query observable chain state before drawing conclusions."},
      {title:"Bounded claims",body:"Receipt evidence is not a judgment about wallet safety, bridge delivery, or finality."},
      {title:"Agent interface",body:"Expose data through native Hermes tooling and MCP."},
      {title:"Infrastructure",body:"Corroborate public provider observations; preserve uncertainty."},
    ]}
    contactBand={{title:"Build with *evidence*.",body:"Explore the source or run a read-only transaction check. Varent is an independent third-party project, not an official Robinhood or Nous Research service.",action:{label:"Read the docs",href:docs},secondary:{label:"Open Veritas",href:"#console"}}}
    contact={{email:"",phone:"",location:""}}
    tagline="Evidence infrastructure for agents. Robinhood-first, read-only by design."
    columns={[
      {title:"Varent",links:[{label:"About",href:"#about"},{label:"Veritas Console",href:"#console"},{label:"Infrastructure",href:"#solutions"}]},
      {title:"Developers",links:[{label:"GitHub",href:repo},{label:"Hermes plugin",href:docs},{label:"MCP server",href:repo+"#mcp-alternative"}]},
      {title:"Resources",links:[{label:"Architecture",href:repo+"/blob/main/docs/ARCHITECTURE.md"},{label:"Verification records",href:repo+"/tree/main/verification"},{label:"Updates on X",href:"https://x.com/TryVarent"}]},
    ]}
    footerAside={<><h3 className="ctl-fh">The project</h3><p className="ctl-newsp">Technical preview. Explore the implementation and recorded tests in Veritas.</p><a className="ctl-btn" href={repo}>View GitHub</a></>}
    socials={[{kind:"x",href:"https://x.com/TryVarent",label:"Varent on X"}]}
    legal={[{label:"Source & limitations",href:repo},{label:"Template credit",href:"https://kedhar.pages.dev"}]}
    copyright="© 2026 Varent. Landing design adapted from Cobalt Toile Landing (Kedhareswer Naidu, MIT)."
  />
}
createRoot(document.getElementById("root")!).render(<App/>)
