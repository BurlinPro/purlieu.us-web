import { InsightPost } from './types'
import { bioCatalyticsPosts } from '@/content/insights/biocatalytics'
import { capitalPosts } from '@/content/insights/capital'
import { elNidoPost } from '@/content/insights/el-nido'
import { roadPackerPosts } from '@/content/insights/roadpacker'
import { paymentsPosts } from '@/content/insights/payments'
import { nonBankLendersPost } from '@/content/insights/nonbank-lenders'
import { tenurePost } from '@/content/insights/workforce'
import { aiOlderWorkersPost } from '@/content/insights/ai-older-workers'

// The November 5 articles share a date, so array order decides which lead "Latest"
// and the home page. One from each series goes first.
const [farmRoads, ...moreRoadPacker] = roadPackerPosts
const [msmeLoans, ...moreCapital] = capitalPosts

export const insights: InsightPost[] = [
  aiOlderWorkersPost,
  nonBankLendersPost,
  tenurePost,
  ...paymentsPosts,
  elNidoPost,
  farmRoads,
  msmeLoans,
  ...bioCatalyticsPosts,
  ...moreRoadPacker,
  ...moreCapital,
  {
    slug: 'relationships-market-entry-philippines',
    title: 'Nobody Buys From a Stranger: Why Relationships Are the Real Market-Entry Strategy in the Philippines',
    date: '2026-11-01',
    category: 'Market Entry',
    readTime: '6 min read',
    featured: false,
    excerpt:
      'Most companies planning a Philippine launch start with entities, licenses and pricing. The ones that win start with who will take the first meeting.',
    content: `
      <p>Foreign companies planning a Philippine launch usually start with the same checklist: entity setup, licensing, pricing, a local hire or two. All necessary. None of it opens a door.</p>
      <p>The doors open through people. In a market where a single bank decision can involve risk, compliance, technology and a family-run board, trust is the thing that gets your proposal read in the first place.</p>
      <h3>Why Cold Outreach Stalls</h3>
      <p>Enterprise sales cycles here commonly run six to eighteen months. A cold email to a senior banker competes with hundreds of others, and most go unanswered. That isn't rudeness. Decision-makers are protecting their time, and a name they don't know carries no weight.</p>
      <h3>What Actually Works</h3>
      <p><strong>A warm introduction from someone the buyer already trusts.</strong> One credible referral does more than fifty cold messages.</p>
      <p><strong>Showing you've done your homework.</strong> Open with the institution's own public priorities, not your product. Generic decks get filed. Specific ones get a reply.</p>
      <p><strong>Staying visible between meetings.</strong> Long cycles reward the people who keep showing up with something useful: a regulatory update, a peer comparison, a relevant introduction.</p>
      <p><strong>Being straight about conflicts.</strong> If you work with other vendors in the same space, say so early. Buyers respect it, and they usually find out anyway.</p>
      <h3>The Trap to Avoid</h3>
      <p>Relationships are not a substitute for substance. They get you the meeting; the work has to earn the second one. I've seen strong introductions wasted on weak preparation.</p>
      <h3>What It Means for Your Budget</h3>
      <p>If you're planning a first-year entry, assume the first six months are relationship-building, not revenue. Structure your costs and your expectations around that, and use partners who already hold the access instead of trying to build it from zero.</p>
      <p><em>I have made introductions for international companies which have built long-term recurring contract revenue with major financial institutions in multiple countries. I have relationships with decision-makers that get the deals done.</em></p>
      <p><em>Who in your target market would vouch for you today?</em></p>
    `,
  },
  {
    slug: 'afasa-fraud-balance-sheet-philippine-banks',
    title: 'Fraud Is Now a Balance-Sheet Problem: What AFASA Changed for Philippine Banks',
    date: '2026-11-02',
    category: 'Risk & Compliance',
    readTime: '7 min read',
    featured: false,
    excerpt:
      'Fraud used to sit in the operations budget. Since AFASA, it sits on the balance sheet, right next to credit costs.',
    content: `
      <p>For years, fraud sat in the operations budget. A cost of doing business, handled by a small team, reported as a loss line. That framing is out of date.</p>
      <p>The one-year transition under BSP Circular 1213 ended on 30 June 2026. Under the Anti-Financial Account Scamming Act (RA 12010), a bank that fails to meet its fraud-management and authentication duties can be ordered to reimburse customers. Fraud now shows up as a liability, and it lands in the same place as credit costs.</p>
      <h3>The Scale of the Problem</h3>
      <p>Survey data from the Global Anti-Scam Alliance puts scam losses to Filipinos at roughly ₱122 billion in 2026, with 84% of adults having come across a scam. Separately, an industry white paper estimates mule-linked fraud exposure at ₱603 billion a year. Be careful with that second number. It's a modeled estimate, not confirmed losses, and it shouldn't be added to the survey figure. They measure different things.</p>
      <h3>Why This Matters to a Bank's CFO</h3>
      <ul>
        <li>Reimbursement liability is not automatic. It depends on the facts and on whether a control failure caused the loss. That makes documented controls, audit trails and response times matter far more than they did.</li>
        <li>BSP has also added account-inquiry rules (Circular 1214) and temporary holds of up to 30 days (Circular 1215), which raise the operational bar further.</li>
        <li>Credit is under pressure at the same time. Gross NPLs hit ₱596.3 billion in August (up 8.4% from a year earlier, ratio 3.35%), and Fitch has the sector outlook at "deteriorating". Capital looks adequate. The squeeze is in provisions and coverage.</li>
      </ul>
      <h3>Where Banks Tend to Be Exposed</h3>
      <p>Most of the real weak points are the unglamorous ones: mule account detection, onboarding checks, and the gap between what a customer says happened and what the logs can prove.</p>
      <h3>What to Do First</h3>
      <p>Map your fraud controls to the AFASA requirements line by line. Find the gaps before a complaint finds them for you. Then decide which gaps you close with people, which with tools, and which with partners.</p>
      <p><em>Does your board see fraud as an operating cost or a liability? Do you have KYC or core applications that can help companies prevent fraud and save on the bottom line?</em></p>
      <p><em>Sources: Manila Times, Manila Bulletin and BSP data as compiled in Purlieu's 27 October 2026 segment update.</em></p>
    `,
  },
  {
    slug: 'asean-fdi-boom-philippines',
    title: "Record Capital, Uneven Landing: What ASEAN's FDI Boom Means for Companies Targeting the Philippines",
    date: '2026-11-04',
    category: 'Emerging Markets',
    readTime: '6 min read',
    featured: false,
    excerpt:
      'Record foreign investment is flowing into ASEAN. The harder question is whether it lands where you plan to build.',
    content: `
      <p>ASEAN pulled in a record US$243.9 billion in foreign direct investment in 2025, up 9.7% from the year before, according to UNCTAD's World Investment Report 2026. On the surface, that's a strong signal for anyone planning a regional play.</p>
      <p>Look underneath and the picture is less even.</p>
      <h3>The Money Is Concentrating</h3>
      <p>ASEAN's own investment body notes that growth in fast-moving sectors is increasingly concentrated among a small number of major economies. Singapore, Malaysia, Vietnam, Indonesia and Thailand take the bulk of it, much of it tied to electronics, data infrastructure and AI-related build-out. Vietnam alone drew about US$38 billion in 2025.</p>
      <p>The Philippines has not captured the same share. One recent Oxford Economics analysis found it lagging its neighbors in attracting Chinese outbound investment.</p>
      <h3>Why a Rising Tide Doesn't Lift Every Market</h3>
      <p>Capital flows to places that are ready to receive it: reliable power, clear permitting, trained people, predictable regulation. The Philippines has real strengths, including a young workforce, a deep services base and a fast-growing digital finance sector. But the "ready to receive" test is exactly where invisible infrastructure matters.</p>
      <h3>What This Means for a Company Deciding Where to Go</h3>
      <p><strong>Don't treat ASEAN as one market.</strong> Each country has its own timeline, regulator and partner landscape.</p>
      <p><strong>Look for the sectors where the Philippines is ahead.</strong> Digital finance, business services and remittance-linked products stand out.</p>
      <p><strong>Expect more scrutiny.</strong> UNCTAD flags growing emphasis on national security and supply-chain resilience, which can mean closer review of foreign investors.</p>
      <p><strong>Use local partners to read the gaps.</strong> They'll tell you what's missing before you've spent the money.</p>
      <p>The headline number is encouraging. The detail is where the strategy gets decided.</p>
      <p><em>Which ASEAN market is your company actually ready for?</em></p>
      <p><em>Sources: ASEAN Investment Report via UNCTAD WIR 2026; Manila Bulletin (Oxford Economics), 31 March 2026.</em></p>
    `,
  },
  {
    slug: 'open-finance-open-data-philippine-lenders',
    title: "Open Finance Won't Work Without Open Data: The Groundwork Philippine Lenders Still Need",
    date: '2026-11-04',
    category: 'Financial Inclusion',
    readTime: '7 min read',
    featured: false,
    excerpt:
      "Open finance lets data move. It can't create data that was never captured.",
    content: `
      <p>The Philippines now tracks roughly 370 fintech companies, and the proposed Open Finance Act is moving through the conversation. Open finance promises customer-consented data sharing between banks, fintechs and lenders. In theory, it widens access to credit for people who've never had a formal record.</p>
      <p>In practice, it depends on something less exciting than the law itself: usable, trusted data.</p>
      <h3>Sharing Nothing Is Still Nothing</h3>
      <p>Open finance lets data move. It can't create data that was never captured. If a farmer's income, a seafarer's family remittances or a small shop's daily sales aren't recorded somewhere in a consistent form, there's nothing to share.</p>
      <p>This is the same lesson from the earlier credit work in the Philippines: the barrier was never willingness to repay. It was visibility.</p>
      <h3>Four Things Lenders Need in Place</h3>
      <ol>
        <li><strong>A reliable identity layer.</strong> PhilSys and eKYC are helping, but adoption and verification quality vary by institution.</li>
        <li><strong>Alternative data sources that are consented and consistent.</strong> Utility payments, mobile usage, cooperative records and e-wallet activity only help if they're collected the same way each time.</li>
        <li><strong>Models that fit local reality.</strong> Global scoring tools need adjusting for informal income and irregular cash flow.</li>
        <li><strong>Controls against misuse.</strong> More open data means more fraud surface. Mule detection and consent management have to scale with it.</li>
      </ol>
      <h3>The Timing</h3>
      <p>Banks are under pressure on provisions and fraud at the same moment they're being asked to open up. That's uncomfortable, but also an opening for partners who can fill specific gaps, such as data exchange, analytics or identity checks, without a multi-year internal build.</p>
      <h3>What to Watch</h3>
      <p>The legislation will get the headlines. The institutions that benefit will be the ones that quietly fixed their data first.</p>
      <p><em>If open finance launched tomorrow, what data would your institution actually have to share?</em></p>
      <p><em>Sources: Fintech News Philippines, Philippines Fintech Report 2026 summary; BSP data via Manila Bulletin.</em></p>
    `,
  },
  {
  slug: 'start-over-strong',
  title: 'Start Over Strong: 5 Shifts That Turn Disruption Into Your Next Big Move',
  date: '2026-05-30',
  category: 'Strategy',
  readTime: '10 min read',
  featured: true,
  excerpt:
    'Disruption is not the end of the story. In twenty-five years of counseling people through crisis and building businesses across borders, the pattern is consistent: the people who recover fastest are not the ones with the most resources. They are the ones willing to stop at the tree line and look outward.',
  content: `
    <p>The word <strong>failure</strong> is a verdict, and verdicts are final. That is precisely why the word is so dangerous: not because it hurts, but because it stops thought. The moment we label something a failure, we stop extracting value from it. We close the file. We walk away from the most expensive education we ever received.</p>

    <h3>Shift 1: Stop Calling It Failure</h3>
    <p>In twenty-five years of counseling people through crisis, I never once met a person whose disruption, whether job loss, divorce, bankruptcy, or collapse, was actually the end of their story. Not one. What I did meet, over and over, was people who had accepted a verdict too early.</p>
    <p>The entrepreneur who shut down her first business didn't fail. She completed an expensive, irreplaceable course in what doesn't work, which is the only reliable path to discovering what does. The executive who got pushed out didn't fail. He discovered that the architecture he was building inside someone else's vision needed to become his own.</p>
    <p><strong>Failure is an event. It is never an identity.</strong></p>
    <p>What happened to you is not who you are. It is information about where you were, what you knew at the time, and what the market or the moment required. Nothing more.</p>
    <p><em>The Shift:</em> Take the last disruption you experienced and write down three things it taught you that you could not have learned any other way. That list is not a consolation prize. That list is your inventory.</p>

    <h3>Shift 2: Audit What Actually Survived</h3>
    <p>When disruption hits, we instinctively inventory our losses. The company. The income. The title. The network. The certainty. We count what's gone with remarkable precision, and we mourn it with remarkable thoroughness. What we almost never do is count what remained.</p>
    <p>The people who recovered fastest were not the ones with the most resources. They were the ones who did an honest audit, not of what disruption took but of what it couldn't touch. Disruption is ruthless, but it is also surprisingly selective.</p>
    <p>It can take your company. It cannot take what you learned building it. It can take your title. It cannot take the relationships built on genuine trust. It can take your certainty. It cannot take your instincts, sharpened by years of real decisions in real markets.</p>
    <p>I have crossed borders, raised capital, restructured operations, and navigated emerging markets that had no rulebook. None of that lived in a bank account or a business registration. It lived in me. Disruption never found it.</p>
    <p><em>The Shift:</em> Before you build anything new, write two lists. What disruption took. And what it couldn't. The second list will surprise you.</p>

    <h3>Shift 3: Rebuild Your Identity Before Your Business</h3>
    <p>This is the shift most people skip. And it is the reason most people who rebuild after disruption find themselves, two or three years later, in almost identical trouble. Different industry. Different product. Different city sometimes. Same result. They rebuilt the business before they rebuilt themselves.</p>
    <p>As a minister, I watched people leave devastating marriages and walk straight into identical ones. Leave toxic organizations and immediately join another with the same dysfunction at its core. The details changed. The pattern didn't. Because the one constant in every situation they entered was them, and that part had never been examined.</p>
    <p>When I stepped out of ministry and into the marketplace, I carried assumptions about leadership, authority, trust, and human nature that had been formed in a completely different world. Some of them served me well. Others nearly broke what I was trying to build. I had changed careers without fully auditing the identity I was carrying into the new one.</p>
    <p><strong>You cannot build a new thing from an old self-image.</strong></p>
    <p>The most important structure you will ever build is the internal one: your understanding of who you are now, after everything that has happened, and what you are actually capable of from this point forward.</p>
    <p><em>The Shift:</em> Ask yourself one honest question: Am I building something new, or am I trying to recover something old? Recovery looks backward. Reinvention looks forward. The goal is not to return to who you were before. The goal is to become who you could only be because of what you went through.</p>

    <h3>Shift 4: Find the Purlieu</h3>
    <p>There is a word that has guided everything I have built. <strong>Purlieu.</strong></p>
    <p>It comes from medieval England: the land just beyond the forest boundary. For generations, common people believed the forest marked the edge of their world. The trees were the limit. What lay beyond belonged to someone else, or to the unknown, or to danger too great to risk. Then the boundaries were released. The purlieu opened.</p>
    <p>And what people discovered changed everything, not because the land beyond the forest was magical, but because it was simply there. It had always been there. The limit was never the forest. The limit was the belief that the forest was the end.</p>
    <p>What disruption does, if you let it, is forcibly relocate you to the tree line. It removes the comfortable interior. It strips away the familiar. And it leaves you standing at the boundary of everything you thought defined you. That moment, as terrifying as it feels, is the most valuable place you have ever stood. From the tree line, you can finally see the purlieu.</p>
    <p>In practical terms, finding your purlieu means asking a different set of questions. Not "how do I get back to where I was?" but "what does everything I've been through make possible that wasn't possible before?" Not "who will hire someone with my background?" but "what problem can only someone with my exact combination of experience solve?"</p>
    <p>My purlieu sits at the intersection of human understanding and business architecture. Twenty-five years of sitting with people in crisis. Two decades of building across borders. A season of disruption that stripped away everything that wasn't essential. None of that was wasted. All of it was preparation.</p>
    <p><em>The Shift:</em> Stop asking what disruption cost you. Start asking what it positioned you for. The forest was never the limit. It was only the edge of sight. Your purlieu is waiting.</p>

    <h3>Shift 5: Build the Next Thing Leaner and Smarter</h3>
    <p>Everything up to this point has been internal work. But at some point you have to pick up the tools and build. And here is where most people make their second expensive mistake: they build the next thing the same way they built the last thing.</p>
    <p>I have built companies on three continents. I have watched well-capitalized ventures collapse under their own weight and lean, focused operations quietly generate extraordinary results. The pattern is consistent enough that I now consider it a law: <strong>complexity is not sophistication. It is usually fear wearing a suit.</strong></p>
    <p>We build complexity because it feels like progress. We add layers because layers feel like protection. We over-engineer because over-engineering feels like we are taking it seriously. What we are actually doing is delaying the moment of truth, the moment when the market tells us whether what we are building actually solves a real problem for real people.</p>
    <p>After my own period of rebuilding, I made a deliberate choice to operate differently. Fewer layers. Smaller footprint. Faster decisions. More direct contact with the people I was serving. Start with one problem. Validate before you build. Keep your overhead honest. Stay close to the customer. Measure what matters: Are people buying? Are they coming back? Are they sending others?</p>
    <p><em>The Shift:</em> Before you build anything, write one sentence: I help [specific person] solve [specific problem] using [your unique experience]. If you can't write that sentence clearly, you're not ready to build yet. When you can write it without hesitation, you're already halfway there.</p>

    <h3>The Other Side of the Forest</h3>
    <p>These five shifts are not isolated ideas. They are a sequence. You stopped calling it failure and reclaimed your experience as education. You audited what survived and discovered your inventory is richer than you thought. You rebuilt your identity before your business and freed yourself from the ceiling of an old self-image. You found your purlieu, the specific intersection only you can occupy. You committed to building the next thing leaner and smarter, closer to the problem only you are positioned to solve.</p>
    <p>That is not a recovery plan. That is a reinvention architecture.</p>
    <p>The other side of the forest is real. It is not promised to the most talented. It is not reserved for the best-resourced. It is available to the ones who are willing to stop treating the tree line as a wall and start treating it as a doorway. You have already survived what tried to stop you. Now build what only you can build.</p>
  `,
},
  {
    slug: 'invisible-infrastructure-emerging-markets',
    title: 'The Invisible Infrastructure: Why Emerging Markets Stall Before They Scale',
    date: '2025-10-15',
    category: 'Emerging Markets',
    readTime: '5 min read',
    featured: false,
    excerpt:
      'Most businesses entering emerging markets focus on product-market fit. They miss the more fundamental question: does the infrastructure required to support the business actually exist?',
    content: `
      <p>Most businesses entering emerging markets spend months, sometimes years, on product-market fit. Market sizing. Consumer research. Competitive analysis. All legitimate. All necessary.</p>
      <p>But they miss the more fundamental question: does the infrastructure required to support your business actually exist in this market? And if it doesn't, who builds it, and when?</p>
      <h3>The Infrastructure Gap</h3>
      <p>When I led FICO's market entry into the Philippines, the analytics and fraud detection products were world-class. The Philippine banking sector wanted them. The ROI case was clear. But before a single contract could close, we had to solve a more basic problem: the credit data infrastructure that FICO's scoring models relied upon simply didn't exist for large portions of the Philippine population. You cannot score credit behavior you have never recorded.</p>
      <p>This is the invisible infrastructure challenge. It doesn't show up in your standard market entry checklist. It doesn't appear in the competitive landscape analysis. But it determines whether your business can operate at all.</p>
      <h3>Three Categories of Invisible Infrastructure</h3>
      <p><strong>Data Infrastructure:</strong> The absence of reliable, structured data is one of the most common blockers in emerging markets. Credit history, land registry, identity verification, logistics tracking: in developed markets these systems are taken for granted. In emerging markets, they are often incomplete, fragmented, or entirely absent.</p>
      <p><strong>Regulatory Infrastructure:</strong> Regulatory frameworks in emerging markets are often still forming. This creates both risk and opportunity. Companies that engage early, before frameworks are defined, can shape the rules of engagement. Companies that wait for regulatory clarity often find the market already claimed.</p>
      <p><strong>Human Capital Infrastructure:</strong> The talent required to operate your business may not exist in the market in the form you expect. Not because the talent isn't there, but because it hasn't been developed for your specific context yet. Building it is part of building the business.</p>
      <h3>What This Means in Practice</h3>
      <p>In the Philippines, closing the data infrastructure gap meant working alongside government stakeholders, BSP (Bangko Sentral ng Pilipinas), and the top Philippine banks to create the data ecosystem that credit scoring required. It meant contributing to national financial inclusion initiatives that were prerequisites for commercial success.</p>
      <p>This is work that doesn't appear in a standard business development plan. But it was the work that made everything else possible.</p>
      <p>The businesses that succeed in emerging markets are not necessarily those with the best products. They are those willing to build what doesn't yet exist, and patient enough to do it correctly.</p>
    `,
  },
  {
    slug: 'credit-scoring-unbanked-philippines',
    title: 'Credit Scoring for the Unbanked: Lessons from Philippine Financial Inclusion',
    date: '2025-09-03',
    category: 'Financial Inclusion',
    readTime: '7 min read',
    featured: false,
    excerpt:
      "The Philippines fintech boom didn't begin with apps. It began with the harder, less visible work of building the data and regulatory foundations that made digital finance possible.",
    content: `
      <p>When Purlieu Management first began working on credit scoring for unbanked Filipinos, the concept of "financial inclusion" was not yet the mainstream conversation it is today. The Philippines had a large, mostly-urban formal banking sector and a vast underserved majority who had no meaningful access to formal credit, not because they were poor credit risks, but because the systems to evaluate them did not exist.</p>
      <p>This is a distinction that matters enormously, and one that is still misunderstood in development finance circles.</p>
      <h3>The Problem Wasn't Poverty. It Was Invisibility.</h3>
      <p>The unbanked population in the Philippines was not predominantly high-risk. Millions of Filipinos had stable income streams, from agriculture, from OFW (Overseas Filipino Worker) remittances, from the informal economy, yet no formal credit history. Without credit history, formal lenders could not extend formal credit. Without formal credit, credit history could not be built.</p>
      <p>This is the financial inclusion paradox. And it is not unique to the Philippines.</p>
      <p>The work required was not primarily financial. It was infrastructural: building the data collection systems, the alternative scoring methodologies, the regulatory frameworks, and the institutional partnerships that could make invisible Filipinos visible to the formal financial system.</p>
      <h3>What Was Built, and Why It Took Time</h3>
      <p>The credit scoring initiative developed in partnership with Philippine banks and BSP stakeholders was among the first in the country to incorporate alternative data sources (mobile usage, utility payments, cooperative membership) into formal credit evaluation. This work was eventually integrated into the ecosystem surrounding CIBI Holdings, which became one of the Philippines' leading credit information providers. It contributed to APEC-level engagement on financial inclusion standards.</p>
      <p>None of this happened quickly. None of it was straightforward. The regulatory pathway had to be negotiated over years. The institutional partnerships required sustained relationship-building at the highest levels. The technical development required adapting global tools to local data realities.</p>
      <h3>The Lesson</h3>
      <p>The Philippine fintech boom that followed (the GCash era, the digital banking licenses, the rapid expansion of formal credit access) was built on this foundational infrastructure. The apps came later. The infrastructure had to come first.</p>
      <p>For any business operating in financial services across Southeast Asia: the window for infrastructure-building is now. The markets that will dominate the next decade of ASEAN financial services are being shaped today by those willing to do the foundational work.</p>
    `,
  },
  {
    slug: 'building-at-the-frontier',
    title: 'Building at the Frontier: Why the Purlieu Principle Still Applies',
    date: '2025-07-21',
    category: 'Strategy',
    readTime: '4 min read',
    featured: false,
    excerpt:
      "The word \"purlieu\" describes the boundary where an established territory ends and something undefined begins. It's where the next phase of real economic growth happens, and where the most lasting businesses are built.",
    content: `
      <p>The word "purlieu" comes from old Anglo-French law. It described the land on the boundary of a royal forest: territory once inside the forest's bounds, later freed from forest law but still carrying the marks of that history. It is the edge. The margin. The place where one system ends and another has not yet fully formed.</p>
      <p>I chose this name deliberately. It describes precisely where I've spent most of my professional life, and where the most consequential business opportunities continue to exist.</p>
      <h3>Why the Edge Matters</h3>
      <p>Markets don't begin as markets. They begin as problems: unmet needs, inefficient systems, populations excluded from existing infrastructure. The businesses that create lasting value are, more often than not, the ones that arrive before the market is defined and do the work of defining it.</p>
      <p>This is not a romantic notion. It is an observation grounded in thirty-plus years of watching businesses succeed and fail in complex environments.</p>
      <p>The businesses that failed in emerging markets usually failed for one of two reasons: either they arrived with assumptions formed in mature markets that didn't hold at the frontier, or they arrived with the right product and the wrong timeline, unable to sustain operations long enough for the market infrastructure to catch up.</p>
      <p>The businesses that succeeded understood something different: the edge is not a problem to be waited out. It is the work.</p>
      <h3>What Has Changed, and What Hasn't</h3>
      <p>Much has changed in the markets I've operated in over the past three decades. ASEAN has become a serious economic force. Philippine banking has been transformed. Digital infrastructure has compressed what once took years into months.</p>
      <p>But the fundamental dynamic has not changed. There are still markets where the infrastructure doesn't yet function. There are still populations where systems haven't reached. There are still sectors, from energy to logistics to healthcare to finance, where the frontier is very much alive.</p>
      <p>RoadPacker International's work across the Philippines, Indonesia, Vietnam, and Thailand is a direct expression of this reality. Three hundred-plus infrastructure implementations later, the gap between what exists and what is needed remains substantial. The work is not finished.</p>
      <h3>The Practical Implication</h3>
      <p>For companies considering expansion into emerging markets: the competitive advantage does not go to those who wait for clarity. It goes to those willing to operate effectively in ambiguity: those who can build structure where it doesn't exist, form partnerships in environments where frameworks are still forming, and sustain execution through the longer timelines that real market-building requires.</p>
      <p>That is what Purlieu was built to do. It remains the most important work I know how to contribute to.</p>
    `,
  },
]

export function getInsightBySlug(slug: string): InsightPost | undefined {
  return insights.find((post) => post.slug === slug)
}

export function getAllInsights(): InsightPost[] {
  return [...insights].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export function getFeaturedInsight(): InsightPost | undefined {
  return insights.find((post) => post.featured)
}
