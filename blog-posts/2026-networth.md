---
aside: false
---

<script setup lang="ts">
import { ref } from "vue";

import Table from '/Components/Table.vue'
import PrevNextButtons from '/Components/PrevNextButtons.vue'

// Copy and paste from Excel. Don't change anything about the spacing
const rawSpreadsheetValues = `Categories	January	February	March	April	May	June	July	August	September	October	November	December
Investments												
Individual Investments	$15,239	$13,768	$13,620	$16,505	$18,497	$19,530	$20,702	$21,739	$22,768	$24,550	$24,023	$25,501
Roth IRA	$44,954	$44,206	$41,326	$47,117	$50,518	$49,831	$51,925	$53,239	$53,870	$54,770	$53,181	$54,361
401K	$56,681	$64,793	$60,608	$67,885	$72,074	$71,987	$72,965	$76,962	$77,803	$77,874	$73,974	$77,128
Liquid												
Checking Accounts	$5,951	$5,906	$6,564	$5,921	$6,526	$5,092	$4,436	$7,372	$8,917	$6,674	$4,475	$7,561
Savings Accounts	$9,684	$9,137	$9,164	$12,189	$12,973	$12,452	$12,871	$10,666	$9,331	$10,263	$10,742	$11,011
Cash	$3,220	$1,920	$1,911	$1,911	$1,611	$1,611	$1,611	$1,562	$1,460	$1,335	$1,303	$1,303
Assets												
Car	$21,830	$20,470	$21,310	$21,240	$23,310	$24,080	$23,250	$23,440	$24,650	$22,990	$21,310	$21,210
House	$402,500	$402,500	$402,500	$397,000	$397,000	$397,000	$395,000	$395,000	$395,000	$391,000	$391,000	$391,000
Gold/Silver	$17,662	$14,178	$10,578	$11,176	$11,512	$8,902	$8,691	$10,068	$9,216	$8,164	$6,674	$6,486
Debt												
Personal Loans	$0	$0	$0	$0	$0	$0	$0	$0	-$5,375	-$5,151	-$4,927	-$4,703
Mortgage	-$340,537	-$336,885	-$336,468	-$342,000	-$340,400	-$338,794	-$337,180	-$335,560	-$333,931	-$332,295	-$330,650	-$328,998
Net Worth	$237,184	$239,993	$231,113	$238,944	$253,621	$251,691	$254,271	$264,488	$263,709	$260,174	$251,105	$261,860
Credit Score	782	783	783	783	765	768	775	758	755	772	773	775`

const prev = ref({
    path: '/blog-posts/2025-networth',
    title: '2025 Annual Net Worth Review',
    description: "I bought a house at 26 years old!",
})
</script>

<h1>2026 Annual Net Worth Review</h1>

<br>
<Table :raw-spreadsheet-values="rawSpreadsheetValues" />

<h2>December 28, 2026</h2>

<p>
    On paper, 2026 was a bad year for me, being one of my worst performing reviews with a growth of only $25k. I say "on paper" because the stagnation was largely expected in the short term. With my amortizing mortgage, the interest payments are front-loaded, meaning majority of my monthly payments aren't going towards equity right now. This is okay, because I know that towards the end of the term, my equity is going to sky-rocket. The way I see it, I'm currently in the sowing phase, and the reaping will come later.
    <br><br>
    My home did lose some value according to Redfin estimates, but I don't regret the purchase at all. If I were still renting, attempting to time the market, I would have spent $30k on rent by now, and I'd still have zero equity in a house. Now, if the value is still this low in 10 years, then I'd be concerned. But I plan on being in this house for at least that long, so a little fluctuation isn't anything I'm worried about. It does still suck to see that decrease though, even if it's not a realized loss.
    <br><br>
    Speaking of values taking a dip, the stock market didn't do so well this year either. The S&P 500 was still technically in the positive, but due to the volatility during some months, I ended up losing money. It just so happens that my paychecks tend to hit during the monthly high of the stock market, so on multiple instances, I bought at the peak before the drop. In hindsight, I was better off keeping my money in a high-yield savings this year. 
    <br><br>
    There was one positive thing I did this year though, and that was refinancing my mortgage from a 30-year to a 15-year term, which also lowered my interest rate by 1.25%. With this move, I was able to keep my projected payoff date the same while paying less every month. That's because even when the term was 30 years, I planned on paying it off in 12. That plan hasn't changed, but now, it requires a smaller portion of my monthly budget.
    <br><br>
    Next year, I don't plan on doing anything different. I'll continute to dollar-cost average, and I'll continue to make extra principle payments towards my mortgage.
    <br>
    Last year, I said I aim to become a millionaire within 10 years. That's still the goal, although, I've heard we're at the start of a long-term bear-market, so time will tell.
    <br><br><br>
    - Tommy
</p>

<span class="tags">
    <span class="tagPills">finance</span>
</span>

<PrevNextButtons :prev="prev" />

<style scoped>
@import ".vitepress/theme/blog-posts.scss";
</style>
