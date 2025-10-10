const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

const sendWelcomeEmail = async (to) => {
    const generateWelcomeEmail = require('./emailTemplate');
    
    try {
        const mailOptions = {
            from: process.env.SMTP_FROM_EMAIL,
            to,
            subject: 'Welcome to Lintaskode! 🎉',
            html: generateWelcomeEmail(
                process.env.WHATSAPP_COMMUNITY_URL,
                process.env.INSTAGRAM_HANDLE
            ),
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Welcome email sent successfully:', info.messageId);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error('Error sending welcome email:', error);
        throw error;
    }
};

module.exports = {
    sendWelcomeEmail,
};