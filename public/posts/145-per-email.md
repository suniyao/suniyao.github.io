---
title: "i sent 80 emails at $145 each"
subtitle: "making a market on whether i could go to an internship i already got"
date: "2026-12-19"
cover: "/posts/images/emails.png"
---

as an international student in the us, i knew there were a few more steps between getting an internship offer and actually being able to go, but i genuinely didn't expect that at some point in the process i would be asking both professors teaching multivariable calculus at berkeley whether they would let me take their final.

i was looking through my emails after i finally got my work authorization and counted that i sent 80 emails in total for this particular internship, which is two weeks long and pays \$5,800/week, so if you think about it this way each email i sent was worth

$$
\frac{2\times \$5{,}800}{80}=\$145\text{ per email.}
$$

![email stats](images/emails.png)

also i kept thinking throughout the whole process that a kalshi market on whether i could actually go to my internship would be so interesting to trade on, since there were quite a few times when i thought i was basically all set and the next day i would be genuinely confused as to what else i could possibly do. so i decided to go through my emails in chronological order and write down what happened and how much i think the fair should've moved given the information i had at the time.

i'm estimating the fairs afterwards since i expected myself to be overly optimistic when i was actually going through this. otherwise idk if i would've had the incentive to keep trying when the probability of being able to go was so low.

for simplicity let's say the market resolves YES if before jan 4 i have the work authorization i need to start on jan 4. there were two ways i could get it, one being pre-completion OPT where i apply through USCIS and have to actually receive my employment authorization card (EAD) in time, and the other being CPT which in my case requires me to enroll in a course for my internship and get an updated I-20 with the authorization from berkeley international office (BIO).[^1]

so if $o$ is the probability of getting OPT in time and $c$ is the probability of getting CPT in time conditional on OPT not working out, my fair is

$$
p=P(O\cup C)=P(O)+P(O^c)P(C\mid O^c)=o+(1-o)c.
$$

i don't really want to assume independence here since for example how much effort i'm willing to put into figuring out CPT probably depends quite a lot on how fast my OPT is getting processed. for OPT i was able to find some actual data which i'll go into on dec 9, whereas for things such as how likely the CS chair is to agree to be my instructor i unfortunately still have to estimate based on vibe.

![estimated chance of getting work authorization in time from nov 6 to dec 18](images/cpt-market.png)

## nov 6, friday · 34¢

i got my offer email on nov 6 and the firm directly connected me with their immigration team, who suggested i apply for either OPT or CPT asap. i already knew berkeley had [paused course credit CPT](https://internationaloffice.berkeley.edu/news/suspension-course-credit-cpt) following the guidance issued by ICE in august, so i went to talk to a BIO advisor about applying for pre-completion OPT.

basically i needed her to send me a form which i would fill out and send back to BIO, and within 5 business days they would email me an updated I-20 which i could then use to apply for OPT. when i was on the call with her she kept warning me about how long OPT usually takes and the conversation went something like

> “it usually takes 5–6 months”  
> “it's fine i'll do premium processing”  
> “that costs like 2k”  
> “it's fine the firm is going to reimburse it”  
> “and there's still a very high chance it's not going to be ready by the time your internship starts”  
> “…but they're going to reimburse me so i'm going to try anyways”

so after like 10 mins of trying to convince her how dedicated i was to going to my internship she agreed to send me the request form later that day, which i was also trying to optimize by asking if it was possible for her to send it to me right now. she said she still had other students to advise and also needed to take her lunch break.

i was lowk annoyed at the time since i didn't think sending me the form would take that long, and i had already counted that with veterans day being next wednesday, if i could get today to count as one of the 5 business days i could potentially get my I-20 on friday 11/13 instead of monday 11/16. i know it sounds very stupid to be arguing over the few mins it takes to send a docusign email when my internship starts in january but i was actually pretty curious how much this would've mattered so i calculated it below.

at the same time, to parallelize my work i asked the firm for an employment verification letter, finished everything on the OPT application except for uploading the updated I-20 and sent it over to the head of immigration for review in case i made any mistakes.

## nov 16, monday · 29¢

i finally received my I-20 and submitted both my OPT application and premium processing request to USCIS on 11/16. the next step was to wait for them to schedule my biometrics appointment so there wasn't really anything else i could do at this point.

going back to the question of whether i should've been so insistent on getting the form immediately, if i use the same set of processing times for both filing dates i get

| filing date | chance of getting the card in time |
|---|---:|
| friday, nov 13 | 14.0% |
| monday, nov 16 | 9.3% |

so assuming i was indeed able to submit my application on friday, this would've been worth around \$555 in expectation if i could only use OPT, or **\$432** if i also account for the possibility of CPT coming back.[^2] i feel like this is a pretty reasonable amount of money to be slightly annoying over.

## nov 18, wednesday · 76¢

on nov 17 judge Julia Kobick issued a [preliminary injunction and stay](https://internationaloffice.berkeley.edu/news/court-issues-preliminary-injunction-cpt-guidance) blocking enforcement of the guidance that caused berkeley to pause CPT in the first place! i saw that some other schools had already resumed CPT while berkeley hadn't, so the next day i emailed BIO trying to bring this to their attention, and a few hours after my email they restored CPT as well!

with a sample size of one the correlation between me emailing BIO and berkeley resuming CPT is undefined but emotionally i feel like it might be $>0.5$.

at that point i didn't think there would be much issue with my internship dates so i gave that a 90% chance of working out, and assuming there's an 85% chance of getting academic approval through CS and another 10% chance of figuring something else out if CS doesn't work, the probability of getting academic approval is $.85+.15(.10)=.865$. giving BIO a 95% chance of getting me my I-20 in time once everything else is done and including the possibility of still getting OPT, i get

$$
p=.0864+(1-.0864)(.90)(.865)(.95)\approx 76.2\%.
$$

## nov 20, friday · 69¢

i emailed the head of immigration for an updated employment verification letter for CPT and was trying to find out what i needed to do on the CS department side, but somehow the EECS page that used to have all the instructions was now 404 not found, so i emailed CS major advising and also asked on Ed.

i also received the email to schedule biometrics and lowk i thought i was pretty chill already with CPT being back, but since there were spots available the following monday anyways i booked one for 11/23 just in case.

## nov 23–24 · 47¢ to 50¢

i went to get my biometrics done on monday and CS advising got back to me saying somehow their CPT wasn't restored yet and they didn't know when it would be back?!?! i was very confused how this was possible given that the whole school had restored CPT, and at the same time i started looking into whether i could potentially do CPT through math since i was planning on declaring math as my second major anyways.

after talking to both departments on tuesday my understanding was that unlike math where the major advisor could be the academic advisor for CPT, CS had a designated instructor for CS 197, the field studies course you enroll in to get credit for your internship. the previous instructor was no longer available and they were originally going to find someone else, but since CPT got paused in august they thought they didn't need to find someone anymore and now they had to find someone again. they were hoping to have this resolved by RRR week but couldn't guarantee anything.

the issue with math was that i was missing one single prerequisite to declare which was math 53, aka multivariable calculus. i asked if it was possible to make an exception for me and the answer was no since making exceptions would lead to more exceptions, but they would accept [credit by examination](https://undergraduate.catalog.berkeley.edu/policies/credit-by-examination). according to the registrar i was supposed to submit the request at least 30 days before finals which i was already very late for. i submitted it anyways but wasn't really expecting anything out of it.

i also emailed the math 53 instructor and the head TA asking if in the case that i could somehow late enroll now, they would be willing to either give me a grade solely based on my final or let me make up all the homework i missed throughout the semester. the answer was also no.

one thing i was thinking about when estimating the fair for these two days is that the longer i wait for CS to tell me whether they can find an instructor, the less time i have to go through this whole process with math, which is also why i was trying to do both at the same time. so let $s$ be the probability CS works out and $m$ be the probability i can still use math in the case that CS doesn't work out, then

$$
P(\text{academic approval})=s+(1-s)m.
$$

on monday i would've given CS 40% and math 15% conditional on CS not working, whereas on tuesday i was a bit more optimistic about CS since they at least had an estimated timeline and a lot less optimistic about math after figuring out what i needed to do to declare. changing these to 50% and 5% respectively gives

$$
.40+.60(.15)=.49
\quad\longrightarrow\quad
.50+.50(.05)=.525.
$$

which is kind of funny since i remember feeling a lot more hopeless on tuesday.

## dec 1–2 · 53¢ to 66¢

the registrar actually approved my late request?!?! they sent me back a form that i needed to get signed by the course instructor, the major advisor and the college advisor and send back to the registrar so they could add me to the final exam, so i immediately emailed both professors teaching math 53 explaining my situation and asking for their signatures.

since the email i received from the registrar said they had “approved my petition”, that's also what i told the math major advisor when i updated her the next day and she was willing to go ahead with my declaration. CS and math are in different colleges so i had to submit a simultaneous degree petition which required signatures from the CS major advisor, math major advisor, CDSS college advisor and L&S college advisor. i got the first three and sent it to L&S, whose website said it would take 10–15 business days to process, so i decided to go to their office in person the next day to explain why i was in such a hurry.

on my way to get the signature from the CDSS college advisor i ran into the CS major advisor i'd talked to about CPT, who i figured would probably remember me since during our zoom meeting i was genuinely so emotionally down that i started crying and she probably got scared. she asked me if my issue was resolved and i told her i was still waiting for CS to restore CPT but in the meantime i was trying to declare math to see if i could do it through math instead.

she told me the EE chair was down to be the temporary instructor for EE 197 but the CS chair hadn't agreed yet, so i asked her if i should email him to nudge him a bit and she said they literally just had a meeting about it that morning and maybe if i nudged him as well he would be down to do it. so i emailed the CS chair and cc'ed the EE chair and the department's email for the chairs.

## dec 3, thursday · 78¢

since both math 53s were TuTh classes and neither professor had replied to my email, i decided to just go to their lecture halls and ask them in person. the first one was 8–9:30 so i got there at around 9:30am trying to catch the professor when the class finished, but when i got to the lecture hall there were 0 ppl there and apparently he had already finished instruction for the semester so he canceled the lecture that morning.

the other lecture was 3:30–5 so in between i went to talk to L&S advising and they were already aware of my situation and said they could probably add me to the math major next week, since somehow there's a headcount per week for declaring into L&S and they had already reached this week's headcount.

at this point i felt like it was pretty likely i could use math 197 so i started planning for the next step, which was to find a senate professor from the math department to be my sponsor, aka the person who's listed as my instructor for math 197 and will give me a passing grade at the end of the semester. i knew one of the professors from the putnam seminar i took freshman year so i was planning to go find her after getting my signature from the 3:30 professor.

i got to the lecture hall at 3:30 which was 10 mins before the class actually started and went up to the professor to ask if he would be willing to sign my petition, and he was like

> you're distracting me, talk to me after class — wait what are you requesting again? credit by exam? i probably know who you are but i'm telling you i'm not signing it for you since i'm against credit by exam, and i'm not signing it either now or after class. to save you time go talk to the other professor.

i was so confused since i had literally just tried to go talk to the other professor that morning but whatever, i went over to the math department to find the professor from putnam seminar. i was super lucky that she happened to be in her office and also had her door open since she was discussing something with someone, probably her PhD student. when i stood by her door she asked me what was up and why i was there. she was a bit hesitant at first but after i explained my situation she agreed to be my instructor! i also emailed the math enrollment manager to double check that this wouldn't be a lot of work for her which he confirmed.

i had another zoom meeting with the math major advisor to confirm that she could be my academic advisor for CPT and she was a bit uncertain how it would work for winter internships, so even though i thought i knew how it worked i promised her i would go ask BIO the next day and have them send her a confirmation email.

i was genuinely so happy that day that so many people were willing to help me. i ended up doing CPT through CS so technically i didn't need to do any of this, but i was curious how much having math as a backup was worth at the time. if CS had a 55% chance of working out and math could work in 80% of the remaining cases, then i would've increased my probability of getting academic approval from 55% to $55\%+45\%\cdot80\%=91\%$. accounting for OPT and the remaining steps for CPT, the marginal value of having math was

$$
\begin{aligned}
\Delta p_{\rm math}
&=(1-.0153)(.90)(1-.55)(.80)(.95)\\
&\approx 30.3\text{ percentage points},\\
\$11{,}600\,\Delta p_{\rm math}&\approx \$3{,}516.
\end{aligned}
$$

so i think it was pretty worth going to both math 53s that day.

## dec 4, friday · 23¢

so i went to BIO again to ask them to confirm with my math advisor that i could use spring 197 for my winter internship, and somehow we ended up having the following conversation

> “wait what are your internship dates?”  
> “jan 4–15”  
> “hmmm wait that won't work”  
> “WHATTT???? HOW????”

i had actually looked up the [berkeley academic calendar](https://www.registrar.berkeley.edu/wp-content/uploads/UCB_AcademicCalendar_2026-27_a11y.pdf) before and was very aware that my internship needed to overlap with the spring semester, which was also why i was so confident telling the math advisor it would work, since

| event | date |
|---|---|
| spring semester begins | jan 12 |
| my internship ends | jan 15 |
| instruction begins | jan 19 |

and apparently when they said overlap with spring semester they meant overlap with the **start of instruction**, and for the part that overlaps i could only work part time.

i tried to coordinate with the firm's immigration team to see if it was possible to do for example 2 weeks full time and then another 2 weeks part time, and the head of immigration said she would get back to me after checking with the recruiter. i wasn't very optimistic about this since i had actually asked the recruiter about working part time on my offer call already and she said they weren't accommodating that.

this was also when i realized that even if i managed to get both CS and math to approve my CPT it wouldn't help with the dates at all, so for whoever's wondering why i'm multiplying by the probability of the dates working out only once, it's because in the 75% of cases where i couldn't figure something out with the firm i couldn't use either major.

$$
\begin{aligned}
P(\text{CPT rescue on dec 3})&=.90(.91)(.95)=77.8\%,\\
P(\text{CPT rescue on dec 4})&=.25(.91)(.95)=21.6\%.
\end{aligned}
$$

including OPT the difference in expected pay between yesterday and today was **\$6,428** and the only reason i even went to BIO today was because i told the math advisor i would get her a confirmation email.

## dec 9, wednesday · 9.7¢

i followed up with the firm and they said they couldn't do it since whatever they signed off on had to be 100% accurate and they couldn't attest to me working part time when they couldn't actually accommodate it, which was completely understandable. so i tried asking BIO again and at the same time went back to [OPT Tracker](https://opt-tracker.com/) to see if there was still a chance my OPT could make it.

### how likely was i to get my OPT in time?

when i was scrolling through the tracker it really looked like everyone was getting approved at almost exactly 30 business days, and even if i got approved before 1/4 i still needed to wait for them to produce my EAD card and mail it to me. i submitted my application and premium processing request on 11/16 and did biometrics on 11/23, so following how the tracker counts it i'm using 11/23 as day 0.[^3]

if you count the number of business days excluding the [federal holidays](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/) i knew about as of 12/9 and assume the latest i could receive my card was 1/3, you get

| business day after biometrics | approval date | calendar days left through jan 3 |
|---:|---|---:|
| 20 | dec 22 | 12 |
| 21 | dec 23 | 11 |
| 22 | dec 24 | 10 |
| 23 | dec 28 | 6 |
| 26 | dec 31 | 3 |

i filtered for initial OPT applications where people applied for premium processing the same day they submitted their application like i did, and out of the ones approved in the 30 days before 12/9 there were 58 with usable biometrics dates. the median was 26 business days after biometrics which for me would be 12/31, leaving me 3 days to receive my card. i also found 47 cases with both approval and delivery dates and the median time it took from approval to delivery was 10 calendar days, with the fastest being 7.[^4]

what i found particularly interesting was how much the probability changes if you also account for delivery. here's the distribution of the 58 approval times

| business days | 20 | 21–23 | 24 | 25 | 26 | 27 | 28 | 29 | 30+ |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| cases | 1 | 0 | 7 | 14 | 11 | 16 | 5 | 2 | 2 |

if i only cared about getting approved before 1/4 then 33 out of the 58 cases would've worked for me, whereas if i needed even just 7 days for card production and delivery i would've had to get approved by 12/27, which was a sunday, so the last business day i could use was 12/24. somehow there's exactly one person who got approved within 22 business days and they did it in 20, which would've given me 12 days to receive my card and 42 out of the 47 delivery times would work.

assuming i had a 95% chance of eventually getting approved with the correct dates (this part is my own estimate since i can't really estimate the probability of approval from a bunch of approved cases), and assuming the time it takes to produce and deliver my card is independent of how long it took to approve my application, i get

$$
\begin{aligned}
P(\text{approved in time})&=.95\cdot\frac{33}{58}=54.1\%,\\
P(\text{delivered in time}\mid\text{approved in time})
&=\frac{1\cdot42+32\cdot0}{33\cdot47}=2.71\%,\\
P(\text{OPT works})&=.95\cdot\frac{42}{58\cdot47}\\
&=\boxed{1.46\%}.
\end{aligned}
$$

so out of the $58\times47=2726$ combinations, all 42 that worked for me came from the same person getting approved in 20 business days.

### what if i assume the approval time is normally distributed?

i was a bit concerned about basing my entire OPT probability on this one person so i also tried fitting a normal distribution. there were two people who took 108 and 133 business days respectively which i counted as missing my deadline either way, and fitting a normal to the remaining 56 approval times gives

$$
A_{\rm main}\sim\mathcal N(25.96,\,1.55^2).
$$

suppose it takes $\ell$ calendar days for me to receive my card after approval and let $k(\ell)$ be the latest business day i can get approved on. for example if it takes 10 days then i need to get approved by 12/24, aka the 22nd business day after biometrics, so rounding the approval time to the nearest business day gives

$$
P(A_{\rm main}\le22)
\approx\Phi\left(\frac{22.5-25.96}{1.55}\right)
\approx1.27\%.
$$

and averaging over the 47 delivery times and accounting for the two people i excluded when fitting the normal gives

$$
p_{\rm OPT}^{\rm normal}
\approx .95\frac{56}{58}\frac1{47}
\sum_{j=1}^{47}\Phi\left(\frac{k(\ell_j)+.5-25.96}{1.55}\right)
\approx\boxed{0.74\%}.
$$

i wouldn't take either of these numbers too seriously since for example if i were to bootstrap the 58 approval times, aka sample 58 times with replacement, the probability that i don't get the one person who got approved in 20 business days at all is

$$
\left(\frac{57}{58}\right)^{58}=36.5\%.
$$

so more than a third of the time my empirical estimate would literally be 0. on the other hand if i shift all the approval times earlier by just 2 business days i get **8.7%**, and by 3 business days i get **24.0%**, which is also why i cared so much about whether i could submit my application on friday or monday in the first place.

anyways going back to CPT, i still gave it a 10% chance that i could figure out some dates that worked for both the firm and BIO, and conditional on that a 93% chance of getting academic approval and a 90% chance of BIO processing it in time. using the empirical estimate for OPT i get

$$
p=.0146+.9854(.10)(.93)(.90)=9.7\%.
$$

i'm lowk glad i didn't actually calculate this on 12/9 since i would've had a very hard time convincing myself to keep going with a 9.7% chance. though now that i'm thinking about it, for an additional email to be worth the \$145 i claimed in the title, all it would have to do in expectation is increase my probability of going by

$$
\Delta p=\frac{\$145}{\$11{,}600}=1.25\text{ percentage points}.
$$

and i feel like if you asked me at the time whether i could get from 9.7% to 10.95% by sending one more email to BIO i would've said yes.

## dec 10, thursday · 10.2¢

i went to BIO again and asked why the internship had to overlap with instruction and had to be part time once instruction started, since i didn't think there were that many firms that would accommodate this. i also felt like berkeley should have a separate policy for winter internships given how many there are now. at this point i was basically voicing my concerns for the whole international student community at berkeley since even if they were down to change the policy i highly doubted they could do it fast enough for me to benefit from it.

the advisor said she would talk to her supervisor and i asked if it would also help if i emailed the chancellor or the director of BIO, and she said i could try contacting the director of BIO so that's what i did.

also CS CPT was finally back! the math enrollment manager hadn't gotten back to me after i submitted my math 197 enrollment request so i went ahead and submitted the CS CPT request i had originally drafted in case things ended up working out with the dates. it's kind of funny that CS restoring CPT was basically all i had been asking for since 11/23 and by the time it actually happened it moved my fair from 9.71¢ to 10.24¢, which was worth around \$62 or less than half an email.

## dec 11, friday · 10.2¢

apparently on 12/11 the president signed an [executive order closing federal offices on christmas eve](https://www.whitehouse.gov/presidential-actions/2026/12/providing-for-the-closing-of-executive-departments-and-agencies-of-the-federal-government-on-december-24-2026/) so the 22nd business day after my biometrics was now 12/28 instead of 12/24, which actually makes quite a big difference if you use the normal distribution since my OPT probability goes from 0.74% to 0.13%, whereas the empirical probability stays exactly the same since the one person i'm relying on would still get approved on 12/22.

## dec 14, monday · 35¢

the director of BIO replied to me basically saying how every college is different etc etc but i did notice that in his explanation he specified that i needed **at least one day of overlap**, so i was thinking wait, if all i need is one day of overlap why did i ask the firm if i could work another two weeks part time? can i just have my internship end on 1/19?

i double checked with BIO and they confirmed that as long as my last day of work was 1/19 and i worked at most 20 hours the week of 1/18 they could approve my CPT. this was a lot more doable since even if i worked both monday and tuesday that week i would still be within 20 hours, so i emailed the firm again asking specifically if they could adjust my end date to 1/19.

i gave the firm a 40% chance of agreeing to this which is probably the most subjective part of my fair at this point, since if you think it's 20% or 60% instead you would get a fair of 18¢ or 51¢ respectively.

## dec 15, tuesday · 77¢

the firm actually agreed to let me work through 1/19 and sent me an updated employment verification letter! i was so so surprised given their reply last week and apparently the difference in expected pay between yesterday and today was \$4,941.

i immediately submitted a new CPT request with the updated letter and emailed the CS chair asking if he could approve it asap, since BIO's [normal processing time](https://internationaloffice.berkeley.edu/students/employment/cpt) was 5 business days starting from when they received the academic advisor's approval, and if you count the 5 business days after today you get next tuesday 12/22, which also happened to be [the last day BIO was open](https://internationaloffice.berkeley.edu/node/14) before winter break. so if he approved it any later than today i could potentially have to wait until BIO reopened on 1/4 which was literally my start date.

## dec 16, wednesday · 90¢

the chair approved my CPT request and it was finally submitted to BIO! i reached out to the person who had previously emailed me to verify whether my original application was still valid and asked if she thought it would be possible to get this one processed before 1/4. i wasn't really expecting her to tell me anything since every time i asked about processing time before they were very clear that they didn't accept expedite requests and couldn't guarantee anything, but surprisingly she said

> “if no other issues come up it should be processed before 1/4”

which made me feel so much better since at this point i had counted the remaining 4 business days so many times already.

## dec 18, friday · 100¢

i started panicking again when i woke up on friday since i really really wanted to get my I-20 that day, otherwise i would have to struggle through another weekend and potentially another two days of waiting for it. at 11:26 i finally got an email notifying me that the status of my CPT request had changed to approved and at 11:29 i received my updated I-20 with CPT listed on it!

## acknowledgments

thank you so so much to my CS advisor, the CS chair, my math advisor, the professor who agreed to sponsor my math 197, the BIO advisors and the immigration and recruiting teams at the firm for all the help throughout the process! i was especially grateful for all the people in the math department who were willing to help me even though i ended up doing CPT through CS, since for quite a while i genuinely didn't know what else i could do other than wait for my OPT if i couldn't figure out a way to do it through math.

## appendix · how i estimated the fair for each day

i used the empirical OPT probabilities for all the fairs in this post and only fitted the normal distribution to see how much of a difference it would make on 12/9 and 12/11.

| date | OPT on time | CPT if OPT misses | fair |
|---|---:|---:|---:|
| nov 6 | 19.3% | 18.5% | **34.2¢** |
| nov 16 | 9.3% | 22.2% | **29.4¢** |
| nov 18 | 8.6% | 74.0% | **76.2¢** |
| nov 20 | 9.1% | 66.3% | **69.3¢** |
| nov 23 | 8.8% | 41.9% | **47.0¢** |
| nov 24 | 9.1% | 44.9% | **49.9¢** |
| dec 1 | 2.8% | 51.3% | **52.7¢** |
| dec 2 | 4.2% | 64.3% | **65.8¢** |
| dec 3 | 1.5% | 77.8% | **78.1¢** |
| dec 4 | 1.4% | 21.6% | **22.7¢** |
| dec 9 | 1.5% | 8.4% | **9.7¢** |
| dec 10 | 1.5% | 8.9% | **10.2¢** |
| dec 11 | 1.5% | 8.9% | **10.2¢** |
| dec 14 | 1.5% | 33.6% | **34.5¢** |
| dec 15 | 1.5% | 76.8% | **77.1¢** |
| dec 16 | 1.5% | 90.0% | **90.1¢** |
| dec 18 | irrelevant | 100.0% | **100.0¢** |

### CPT

for whoever's interested in how much of this is still based on vibe, here's the full list of probabilities i assigned to each of the things i needed to happen for CPT to work out. conditional on OPT not working out, let $r$ be the probability course credit CPT is available in time, $d$ the probability of figuring out the dates with the firm and getting the corresponding letter, $s$ and $m$ the probabilities for CS and math i mentioned on 11/23, and $b$ the probability BIO gets me a correct I-20 in time. then

$$
\boxed{p=o+(1-o)\,r\,d\,\big[s+(1-s)m\big]\,b}
$$

i'm conditioning each probability on the previous requirements being satisfied, and for math i'm additionally conditioning on CS not working out, so i don't need to assume all these events are independent. for example on 12/15 when i finally got the letter i only had a few days left to get the academic advisor's approval so i gave math a much lower probability of working out by then than i did on 12/3.

all the numbers below are percentages. i gave CPT some chance of coming back even before 11/18 since there was already a [lawsuit](https://internationaloffice.berkeley.edu/news/filing-lawsuit-challenging-ice-policy-changes-curricular-practical-training-cpt) going on, and i'm keeping $d$ at 90% up until 12/4 since i was estimating this based on my understanding of the overlap requirement at the time. if you knew what they meant by overlap from the very beginning you probably would've had a much lower fair than me.

| date | open $r$ | dates $d$ | CS $s$ | math if needed $m$ | BIO $b$ |
|---|---:|---:|---:|---:|---:|
| nov 6 | 25 | 90 | 85 | 10 | 95 |
| nov 16 | 30 | 90 | 85 | 10 | 95 |
| nov 18 | 100 | 90 | 85 | 10 | 95 |
| nov 20 | 100 | 90 | 75 | 10 | 95 |
| nov 23 | 100 | 90 | 40 | 15 | 95 |
| nov 24 | 100 | 90 | 50 | 5 | 95 |
| dec 1 | 100 | 90 | 50 | 20 | 95 |
| dec 2 | 100 | 90 | 55 | 45 | 95 |
| dec 3 | 100 | 90 | 55 | 80 | 95 |
| dec 4 | 100 | 25 | 55 | 80 | 95 |
| dec 9 | 100 | 10 | 65 | 80 | 90 |
| dec 10 | 100 | 10 | 95 | 80 | 90 |
| dec 11 | 100 | 10 | 95 | 80 | 90 |
| dec 14 | 100 | 40 | 95 | 75 | 85 |
| dec 15 | 100 | 100 | 90 | 60 | 80 |
| dec 16 | 100 | 100 | 100 | — | 90 |
| dec 18 | 100 | 100 | 100 | — | 100 |

### OPT

for each day i took the cases with approval dates in the previous 30 calendar days, and for the time from approval to delivery i used all the cases in my sample with delivery dates before that day. i stopped updating the sample after 12/8 so the later numbers all use the same observations as the calculation on 12/9.

on 11/6 i assumed i could submit my application on 11/13 and on 11/16 and 11/18 i used my actual submission date of 11/16. since i had no idea when i could get my biometrics done yet i used the total number of business days it took each person from submission to approval, so if someone waited a long time for biometrics and got approved very soon afterwards those two durations would still be paired together. starting from 11/20 when i booked my appointment for 11/23 i could just use the time from biometrics to approval.

i counted federal business days starting the day after submission or biometrics through the approval date, mapped that number of business days onto my own calendar and then added the time for production and delivery in calendar days. this is an approximation since e.g. if someone got approved on a weekend they would effectively get counted as being approved on friday, and i'm also ignoring the possibility of mail being slower around christmas.

i was a bit concerned that looking at the tracker after everything happened would give me data i couldn't have seen at the time, since people could've added their cases afterwards. i happened to have a copy of the data from 12/1 so i tried calculating my 12/1 OPT probability again using that copy and got 2.83% compared to 2.82% using the more recent one, with 36 vs. 41 delivery times respectively.

also given that by day $e$ i still haven't gotten approved i should condition on that as well. using $q=.95$ for the probability of eventually getting approved with usable dates, $F$ for the CDF of the time it takes conditional on getting such an approval, and $k(\ell)$ as defined on 12/9, assuming the remaining 5% stay pending past my deadline i get

$$
o_t=\frac{q}{1-qF(e)}
\cdot\frac1n\sum_{j=1}^n
\max\big\{F(k(\ell_j))-F(e),0\big\}.
$$

which on 12/9 didn't end up making any difference since only 11 business days had passed since my biometrics and the fastest approval in my sample took 20, so $F(11)=0$.

[^1]: [USCIS on practical training](https://www.uscis.gov/policy-manual/volume-2-part-f-chapter-5) and [berkeley's CPT policy](https://internationaloffice.berkeley.edu/students/employment/cpt). the jan 19 arrangement was what BIO confirmed for my specific situation. the conversations are reconstructed from memory and emails.

[^2]: using unrounded probabilities, the change is $$\$11{,}600 \times (.14033-.09252) \times (1-.22187) \approx \$432$$. that's the value of a hypothetical earlier filing under fixed assumptions. i have no idea whether asking for the form ten minutes earlier would actually have gotten me one.

[^3]: [8 CFR 106.4](https://www.govinfo.gov/content/pkg/CFR-2025-title8-vol1/pdf/CFR-2025-title8-vol1-sec106-4.pdf) covers the 30-business-day premium window for employment authorization and [USCIS discusses card production and delivery separately](https://www.uscis.gov/sites/default/files/document/questions-and-answers/NAFSAAnnualConference2024.pdf). the time origin here follows the tracker for comparison. i'm not trying to calculate a legal deadline.

[^4]: data note added dec 20. i reconstructed this using [OPT Tracker](https://opt-tracker.com/), filtered to *Initial OPT* and *PP Only*. of 246 entries with approval dates oct 1–dec 8, 103 had same-day filing and premium requests with usable biometrics and positive approval lags. for delivery i used all 47 positive approval-to-delivery intervals with delivery reported by dec 8, including premium upgrades. the tracker doesn't isolate pre-completion OPT. entries are self-reported, can be added later, and may be incomplete or duplicated. sampling by approval date leaves out pending cases. early deliveries also have more time to be reported. the calculations are a retrospective scenario for this post, with no claim that these are calibrated odds for an individual applicant.
