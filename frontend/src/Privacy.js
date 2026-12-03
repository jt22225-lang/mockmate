import React from "react";

const font = "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif";
const body = { color: "#595959", fontSize: "14px", lineHeight: 1.8, marginBottom: "16px" };
const h2s = { fontSize: "16px", fontWeight: "700", color: "#1a1a2e", marginTop: "32px", marginBottom: "10px" };

export default function Privacy() {
  const handleBack = (e) => {
    e.preventDefault();
    window.location.hash = "";
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f7f6f2", fontFamily: font }}>
      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "40px 24px 60px" }}>

        {/* Header */}
        <div style={{ borderBottom: "2px solid #1a1a2e", paddingBottom: "16px", marginBottom: "36px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontSize: "22px", fontWeight: "700", color: "#1a1a2e", letterSpacing: "-0.5px" }}>MockMate</div>
            <div style={{ fontSize: "12px", color: "#888", letterSpacing: "2px", textTransform: "uppercase", marginTop: "2px" }}>Mock Exam Generator</div>
          </div>
          <a href="#" onClick={handleBack} style={{ fontSize: "13px", color: "#888", textDecoration: "none" }}>&#8592; Back to app</a>
        </div>

        {/* Title */}
        <h1 style={{ fontSize: "26px", fontWeight: "700", color: "#1a1a2e", marginBottom: "4px" }}>Privacy Policy</h1>
        <p style={{ ...body, color: "#999", fontSize: "13px", marginBottom: "32px" }}>Last updated: March 2026</p>

        {/* 1. Introduction */}
        <h2 style={h2s}>1. Introduction</h2>
        <p style={body}>Welcome to MockMate! We help students and teachers quickly create personalised multiple-choice mock exams and quizzes from their own notes or PDF study materials.</p>
        <p style={body}>We are a small UK-based service run by a solo developer. We take your privacy seriously and designed this tool with data protection in mind, especially for educational use.</p>
        <p style={body}>This Privacy Policy explains what information we collect, how we use it, and your rights under UK data protection law (UK GDPR and the Data Protection Act 2018). We use clear language so students and teachers can easily understand it.</p>

        {/* 2. Information We Collect */}
        <h2 style={h2s}>2. Information We Collect</h2>
        <p style={body}>We only collect what is necessary to generate your quizzes.</p>
        <ul style={{ ...body, paddingLeft: "24px", marginBottom: "16px" }}>
          <li style={{ marginBottom: "8px" }}><strong>Content you provide:</strong> Text or notes you paste, or PDF files you upload. PDFs are sent to the AI as the uploaded file, which it reads directly. We do not extract the text on our servers.</li>
          <li style={{ marginBottom: "8px" }}><strong>Quiz preferences:</strong> Difficulty level (easy/medium/hard) and number of questions.</li>
          <li style={{ marginBottom: "8px" }}><strong>Account information:</strong> When you sign up with Supabase Auth (email and password, or Google login), we receive your email address and basic profile details (e.g. name from Google login). If you choose "Save to Dashboard", we store that quiz and its score. We also store your daily streak and total quiz count. Any quiz you share is kept so anyone with the link can open it.</li>
          <li style={{ marginBottom: "8px" }}><strong>Technical information:</strong> IP address, browser type, device details, and basic usage data (anonymised where possible).</li>
        </ul>
        <p style={body}>Your uploaded notes or PDFs may occasionally contain personal details (e.g. a student's name). We treat this content carefully and only use it to create the quiz you requested.</p>

        {/* 3. How We Use Your Information */}
        <h2 style={h2s}>3. How We Use Your Information</h2>
        <p style={body}>We use your data to:</p>
        <ul style={{ ...body, paddingLeft: "24px", marginBottom: "16px" }}>
          <li style={{ marginBottom: "8px" }}>Generate your mock exam or quiz by sending the extracted text to our AI provider.</li>
          <li style={{ marginBottom: "8px" }}>Improve MockMate (e.g. fixing bugs or making the tool better).</li>
          <li style={{ marginBottom: "8px" }}>Understand general usage patterns through minimal, privacy-friendly analytics (we currently do not use Google Analytics or similar tracking tools).</li>
          <li style={{ marginBottom: "8px" }}>Comply with legal obligations.</li>
        </ul>
        <p style={body}>Our main legal bases are <strong>performance of a contract</strong> (to deliver the quiz you ask for) and <strong>legitimate interests</strong> (running and improving the service).</p>
        <p style={body}>We do not use your data for advertising, profiling, or selling to third parties.</p>

        {/* 4. How We Share Your Information */}
        <h2 style={h2s}>4. How We Share Your Information</h2>
        <p style={body}>We do not sell your data.</p>
        <ul style={{ ...body, paddingLeft: "24px", marginBottom: "16px" }}>
          <li style={{ marginBottom: "8px" }}><strong>Anthropic (Claude AI):</strong> Your notes, or the PDF you upload, are sent to Anthropic's Claude API solely to generate the quiz. Anthropic acts as our data processor under a Data Processing Agreement. They do not use this content for model training without our explicit permission. By default, they delete API inputs and outputs within 30 days. Content flagged by their safety systems can be kept for up to 2 years.</li>
          <li style={{ marginBottom: "8px" }}><strong>Supabase:</strong> Handles user accounts (email and password, or Google login) through Supabase Auth, and stores account data and saved quizzes in its database. Supabase acts as our processor.</li>
          <li style={{ marginBottom: "8px" }}><strong>Hosting &amp; technical providers:</strong> We use trusted services (mainly UK or EEA-based where possible) to run the website and backend. All are bound by strict agreements.</li>
        </ul>
        <p style={body}>We may share data if required by law (e.g. to protect users or respond to valid legal requests). No other sharing occurs.</p>

        {/* 5. Data Retention */}
        <h2 style={h2s}>5. Data Retention</h2>
        <ul style={{ ...body, paddingLeft: "24px", marginBottom: "16px" }}>
          <li style={{ marginBottom: "8px" }}>Uploaded text/PDFs and generated quizzes are not stored permanently on our servers. They are processed temporarily and deleted after the quiz is delivered (except for short-term technical logs).</li>
          <li style={{ marginBottom: "8px" }}>Data sent to Anthropic is deleted by them after a short retention period.</li>
          <li style={{ marginBottom: "8px" }}>Technical and anonymised usage logs are kept for up to 12 months, then deleted or further anonymised.</li>
          <li style={{ marginBottom: "8px" }}>If you create an account, we keep your account details while it is active. You can delete your account and associated data at any time.</li>
        </ul>

        {/* 6. Your Rights */}
        <h2 style={h2s}>6. Your Rights (UK GDPR)</h2>
        <p style={body}>You have the following rights:</p>
        <ul style={{ ...body, paddingLeft: "24px", marginBottom: "16px" }}>
          <li style={{ marginBottom: "6px" }}>Access the personal data we hold about you</li>
          <li style={{ marginBottom: "6px" }}>Correct inaccurate data</li>
          <li style={{ marginBottom: "6px" }}>Request deletion of your data</li>
          <li style={{ marginBottom: "6px" }}>Object to or restrict how we process your data</li>
          <li style={{ marginBottom: "6px" }}>Receive a copy of your data in a portable format</li>
          <li style={{ marginBottom: "6px" }}>Withdraw consent where we rely on it</li>
        </ul>
        <p style={body}>To exercise any of these rights, contact us at <a href="mailto:hello@mockmate.co.uk" style={{ color: "#1a1a2e" }}>hello@mockmate.co.uk</a>. We will respond within one month (usually faster). You can also complain to the UK Information Commissioner's Office (ICO) at <a href="https://ico.org.uk" target="_blank" rel="noreferrer" style={{ color: "#1a1a2e" }}>ico.org.uk</a>.</p>

        {/* 7. Cookies */}
        <h2 style={h2s}>7. Cookies and Analytics</h2>
        <p style={body}>We use only essential cookies to make the site work (e.g. remembering your quiz settings during a session). We currently do not use tracking or analytics tools like Google Analytics. You can manage cookies through your browser settings.</p>

        {/* 8. Children */}
        <h2 style={h2s}>8. Children's Data and School Use</h2>
        <p style={body}>MockMate is built to support students and teachers. We take extra care with data that may relate to children and young people, following guidance from the UK Information Commissioner's Office (ICO), including the Age Appropriate Design Code where relevant.</p>
        <ul style={{ ...body, paddingLeft: "24px", marginBottom: "16px" }}>
          <li style={{ marginBottom: "8px" }}>We do not specifically target or market to children under 13.</li>
          <li style={{ marginBottom: "8px" }}>Younger students should use MockMate with help from a parent, guardian, or teacher.</li>
          <li style={{ marginBottom: "8px" }}>When teachers or schools use the tool for educational purposes, the school is generally responsible for ensuring a lawful basis (such as public task or legitimate interests in education). We only process the data needed to generate quizzes and act on instructions from the teacher or user.</li>
          <li style={{ marginBottom: "8px" }}>We minimise data collection and give users control wherever possible.</li>
        </ul>
        <p style={body}>If you are a school or teacher and need more information for your own records or assessments, please contact us.</p>

        {/* 9. Security */}
        <h2 style={h2s}>9. Security</h2>
        <p style={body}>We use appropriate technical and organisational measures (such as encryption in transit and secure servers) to protect your information. As a small solo-operated service, we keep things simple to reduce risk. However, no system is completely secure. If we become aware of a breach that affects your rights, we will notify you and the ICO where required by law.</p>

        {/* 10. Changes */}
        <h2 style={h2s}>10. Changes to This Policy</h2>
        <p style={body}>We may update this Privacy Policy as the service grows (for example, when we add user accounts or quiz saving). We will post the new version on this page with an updated "Last updated" date. Significant changes will be highlighted on the website.</p>

        {/* 11. Contact */}
        <h2 style={h2s}>11. Contact Us</h2>
        <p style={body}>If you have any questions about this policy or your data:</p>
        <p style={body}>
          Email: <a href="mailto:hello@mockmate.co.uk" style={{ color: "#1a1a2e" }}>hello@mockmate.co.uk</a><br />
          Website: <a href="https://mockmate.co.uk" target="_blank" rel="noreferrer" style={{ color: "#1a1a2e" }}>mockmate.co.uk</a>
        </p>
        <p style={body}>We are based in the United Kingdom.</p>

        {/* Footer */}
        <div style={{ borderTop: "1px solid #e0deda", marginTop: "48px", paddingTop: "20px", display: "flex", justifyContent: "center", gap: "28px" }}>
          <a href="#terms" style={{ fontSize: "11px", color: "#aaa", textDecoration: "none", letterSpacing: "1.5px", textTransform: "uppercase", fontFamily: font }}>Terms &amp; Conditions</a>
          <a href="#privacy" style={{ fontSize: "11px", color: "#aaa", textDecoration: "none", letterSpacing: "1.5px", textTransform: "uppercase", fontFamily: font }}>Privacy Policy</a>
        </div>

      </div>
    </div>
  );
}
