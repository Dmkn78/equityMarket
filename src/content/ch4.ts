import type { ChapterContent } from './types'

/**
 * Chapter 4: Trading strategies and fundamental equity analysis.
 * Scope: recall blocks A-D only (slides 3-129): market efficiency, reading accounts,
 * ratio analysis, valuation multiples, Tobin's q and dividend discount models.
 * CAPM, beta, alpha, APT, FCFF, WACC and limits to arbitrage (LTCM) are deliberately excluded.
 */
export const ch4: ChapterContent = {
  flashcards: [
    // ---------- Market efficiency ----------
    {
      id: 'ch4-fc-001',
      chapter: 'ch4',
      topic: 'Market efficiency',
      front: "What does the Efficient Markets Hypothesis claim, and what does 'no free lunch' mean?",
      back: 'With rational agents, no frictions and correct processing of all information, price = fundamental value = discounted sum of expected future cash flows. No free lunch: no strategy earns excess risk-adjusted average returns, i.e. returns above what its risk warrants.',
    },
    {
      id: 'ch4-fc-002',
      chapter: 'ch4',
      topic: 'Market efficiency',
      front: 'Why does Fama (1998) read the long-term return anomalies as consistent with efficiency?',
      back: 'Overreaction is about as common as underreaction, and post-event continuation as frequent as reversal: what chance produces when expected abnormal returns are zero. Many anomalies also vanish with another normal-return model or statistical method, and few studies test an alternative model.',
    },
    {
      id: 'ch4-fc-003',
      chapter: 'ch4',
      topic: 'Market efficiency',
      front: "What is the 'bad-model problem', and why does it hit long-horizon studies hardest?",
      back: 'Abnormal return = observed return − return predicted by a model of normal returns. If the model is wrong, the anomaly may be model error. Bad-model errors grow faster than return volatility as the horizon lengthens. So any efficiency test is also a test of the normal-return model.',
    },
    {
      id: 'ch4-fc-004',
      chapter: 'ch4',
      topic: 'Market efficiency',
      front: "What is Shiller's (1981) excess-volatility argument?",
      back: 'Compare the actual price Pt with the perfect-foresight price Pt* (actual future dividends discounted at a constant rate). If Pt = Et[Pt*], Pt should vary less than Pt*. Yet prices fluctuate far more than dividends justify, and are more predictable over several years: Shiller concludes the market is inefficient.',
    },
    // ---------- Mispricing ----------
    {
      id: 'ch4-fc-005',
      chapter: 'ch4',
      topic: 'Mispricing',
      front: 'What are the two steps of the EMH argument about mispricing, and which one does behavioural finance dispute?',
      back: '(1) A mispricing is an attractive opportunity; (2) rational traders snap it up and correct it. Behavioural finance accepts step 2 but disputes step 1: correcting the gap can be risky and costly, so the mispricing can survive even when traders are rational.',
    },
    {
      id: 'ch4-fc-006',
      chapter: 'ch4',
      topic: 'Mispricing',
      front: 'Ford is worth $20 but trades at $15. What is the EMH trade, and why is it still risky?',
      back: 'Buy Ford and short a substitute with similar cash flows (GM) to hedge common risk; buying pressure should restore $20. But GM is only a substitute: Ford-specific news can still cause losses, and nobody knows when the gap will close.',
    },
    {
      id: 'ch4-fc-007',
      chapter: 'ch4',
      topic: 'Mispricing',
      front: "A trader buys at $5 an asset sure to reach $10; the price falls to $2.50. Why is this 'being right too early'?",
      back: 'The prospective gain is now $7.50, so he should buy more. But investors see half their money gone and pull their funds; selling realises the loss and pushes the price down further. If leveraged, he may go bankrupt before the price converges.',
    },
    {
      id: 'ch4-fc-008',
      chapter: 'ch4',
      topic: 'Mispricing',
      front: 'Why are arbitrageurs drawn to bonds and FX more than to stocks, according to the course?',
      back: "A bond's value is easy to compute and realise quickly; in FX, traders can attack central banks defending non-market rates. A stock's absolute and relative value is harder to estimate and gains may take long to realise. Fewer arbitrageurs means prices more prone to bubbles.",
    },
    // ---------- Balance sheet ----------
    {
      id: 'ch4-fc-009',
      chapter: 'ch4',
      topic: 'Balance sheet',
      front: 'Balance sheet, income statement, cash flow statement: which is a snapshot at a date, and what does each answer?',
      back: 'Balance sheet: at a date, what the firm owns and owes. Income statement: over a period, revenues, costs and profit recognised. Cash flow statement: over a period, where cash actually came from and went (depreciation, for example, is a book entry with no cash).',
    },
    {
      id: 'ch4-fc-010',
      chapter: 'ch4',
      topic: 'Balance sheet',
      front: "What is shareholders' equity on the balance sheet, and what are its two components?",
      back: 'E = A − L: total net assets, a residual claim paid after creditors in liquidation (risk capital). Components: cash paid in by investors for shares, plus retained earnings (accumulated profits not paid as dividends but reinvested).',
    },
    {
      id: 'ch4-fc-011',
      chapter: 'ch4',
      topic: 'Balance sheet',
      front: 'Why is market capitalisation usually well above book equity?',
      back: 'Book equity rests on historic cost less depreciation and omits internally generated intangibles (in-house brands, media visibility, R&D not yet in profits). Market cap prices expected future cash flows, which include them. Book or market: they answer different questions.',
    },
    // ---------- Earnings vs cash ----------
    {
      id: 'ch4-fc-012',
      chapter: 'ch4',
      topic: 'Earnings vs cash',
      front: 'What is accrual accounting? Illustrate with $1,000 of goods delivered in year 1 and paid in year 2.',
      back: 'Revenue is recorded when earned and costs when incurred (matched to the sale), not when cash moves. Year 1: revenue +$1,000 and receivable +$1,000, no cash. Year 2: cash +$1,000, receivable falls, no new revenue.',
    },
    {
      id: 'ch4-fc-013',
      chapter: 'ch4',
      topic: 'Earnings vs cash',
      front: "What is 'earnings quality', and what is the classic red flag?",
      back: 'How much of reported profit is backed by cash. Red flag: earnings grow while operating cash flow stays weak (receivables piling up, aggressive accruals). It can signal collection problems, earnings management or future liquidity stress. Check it before trusting a P/E.',
    },
    {
      id: 'ch4-fc-014',
      chapter: 'ch4',
      topic: 'Earnings vs cash',
      front: 'What is the accrual anomaly, and how should a trader treat it?',
      back: 'Firms with high accruals (net income well above operating cash flow) tend to underperform. It is an empirical tendency and a diagnostic, not proof of manipulation; it must survive validation, costs and risk adjustment before it becomes a strategy.',
    },
    // ---------- EBIT & EBITDA ----------
    {
      id: 'ch4-fc-015',
      chapter: 'ch4',
      topic: 'EBIT & EBITDA',
      front: "In Wal-Mart's income statement (FY to Jan 2008, $m), how do you get from revenue to operating profit?",
      back: 'Revenue 378,799 − COGS 286,515 = gross profit 92,284; − SG&A 70,288 = operating profit (EBIT) 21,996. Then − net interest 1,798, − tax 6,908, − exceptional items 153, − minority interest 406 = net income 12,731.',
    },
    {
      id: 'ch4-fc-016',
      chapter: 'ch4',
      topic: 'EBIT & EBITDA',
      front: "Why does the course call EBIT 'normalised', and what does excluding interest and tax achieve?",
      back: 'It excludes exceptional items (restructuring, acquisition costs), so underlying profitability can be compared over time and forecast. Excluding interest removes capital-structure effects; excluding tax removes differences between tax regimes. It is still after non-cash D&A.',
    },
    {
      id: 'ch4-fc-017',
      chapter: 'ch4',
      topic: 'EBIT & EBITDA',
      front: "How is EBITDA computed, and why is it 'closer to cash' than EBIT?",
      back: 'EBITDA = EBIT + depreciation & amortisation (Wal-Mart: 21,996 + 6,317 = 28,313). D&A are non-cash charges (depreciation: tangible assets; amortisation: intangibles). Adding them back moves toward cash and removes differences in D&A policies, but EBITDA is still not cash flow.',
    },
    {
      id: 'ch4-fc-018',
      chapter: 'ch4',
      topic: 'EBIT & EBITDA',
      front: 'Give four reasons why EBITDA is not cash available to shareholders.',
      back: "It ignores CapEx to replace worn assets (Buffett: depreciation approximates that cost), changes in working capital, taxes and interest (real outflows), and the capital employed. 'Adjusted EBITDA' can strip out costs labelled non-recurring. A high-EBITDA firm can run out of cash.",
    },
    {
      id: 'ch4-fc-019',
      chapter: 'ch4',
      topic: 'EBIT & EBITDA',
      front: 'What do exceptional items and minority interest remove from profit, and why?',
      back: "Exceptional items: one-off charges (restructuring, acquisition costs) isolated to see the underlying profit trend (do not assume they never recur). Minority interest: profit belonging to outside owners of partly owned subsidiaries, deducted to get net income attributable to the parent's shareholders.",
    },
    // ---------- EPS & dividends ----------
    {
      id: 'ch4-fc-020',
      chapter: 'ch4',
      topic: 'EPS & dividends',
      front: 'How is EPS calculated in the course, and what three complications arise?',
      back: 'EPS = (net income − preferred dividends) / weighted average number of common shares. Complications: deduct preferred dividends; decide whether exceptional items are included; use the weighted average over the period rather than shares at one date.',
    },
    {
      id: 'ch4-fc-021',
      chapter: 'ch4',
      topic: 'EPS & dividends',
      front: 'Basic vs diluted EPS: what is the difference? Give the Wal-Mart figures.',
      back: 'Basic uses actual weighted-average shares; diluted adds potential shares from employee options and similar instruments. Wal-Mart: 12,731 / 4,072m diluted shares = $3.13; excluding $153m of exceptionals, 12,884 / 4,072 = $3.16.',
    },
    {
      id: 'ch4-fc-022',
      chapter: 'ch4',
      topic: 'EPS & dividends',
      front: 'Define payout ratio and dividend cover. What were they for Wal-Mart?',
      back: 'Payout b = DPS/EPS: share of earnings distributed. Cover = EPS/DPS, its reciprocal: how many times earnings could pay the dividend. Wal-Mart: 0.88/3.13 = 28.1% and 3.13/0.88 ≈ 3.6 times, a comfortable margin.',
    },
    {
      id: 'ch4-fc-023',
      chapter: 'ch4',
      topic: 'EPS & dividends',
      front: 'Why do mature firms smooth dividends, while young growth firms pay none?',
      back: 'Shareholders like steadily rising dividends, so firms maintain them in a bad year out of past retained earnings (not sustainable indefinitely). Growth firms (early Microsoft) reinvest everything if projects earn high returns for the risk, and start paying once growth slows.',
    },
    // ---------- Liquidity ratios ----------
    {
      id: 'ch4-fc-024',
      chapter: 'ch4',
      topic: 'Liquidity ratios',
      front: 'Current ratio vs quick (acid-test) ratio: formulas, and why is the quick ratio stricter?',
      back: 'CR = current assets / current liabilities; QR = (current assets − inventory) / current liabilities. QR excludes inventory, which in some industries cannot be turned into cash quickly enough to pay creditors. CR = 1: current liabilities exactly matched by current assets.',
    },
    {
      id: 'ch4-fc-025',
      chapter: 'ch4',
      topic: 'Liquidity ratios',
      front: 'Wal-Mart had CR 0.8 and QR 0.2. Why is this not alarming for a supermarket?',
      back: 'Fast-turnover retail buys on supplier credit, sells the goods and collects cash before suppliers must be paid. Negative working capital then means little capital tied up, which boosts profitability. The same ratios in heavy engineering (slow-moving stock) would be a real concern.',
    },
    {
      id: 'ch4-fc-026',
      chapter: 'ch4',
      topic: 'Liquidity ratios',
      front: 'What is working capital, and how does growth affect it?',
      back: 'WC = current assets − current liabilities (= CL × (CR − 1)). Typically, the faster a business grows, the more it must invest in working capital (cash, inventory, receivables), which absorbs cash even while profits rise.',
    },
    // ---------- Profitability ratios ----------
    {
      id: 'ch4-fc-027',
      chapter: 'ch4',
      topic: 'Profitability ratios',
      front: 'Gross, operating and net margin: formulas and Wal-Mart FY2008 values?',
      back: 'Gross = gross profit/sales (≈ 24.4%); operating = operating profit/sales (5.8%); net = net income/sales (3.4%), each × 100. A high net margin means prices comfortably exceed the total cost of running the business.',
    },
    {
      id: 'ch4-fc-028',
      chapter: 'ch4',
      topic: 'Profitability ratios',
      front: 'ROE: numerator, denominator, and two limits?',
      back: "ROE = net income to common shareholders / book shareholders' equity × 100. Denominator is balance-sheet equity, not market cap. Limits: it is an accounting, not a cash return (not comparable with bond yields), and it rises with leverage or a small equity base.",
    },
    {
      id: 'ch4-fc-029',
      chapter: 'ch4',
      topic: 'Profitability ratios',
      front: 'State the ROTA decomposition and what it reveals.',
      back: 'ROTA = NI/total assets = net margin × asset turnover (sales/total assets). Two routes to a superior return on assets: higher margins (luxury, perfume: pricing power) or more sales per dollar of assets (food retail: volume, efficient use of floor space).',
    },
    {
      id: 'ch4-fc-030',
      chapter: 'ch4',
      topic: 'Profitability ratios',
      front: 'Food retail margins are thin. How do big retailers defend them?',
      back: 'Intense competition keeps margins low, so they contain costs: many suppliers and the scale of huge purchasing power. They also sell own-brand labels and higher-margin items such as prepared food. Wal-Mart still earned a net margin of 3.4%.',
    },
    // ---------- Leverage ratios ----------
    {
      id: 'ch4-fc-031',
      chapter: 'ch4',
      topic: 'Leverage ratios',
      front: "What are the course's leverage (gearing) ratios?",
      back: "Debt/equity = long-term debt / shareholders' equity; or long-term debt / (long-term debt + equity); variant: long-term debt net of cash. All use book values from the balance sheet, not market values, which are usually higher.",
    },
    {
      id: 'ch4-fc-032',
      chapter: 'ch4',
      topic: 'Leverage ratios',
      front: 'How does leverage magnify ROE? Use assets 100 financed by debt 60 at 5% and equity 40 (no tax).',
      back: 'Interest = 3. EBIT 10: profit 7 on equity 40, ROE 17.5% (vs 10% unlevered). EBIT 2: profit −1, ROE −2.5% (vs 2%). Debt helps when the return on assets exceeds the interest rate, hurts when below; the interest stays due in a downturn.',
    },
    {
      id: 'ch4-fc-033',
      chapter: 'ch4',
      topic: 'Leverage ratios',
      front: 'Interest cover: formula, Wal-Mart value, and the danger zone?',
      back: 'Interest cover = operating profit / interest expense. Wal-Mart: 10 (slide). Approaching 1 is a danger sign: operating profit barely covers interest. Below 1, interest is not covered. It drives lenders’ willingness to supply funds and credit ratings.',
    },
    {
      id: 'ch4-fc-034',
      chapter: 'ch4',
      topic: 'Leverage ratios',
      front: 'Why is a highly leveraged private-equity buyout a double-edged bet?',
      back: 'Most of the price is borrowed and the target carries the debt. If performance meets forecasts, debt is redeemed and owners hold a thriving business. If too much was paid on over-optimistic forecasts (worse when PE houses bid against each other), the debt becomes unsustainable.',
    },
    // ---------- Valuation multiples ----------
    {
      id: 'ch4-fc-035',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      front: 'P/E and dividend yield: formulas, and the historic vs prospective distinction?',
      back: 'P/E = share price / EPS; dividend yield = DPS / share price. Historic basis: last reported EPS/DPS. Prospective basis: forecasts for next period. Never mix the two in a comparison. Yield ignores capital gains, which are part of total return.',
    },
    {
      id: 'ch4-fc-036',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      front: 'Why can a share on P/E 20 be better value than one on P/E 10?',
      back: 'A higher P/E can reflect faster expected growth or lower risk; the low-P/E share may simply have weak prospects. Course rule: buy if you expect more growth than is already built into the price, sell if the market has overplayed growth. Compared with what?',
    },
    {
      id: 'ch4-fc-037',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      front: 'How was Flotation Inc. valued, and what four practical difficulties apply?',
      back: 'Forecast EPS $10 × average peer P/E 20 = $200. Difficulties: comparable accounting (depreciation, goodwill), a peer group with similar business, growth and risk (Google IPO), peers trading at fair value, and positive earnings.',
    },
    {
      id: 'ch4-fc-038',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      front: 'Which multiples work for a company with no earnings, and what are their limits?',
      back: 'Price/sales (market cap/sales, peer average applied) and price/book (market cap/book equity: intuitive, fairly stable, usable with losses). Limits: sales are not profit; book value depends on historic cost and depreciation policy. A firm that never makes money is eventually worth nothing.',
    },
    {
      id: 'ch4-fc-039',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      front: 'Why is EBITDA divided by firm value rather than by market capitalisation?',
      back: 'EBITDA is earned before interest and pays both lenders (interest, principal) and shareholders, so the numerator must cover both claims: FV = market value of debt + market value of equity. Valuation: FV = EBITDA × peer multiple; subtract debt to get equity.',
    },
    // ---------- Tobin's q ----------
    {
      id: 'ch4-fc-040',
      chapter: 'ch4',
      topic: "Tobin's q",
      front: "Define Tobin's q and its equilibrium benchmark.",
      back: "q = firm value / replacement value of the firm's assets: what it would cost today to assemble the same resource base (not book value). In an efficient, competitive market q tends toward 1: the firm is worth what its assets cost to rebuild.",
    },
    {
      id: 'ch4-fc-041',
      chapter: 'ch4',
      topic: "Tobin's q",
      front: "Tobin's q decision rules: what do q > 1 and q < 1 suggest, and why?",
      back: 'q > 1: rivals can build a similar asset base more cheaply and undercut the firm, so its value should fall: go short. q < 1: buying the firm is cheaper than rebuilding its assets, a takeover target, so its value should rise: go long. Both are equilibrium arguments.',
    },
    {
      id: 'ch4-fc-042',
      chapter: 'ch4',
      topic: "Tobin's q",
      front: 'Why is q usually above 1 in practice, and how should high and low q then be read?',
      back: 'Analysts use the replacement cost of tangible assets only, while firm value includes cash flows from brands and reputation. High q: unique advantage (brands, patents, know-how), incentive to invest more. Low q: commoditised, competitive industry, or assets a better manager could sweat.',
    },
    // ---------- Gordon model ----------
    {
      id: 'ch4-fc-043',
      chapter: 'ch4',
      topic: 'Gordon model',
      front: 'One-year model: buy at $100, receive a $10 dividend, sell at $110. HPR, and how does it give a fair value?',
      back: 'HPR = (10 + 110)/100 − 1 = 20% (10% income + 10% capital gain). Reversed: S0 = (d1 + S1)/(1 + re) = 120/1.20 = $100 if the required return is 20%. Same payoff with a higher re gives a lower fair value.',
    },
    {
      id: 'ch4-fc-044',
      chapter: 'ch4',
      topic: 'Gordon model',
      front: 'State the Gordon (constant growth) model and its conditions. What is DDM Inc. worth?',
      back: 'S0 = d1/(re − g), with d1 = d0(1 + g), growth constant forever and re > g. DDM Inc.: d0 = $5, g = 8%, re = 12%, so d1 = 5.40 and S0 = 5.40/0.04 = $135. Buy below $135, sell above (net of transaction costs).',
    },
    {
      id: 'ch4-fc-045',
      chapter: 'ch4',
      topic: 'Gordon model',
      front: 'How do you extract the implied return and the implied growth rate from Gordon?',
      back: 'Implied return = d1/P + g (prospective yield + growth). DDM Inc. at $120: 5.4/120 + 8% = 12.5% > 12%, a bargain if the inputs are right. Implied growth = re − d1/P: at $135, 12% − 4% = 8%. Ask whether that growth can last forever.',
    },
    {
      id: 'ch4-fc-046',
      chapter: 'ch4',
      topic: 'Gordon model',
      front: 'Why is a Gordon valuation so sensitive when re − g is small?',
      back: 'The denominator is the gap, so a small change in g or re changes it proportionally a lot. DDM Inc.: cutting g from 8% to 7.52% (−0.48 points) cuts value from $135 to $120. If g ≥ re the series does not converge: no meaningful price.',
    },
    // ---------- Payout & P/E ----------
    {
      id: 'ch4-fc-047',
      chapter: 'ch4',
      topic: 'Payout & P/E',
      front: 'Derive the forward P/E from the Gordon model. Check it on DDM Inc.',
      back: 'd1 = b × e1 (b = payout), so S0 = b e1/(re − g) and S0/e1 = b/(re − g). DDM Inc.: 0.5/(0.12 − 0.08) = 12.5 = 135/10.8. Likewise the prospective yield d1/S0 = re − g = 4%.',
    },
    {
      id: 'ch4-fc-048',
      chapter: 'ch4',
      topic: 'Payout & P/E',
      front: 'Can a firm raise its P/E simply by raising its payout ratio?',
      back: 'Not automatically. A higher b raises the numerator but leaves less profit to reinvest, so growth falls. What matters is the return on reinvested earnings vs the required return: above re, cutting payout raises the P/E; below re, retention destroys value.',
    },
    // ---------- Two-stage DDM ----------
    {
      id: 'ch4-fc-049',
      chapter: 'ch4',
      topic: 'Two-stage DDM',
      front: 'What are the two stages of a two-stage DDM, and why use one?',
      back: 'Stage 1: forecast DPS for a set number of years and discount each at re. Stage 2: terminal value at the end of the forecast, TVn = dn+1/(re − g2), discounted back n years and added. Exceptional growth fades (competition, entry); growing faster than the economy forever is impossible.',
    },
    {
      id: 'ch4-fc-050',
      chapter: 'ch4',
      topic: 'Two-stage DDM',
      front: 'DDM Inc. two-stage (8% for five years, then 6%, re = 12%): key numbers?',
      back: 'PV of dividends 5.40 to 7.35 = $22.44. TV5 = 7.35 × 1.06/0.06 = $129.85; PV = 129.85/1.12^5 = $73.68. Value $96.12 vs $135 under constant 8%; terminal value ≈ 77% of the total. Three-stage (8%, 7%, then 6%): $99.27.',
    },
  ],

  mcqs: [
    // ---------- Market efficiency ----------
    {
      id: 'ch4-mcq-001',
      chapter: 'ch4',
      topic: 'Market efficiency',
      difficulty: 1,
      question: "In the course's statement of the EMH, what does 'no free lunch' mean?",
      choices: [
        'No investor can earn more than the risk-free rate on average',
        "Prices never move away from the previous day's close",
        'No strategy earns excess risk-adjusted average returns',
        'Only technical analysis can earn above-average returns',
      ],
      answer: 2,
      explanation:
        'Efficiency allows high average returns as long as they only compensate risk; what it rules out is returns above what the risk warrants. Earning more than the risk-free rate is not a free lunch if risk is borne.',
    },
    {
      id: 'ch4-mcq-002',
      chapter: 'ch4',
      topic: 'Market efficiency',
      difficulty: 2,
      question:
        'A study finds a positive 5-year abnormal return after a corporate event; with another model of normal returns it disappears. What is the Fama-style reading?',
      choices: [
        'It may be a bad-model problem, not evidence against efficiency',
        'The market underreacts to the event, so it is inefficient',
        'Long-horizon tests are the most reliable tests of efficiency',
        'The second model must be wrong because it removes the anomaly',
      ],
      answer: 0,
      explanation:
        'An abnormal return is only defined against a model of normal returns, so a test of efficiency is also a test of that model. Fama stresses that bad-model errors grow with the horizon, which makes long-term studies the least reliable, not the most.',
    },
    {
      id: 'ch4-mcq-003',
      chapter: 'ch4',
      topic: 'Market efficiency',
      difficulty: 2,
      question:
        "In Shiller's framework Pt = Et[Pt*], where Pt* is the perfect-foresight price (actual dividends discounted at a constant rate). If the model holds, which should be true?",
      choices: [
        'Actual prices should be more volatile than Pt*',
        'Actual prices should equal Pt* at every date',
        'Actual prices and Pt* should have exactly equal variance',
        'Actual prices should be less volatile than Pt*',
      ],
      answer: 3,
      explanation:
        'An optimal forecast varies less than what it forecasts: Var(Pt*) = Var(Pt) + forecast-error variance. Shiller found actual prices far more volatile than Pt*, hence excess volatility.',
    },
    // ---------- Mispricing ----------
    {
      id: 'ch4-mcq-004',
      chapter: 'ch4',
      topic: 'Mispricing',
      difficulty: 1,
      question: "What is behavioural finance's objection to the EMH account of mispricing?",
      choices: [
        'Rational traders do not exploit opportunities when they see them',
        'Correcting a mispricing can be risky and costly, so it may not be attractive',
        'Mispricing cannot exist because prices always equal fundamental value',
        'Arbitrageurs are irrational and systematically trade the wrong way',
      ],
      answer: 1,
      explanation:
        'Behavioural finance accepts that attractive opportunities are quickly exploited (step 2) but disputes that a mispricing is necessarily attractive (step 1): correction can be risky and costly even for rational traders.',
    },
    {
      id: 'ch4-mcq-005',
      chapter: 'ch4',
      topic: 'Mispricing',
      difficulty: 3,
      question:
        'A fund bought at $5 an asset it is sure will be worth $10. The price falls to $2.50 while value is unchanged. Which statement is correct?',
      choices: [
        'The trade is now riskless because the potential gain rose to $7.50',
        'The fundamental value must have fallen, since the market is efficient',
        'The prospective gain rises, but withdrawals may force a sale at a loss',
        'The fund has already realised a gain of $2.50 on its first purchase',
      ],
      answer: 2,
      explanation:
        'A new purchase at $2.50 could gain $7.50, but investors who see half their money gone may pull funds, forcing a sale near the bottom (and bankruptcy if leveraged). Being right too early is a funding risk, not a riskless arbitrage.',
    },
    {
      id: 'ch4-mcq-006',
      chapter: 'ch4',
      topic: 'Mispricing',
      difficulty: 2,
      question: 'An arbitrageur buys undervalued Ford. Why does the EMH story have him short GM at the same time?',
      choices: [
        'To hedge risk common to both firms, since GM has similar cash flows',
        'Because GM is overpriced by exactly as much as Ford is underpriced',
        'To lock in a riskless profit, since Ford and GM have identical cash flows',
        "Because shorting GM pushes Ford's price up directly",
      ],
      answer: 0,
      explanation:
        'GM is a substitute with similar cash flows in future states, so the short removes common industry risk. It is not identical, so Ford-specific news still hurts: the hedge is imperfect and the trade is not riskless.',
    },
    // ---------- Balance sheet ----------
    {
      id: 'ch4-mcq-007',
      chapter: 'ch4',
      topic: 'Balance sheet',
      difficulty: 1,
      question: 'Which item is a source of funds on the balance sheet?',
      choices: ['Accounts receivable', 'Inventory of finished goods', 'Treasury bills held', 'Retained earnings'],
      answer: 3,
      explanation:
        "Sources are liabilities and shareholders' equity; retained earnings are accumulated profits reinvested in the business. Receivables, inventory and T-bills are current assets, i.e. uses of funds.",
    },
    {
      id: 'ch4-mcq-008',
      chapter: 'ch4',
      topic: 'Balance sheet',
      difficulty: 2,
      question: "A company built a famous brand in-house. Under the course's accounting rule, what follows?",
      choices: [
        'The brand is carried at market value, so book equity equals market cap',
        'The brand is absent from book assets, so market cap can exceed book equity',
        'The brand is a current asset because it generates sales every year',
        'The brand is carried at historic cost less amortisation',
      ],
      answer: 1,
      explanation:
        'Only intangibles acquired in a takeover are put on the balance sheet; brands built in-house are not. The market still prices the cash flows the brand generates, so market cap can sit well above book equity (P/B above 1).',
    },
    // ---------- Earnings vs cash ----------
    {
      id: 'ch4-mcq-009',
      chapter: 'ch4',
      topic: 'Earnings vs cash',
      difficulty: 1,
      question:
        'A firm delivers $1,000 of goods in December of year 1; the customer pays in February of year 2. Under accrual accounting, year 1 shows...',
      choices: [
        'no revenue, because no cash has been received',
        'revenue of $1,000 and cash of $1,000',
        'revenue of $1,000 and a receivable of $1,000',
        'a receivable only, with revenue recognised in year 2',
      ],
      answer: 2,
      explanation:
        'Revenue is recognised when earned (on delivery), so year 1 shows revenue and a receivable. Cash arrives in year 2, when the receivable falls with no new revenue. The tempting “no revenue until cash arrives” answer describes cash-based accounting.',
    },
    {
      id: 'ch4-mcq-010',
      chapter: 'ch4',
      topic: 'Earnings vs cash',
      difficulty: 2,
      question:
        'Net income grew 20% but operating cash flow fell, and receivables rose much faster than sales. What is the most appropriate first reaction?',
      choices: [
        'Investigate earnings quality: collection delays or aggressive revenue recognition',
        'Buy: rising receivables show that customers are buying more',
        'Ignore it: cash flow plays no role in valuation multiples',
        'Conclude that management is manipulating the accounts',
      ],
      answer: 0,
      explanation:
        'Profit not backed by cash is a red flag for earnings quality (collections, accruals, working capital). It calls for investigation, not an automatic verdict: growth or timing can also explain it.',
    },
    {
      id: 'ch4-mcq-011',
      chapter: 'ch4',
      topic: 'Earnings vs cash',
      difficulty: 3,
      question:
        'Firm X: net income 100, cash flow from operations 40. Firm Y: net income 100, CFO 130. Using total accruals ≈ NI − CFO, which statement fits the course?',
      choices: [
        'X has accruals of −60 and better earnings quality than Y',
        'Y has accruals of +30 and is the one likely to underperform',
        'Both have the same earnings quality since net income is equal',
        'X has accruals of +60; high-accrual firms tend to underperform, but it is not proof',
      ],
      answer: 3,
      explanation:
        'X: 100 − 40 = +60 (profit well above cash); Y: 100 − 130 = −30. High-accrual firms tend to underperform, but this is an empirical tendency to check, not proof of manipulation.',
    },
    // ---------- EBIT & EBITDA ----------
    {
      id: 'ch4-mcq-012',
      chapter: 'ch4',
      topic: 'EBIT & EBITDA',
      difficulty: 1,
      question: 'EBIT is 100 and depreciation and amortisation total 20. What is EBITDA?',
      choices: ['80', '120', '100', '5'],
      answer: 1,
      explanation:
        'EBITDA = EBIT + D&A = 120: it adds back a non-cash accounting charge rather than deducting anything further. Subtracting D&A (80) reverses the definition.',
    },
    {
      id: 'ch4-mcq-013',
      chapter: 'ch4',
      topic: 'EBIT & EBITDA',
      difficulty: 2,
      question:
        'Two firms report the same EBITDA. A is an airline that must replace aircraft regularly; B is asset-light. All else equal, which has more cash left for investors?',
      choices: [
        "A, because its large depreciation is added back in EBITDA",
        'Neither: equal EBITDA means equal free cash flow',
        "B, because A's replacement CapEx absorbs cash that EBITDA ignores",
        'A, because a larger asset base always generates more cash',
      ],
      answer: 2,
      explanation:
        'EBITDA ignores CapEx, and depreciation roughly measures the cost of maintaining the asset base (Buffett). The capital-intensive airline must reinvest heavily, so less cash remains for the same EBITDA.',
    },
    {
      id: 'ch4-mcq-014',
      chapter: 'ch4',
      topic: 'EBIT & EBITDA',
      difficulty: 2,
      question: 'Why does the course present normalised EBIT as a good basis for comparing underlying profitability over time?',
      choices: [
        'It excludes exceptional items, interest and tax',
        'It is a cash flow figure, unaffected by accounting choices',
        'It includes all one-off gains, so nothing is hidden',
        'It is measured after interest, so it reflects capital structure',
      ],
      answer: 0,
      explanation:
        'Normalised EBIT strips out one-off items, capital-structure effects (interest) and tax-regime differences. It is still not cash, since it is computed after non-cash depreciation and amortisation.',
    },
    {
      id: 'ch4-mcq-015',
      chapter: 'ch4',
      topic: 'EBIT & EBITDA',
      difficulty: 3,
      question:
        'Wal-Mart, FY2008 ($m): gross profit 92,284, SG&A 70,288, depreciation and amortisation 6,317. What are EBIT and EBITDA?',
      choices: [
        'EBIT 28,313; EBITDA 21,996',
        'EBIT 21,996; EBITDA 15,679',
        'EBIT 92,284; EBITDA 98,601',
        'EBIT 21,996; EBITDA 28,313',
      ],
      answer: 3,
      explanation:
        'Operating profit (EBIT) = gross profit − SG&A = 21,996; EBITDA adds back D&A: 21,996 + 6,317 = 28,313. The tempting trap subtracts D&A instead of adding it back.',
    },
    // ---------- EPS & dividends ----------
    {
      id: 'ch4-mcq-016',
      chapter: 'ch4',
      topic: 'EPS & dividends',
      difficulty: 1,
      question: 'Diluted EPS differs from basic EPS because it...',
      choices: [
        'adds potential shares from options and similar instruments to the share count',
        'deducts exceptional items from net income',
        'uses shares at year end instead of the weighted average',
        'divides by the number of preferred shares as well',
      ],
      answer: 0,
      explanation:
        'Diluted EPS counts the new shares that would be created if employee options and similar instruments were exercised, so it is usually lower. Removing exceptional items is a separate normalisation.',
    },
    {
      id: 'ch4-mcq-017',
      chapter: 'ch4',
      topic: 'EPS & dividends',
      difficulty: 3,
      question:
        'A firm earning $100m with 50m shares issues 10m new shares at the start of the year; earnings stay at $100m. What happens to EPS?',
      choices: [
        'It stays at $2.00 since profit is unchanged',
        'It rises to $2.40',
        'It falls to about $1.67',
        'It falls to $1.00',
      ],
      answer: 2,
      explanation:
        'EPS = 100/60 ≈ $1.67 instead of 100/50 = $2.00. EPS is profit per share, not per unit of capital: more shares with the same earnings dilute it.',
    },
    {
      id: 'ch4-mcq-018',
      chapter: 'ch4',
      topic: 'EPS & dividends',
      difficulty: 2,
      question: 'EPS falls to zero but the company maintains its $1 dividend. What can you say?',
      choices: [
        'Payout is 0% and dividend cover is infinite',
        'Payout is undefined and cover is zero: the dividend comes from past reserves',
        'Payout is 100% and cover is exactly 1',
        'Payout is negative, so the dividend must legally be cut at once',
      ],
      answer: 1,
      explanation:
        'Payout = DPS/EPS divides by zero; cover = EPS/DPS = 0. Firms can maintain a dividend out of earnings retained in earlier years, but not indefinitely.',
    },
    // ---------- Liquidity ratios ----------
    {
      id: 'ch4-mcq-019',
      chapter: 'ch4',
      topic: 'Liquidity ratios',
      difficulty: 1,
      question: 'The quick (acid-test) ratio differs from the current ratio because it...',
      choices: [
        'excludes receivables, which may never be collected',
        'adds long-term debt to the denominator',
        'excludes cash, which is not an operating asset',
        'excludes inventory, which may be hard to sell quickly',
      ],
      answer: 3,
      explanation:
        'QR = (current assets − inventory) / current liabilities. In some industries inventory cannot be turned into cash quickly enough to pay creditors, so QR is the stricter test.',
    },
    {
      id: 'ch4-mcq-020',
      chapter: 'ch4',
      topic: 'Liquidity ratios',
      difficulty: 3,
      question: 'A retailer has a current ratio of 0.8 and a quick ratio of 0.2. Under the course formulas, inventory equals...',
      choices: [
        '60% of current liabilities',
        '60% of current assets',
        '20% of current liabilities',
        '80% of current liabilities',
      ],
      answer: 0,
      explanation:
        'CR − QR = inventory/CL = 0.8 − 0.2 = 0.6. Working capital is negative (CA = 0.8 × CL): normal for fast-turnover retail, worrying in heavy engineering. The ratio alone does not say whether the stock will sell in time.',
    },
    {
      id: 'ch4-mcq-021',
      chapter: 'ch4',
      topic: 'Liquidity ratios',
      difficulty: 2,
      question:
        'Why can a current ratio below 1 signal efficiency for a supermarket but concern for a heavy-engineering firm?',
      choices: [
        'Supermarkets hold more cash, so their quick ratio is always above 1',
        'Engineering firms get no supplier credit, so their ratios are meaningless',
        'Supermarket goods sell for cash before suppliers are paid; engineering stock moves slowly',
        'Accounting rules let supermarkets leave payables out of current liabilities',
      ],
      answer: 2,
      explanation:
        'The benchmark is the operating cycle. Fast-turnover retailers finance stock with trade credit and collect cash before paying suppliers, freeing capital; work in progress may not convert into cash in time.',
    },
    // ---------- Profitability ratios ----------
    {
      id: 'ch4-mcq-022',
      chapter: 'ch4',
      topic: 'Profitability ratios',
      difficulty: 1,
      question: 'In the course, ROE divides net income attributable to common shareholders by...',
      choices: [
        'market capitalisation',
        "book shareholders' equity",
        'total assets',
        'debt plus equity at market value',
      ],
      answer: 1,
      explanation:
        'ROE uses balance-sheet equity, not market cap, so it is an accounting return, not the investor’s share return. Dividing by total assets gives ROTA instead.',
    },
    {
      id: 'ch4-mcq-023',
      chapter: 'ch4',
      topic: 'Profitability ratios',
      difficulty: 3,
      question:
        'A discount retailer has a 2% net margin and asset turnover of 4. A luxury brand has a 16% net margin and asset turnover of 0.5. Compare their ROTA.',
      choices: [
        'Luxury brand higher: 16% vs 2%',
        'Retailer higher: 8% vs 0.8%',
        'Luxury brand higher: 32% vs 8%',
        'Equal: 8% each',
      ],
      answer: 3,
      explanation:
        'ROTA = net margin × asset turnover: 2% × 4 = 8% and 16% × 0.5 = 8%. Thin margins can be offset by high turnover, so compare margins only together with asset efficiency.',
    },
    {
      id: 'ch4-mcq-024',
      chapter: 'ch4',
      topic: 'Profitability ratios',
      difficulty: 2,
      question: "A firm's ROE jumps from 10% to 18% while its ROTA is unchanged. The most likely explanation is that...",
      choices: [
        'leverage rose or the book equity base shrank',
        'its net margin improved sharply',
        'its asset turnover doubled',
        'its market capitalisation increased',
      ],
      answer: 0,
      explanation:
        'With NI/total assets constant, a higher NI/book equity means less equity per dollar of assets: more debt or a smaller equity base. Margin or turnover gains would have raised ROTA too; market cap is not in ROE.',
    },
    {
      id: 'ch4-mcq-025',
      chapter: 'ch4',
      topic: 'Profitability ratios',
      difficulty: 2,
      question: 'Why can an ROE of 15% not be compared directly with a 5% bond yield to call the share a bargain?',
      choices: [
        'Because ROE is a market return while the bond yield is accounting-based',
        'Because ROE ignores net income entirely',
        'Because ROE is accounting profit on book equity, not a cash return on the price paid',
        'Because ROE is always measured before tax',
      ],
      answer: 2,
      explanation:
        'ROE is accounting profit per unit of book equity; an investor’s return depends on the market price paid and the cash received. The course explicitly says ROE cannot be compared directly with bond or money-market returns.',
    },
    // ---------- Leverage ratios ----------
    {
      id: 'ch4-mcq-026',
      chapter: 'ch4',
      topic: 'Leverage ratios',
      difficulty: 1,
      question: 'Interest cover is defined in the course as...',
      choices: [
        'interest expense / operating profit',
        'operating profit / interest expense',
        "long-term debt / shareholders' equity",
        'net income / interest expense',
      ],
      answer: 1,
      explanation:
        'Interest cover = operating profit (EBIT) / interest expense; a value approaching 1 is a danger sign. Debt/equity measures the stock of debt, not earnings relative to the interest bill.',
    },
    {
      id: 'ch4-mcq-027',
      chapter: 'ch4',
      topic: 'Leverage ratios',
      difficulty: 3,
      question: 'Interest cover is 1.3. EBIT falls by 25% and the interest bill is unchanged. What is the new interest cover?',
      choices: ['1.05', '1.30', '1.625', '0.975'],
      answer: 3,
      explanation:
        'Cover scales with EBIT: 1.3 × 0.75 = 0.975 < 1, so operating profit no longer covers interest. Subtracting 0.25 (1.05) misreads the ratio, and it cannot stay at 1.30 when its numerator falls.',
    },
    {
      id: 'ch4-mcq-028',
      chapter: 'ch4',
      topic: 'Leverage ratios',
      difficulty: 3,
      question:
        'Assets of 100 are financed by debt of 60 at 5% and equity of 40 (no tax). EBIT falls from 10 to 2. Return on book equity moves from...',
      choices: ['17.5% to −2.5%', '10% to 2%', '25% to 5%', '17.5% to 5%'],
      answer: 0,
      explanation:
        'Interest of 3 is fixed: (10 − 3)/40 = 17.5% and (2 − 3)/40 = −2.5%. Unlevered, equity would earn 10% then 2%: debt magnifies ROE in both directions. The tempting wrong answer forgets the interest.',
    },
    {
      id: 'ch4-mcq-029',
      chapter: 'ch4',
      topic: 'Leverage ratios',
      difficulty: 2,
      question: 'In the simplified leverage example (no tax), when does adding debt raise ROE?',
      choices: [
        'Whenever the firm is profitable',
        'Whenever interest cover is above zero',
        'When the return on assets exceeds the interest rate on debt',
        'When the debt/equity ratio is below 1',
      ],
      answer: 2,
      explanation:
        'ROE = rA + (rA − rD) × D/E. Debt raises ROE only when rA > rD; if rA < rD it lowers ROE, and the fixed interest stays due in a downturn. Being merely profitable is not enough.',
    },
    // ---------- Valuation multiples ----------
    {
      id: 'ch4-mcq-030',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      difficulty: 1,
      question:
        'Flotation Inc. is expected to earn $10 per share next year; comparable listed firms trade on an average P/E of 20. What is its theoretical fair value?',
      choices: ['$50', '$200', '$0.50', '$20'],
      answer: 1,
      explanation:
        'Value = own forecast EPS × comparable multiple = 10 × 20 = $200. It is fair only if the peers are truly comparable and themselves fairly priced.',
    },
    {
      id: 'ch4-mcq-031',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      difficulty: 2,
      question: 'In the same sector, company A trades on a P/E of 10 and company B on 20. What can you conclude?',
      choices: [
        'A is undervalued and should be bought',
        'B is overvalued because investors pay twice as much per share',
        'A must have twice the earnings per share of B',
        'Nothing yet: B may have higher expected growth or lower risk',
      ],
      answer: 3,
      explanation:
        'A P/E builds in the market’s growth and risk expectations. A low multiple may reflect weak prospects; it is a bargain only if growth exceeds what is already priced in.',
    },
    {
      id: 'ch4-mcq-032',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      difficulty: 3,
      question:
        'A firm has forecast EBITDA of 40, the peer FV/EBITDA multiple is 8 and its debt is worth 100. Equity value in the course convention?',
      choices: ['320', '220', '420', '5'],
      answer: 1,
      explanation:
        'Firm value = 40 × 8 = 320; equity = FV − debt = 220. The EBITDA multiple values both claims, so stopping at 320 overstates the equity.',
    },
    {
      id: 'ch4-mcq-033',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      difficulty: 2,
      question:
        'A loss-making start-up has positive sales but negative EBITDA, negative book equity and negative EPS. Which multiple is the least mechanically problematic?',
      choices: ['P/E', 'P/B', 'P/S', 'FV/EBITDA'],
      answer: 2,
      explanation:
        'P/E, P/B and FV/EBITDA all have negative denominators and become misleading; P/S still works because sales are positive. But sales are not profit: check that future profits are credible.',
    },
    {
      id: 'ch4-mcq-034',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      difficulty: 2,
      question:
        'A share price collapses while the company keeps paying the same dividend, so the yield jumps to 12%. What is the most cautious reading?',
      choices: [
        'Investors doubt the dividend can last: possible distress',
        'A high yield is a reliable buy signal',
        'The share has become a low-risk, utility-like stock',
        'The P/E must have risen at the same time',
      ],
      answer: 0,
      explanation:
        'A high yield can come from a collapsed price while the dividend is still paid for now, a sign of uncertainty about the business. Mature utilities also show high yields with low risk, so yield alone is not a buy signal.',
    },
    // ---------- Tobin's q ----------
    {
      id: 'ch4-mcq-035',
      chapter: 'ch4',
      topic: "Tobin's q",
      difficulty: 1,
      question: "Tobin's q compares firm value with...",
      choices: [
        "the book value of shareholders' equity",
        'the market capitalisation of comparable firms',
        'the historic cost of total assets',
        "the replacement value of the firm's assets",
      ],
      answer: 3,
      explanation:
        'q = firm value / replacement cost of assets: what it would cost today to assemble the same resource base. P/B, by contrast, uses book equity based on historic cost.',
    },
    {
      id: 'ch4-mcq-036',
      chapter: 'ch4',
      topic: "Tobin's q",
      difficulty: 3,
      question:
        "A software firm's firm value is 300 and the replacement cost of its tangible assets is 100. Does the simple q rule justify shorting it?",
      choices: [
        'Yes: q = 3, so rivals will rebuild it and its value must fall',
        'Not necessarily: q = 3, but brands and know-how are missing from the denominator',
        'No: q ≈ 0.33, so it is a takeover target',
        'Yes: any q above zero signals overvaluation',
      ],
      answer: 1,
      explanation:
        'q = 300/100 = 3. When only tangible assets are counted, a high q may reflect intangibles that rivals cannot replicate; the short rule assumes a complete, reproducible asset base. The benchmark is 1, not 0.',
    },
    // ---------- Gordon model ----------
    {
      id: 'ch4-mcq-037',
      chapter: 'ch4',
      topic: 'Gordon model',
      difficulty: 1,
      question: 'You buy a share at $100, receive a $10 dividend and sell it a year later at $110. Holding period return?',
      choices: ['10%', '110%', '20%', '12%'],
      answer: 2,
      explanation:
        'HPR = (10 + 110)/100 − 1 = 20%: 10% income plus 10% capital gain. Forgetting the capital gain gives the 10% trap.',
    },
    {
      id: 'ch4-mcq-038',
      chapter: 'ch4',
      topic: 'Gordon model',
      difficulty: 3,
      question: 'Last dividend d0 = $2, constant growth 5%, required return 10%. What is the Gordon fair value?',
      choices: ['$42', '$40', '$21', '$14'],
      answer: 0,
      explanation:
        'Use next year’s dividend: d1 = 2 × 1.05 = 2.10, so S0 = 2.10/(0.10 − 0.05) = $42. Plugging in d0 instead (giving $40) is the classic slip.',
    },
    {
      id: 'ch4-mcq-039',
      chapter: 'ch4',
      topic: 'Gordon model',
      difficulty: 3,
      question:
        'DDM Inc.: d1 = $5.40 and g = 8%. The share trades at $120 while the required return is 12%. What does the model imply?',
      choices: [
        'Implied return 4.5%: the share is overpriced',
        'Implied return 12%: the price is fair',
        'Implied return 8%: the share is overpriced',
        'Implied return 12.5%: a potential bargain if the inputs are right',
      ],
      answer: 3,
      explanation:
        'Implied return = d1/P + g = 5.4/120 + 0.08 = 4.5% + 8% = 12.5% > 12%. That flags a bargain only if the growth and risk estimates are sound; 4.5% is just the prospective yield.',
    },
    {
      id: 'ch4-mcq-040',
      chapter: 'ch4',
      topic: 'Gordon model',
      difficulty: 2,
      question:
        "Holding d1 = $5.40 and g = 8% fixed, DDM Inc.'s required return rises from 12% to 13%. What happens to the Gordon value?",
      choices: [
        'It falls slightly, from $135 to about $124',
        'It falls sharply, from $135 to $108',
        'It rises, because investors now expect a higher return',
        'It is unchanged, since the dividends are unchanged',
      ],
      answer: 1,
      explanation:
        'S0 = 5.40/(0.13 − 0.08) = $108: the gap re − g widens from 4% to 5%, so value drops by 20%. Future dividends are discounted more heavily, and a small gap makes value very sensitive.',
    },
    // ---------- Payout & P/E ----------
    {
      id: 'ch4-mcq-041',
      chapter: 'ch4',
      topic: 'Payout & P/E',
      difficulty: 1,
      question: 'In the constant-growth model, with b the payout ratio, the forward P/E (S0/e1) equals...',
      choices: ['re − g', '1/(re − g)', 'b/(re − g)', '(1 − b)/(re − g)'],
      answer: 2,
      explanation:
        'Substituting d1 = b × e1 into S0 = d1/(re − g) and dividing by e1 gives b/(re − g); DDM Inc.: 0.5/0.04 = 12.5. re − g is the prospective dividend yield, not the P/E.',
    },
    {
      id: 'ch4-mcq-042',
      chapter: 'ch4',
      topic: 'Payout & P/E',
      difficulty: 3,
      question:
        'DDM Inc.: payout 0.5, re = 12%, g = 8%, so retained earnings earn R = 16% (stylised g = (1 − b) × R). If payout rises to 0.6 with R unchanged, the forward P/E...',
      choices: [
        'falls from 12.5 to about 10.7',
        'rises from 12.5 to 15',
        'stays at 12.5',
        'rises from 12.5 to about 14.3',
      ],
      answer: 0,
      explanation:
        'Growth falls to 0.4 × 16% = 6.4%, so P/E = 0.6/(0.12 − 0.064) ≈ 10.7. Since R (16%) exceeds re (12%), retention creates value; holding g at 8% (giving 15) ignores the growth effect.',
    },
    {
      id: 'ch4-mcq-043',
      chapter: 'ch4',
      topic: 'Payout & P/E',
      difficulty: 3,
      question:
        'A firm reinvests retained earnings at R = 10% while shareholders require re = 12%. In the stylised model g = (1 − b) × R, raising the payout ratio b will...',
      choices: [
        'lower the P/E, because growth falls',
        'raise the P/E, because less is reinvested below the required return',
        'leave the P/E unchanged, because value never depends on payout',
        'make the model invalid because g now exceeds re',
      ],
      answer: 1,
      explanation:
        'With R < re each retained dollar earns less than shareholders require, so paying out more adds value: b from 0.5 to 0.8 lifts P/E from 0.5/0.07 ≈ 7.1 to 0.8/0.10 = 8. The threshold is R versus re, not payout as such.',
    },
    // ---------- Two-stage DDM ----------
    {
      id: 'ch4-mcq-044',
      chapter: 'ch4',
      topic: 'Two-stage DDM',
      difficulty: 2,
      question:
        "In DDM Inc.'s two-stage model, why is TV5 = 7.35 × 1.06/(0.12 − 0.06) discounted over five years rather than six?",
      choices: [
        'Because the sixth dividend is never actually paid',
        'Because terminal values are always discounted one year less than the forecast',
        'Because growth already falls to 6% during year 5',
        'Because the formula gives a value at the end of year 5, using the year-6 dividend',
      ],
      answer: 3,
      explanation:
        'Gordon values a stream one period before its first dividend: d6/(re − g2) is a year-5 value, so it is divided by 1.12^5 (129.85 → 73.68).',
    },
    {
      id: 'ch4-mcq-045',
      chapter: 'ch4',
      topic: 'Two-stage DDM',
      difficulty: 2,
      question:
        'DDM Inc.: constant 8% growth gives $135; 8% for five years then 6% gives about $96; inserting a 7% stage gives $99.27. What is the key lesson?',
      choices: [
        'The two-stage model is wrong because it gives a lower value',
        'The explicitly forecast years drive most of the value',
        'Most value comes from the terminal value, so long-run growth assumptions dominate',
        'Adding stages removes forecasting uncertainty',
      ],
      answer: 2,
      explanation:
        'The five forecast dividends are worth only $22.44; the terminal value contributes $73.68 (about 77%). Small changes in long-run growth move value a lot, and above-economy growth cannot last forever.',
    },
  ],

  trueFalse: [
    // ---------- Market efficiency ----------
    {
      id: 'ch4-tf-001',
      chapter: 'ch4',
      topic: 'Market efficiency',
      statement: 'In an efficient market, a strategy can earn high average returns, provided they are only what its risk warrants.',
      answer: true,
      explanation:
        'No free lunch means no excess risk-adjusted return. High returns that merely compensate high risk are consistent with efficiency.',
    },
    {
      id: 'ch4-tf-002',
      chapter: 'ch4',
      topic: 'Market efficiency',
      statement:
        'Fama (1998) argues that because studies find both overreaction and underreaction, the market must be inefficient.',
      answer: false,
      explanation:
        'Fama reads the roughly even split as what chance produces when expected abnormal returns are zero: it is consistent with efficiency.',
    },
    {
      id: 'ch4-tf-003',
      chapter: 'ch4',
      topic: 'Market efficiency',
      statement: 'If short-run price changes are unpredictable, it follows that prices equal intrinsic value.',
      answer: false,
      explanation:
        'Different claims. Shiller found prices that are hard to predict in the short run yet fluctuate far more than dividend-based value and are more predictable over several years.',
    },
    // ---------- Mispricing ----------
    {
      id: 'ch4-tf-004',
      chapter: 'ch4',
      topic: 'Mispricing',
      statement:
        'Behavioural finance accepts that attractive opportunities are quickly exploited, but disputes that every mispricing is an attractive opportunity.',
      answer: true,
      explanation:
        'BF does not contest step 2 of the EMH argument; it contests step 1, because correcting a mispricing can be risky and costly.',
    },
    {
      id: 'ch4-tf-005',
      chapter: 'ch4',
      topic: 'Mispricing',
      statement: 'In the Ford/GM example, shorting GM makes the trade riskless because the two firms have identical cash flows.',
      answer: false,
      explanation:
        'GM is only a substitute with similar cash flows: Ford-specific news and an uncertain convergence time keep the trade risky.',
    },
    // ---------- Balance sheet ----------
    {
      id: 'ch4-tf-006',
      chapter: 'ch4',
      topic: 'Balance sheet',
      statement: "Shareholders' equity on the balance sheet equals the company's market capitalisation.",
      answer: false,
      explanation:
        'Book equity = total assets − total liabilities. Market cap = shares × price and is normally appreciably higher (unrecorded intangibles, expected earnings).',
    },
    {
      id: 'ch4-tf-007',
      chapter: 'ch4',
      topic: 'Balance sheet',
      statement:
        'In a liquidation, assets are first used to pay creditors and lenders; shareholders receive only what remains.',
      answer: true,
      explanation: 'Equity is a residual claim on the assets, which is why the course calls it risk capital.',
    },
    {
      id: 'ch4-tf-008',
      chapter: 'ch4',
      topic: 'Balance sheet',
      statement:
        "Under the course's rule, a brand acquired in a takeover can appear on the balance sheet, while a brand built in-house does not.",
      answer: true,
      explanation:
        'Only intangibles acquired in a takeover are valued on the balance sheet; internally generated brands are not (a treatment the slides call controversial).',
    },
    // ---------- Earnings vs cash ----------
    {
      id: 'ch4-tf-009',
      chapter: 'ch4',
      topic: 'Earnings vs cash',
      statement:
        'Under accrual accounting, a sale on credit raises revenue in the period of delivery even though no cash has been received.',
      answer: true,
      explanation: 'Revenue is recognised when earned; the unpaid amount sits in receivables until the customer pays.',
    },
    {
      id: 'ch4-tf-010',
      chapter: 'ch4',
      topic: 'Earnings vs cash',
      statement: 'A firm that reports a profit cannot run out of cash.',
      answer: false,
      explanation:
        'Profit is accrual-based: rising receivables or inventory, CapEx and debt repayments can absorb cash, so a profitable firm can still face a liquidity crisis.',
    },
    // ---------- EBIT & EBITDA ----------
    {
      id: 'ch4-tf-011',
      chapter: 'ch4',
      topic: 'EBIT & EBITDA',
      statement: 'EBITDA measures the cash available to shareholders.',
      answer: false,
      explanation:
        'EBITDA ignores CapEx, changes in working capital, taxes and interest, all real cash outflows. It is a proxy for operating cash generation, not shareholder cash.',
    },
    {
      id: 'ch4-tf-012',
      chapter: 'ch4',
      topic: 'EBIT & EBITDA',
      statement: 'Depreciation writes off tangible assets and amortisation intangible assets; both are non-cash charges.',
      answer: true,
      explanation: 'That is why EBIT is not a cash figure and why EBITDA adds both back.',
    },
    {
      id: 'ch4-tf-013',
      chapter: 'ch4',
      topic: 'EBIT & EBITDA',
      statement: "Minority interest is added to profit to obtain the net income attributable to the parent's shareholders.",
      answer: false,
      explanation:
        'It is deducted: it is the share of profit belonging to outside owners of partly owned subsidiaries ($406m for Wal-Mart).',
    },
    // ---------- EPS & dividends ----------
    {
      id: 'ch4-tf-014',
      chapter: 'ch4',
      topic: 'EPS & dividends',
      statement: 'Dividend cover is the reciprocal of the payout ratio.',
      answer: true,
      explanation: 'Cover = EPS/DPS and payout = DPS/EPS. Wal-Mart: 3.6 times and 28.1%.',
    },
    {
      id: 'ch4-tf-015',
      chapter: 'ch4',
      topic: 'EPS & dividends',
      statement: 'Preferred dividends must be deducted from net income before computing EPS for common shareholders.',
      answer: true,
      explanation: 'Only the profit left after preferred dividends belongs to the common stockholders.',
    },
    {
      id: 'ch4-tf-016',
      chapter: 'ch4',
      topic: 'EPS & dividends',
      statement: 'A company that makes a loss in a given year must cut its dividend that year.',
      answer: false,
      explanation:
        'Directors often maintain or even raise it, paying out of earnings retained in previous years, though this cannot be sustained indefinitely.',
    },
    // ---------- Liquidity ratios ----------
    {
      id: 'ch4-tf-017',
      chapter: 'ch4',
      topic: 'Liquidity ratios',
      statement: 'A current ratio below 1 means current liabilities exceed current assets, so working capital is negative.',
      answer: true,
      explanation: 'WC = CA − CL = CL × (CR − 1), which is negative when CR < 1 (Wal-Mart: CR 0.8).',
    },
    {
      id: 'ch4-tf-018',
      chapter: 'ch4',
      topic: 'Liquidity ratios',
      statement: 'A very high current ratio proves that a firm is financially strong.',
      answer: false,
      explanation:
        'It may reflect capital tied up in slow-moving stock. Neither a low nor a high ratio proves distress or strength: check sector, operating cycle and timing of obligations.',
    },
    // ---------- Profitability ratios ----------
    {
      id: 'ch4-tf-019',
      chapter: 'ch4',
      topic: 'Profitability ratios',
      statement: 'ROTA equals net profit margin multiplied by asset turnover.',
      answer: true,
      explanation: 'NI/assets = (NI/sales) × (sales/assets): margin route or turnover route.',
    },
    {
      id: 'ch4-tf-020',
      chapter: 'ch4',
      topic: 'Profitability ratios',
      statement: 'ROE uses the market value of equity as its denominator.',
      answer: false,
      explanation: "ROE uses book shareholders' equity from the balance sheet, not market capitalisation.",
    },
    {
      id: 'ch4-tf-021',
      chapter: 'ch4',
      topic: 'Profitability ratios',
      statement: 'A higher net margin always means a higher return on total assets.',
      answer: false,
      explanation:
        'ROTA also depends on asset turnover: a 2% margin with turnover 4 gives 8%, as much as a 16% margin with turnover 0.5.',
    },
    // ---------- Leverage ratios ----------
    {
      id: 'ch4-tf-022',
      chapter: 'ch4',
      topic: 'Leverage ratios',
      statement: 'Interest payments are normally tax deductible for a company, whereas dividend payments are not.',
      answer: true,
      explanation: 'One reason debt is typically a cheaper source of funds, even though it makes equity returns more variable.',
    },
    {
      id: 'ch4-tf-023',
      chapter: 'ch4',
      topic: 'Leverage ratios',
      statement: 'An interest cover above 1 proves the firm can repay its debt.',
      answer: false,
      explanation:
        'It shows operating profit exceeds the interest bill, not that principal can be repaid. A cover approaching 1 is already a danger sign.',
    },
    // ---------- Valuation multiples ----------
    {
      id: 'ch4-tf-024',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      statement:
        'A prospective P/E of 20 means it would take 20 years of earnings at next year’s forecast level to recoup the share price.',
      answer: true,
      explanation:
        'This is the course’s payback reading of the P/E. It is a static analogy, not an actual cash payback, since earnings change and are not all paid out.',
    },
    {
      id: 'ch4-tf-025',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      statement: "If the whole sector is overpriced, valuing an IPO at the sector's average P/E corrects the error.",
      answer: false,
      explanation:
        'A peer multiple imports any mispricing shared by the peers: relative valuation reproduces the sector’s error. Peers must trade at fair value.',
    },
    {
      id: 'ch4-tf-026',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      statement:
        'In the course, firm value is the market value of debt plus the market value of equity, and the par value of debt can approximate its market value.',
      answer: true,
      explanation:
        'Equity at market cap; debt in theory at current market rates, but par is a reasonable approximation when its coupon is close to market levels.',
    },
    {
      id: 'ch4-tf-027',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      statement: 'A high dividend yield is a reliable signal that a share is undervalued.',
      answer: false,
      explanation:
        'It may come from a collapsed price while the dividend is still paid (distress), or from a low-risk, low-growth utility. Yield alone is not a buy signal.',
    },
    // ---------- Tobin's q ----------
    {
      id: 'ch4-tf-028',
      chapter: 'ch4',
      topic: "Tobin's q",
      statement: "In the course's equilibrium argument, a Tobin's q above 1 calls for going long because the firm is a takeover target.",
      answer: false,
      explanation:
        'Reversed: q < 1 makes the firm a cheap takeover target (go long); q > 1 means rivals can rebuild the assets more cheaply (go short).',
    },
    {
      id: 'ch4-tf-029',
      chapter: 'ch4',
      topic: "Tobin's q",
      statement:
        'When only tangible assets are counted in the denominator, many firms show q above 1 without being mispriced.',
      answer: true,
      explanation: 'Firm value includes the cash flows from brands, patents and know-how, which the denominator omits.',
    },
    // ---------- Gordon model ----------
    {
      id: 'ch4-tf-030',
      chapter: 'ch4',
      topic: 'Gordon model',
      statement: 'The Gordon model S0 = d1/(re − g) requires the required return to exceed the constant growth rate.',
      answer: true,
      explanation:
        'If g ≥ re, the growing dividend stream does not converge; a negative or infinite result is not a meaningful price.',
    },
    {
      id: 'ch4-tf-031',
      chapter: 'ch4',
      topic: 'Gordon model',
      statement: 'In the Gordon model, next year’s dividend is d1 = d0 × (1 + re).',
      answer: false,
      explanation: 'd1 = d0 × (1 + g): the dividend grows at g. re is the rate used to discount it.',
    },
    {
      id: 'ch4-tf-032',
      chapter: 'ch4',
      topic: 'Gordon model',
      statement: 'A perpetual bond paying a $4 coupon is worth $80 per $100 par when the required return is 5%.',
      answer: true,
      explanation: 'PV0 = CF1/r = 4/0.05 = $80; bought at $80, its current yield is 5%.',
    },
    // ---------- Payout & P/E ----------
    {
      id: 'ch4-tf-033',
      chapter: 'ch4',
      topic: 'Payout & P/E',
      statement: 'Within the constant-growth model, the prospective dividend yield d1/S0 equals re − g.',
      answer: true,
      explanation:
        'Rearranging Gordon: DDM Inc. 5.4/135 = 4% = 12% − 8%. A growth stock can thus offer a high total return with a low yield.',
    },
    {
      id: 'ch4-tf-034',
      chapter: 'ch4',
      topic: 'Payout & P/E',
      statement:
        'If retained earnings are reinvested at a return above the required return, raising the payout ratio raises the P/E.',
      answer: false,
      explanation:
        'In that case cutting the payout raises the P/E: reinvestment above re creates value, so higher payout sacrifices valuable growth.',
    },
    // ---------- Two-stage DDM ----------
    {
      id: 'ch4-tf-035',
      chapter: 'ch4',
      topic: 'Two-stage DDM',
      statement: "In DDM Inc.'s two-stage valuation, the five explicitly forecast dividends account for most of the $96 value.",
      answer: false,
      explanation:
        'They are worth only $22.44; the discounted terminal value ($73.68) is about 77% of the total.',
    },
  ],

  pairs: [
    { id: 'ch4-pair-001', chapter: 'ch4', topic: 'Market efficiency', term: 'Bad-model problem', definition: 'An apparent abnormal return that is really an error in the model of normal returns' },
    { id: 'ch4-pair-002', chapter: 'ch4', topic: 'Market efficiency', term: 'Excess volatility (Shiller)', definition: 'Actual prices fluctuate more than the dividend-based perfect-foresight value' },
    { id: 'ch4-pair-003', chapter: 'ch4', topic: 'Mispricing', term: 'Mispricing', definition: 'A deviation of the observed price from fundamental value' },
    { id: 'ch4-pair-004', chapter: 'ch4', topic: 'Mispricing', term: 'Fundamental analysis', definition: 'Uses accounts and economic data to forecast earnings and cash flows and estimate value' },
    { id: 'ch4-pair-005', chapter: 'ch4', topic: 'Balance sheet', term: "Shareholders' equity (book)", definition: 'Total assets minus total liabilities: the residual claim' },
    { id: 'ch4-pair-006', chapter: 'ch4', topic: 'Balance sheet', term: 'Retained earnings', definition: 'Accumulated profits not paid out as dividends but reinvested in the firm' },
    { id: 'ch4-pair-007', chapter: 'ch4', topic: 'Balance sheet', term: 'Current assets', definition: 'Cash plus items turned into cash within a year: inventory, receivables, T-bills' },
    { id: 'ch4-pair-008', chapter: 'ch4', topic: 'Earnings vs cash', term: 'Accrual accounting', definition: 'Revenue recorded when earned and costs when incurred, not when cash changes hands' },
    { id: 'ch4-pair-009', chapter: 'ch4', topic: 'EBIT & EBITDA', term: 'Normalised EBIT', definition: 'Operating profit before interest and tax, excluding exceptional items' },
    { id: 'ch4-pair-010', chapter: 'ch4', topic: 'EBIT & EBITDA', term: 'EBITDA', definition: 'EBIT plus depreciation and amortisation' },
    { id: 'ch4-pair-011', chapter: 'ch4', topic: 'EBIT & EBITDA', term: 'Exceptional items', definition: 'Non-recurring charges such as restructuring or acquisition costs' },
    { id: 'ch4-pair-012', chapter: 'ch4', topic: 'EBIT & EBITDA', term: 'Minority (non-controlling) interest', definition: 'Profit belonging to outside owners of partly owned subsidiaries' },
    { id: 'ch4-pair-013', chapter: 'ch4', topic: 'EPS & dividends', term: 'Diluted EPS', definition: 'Earnings per share counting potential shares from options and similar instruments' },
    { id: 'ch4-pair-014', chapter: 'ch4', topic: 'EPS & dividends', term: 'Payout ratio (b)', definition: 'DPS / EPS: share of earnings paid out as dividends' },
    { id: 'ch4-pair-015', chapter: 'ch4', topic: 'EPS & dividends', term: 'Dividend cover', definition: 'EPS / DPS: how many times earnings could pay the dividend' },
    { id: 'ch4-pair-016', chapter: 'ch4', topic: 'Liquidity ratios', term: 'Current ratio', definition: 'Current assets / current liabilities' },
    { id: 'ch4-pair-017', chapter: 'ch4', topic: 'Liquidity ratios', term: 'Quick (acid-test) ratio', definition: '(Current assets − inventory) / current liabilities' },
    { id: 'ch4-pair-018', chapter: 'ch4', topic: 'Profitability ratios', term: 'ROE', definition: "Net income to common shareholders / book shareholders' equity" },
    { id: 'ch4-pair-019', chapter: 'ch4', topic: 'Profitability ratios', term: 'ROTA', definition: 'Net income / total assets (= net margin × asset turnover)' },
    { id: 'ch4-pair-020', chapter: 'ch4', topic: 'Profitability ratios', term: 'Asset turnover', definition: 'Sales / total assets: sales generated per dollar of assets' },
    { id: 'ch4-pair-021', chapter: 'ch4', topic: 'Leverage ratios', term: 'Debt/equity ratio', definition: "Long-term debt / book shareholders' equity" },
    { id: 'ch4-pair-022', chapter: 'ch4', topic: 'Leverage ratios', term: 'Interest cover', definition: 'Operating profit / interest expense' },
    { id: 'ch4-pair-023', chapter: 'ch4', topic: 'Valuation multiples', term: 'P/E ratio', definition: 'Share price / earnings per share' },
    { id: 'ch4-pair-024', chapter: 'ch4', topic: 'Valuation multiples', term: 'Dividend yield', definition: 'Dividend per share / share price' },
    { id: 'ch4-pair-025', chapter: 'ch4', topic: 'Valuation multiples', term: 'Firm (enterprise) value', definition: 'Market value of debt + market value of equity' },
    { id: 'ch4-pair-026', chapter: 'ch4', topic: 'Valuation multiples', term: 'Price/book ratio', definition: "Market capitalisation / book shareholders' equity" },
    { id: 'ch4-pair-027', chapter: 'ch4', topic: "Tobin's q", term: "Tobin's q", definition: "Firm value / replacement value of the firm's assets" },
    { id: 'ch4-pair-028', chapter: 'ch4', topic: 'Gordon model', term: 'Gordon model', definition: 'S0 = d1 / (re − g): dividends growing at a constant rate forever' },
    { id: 'ch4-pair-029', chapter: 'ch4', topic: 'Payout & P/E', term: 'Forward P/E in the Gordon model', definition: 'b / (re − g), where b is the payout ratio' },
    { id: 'ch4-pair-030', chapter: 'ch4', topic: 'Two-stage DDM', term: 'Terminal value TVn', definition: 'dn+1 / (re − g2): value of the share at the end of the explicit forecast' },
  ],

  openQuestions: [
    {
      id: 'ch4-open-001',
      chapter: 'ch4',
      topic: 'Market efficiency',
      question: "Distinguish Fama's 'bad-model' defence of market efficiency from Shiller's excess-volatility argument.",
      keyPoints: [
        'EMH: price = discounted expected cash flows; no excess risk-adjusted return',
        'Fama: abnormal returns need a normal-return model, errors grow with horizon (joint test)',
        'Fama: over- and underreaction evenly split; anomalies vanish with other models',
        'Shiller: actual prices far more volatile than the perfect-foresight dividend value',
        "Qualify: Shiller's benchmark also rests on assumptions (constant discount rate)",
      ],
      modelAnswer:
        "The EMH says prices equal fundamental value, the discounted expected future cash flows, so no strategy earns excess risk-adjusted returns. Fama (1998) defends it: an abnormal return is only defined relative to a model of normal returns, so every test is joint, and over long horizons bad-model errors grow faster than return volatility. Over- and underreaction appear in roughly equal proportions, as chance would produce, and many anomalies vanish when the model changes. Shiller attacks from another side: if Pt = Et[Pt*], prices should vary less than the perfect-foresight value of dividends, yet they fluctuate much more. Qualification: that benchmark assumes a constant discount rate, so excess volatility challenges the joint assumptions rather than every efficiency model.",
    },
    {
      id: 'ch4-open-002',
      chapter: 'ch4',
      topic: 'Mispricing',
      question: 'Why can a mispricing persist in a market that contains rational arbitrageurs?',
      keyPoints: [
        'Mispricing = gap between observed price and fundamental value',
        'EMH: attractive opportunity, quickly corrected; BF disputes that it is attractive',
        'Imperfect substitutes (Ford/GM) and uncertain convergence time',
        'Funding risk: the gap can widen ($5 to $2.50), investors withdraw, forced selling',
        'Stocks are harder to value and slower to pay off than bonds or FX',
      ],
      modelAnswer:
        'A mispricing is a deviation of the observed price from fundamental value. The EMH treats it as an attractive opportunity that rational traders snap up. Behavioural finance accepts that attractive opportunities are exploited but denies that every mispricing is attractive: correcting it is risky and costly. Ford at $15 against a $20 value can only be hedged with a substitute such as GM, so Ford-specific news and an uncertain convergence date remain. Being right too early also hurts: an asset bought at $5 for a $10 value can fall to $2.50, investors withdraw funds and the trader must sell at a loss. Equities, hard to value and slow to pay off, attract fewer arbitrageurs than bonds or FX.',
    },
    {
      id: 'ch4-open-003',
      chapter: 'ch4',
      topic: 'Earnings vs cash',
      question: 'A firm reports rising profits but weak operating cash flow. Explain why an equity trader should care.',
      keyPoints: [
        'Accrual accounting: revenue when earned, costs when incurred, not when cash moves',
        'Credit sales raise earnings and receivables before cash arrives',
        'Earnings quality: share of profit backed by cash; aggressive accruals, collection problems',
        'Trading link: high-accrual firms tend to underperform; announcements can be mispriced',
        'Qualify: growth or timing may explain it; a diagnostic, not proof of manipulation',
      ],
      modelAnswer:
        'Under accrual accounting, revenues are recognised when earned and costs when incurred, not when cash changes hands. Sales on credit therefore raise earnings and receivables before any cash arrives. Earnings quality is the share of profit backed by cash: if profits rise while operating cash flow weakens, the gap may reflect collection delays, aggressive revenue recognition or rising working capital, and the firm may struggle to pay its obligations despite its profits. Markets can misprice such earnings at announcement, and high-accrual firms tend to underperform. Qualification: rapid growth or simple timing can also open the gap, so the trader should compare cash flows with history and peers before revising earnings forecasts and valuation.',
    },
    {
      id: 'ch4-open-004',
      chapter: 'ch4',
      topic: 'EBIT & EBITDA',
      question: 'Two firms have identical EBITDA but very different capital intensity. Compare them as an equity analyst.',
      keyPoints: [
        'EBITDA = EBIT + D&A: operating earnings before financing, tax and non-cash charges',
        'Useful for comparing operations across D&A policies and capital structures',
        'Omits CapEx (depreciation ≈ cost of maintaining assets), working capital, tax and interest',
        'Capital-intensive firm (airline, utility, telecom) keeps less cash for the same EBITDA',
        'EBITDA is a proxy, not cash available to shareholders',
      ],
      modelAnswer:
        'EBITDA is earnings before interest, tax, depreciation and amortisation (EBIT + D&A). Because it adds back non-cash charges and precedes financing and tax, it lets an analyst compare operating performance across firms with different depreciation policies and capital structures. But it omits real economic costs: capital expenditure to replace worn assets, which depreciation roughly approximates (Buffett), plus changes in working capital, taxes and interest. An airline that must keep replacing aircraft will generate far less free cash than an asset-light firm with the same EBITDA. So identical EBITDA does not mean identical value: check CapEx needs, capital employed and leverage, and treat EBITDA as a proxy rather than cash available to shareholders.',
    },
    {
      id: 'ch4-open-005',
      chapter: 'ch4',
      topic: 'Liquidity ratios',
      question: 'A retailer reports a current ratio of 0.8 and a quick ratio of 0.2. Is it in liquidity trouble?',
      keyPoints: [
        'CR = CA/CL; QR = (CA − inventory)/CL, the stricter test',
        'CR < 1: negative working capital; CR − QR = 0.6, inventory = 60% of CL',
        'Fast retail: goods bought on supplier credit are sold for cash before suppliers are paid',
        'Little capital tied up, which can boost profitability (Wal-Mart)',
        'Same ratios in heavy engineering would be worrying: check operating cycle and credit lines',
      ],
      modelAnswer:
        'The current ratio compares current assets with current liabilities; the quick ratio excludes inventory, which may be hard to sell quickly. A CR of 0.8 means negative working capital, and the 0.6 gap shows inventory equal to 60% of current liabilities. For a fast-turnover retailer such as Wal-Mart this can signal efficiency: goods bought on supplier credit are sold for cash before suppliers must be paid, so little capital is tied up and profitability rises. In heavy engineering, where work in progress turns over slowly, the same ratios could mean failing to pay creditors on time. The answer depends on the operating cycle, the timing of obligations and access to credit, not on the ratio alone.',
    },
    {
      id: 'ch4-open-006',
      chapter: 'ch4',
      topic: 'Profitability ratios',
      question: 'How can a low-margin retailer earn a higher return on assets than a luxury goods company?',
      keyPoints: [
        'ROTA = net income / total assets',
        'ROTA = net margin × asset turnover',
        'Retailer: thin margins (competition) offset by high sales per dollar of assets',
        'Luxury: high margins from pricing power, lower turnover',
        'Illustration (2% × 4 = 8%) and peer comparison with consistent definitions',
      ],
      modelAnswer:
        'Return on total assets measures net income per dollar of assets employed. It can be decomposed as net margin × asset turnover (sales/total assets), so there are two routes to a high return. Luxury and perfume firms rely on pricing power and high margins on relatively low volume. Food retailers face intense competition and thin margins, but they generate many sales per dollar of assets and per square metre, and defend margins with purchasing scale, own brands and prepared food. A 2% margin with turnover of 4 gives 8%, more than a 15% margin with turnover of 0.5 (7.5%). Qualification: compare with sector peers using consistent profit and asset definitions, since margins alone say nothing about capital efficiency.',
    },
    {
      id: 'ch4-open-007',
      chapter: 'ch4',
      topic: 'Leverage ratios',
      question: 'A company shows a high ROE and rising debt. What should the analyst investigate?',
      keyPoints: [
        'ROE = net income / book equity: accounting, not market, return',
        'Debt raises ROE when the return on assets exceeds the cost of debt',
        'Fixed interest magnifies losses if profits fall (17.5% vs −2.5% example)',
        'Check debt/equity, interest cover (danger near 1), ROTA and cash generation',
        'High ROE may reflect a small equity base, not superior operations',
      ],
      modelAnswer:
        'ROE is net income to common shareholders divided by book equity, an accounting measure, not the investor’s market return. Debt raises ROE when the return on assets exceeds the interest rate: with assets of 100 financed by 60 of debt at 5%, EBIT of 10 gives 17.5% ROE versus 10% unlevered. But interest is fixed: if EBIT falls to 2, ROE becomes −2.5%. Rising debt therefore makes shareholders’ returns more variable and raises distress risk. The analyst should check ROTA (is the operating business strong?), debt/equity, interest cover and how close it is to 1, and cash generation. A high ROE may simply reflect a thin equity base rather than better operations.',
    },
    {
      id: 'ch4-open-008',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      question: 'Why might a company with a P/E of 20 be a better investment than one with a P/E of 10?',
      keyPoints: [
        'P/E = price / EPS: price paid per unit of earnings (payback analogy)',
        'Higher P/E reflects higher expected growth or lower risk',
        'Low P/E may reflect weak prospects or poor earnings quality, not mispricing',
        'Buy only if growth exceeds what is already built into the price',
        'Compare similar firms on the same basis (forward vs historic, consistent accounting)',
      ],
      modelAnswer:
        'The P/E ratio is the share price divided by EPS: what investors pay per unit of earnings, a static payback measure. Within a sector, a higher prospective P/E usually means the market expects faster earnings growth or sees lower risk, so investors pay a premium. A P/E of 10 may therefore reflect weak future profits, higher risk or poor earnings quality rather than a bargain. The course rule is that a share is a buy only if its growth potential exceeds what is already built into the price, and a sell if growth has been overplayed. So compare forward earnings of genuinely similar firms, on consistent accounting, and judge growth and risk before calling either share cheap.',
    },
    {
      id: 'ch4-open-009',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      question:
        'Why is firm value, rather than market capitalisation, divided by EBITDA? How do you get from an EBITDA multiple to an equity value?',
      keyPoints: [
        'EBITDA is before interest: it serves lenders and shareholders',
        'Match the claim: FV = market value of debt + market value of equity',
        'FV = forecast EBITDA × peer FV/EBITDA; equity = FV − debt',
        'Example: 40 × 8 = 320; minus debt 100 gives equity 220',
        'Limits: EBITDA ignores CapEx and WC; peers must be comparable and fairly priced',
      ],
      modelAnswer:
        'EBITDA is earned before interest, so it is the stream used to pay interest and principal to lenders as well as to reward shareholders. A valuation multiple must match numerator and claim: EBITDA goes with firm value, the market value of debt plus the market value of equity (market cap), not with equity alone. To value a company, multiply its forecast EBITDA by the average FV/EBITDA of comparable firms, then subtract the debt to obtain equity value: with EBITDA 40, a multiple of 8 and debt of 100, firm value is 320 and equity 220. Limits: EBITDA ignores CapEx and working capital, and a peer multiple imports any mispricing of the peers.',
    },
    {
      id: 'ch4-open-010',
      chapter: 'ch4',
      topic: "Tobin's q",
      question:
        "A firm with strong internally built brands has a price/book well above 1 and a Tobin's q above 1. Does this prove it is overvalued?",
      keyPoints: [
        'P/B = market cap / book equity; q = firm value / replacement cost of assets',
        'Book value rests on historic cost and omits internally generated intangibles',
        'Equilibrium rule: q > 1, rivals rebuild cheaper, go short; assumes a replicable asset base',
        'In practice the denominator counts tangible assets only, so brands can justify q > 1',
        'High-q firms add value through competitive advantage and have an incentive to invest',
      ],
      modelAnswer:
        'No. P/B compares market capitalisation with book equity, which rests on historic cost and omits brands built in-house. Tobin’s q compares firm value with the replacement cost of the firm’s assets. The course’s equilibrium rule says q > 1 is a short: rivals could assemble the same assets more cheaply and undercut the firm until q returns to 1. But that assumes the whole asset base can be replicated. Analysts usually measure only tangible assets, while firm value includes cash flows from brands, patents and know-how, which competitors cannot copy. Such high-q firms add value through a competitive advantage and have an incentive to invest more. Before calling them overvalued, compare accounting policies and expected future returns.',
    },
    {
      id: 'ch4-open-011',
      chapter: 'ch4',
      topic: 'Gordon model',
      question:
        'Why does an increase in the required return reduce fundamental value, and why can small changes in assumptions move a dividend discount valuation so much?',
      keyPoints: [
        'Fundamental value = expected dividends discounted at the required return',
        'Gordon S0 = d1/(re − g): a higher re widens the gap and lowers value',
        'Sensitivity when re − g is small: g 8% → 7.52% cuts DDM Inc. from $135 to $120',
        'Requires re > g; perpetual high growth is unrealistic, hence two-stage ($96)',
        'Qualify: rates, risk, earnings and growth may change together',
      ],
      modelAnswer:
        'A share’s fundamental value is the present value of expected future dividends, discounted at the return investors require for its risk. Holding positive dividends fixed, a higher required return discounts them more heavily, so value falls. The Gordon model, S0 = d1/(re − g), shows the mechanism: for DDM Inc. (d1 = 5.40, g = 8%) value is $135 at 12% but $108 at 13%. Because the denominator is a small gap, tiny changes matter: cutting g by 0.48 points to 7.52% lowers value to $120, and the model breaks down if g ≥ re. Assuming above-average growth forever is unrealistic, so a two-stage model (8% then 6%) gives about $96. In practice rates, earnings and growth often move together.',
    },
    {
      id: 'ch4-open-012',
      chapter: 'ch4',
      topic: 'Payout & P/E',
      question: 'A firm cuts its dividend in order to reinvest. Under what conditions does this create value for shareholders?',
      keyPoints: [
        'Payout b = DPS/EPS; Gordon forward P/E = b/(re − g)',
        'Lower payout cuts today’s dividend but raises retained earnings and future growth',
        'Value created only if the return on reinvestment exceeds the required return',
        'If that return is below re, retention destroys value; equal to re, neutral',
        'Competitive advantage supports high returns; growth firms (early Microsoft) pay nothing',
      ],
      modelAnswer:
        'The payout ratio b = DPS/EPS is the share of earnings distributed. In the constant-growth model the forward P/E equals b/(re − g), so cutting b seems to lower value, but it also leaves more earnings to reinvest, which raises growth. The net effect depends on the rate at which retained earnings are reinvested compared with the required return: if projects earn more than re, cutting the dividend raises the P/E and value; if they earn less, retention destroys value; if equal, it is neutral. High reinvestment returns need a competitive advantage such as brands, patents or a network position. This is why young growth firms like early Microsoft paid no dividends, and why firms start paying once attractive projects run out.',
    },
  ],

  sequences: [
    {
      id: 'ch4-seq-001',
      chapter: 'ch4',
      topic: 'EBIT & EBITDA',
      title: 'From sales to earnings per share: the profit waterfall',
      steps: [
        'Revenue: sales recognised in the period',
        'Gross profit = revenue − cost of goods sold',
        'EBITDA: earnings before interest, tax, depreciation and amortisation',
        'EBIT (operating profit) = EBITDA − depreciation and amortisation',
        'Profit before tax = EBIT − net interest',
        'Net income: after tax, exceptional items and minority interest',
        'EPS = (net income − preferred dividends) / weighted average shares',
      ],
    },
    {
      id: 'ch4-seq-002',
      chapter: 'ch4',
      topic: 'Mispricing',
      title: 'The EMH story of how a mispricing is corrected (Ford/GM)',
      steps: [
        'Irrational traders turn too pessimistic and sell Ford',
        "Ford's price falls to $15, below its $20 fundamental value",
        'Rational traders spot an attractive opportunity',
        'They buy Ford and short a substitute (GM) to hedge common risk',
        "Buying pressure pushes Ford's price back toward $20",
      ],
    },
    {
      id: 'ch4-seq-003',
      chapter: 'ch4',
      topic: 'Valuation multiples',
      title: 'Valuing an IPO with a peer P/E (Flotation Inc.)',
      steps: [
        'Select listed peers with similar business, growth prospects and risk',
        'Make their earnings comparable (depreciation, goodwill, normalised EPS)',
        "Compute the peers' average prospective P/E (20)",
        "Multiply by the company's forecast EPS: $10 × 20 = $200",
        'Compare $200 with the price, remembering the peers may be mispriced',
      ],
    },
    {
      id: 'ch4-seq-004',
      chapter: 'ch4',
      topic: "Tobin's q",
      title: "The equilibrium argument when Tobin's q is above 1",
      steps: [
        "Firm value exceeds the replacement cost of the firm's assets (q > 1)",
        'Rivals can assemble a similar asset base more cheaply',
        'New entrants undercut the firm and compete away its excess profits',
        "The firm's market value falls",
        'q returns toward 1',
      ],
    },
    {
      id: 'ch4-seq-005',
      chapter: 'ch4',
      topic: 'Two-stage DDM',
      title: "Building DDM Inc.'s two-stage valuation (8% then 6%, re = 12%)",
      steps: [
        'Grow the last $5 dividend at 8%: d1 = 5.40 … d5 = 7.35',
        'Discount each forecast dividend at 12% and sum: $22.44',
        'Compute the first post-forecast dividend: d6 = 7.35 × 1.06',
        'Terminal value at year 5: TV5 = d6 / (0.12 − 0.06) = $129.85',
        'Discount TV5 over five years: 129.85 / 1.12^5 = $73.68',
        'Add both parts: 22.44 + 73.68 = $96.12, then compare with the price',
      ],
    },
  ],

  classify: [
    {
      id: 'ch4-cls-001',
      chapter: 'ch4',
      topic: 'Leverage ratios',
      title: 'Which family does each ratio belong to?',
      buckets: ['Liquidity', 'Profitability', 'Leverage'],
      items: [
        { text: 'Current assets / current liabilities', bucket: 0 },
        { text: '(Current assets − inventory) / current liabilities', bucket: 0 },
        { text: 'Current assets − current liabilities', bucket: 0 },
        { text: 'Net income / sales', bucket: 1 },
        { text: 'Net income / book equity', bucket: 1 },
        { text: 'Sales / total assets', bucket: 1 },
        { text: "Long-term debt / shareholders' equity", bucket: 2 },
        { text: 'Long-term debt / (long-term debt + equity)', bucket: 2 },
        { text: 'Operating profit / interest expense', bucket: 2 },
      ],
    },
    {
      id: 'ch4-cls-002',
      chapter: 'ch4',
      topic: 'Balance sheet',
      title: 'Source or use of funds?',
      buckets: ['Use of funds (asset)', 'Source of funds (liability or equity)'],
      items: [
        { text: 'Plant, property and equipment', bucket: 0 },
        { text: 'Inventory of raw materials and finished goods', bucket: 0 },
        { text: 'Accounts receivable', bucket: 0 },
        { text: 'Treasury bills held', bucket: 0 },
        { text: 'Brand acquired in a takeover', bucket: 0 },
        { text: 'Cash paid in by investors for new shares', bucket: 1 },
        { text: 'Retained earnings', bucket: 1 },
        { text: 'Bonds issued by the company', bucket: 1 },
        { text: 'Accounts payable to trade creditors', bucket: 1 },
        { text: 'Short-term bank credit facility drawn', bucket: 1 },
      ],
    },
    {
      id: 'ch4-cls-003',
      chapter: 'ch4',
      topic: 'Market efficiency',
      title: 'Who makes which argument?',
      buckets: ['Fama: defends efficiency', 'Shiller: excess volatility', 'Behavioural finance: costly correction'],
      items: [
        { text: 'Overreaction is as common as underreaction', bucket: 0 },
        { text: 'Anomalies vanish with a different model of normal returns', bucket: 0 },
        { text: 'Bad-model errors grow with the return horizon', bucket: 0 },
        { text: 'Prices fluctuate much more than dividends justify', bucket: 1 },
        { text: 'Prices are more predictable over several years than in the short run', bucket: 1 },
        { text: 'Actual prices are more volatile than the perfect-foresight price', bucket: 1 },
        { text: 'A mispricing is not necessarily an attractive opportunity', bucket: 2 },
        { text: 'Investors may withdraw funds before prices converge', bucket: 2 },
        { text: 'A substitute hedge leaves firm-specific risk', bucket: 2 },
      ],
    },
    {
      id: 'ch4-cls-004',
      chapter: 'ch4',
      topic: 'Earnings vs cash',
      title: 'Profit or cash? What does each event change this period?',
      buckets: ['Profit only (no cash now)', 'Cash only (no effect on profit)', 'Both profit and cash'],
      items: [
        { text: 'Depreciation charge on machinery', bucket: 0 },
        { text: 'Goods delivered on credit, unpaid at year end', bucket: 0 },
        { text: 'Amortisation of an acquired patent', bucket: 0 },
        { text: "Collecting last year's receivables", bucket: 1 },
        { text: 'Buying a new machine (CapEx)', bucket: 1 },
        { text: 'Repaying the principal of a bank loan', bucket: 1 },
        { text: 'Paying a dividend to shareholders', bucket: 1 },
        { text: 'Cash sale to a customer', bucket: 2 },
        { text: "Paying this period's interest on debt", bucket: 2 },
        { text: "Paying this period's wages in cash", bucket: 2 },
      ],
    },
    {
      id: 'ch4-cls-005',
      chapter: 'ch4',
      topic: 'Gordon model',
      title: 'Gordon model, other things equal: does it raise or lower fair value (and forward P/E)?',
      buckets: ['Raises value', 'Lowers value'],
      items: [
        { text: 'The next dividend d1 is revised up', bucket: 0 },
        { text: 'The required return re rises', bucket: 1 },
        { text: 'Constant growth g rises (still below re)', bucket: 0 },
        { text: 'Market interest rates fall, lowering required returns', bucket: 0 },
        { text: 'Investors see the firm as riskier', bucket: 1 },
        { text: 'Payout is cut to reinvest at returns above re', bucket: 0 },
        { text: 'Payout is cut to reinvest at returns below re', bucket: 1 },
        { text: 'Competitive entry lowers long-run growth', bucket: 1 },
      ],
    },
  ],
}
