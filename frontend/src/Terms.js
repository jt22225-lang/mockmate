import React from "react";

const font = "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif";

const termsHTML = `<style>
  [data-custom-class='body'], [data-custom-class='body'] * { background: transparent !important; }
  [data-custom-class='title'], [data-custom-class='title'] * { font-family: Arial !important; font-size: 26px !important; color: #1a1a2e !important; }
  [data-custom-class='subtitle'], [data-custom-class='subtitle'] * { font-family: Arial !important; color: #595959 !important; font-size: 14px !important; }
  [data-custom-class='heading_1'], [data-custom-class='heading_1'] * { font-family: Arial !important; font-size: 19px !important; color: #1a1a2e !important; }
  [data-custom-class='heading_2'], [data-custom-class='heading_2'] * { font-family: Arial !important; font-size: 17px !important; color: #1a1a2e !important; }
  [data-custom-class='body_text'], [data-custom-class='body_text'] * { color: #595959 !important; font-size: 14px !important; font-family: Arial !important; }
  [data-custom-class='link'], [data-custom-class='link'] * { color: #1a1a2e !important; font-size: 14px !important; font-family: Arial !important; word-break: break-word !important; }
  h1, h2, h3 { color: #1a1a2e; }
  ul { list-style-type: square; }
  ul > li > ul { list-style-type: circle; }
  a { color: #1a1a2e; }
</style>
<div data-custom-class="body">
<div data-custom-class="title"><h1>TERMS OF USE</h1></div>
<div data-custom-class="subtitle"><strong>Last updated March 2025</strong></div>
<br>
<div data-custom-class="heading_1"><h2>AGREEMENT TO OUR LEGAL TERMS</h2></div>
<div data-custom-class="body_text">We are MockMate ('Company', 'we', 'us', or 'our'), a company registered in Wales. We operate the website <a href="https://mockmate.co.uk" target="_blank">https://mockmate.co.uk</a> (the 'Site'), as well as any other related products and services that refer or link to these legal terms (the 'Legal Terms') (collectively, the 'Services').</div>
<br>
<div data-custom-class="body_text">MockMate is an AI-powered mock exam generator designed to help students revise more effectively. Users can paste text or upload a PDF document containing their study material, and MockMate will automatically generate multiple-choice quiz questions based on that content. Users can select the difficulty level of questions (Easy, Medium, or Hard) and choose how many questions to generate (between 5 and 20). Once generated, users answer the questions interactively and receive an instant score with a full review of correct and incorrect answers at the end. MockMate operates by sending user-submitted text or document content to an AI language model via a secure backend server. The AI analyses the content and returns a set of quiz questions. No user study material is stored permanently - content is processed in real time and discarded after the quiz is generated. MockMate is intended for educational purposes and is designed primarily for students preparing for exams, tests, and assessments.</div>
<br>
<div data-custom-class="body_text">You can contact us by email at <a href="mailto:hello@mockmate.co.uk">hello@mockmate.co.uk</a> or by mail to Wales.</div>
<br>
<div data-custom-class="body_text">These Legal Terms constitute a legally binding agreement made between you, whether personally or on behalf of an entity ('you'), and MockMate, concerning your access to and use of the Services. You agree that by accessing the Services, you have read, understood, and agreed to be bound by all of these Legal Terms. IF YOU DO NOT AGREE WITH ALL OF THESE LEGAL TERMS, THEN YOU ARE EXPRESSLY PROHIBITED FROM USING THE SERVICES AND YOU MUST DISCONTINUE USE IMMEDIATELY.</div>
<br>
<div data-custom-class="body_text">We reserve the right, in our sole discretion, to make changes or modifications to these Legal Terms from time to time. We will alert you about any changes by updating the 'Last updated' date of these Legal Terms. It is your responsibility to periodically review these Legal Terms to stay informed of updates.</div>
<br>
<div data-custom-class="body_text">The Services are intended for users who are at least 13 years of age. All users who are minors in the jurisdiction in which they reside (generally under the age of 18) must have the permission of, and be directly supervised by, their parent or guardian to use the Services.</div>
<br>
<div data-custom-class="body_text">We recommend that you print a copy of these Legal Terms for your records.</div>
<br>

<div data-custom-class="heading_1"><h2>TABLE OF CONTENTS</h2></div>
<div data-custom-class="body_text">1. OUR SERVICES<br>2. INTELLECTUAL PROPERTY RIGHTS<br>3. USER REPRESENTATIONS<br>4. USER REGISTRATION<br>5. PURCHASES AND PAYMENT<br>6. SUBSCRIPTIONS<br>7. PROHIBITED ACTIVITIES<br>8. USER GENERATED CONTRIBUTIONS<br>9. CONTRIBUTION LICENCE<br>10. SERVICES MANAGEMENT<br>11. PRIVACY POLICY<br>12. COPYRIGHT INFRINGEMENTS<br>13. TERM AND TERMINATION<br>14. MODIFICATIONS AND INTERRUPTIONS<br>15. GOVERNING LAW<br>16. DISPUTE RESOLUTION<br>17. CORRECTIONS<br>18. DISCLAIMER<br>19. LIMITATIONS OF LIABILITY<br>20. INDEMNIFICATION<br>21. USER DATA<br>22. ELECTRONIC COMMUNICATIONS, TRANSACTIONS, AND SIGNATURES<br>23. MISCELLANEOUS<br>24. CONTACT US</div>
<br>

<div data-custom-class="heading_1"><h2>1. OUR SERVICES</h2></div>
<div data-custom-class="body_text">The information provided when using the Services is not intended for distribution to or use by any person or entity in any jurisdiction or country where such distribution or use would be contrary to law or regulation or which would subject us to any registration requirement within such jurisdiction or country. Accordingly, those persons who choose to access the Services from other locations do so on their own initiative and are solely responsible for compliance with local laws, if and to the extent local laws are applicable.</div>
<br>

<div data-custom-class="heading_1"><h2>2. INTELLECTUAL PROPERTY RIGHTS</h2></div>
<div data-custom-class="heading_2"><h3>Our intellectual property</h3></div>
<div data-custom-class="body_text">We are the owner or the licensee of all intellectual property rights in our Services, including all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics in the Services (collectively, the 'Content'), as well as the trademarks, service marks, and logos contained therein (the 'Marks').</div>
<br>
<div data-custom-class="body_text">Our Content and Marks are protected by copyright and trademark laws (and various other intellectual property rights and unfair competition laws) and treaties around the world.</div>
<br>
<div data-custom-class="body_text">The Content and Marks are provided in or through the Services 'AS IS' for your personal, non-commercial use or internal business purpose only.</div>

<div data-custom-class="heading_2"><h3>Your use of our Services</h3></div>
<div data-custom-class="body_text">Subject to your compliance with these Legal Terms, including the 'PROHIBITED ACTIVITIES' section below, we grant you a non-exclusive, non-transferable, revocable licence to access the Services and download or print a copy of any portion of the Content to which you have properly gained access, solely for your personal, non-commercial use or internal business purpose.</div>
<br>
<div data-custom-class="body_text">Except as set out in this section or elsewhere in our Legal Terms, no part of the Services and no Content or Marks may be copied, reproduced, aggregated, republished, uploaded, posted, publicly displayed, encoded, translated, transmitted, distributed, sold, licensed, or otherwise exploited for any commercial purpose whatsoever, without our express prior written permission.</div>
<br>
<div data-custom-class="body_text">If you wish to make any use of the Services, Content, or Marks other than as set out in this section or elsewhere in our Legal Terms, please address your request to: <a href="mailto:hello@mockmate.co.uk">hello@mockmate.co.uk</a>.</div>
<br>
<div data-custom-class="body_text">We reserve all rights not expressly granted to you in and to the Services, Content, and Marks. Any breach of these Intellectual Property Rights will constitute a material breach of our Legal Terms and your right to use our Services will terminate immediately.</div>

<div data-custom-class="heading_2"><h3>Your submissions and contributions</h3></div>
<div data-custom-class="body_text"><strong>Submissions:</strong> By directly sending us any question, comment, suggestion, idea, feedback, or other information about the Services ('Submissions'), you agree to assign to us all intellectual property rights in such Submission.</div>
<br>
<div data-custom-class="body_text"><strong>Contributions:</strong> The Services may invite you to chat, contribute to, or participate in blogs, message boards, online forums, and other functionality, and may provide you with the opportunity to create, submit, post, display, transmit, publish, distribute, or broadcast content and materials to us or on the Services ('Contributions').</div>
<br>
<div data-custom-class="body_text"><strong>When you post Contributions, you grant us a licence:</strong> By posting any Contributions, you grant us an unrestricted, unlimited, irrevocable, perpetual, non-exclusive, transferable, royalty-free, fully-paid, worldwide right, and licence to use, copy, reproduce, distribute, sell, resell, publish, broadcast, retitle, store, publicly perform, publicly display, reformat, translate, excerpt (in whole or in part), and exploit your Contributions for any purpose, commercial, advertising, or otherwise.</div>
<br>
<div data-custom-class="body_text"><strong>You are responsible for what you post or upload.</strong> You are solely responsible for your Submissions and/or Contributions and you expressly agree to reimburse us for any and all losses that we may suffer because of your breach of this section, any third party's intellectual property rights, or applicable law.</div>
<br>

<div data-custom-class="heading_1"><h2>3. USER REPRESENTATIONS</h2></div>
<div data-custom-class="body_text">By using the Services, you represent and warrant that: (1) all registration information you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such information; (3) you have the legal capacity and you agree to comply with these Legal Terms; (4) you are not under the age of 13; (5) you are not a minor in the jurisdiction in which you reside, or if a minor, you have received parental permission to use the Services; (6) you will not access the Services through automated or non-human means; (7) you will not use the Services for any illegal or unauthorised purpose; and (8) your use of the Services will not violate any applicable law or regulation.</div>
<br>

<div data-custom-class="heading_1"><h2>4. USER REGISTRATION</h2></div>
<div data-custom-class="body_text">You may be required to register to use the Services. You agree to keep your password confidential and will be responsible for all use of your account and password. We reserve the right to remove, reclaim, or change a username you select if we determine, in our sole discretion, that such username is inappropriate, obscene, or otherwise objectionable.</div>
<br>

<div data-custom-class="heading_1"><h2>5. PURCHASES AND PAYMENT</h2></div>
<div data-custom-class="body_text">MockMate is currently free. If paid plans are introduced, these terms will be updated.</div>
<br>

<div data-custom-class="heading_1"><h2>6. SUBSCRIPTIONS</h2></div>
<div data-custom-class="body_text">MockMate is currently free. If paid plans are introduced, these terms will be updated.</div>
<br>

<div data-custom-class="heading_1"><h2>7. PROHIBITED ACTIVITIES</h2></div>
<div data-custom-class="body_text">You may not access or use the Services for any purpose other than that for which we make the Services available. As a user of the Services, you agree not to:</div>
<ul>
<li data-custom-class="body_text">Systematically retrieve data or other content from the Services to create or compile a collection, compilation, database, or directory without written permission from us.</li>
<li data-custom-class="body_text">Trick, defraud, or mislead us and other users, especially in any attempt to learn sensitive account information such as user passwords.</li>
<li data-custom-class="body_text">Circumvent, disable, or otherwise interfere with security-related features of the Services.</li>
<li data-custom-class="body_text">Disparage, tarnish, or otherwise harm, in our opinion, us and/or the Services.</li>
<li data-custom-class="body_text">Use any information obtained from the Services in order to harass, abuse, or harm another person.</li>
<li data-custom-class="body_text">Make improper use of our support services or submit false reports of abuse or misconduct.</li>
<li data-custom-class="body_text">Use the Services in a manner inconsistent with any applicable laws or regulations.</li>
<li data-custom-class="body_text">Engage in unauthorised framing of or linking to the Services.</li>
<li data-custom-class="body_text">Upload or transmit viruses, Trojan horses, or other material that interferes with any party's uninterrupted use and enjoyment of the Services.</li>
<li data-custom-class="body_text">Engage in any automated use of the system, such as using scripts to send comments or messages, or using data mining, robots, or similar data gathering tools.</li>
<li data-custom-class="body_text">Delete the copyright or other proprietary rights notice from any Content.</li>
<li data-custom-class="body_text">Attempt to impersonate another user or person or use the username of another user.</li>
<li data-custom-class="body_text">Interfere with, disrupt, or create an undue burden on the Services or the networks or services connected to the Services.</li>
<li data-custom-class="body_text">Harass, annoy, intimidate, or threaten any of our employees or agents.</li>
<li data-custom-class="body_text">Attempt to bypass any measures of the Services designed to prevent or restrict access to the Services.</li>
<li data-custom-class="body_text">Copy or adapt the Services' software, including but not limited to Flash, PHP, HTML, JavaScript, or other code.</li>
<li data-custom-class="body_text">Except as permitted by applicable law, decipher, decompile, disassemble, or reverse engineer any of the software comprising or in any way making up a part of the Services.</li>
<li data-custom-class="body_text">Use the Services as part of any effort to compete with us or otherwise use the Services and/or the Content for any revenue-generating endeavour or commercial enterprise.</li>
<li data-custom-class="body_text">Use the Services to advertise or offer to sell goods and services.</li>
<li data-custom-class="body_text">Sell or otherwise transfer your profile.</li>
<li data-custom-class="body_text">Use the platform to submit content that infringes copyright or intellectual property rights.</li>
</ul>
<br>

<div data-custom-class="heading_1"><h2>8. USER GENERATED CONTRIBUTIONS</h2></div>
<div data-custom-class="body_text">The Services may invite you to chat, contribute to, or participate in blogs, message boards, online forums, and other functionality. Any Contributions you transmit may be treated as non-confidential and non-proprietary. Any use of the Services in violation of these Legal Terms may result in termination or suspension of your rights to use the Services.</div>
<br>

<div data-custom-class="heading_1"><h2>9. CONTRIBUTION LICENCE</h2></div>
<div data-custom-class="body_text">By posting your Contributions to any part of the Services, you automatically grant, and you represent and warrant that you have the right to grant, to us an unrestricted, unlimited, irrevocable, perpetual, non-exclusive, transferable, royalty-free, fully-paid, worldwide right, and licence to host, use, copy, reproduce, disclose, sell, resell, publish, broadcast, retitle, archive, store, cache, publicly perform, publicly display, reformat, translate, transmit, excerpt, and distribute such Contributions for any purpose, commercial, advertising, or otherwise.</div>
<br>
<div data-custom-class="body_text">You retain full ownership of all of your Contributions and any intellectual property rights or other proprietary rights associated with your Contributions. We are not liable for any statements or representations in your Contributions. You are solely responsible for your Contributions to the Services.</div>
<br>

<div data-custom-class="heading_1"><h2>10. SERVICES MANAGEMENT</h2></div>
<div data-custom-class="body_text">We reserve the right, but not the obligation, to: (1) monitor the Services for violations of these Legal Terms; (2) take appropriate legal action against anyone who violates the law or these Legal Terms; (3) in our sole discretion and without limitation, refuse, restrict access to, limit the availability of, or disable any of your Contributions; (4) remove from the Services or otherwise disable all files and content that are excessive in size or are in any way burdensome to our systems; and (5) otherwise manage the Services in a manner designed to protect our rights and property.</div>
<br>

<div data-custom-class="heading_1"><h2>11. PRIVACY POLICY</h2></div>
<div data-custom-class="body_text">We care about data privacy and security. By using the Services, you agree to be bound by our Privacy Policy posted on the Services, which is incorporated into these Legal Terms. Please be advised the Services are hosted in the United States and Netherlands.</div>
<br>

<div data-custom-class="heading_1"><h2>12. COPYRIGHT INFRINGEMENTS</h2></div>
<div data-custom-class="body_text">We respect the intellectual property rights of others. If you believe that any material available on or through the Services infringes upon any copyright you own or control, please immediately notify us using the contact information provided below.</div>
<br>

<div data-custom-class="heading_1"><h2>13. TERM AND TERMINATION</h2></div>
<div data-custom-class="body_text">These Legal Terms shall remain in full force and effect while you use the Services. WITHOUT LIMITING ANY OTHER PROVISION OF THESE LEGAL TERMS, WE RESERVE THE RIGHT TO, IN OUR SOLE DISCRETION AND WITHOUT NOTICE OR LIABILITY, DENY ACCESS TO AND USE OF THE SERVICES (INCLUDING BLOCKING CERTAIN IP ADDRESSES), TO ANY PERSON FOR ANY REASON OR FOR NO REASON, INCLUDING WITHOUT LIMITATION FOR BREACH OF ANY REPRESENTATION, WARRANTY, OR COVENANT CONTAINED IN THESE LEGAL TERMS OR OF ANY APPLICABLE LAW OR REGULATION. WE MAY TERMINATE YOUR USE OR PARTICIPATION IN THE SERVICES OR DELETE YOUR ACCOUNT AND ANY CONTENT OR INFORMATION THAT YOU POSTED AT ANY TIME, WITHOUT WARNING, IN OUR SOLE DISCRETION.</div>
<br>
<div data-custom-class="body_text">If we terminate or suspend your account for any reason, you are prohibited from registering and creating a new account under your name, a fake or borrowed name, or the name of any third party.</div>
<br>

<div data-custom-class="heading_1"><h2>14. MODIFICATIONS AND INTERRUPTIONS</h2></div>
<div data-custom-class="body_text">We reserve the right to change, modify, or remove the contents of the Services at any time or for any reason at our sole discretion without notice. We cannot guarantee the Services will be available at all times. We will not be liable to you or any third party for any modification, suspension, or discontinuance of the Services.</div>
<br>

<div data-custom-class="heading_1"><h2>15. GOVERNING LAW</h2></div>
<div data-custom-class="body_text">These Legal Terms are governed by and interpreted following the laws of England and Wales. MockMate and yourself both agree to submit to the non-exclusive jurisdiction of the courts of Cardiff, which means that you may make a claim to defend your consumer protection rights in regards to these Legal Terms in Wales, or in the EU country in which you reside.</div>
<br>

<div data-custom-class="heading_1"><h2>16. DISPUTE RESOLUTION</h2></div>
<div data-custom-class="heading_2"><h3>Informal Negotiations</h3></div>
<div data-custom-class="body_text">To expedite resolution and control the cost of any dispute, controversy, or claim related to these Legal Terms, the Parties agree to first attempt to negotiate any Dispute informally for at least thirty (30) days before initiating arbitration. Such informal negotiations commence upon written notice from one Party to the other Party.</div>

<div data-custom-class="heading_2"><h3>Binding Arbitration</h3></div>
<div data-custom-class="body_text">Any dispute arising from the relationships between the Parties to these Legal Terms shall be determined by one arbitrator who will be chosen in accordance with the Arbitration and Internal Rules of the European Court of Arbitration. The seat of arbitration shall be Cardiff, Wales. The language of the proceedings shall be English. Applicable rules of substantive law shall be the law of Wales.</div>

<div data-custom-class="heading_2"><h3>Restrictions</h3></div>
<div data-custom-class="body_text">The Parties agree that any arbitration shall be limited to the Dispute between the Parties individually. To the full extent permitted by law, no arbitration shall be joined with any other proceeding and there is no right or authority for any Dispute to be arbitrated on a class-action basis.</div>

<div data-custom-class="heading_2"><h3>Exceptions to Informal Negotiations and Arbitration</h3></div>
<div data-custom-class="body_text">The Parties agree that the following Disputes are not subject to the above provisions: (a) any Disputes seeking to enforce or protect intellectual property rights; (b) any Dispute related to allegations of theft, piracy, invasion of privacy, or unauthorised use; and (c) any claim for injunctive relief.</div>
<br>

<div data-custom-class="heading_1"><h2>17. CORRECTIONS</h2></div>
<div data-custom-class="body_text">There may be information on the Services that contains typographical errors, inaccuracies, or omissions. We reserve the right to correct any errors, inaccuracies, or omissions and to change or update the information on the Services at any time, without prior notice.</div>
<br>

<div data-custom-class="heading_1"><h2>18. DISCLAIMER</h2></div>
<div data-custom-class="body_text">THE SERVICES ARE PROVIDED ON AN AS-IS AND AS-AVAILABLE BASIS. YOU AGREE THAT YOUR USE OF THE SERVICES WILL BE AT YOUR SOLE RISK. TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, IN CONNECTION WITH THE SERVICES AND YOUR USE THEREOF, INCLUDING, WITHOUT LIMITATION, THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.</div>
<br>

<div data-custom-class="heading_1"><h2>19. LIMITATIONS OF LIABILITY</h2></div>
<div data-custom-class="body_text">IN NO EVENT WILL WE OR OUR DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE TO YOU OR ANY THIRD PARTY FOR ANY DIRECT, INDIRECT, CONSEQUENTIAL, EXEMPLARY, INCIDENTAL, SPECIAL, OR PUNITIVE DAMAGES, INCLUDING LOST PROFIT, LOST REVENUE, LOSS OF DATA, OR OTHER DAMAGES ARISING FROM YOUR USE OF THE SERVICES, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. NOTWITHSTANDING ANYTHING TO THE CONTRARY CONTAINED HEREIN, OUR LIABILITY TO YOU FOR ANY CAUSE WHATSOEVER WILL AT ALL TIMES BE LIMITED TO THE AMOUNT PAID, IF ANY, BY YOU TO US DURING THE SIX (6) MONTH PERIOD PRIOR TO ANY CAUSE OF ACTION ARISING.</div>
<br>

<div data-custom-class="heading_1"><h2>20. INDEMNIFICATION</h2></div>
<div data-custom-class="body_text">You agree to defend, indemnify, and hold us harmless, including our subsidiaries, affiliates, and all of our respective officers, agents, partners, and employees, from and against any loss, damage, liability, claim, or demand, including reasonable attorneys' fees and expenses, made by any third party due to or arising out of: (1) your Contributions; (2) use of the Services; (3) breach of these Legal Terms; (4) any breach of your representations and warranties set forth in these Legal Terms; (5) your violation of the rights of a third party, including but not limited to intellectual property rights; or (6) any overt harmful act toward any other user of the Services.</div>
<br>

<div data-custom-class="heading_1"><h2>21. USER DATA</h2></div>
<div data-custom-class="body_text">We will maintain certain data that you transmit to the Services for the purpose of managing the performance of the Services, as well as data relating to your use of the Services. You are solely responsible for all data that you transmit or that relates to any activity you have undertaken using the Services. You agree that we shall have no liability to you for any loss or corruption of any such data.</div>
<br>

<div data-custom-class="heading_1"><h2>22. ELECTRONIC COMMUNICATIONS, TRANSACTIONS, AND SIGNATURES</h2></div>
<div data-custom-class="body_text">Visiting the Services, sending us emails, and completing online forms constitute electronic communications. You consent to receive electronic communications, and you agree that all agreements, notices, disclosures, and other communications we provide to you electronically satisfy any legal requirement that such communication be in writing. YOU HEREBY AGREE TO THE USE OF ELECTRONIC SIGNATURES, CONTRACTS, ORDERS, AND OTHER RECORDS, AND TO ELECTRONIC DELIVERY OF NOTICES, POLICIES, AND RECORDS OF TRANSACTIONS INITIATED OR COMPLETED BY US OR VIA THE SERVICES.</div>
<br>

<div data-custom-class="heading_1"><h2>23. MISCELLANEOUS</h2></div>
<div data-custom-class="body_text">These Legal Terms and any policies or operating rules posted by us on the Services constitute the entire agreement and understanding between you and us. Our failure to exercise or enforce any right or provision of these Legal Terms shall not operate as a waiver of such right or provision. If any provision or part of a provision of these Legal Terms is determined to be unlawful, void, or unenforceable, that provision is deemed severable from these Legal Terms and does not affect the validity and enforceability of any remaining provisions.</div>
<br>

<div data-custom-class="heading_1"><h2>24. CONTACT US</h2></div>
<div data-custom-class="body_text">In order to resolve a complaint regarding the Services or to receive further information regarding use of the Services, please contact us at:</div>
<br>
<div data-custom-class="body_text"><strong>MockMate</strong><br>Wales<br><a href="mailto:hello@mockmate.co.uk">hello@mockmate.co.uk</a></div>
<br>
<div data-custom-class="body_text"><span data-custom-class="body_text">These Terms and Conditions were created using Termly's </span><a href="https://termly.io/products/terms-and-conditions-generator/" target="_blank" rel="noopener noreferrer">Terms and Conditions Generator</a></div>
</div>`;

export default function Terms() {
  const handleBack = (e) => {
    e.preventDefault();
    window.location.hash = "";
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f7f6f2", fontFamily: font }}>
      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "40px 24px 60px" }}>
        <div style={{ borderBottom: "2px solid #1a1a2e", paddingBottom: "16px", marginBottom: "36px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontSize: "22px", fontWeight: "700", color: "#1a1a2e", letterSpacing: "-0.5px" }}>MockMate</div>
            <div style={{ fontSize: "12px", color: "#888", letterSpacing: "2px", textTransform: "uppercase", marginTop: "2px" }}>Mock Exam Generator</div>
          </div>
          <a href="#" onClick={handleBack} style={{ fontSize: "13px", color: "#888", textDecoration: "none" }}>Back to app</a>
        </div>
        <div dangerouslySetInnerHTML={{ __html: termsHTML }} />
        <div style={{ borderTop: "1px solid #e0deda", marginTop: "40px", paddingTop: "18px", paddingBottom: "10px", display: "flex", justifyContent: "center", gap: "28px" }}>
          <a href="#terms" style={{ fontSize: "11px", color: "#aaa", textDecoration: "none", letterSpacing: "1.5px", textTransform: "uppercase", fontFamily: font }}>Terms of Use</a>
          <a href="#privacy" style={{ fontSize: "11px", color: "#aaa", textDecoration: "none", letterSpacing: "1.5px", textTransform: "uppercase", fontFamily: font }}>Privacy Policy</a>
        </div>
      </div>
    </div>
  );
}
