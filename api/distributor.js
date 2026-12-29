/*
 * Emails the distributor form (start_selling.html). Nothing is stored or logged.
 *
 * Set these in Vercel under Settings > Environment Variables, then redeploy:
 *   MAIL_USER  the mailbox that sends the email
 *   MAIL_PASS  its app password (for Gmail: myaccount.google.com/apppasswords)
 *   MAIL_TO    who gets the requests; MAIL_USER when not set
 *   MAIL_HOST  the outgoing mail server; Gmail when not set
 *   MAIL_PORT  465 when not set
 */
const nodemailer = require('nodemailer');

// Longest accepted value of each field; all but the message are required.
const FIELDS = { name: 100, company: 150, email: 200, phone: 50, message: 5000 };

module.exports = async function (req, res) {
    if (req.method !== 'POST') return res.status(405).json({ success: false });

    let body;
    try { body = req.body; } catch (e) { /* not valid JSON */ }
    if (!body || typeof body !== 'object') return res.status(400).json({ success: false });

    // Only robots fill in the hidden box. They are told that it worked.
    if (body.botcheck) return res.status(200).json({ success: true });

    const data = {};
    for (const field of Object.keys(FIELDS)) {
        const value = typeof body[field] === 'string' ? body[field].trim() : '';
        if (value.length > FIELDS[field] || (!value && field !== 'message')) {
            return res.status(400).json({ success: false });
        }
        data[field] = field === 'message' ? value : value.replace(/\s+/g, ' ');
    }
    if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(data.email)) {
        return res.status(400).json({ success: false });
    }

    const { MAIL_USER, MAIL_PASS, MAIL_TO, MAIL_HOST, MAIL_PORT } = process.env;
    if (!MAIL_USER || !MAIL_PASS) {
        console.error('MAIL_USER or MAIL_PASS is not set');
        return res.status(500).json({ success: false });
    }

    const port = Number(MAIL_PORT) || 465;
    const mailer = nodemailer.createTransport({
        host: MAIL_HOST || 'smtp.gmail.com',
        port: port,
        secure: port === 465,
        requireTLS: port !== 465,
        auth: { user: MAIL_USER, pass: MAIL_PASS },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 8000
    });

    try {
        await mailer.sendMail({
            from: { name: '444automotive.com', address: MAIL_USER },
            to: MAIL_TO || MAIL_USER,
            replyTo: { name: data.name, address: data.email },
            subject: '444: distributor request from ' + data.company,
            text: 'Name: ' + data.name +
                '\nCompany: ' + data.company +
                '\nEmail: ' + data.email +
                '\nPhone: ' + data.phone +
                '\n\n' + (data.message || '(no message)')
        });
    } catch (error) {
        // The code says what failed, without the visitor's data
        console.error('The email was not sent:', error.code, error.responseCode);
        return res.status(502).json({ success: false });
    }
    return res.status(200).json({ success: true });
};
