import type { InsightPost } from '@/lib/types'

const base = { category: 'Payments', featured: false }

export const paymentsPosts: InsightPost[] = [
  {
    ...base,
    slug: 'bsp-payment-rails-sponsorship-payment-initiation',
    title: 'The BSP Is Opening Two Doors Into the Payment Rails. Who Builds the Connection?',
    date: '2026-11-28',
    readTime: '3 min read',
    excerpt:
      'A draft circular would let smaller institutions clear through a sponsor, and let licensed non-banks start payments. Neither works without the plumbing.',
    content: `
      <p>The BSP has put out a draft circular on retail payments, dated 19 November and reported in the press on 22 November. It is a draft, not a rule, and comments are due on 11 December. The press has covered two parts of it: clearing sponsorship and payment initiation.</p>
      <h3>Door One: Clearing Sponsorship</h3>
      <p>Under the draft, a BSP-supervised institution could use a clearing sponsor institution to clear its transactions through an automated clearing house (ACH), following that ACH's rules. BusinessWorld quotes the BSP calling sponsorship "a means of promoting broader participation" in ACHs. The Manila Times reads it as a way for smaller financial institutions to reach clearing through larger banks.</p>
      <h3>Door Two: Payment Initiation</h3>
      <p>The second part sets rules for payment initiation services under the BSP's Open Finance Framework. A qualified third party could start a payment from a customer's bank account or e-wallet, with the customer's consent. It could not receive or hold the money. The stated aims are more competition, and customers who stay in control of their accounts. FinTech Alliance PH says the proposed rules will help address illegal online casino transactions.</p>
      <h3>What the Draft Asks of Providers</h3>
      <div class="table-wrap"><table>
        <thead><tr><th>Item</th><th>What the draft says</th></tr></thead>
        <tbody>
          <tr><td>Minimum capital</td><td>₱5 million. The BSP may require more, depending on risk and transaction volume.</td></tr>
          <tr><td>Authorization</td><td>Non-banks that are not e-money issuers must apply at least 30 business days before they start. Banks and e-money issuers file a report instead.</td></tr>
          <tr><td>Fees</td><td>₱10,000 to file and ₱20,000 for approval.</td></tr>
          <tr><td>Customers</td><td>Explicit consent before a payment is started. Fees and payment details disclosed.</td></tr>
          <tr><td>Funds</td><td>Providers may not receive or hold customer funds.</td></tr>
          <tr><td>Excluded uses</td><td>Payment initiation may not be used for casinos, online gambling platforms, adult-oriented merchants, virtual asset service providers, money changers or remittance companies.</td></tr>
          <tr><td>Timing</td><td>Takes effect 15 calendar days after publication, once final.</td></tr>
        </tbody>
      </table></div>
      <p><em>As reported by The Philippine Star, BusinessWorld, BusinessMirror and The Manila Times. The fees come from The Philippine Star.</em></p>
      <h3>Why This Is a Plumbing Problem</h3>
      <p>A rule that lets a rural bank clear through a sponsor does not connect anything. Messages still have to flow, settlement files still have to match, and someone has to reconcile every day. Payment initiation is the same. A bank that gets approached by a provider has to decide how its accounts are reached, and a provider has to connect to many banks before it is useful.</p>
      <p>There is a second load on top. In December 2025 the BSP ordered retail payment systems to adopt ISO 20022 within two years, according to the Manila Bulletin. Every institution on the rails already has a message-format project to run.</p>
      <p>That is my reading, not the BSP's. But for a bank deciding whether to sponsor, be sponsored, or open up to initiators, the first question will be about infrastructure.</p>
      <h3>Where XPay Fits</h3>
      <p>XPay presents itself as payment switch and terminal infrastructure. A sponsor bank, or a smaller institution looking for a sponsor, is the kind of buyer that would want to look at a switch. So is a bank thinking about how to meet initiators.</p>
      <p>This is my reading, not an XPay claim, and it is not a recommendation. If your institution is working through these options, Purlieu can arrange a conversation with XPay.</p>
      <h3>Three Honest Limits</h3>
      <ul>
        <li><strong>It is a draft.</strong> Final rules may differ. I have read the press coverage, not the full circular.</li>
        <li><strong>I have not seen XPay's papers.</strong> That means its BSP registration, certifications and client references. Its website lists a Singapore head office and a Philippine company, while some public profiles place it in Manila. Any institution should ask for those papers first.</li>
        <li><strong>The coverage is thin on pricing.</strong> It sets out a sponsor's duties: due diligence, enough liquidity, traceable transactions and a written agreement with each institution it sponsors. It does not say what a sponsor can charge, and those terms will decide whether the model works commercially.</li>
      </ul>
      <h3>The Bottom Line</h3>
      <p>The BSP is widening who can get onto the rails. Whether that helps depends on who can connect to them cleanly and safely.</p>
      <p><em>If the rules are finalized as drafted, would your institution be a sponsor, a sponsored bank, or the bank an initiator calls first?</em></p>
      <p><em>Disclosure: XPay has asked the author to promote the company, and Purlieu may work with XPay on introductions.</em></p>
      <p><em>Sources: BusinessMirror, 22 November 2026; The Philippine Star, 23 November 2026; Manila Bulletin, 22 November 2026; BusinessWorld, 22 and 26 November 2026 (FinTech Alliance PH); The Philippine Star, 27 November 2026; The Manila Times, 23 November 2026; Manila Bulletin, 24 December 2025, on ISO 20022; xpay.world (company information).</em></p>
    `,
  },
  {
    ...base,
    slug: 'local-currency-settlement-stablecoins-one-switch',
    title: 'Two Central Bank Moves in Two Weeks. Philippine Banks Will Need One Switch for Both.',
    date: '2026-12-01',
    readTime: '3 min read',
    excerpt:
      'Local currency settlement and digital asset rules are being worked out side by side. The bank that runs both on separate systems will pay for it twice.',
    content: `
      <p>On 13 November, the central banks of the Philippines, Indonesia, Malaysia and Thailand signed an MoU under their Local Currency Transaction Framework. It encourages settling bilateral trade, investment and other eligible transactions in local currencies. The stated aims are lower conversion costs, more efficient settlement and less FX risk for businesses.</p>
      <p>Thirteen days later, ASEAN+3 finance and central bank deputies met in Kyoto. They agreed to set up a cross-border digital payments program and a working group. The agenda covers retail and wholesale payment connectivity and regulatory approaches to digital assets, a category that takes in stablecoins.</p>
      <figure>
        <img src="/images/insights/one-switch-two-tracks.png" alt="Diagram: the 13 November local currency settlement MoU between the Philippines, Indonesia, Malaysia and Thailand, and the 26 November ASEAN+3 digital payments program agreed in Kyoto, with digital assets on its agenda, both feed one payment switch for fiat and stablecoin, which serves cards and QR, e-commerce and mobile, and stablecoin to fiat." width="2000" height="1000" loading="lazy" />
      </figure>
      <h3>Two Tracks, One Direction</h3>
      <p>These are separate efforts. One is about settling in pesos, rupiah, ringgit and baht instead of going through the dollar. The other is about digital assets and tokenized money. But they point the same way. Regulators want cross-border payments to be cheaper, faster and less tied to a single currency.</p>
      <p>Malaysia and Thailand also joined Singapore's BLOOM initiative in October for cross-border stablecoin and tokenized deposit payments. Neighbors are already working on it.</p>
      <h3>What This Means for a Philippine Bank</h3>
      <p>Most banks run card acquiring, QR and online payments on one set of systems. Stablecoins, if and when they are allowed, would usually arrive on another. Then comes a third set of integrations for local currency settlement.</p>
      <p>Each extra system means another vendor, another reconciliation and another fraud-control gap. Under AFASA, a control gap can become the bank's loss. A bank choosing infrastructure now may do better to ask whether one switch can carry both fiat and stablecoin payments.</p>
      <h3>Three Honest Limits</h3>
      <ul>
        <li><strong>Neither announcement is a rule.</strong> The MoU gives no settlement mechanics or start date. The working group has only just been formed, and ministers and governors are not due to discuss it until Nagoya in May 2027.</li>
        <li><strong>Stablecoin policy is undecided.</strong> The Kyoto statement covers regulatory approaches. It does not say what any country will allow.</li>
        <li><strong>Diligence comes first.</strong> Any bank looking at a payments vendor should ask for licences, certifications, BSP position and references before anything else.</li>
      </ul>
      <h3>The Bottom Line</h3>
      <p>Regulators are building two rails at once. The banks that plan for both now will not have to rebuild when the rules land.</p>
      <p><em>If a stablecoin payment rule arrived next year, how many of your systems would you need to touch?</em></p>
      <p>To start the conversation, write to <a href="mailto:info@purlieu.us">info@purlieu.us</a>.</p>
      <p><em>Disclosure: Purlieu Management is advising <a href="https://xpay.world" target="_blank" rel="noopener noreferrer">XPay</a> and may earn fees on related transactions. This article invites conversation only. It is not an offer of securities or any financial product, and it does not solicit any investment or the purchase of any security.</em></p>
      <p><em>Sources: TechNode Global, 13 November 2026; The Block, 26 November 2026; xpay.world (company information), accessed 1 December 2026.</em></p>
    `,
  },
]
