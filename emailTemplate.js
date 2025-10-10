const generateWelcomeEmail = (whatsappUrl, instagramHandle) => `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Lintaskode</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333333;
            margin: 0;
            padding: 0;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background-color: #4A90E2;
            color: white;
            text-align: center;
            padding: 40px 20px;
            border-radius: 8px 8px 0 0;
        }
        .content {
            background-color: #ffffff;
            padding: 30px;
            border-radius: 0 0 8px 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        .button {
            display: inline-block;
            padding: 12px 24px;
            background-color: #4A90E2;
            color: white;
            text-decoration: none;
            border-radius: 5px;
            margin: 20px 0;
        }
        .social-links {
            margin-top: 30px;
            text-align: center;
        }
        .emoji {
            font-size: 1.2em;
        }
        .feature {
            margin: 15px 0;
            padding-left: 20px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Welcome to Lintaskode! 👋</h1>
            <p>Your new home for remote job opportunities and global career insights.</p>
        </div>
        <div class="content">
            <p>We're thrilled to have you join our growing community of remote job seekers and professionals who want to build global careers — from the comfort of home! 🎉</p>
            
            <h2>What we offer:</h2>
            <div class="feature">
                <p>🌏 Weekly curated remote job opportunities</p>
                <p>💬 Active community support and networking</p>
                <p>📚 Expert insights and career development resources</p>
                <p>🚀 Success stories and industry best practices</p>
            </div>

            <div style="text-align: center; margin: 30px 0;">
                <a href="${whatsappUrl}" class="button">
                    Join our WhatsApp Community 💬
                </a>
            </div>

            <p>In our WhatsApp community, you'll:</p>
            <div class="feature">
                <p>✨ Get instant job alerts</p>
                <p>🤝 Network with like-minded professionals</p>
                <p>💡 Share and receive career advice</p>
                <p>🎯 Stay updated on industry trends</p>
            </div>

            <div class="social-links">
                <p>Follow us on Instagram for daily updates and career tips:</p>
                <a href="${instagramHandle}" class="button">
                    Follow @lintaskode 📸
                </a>
            </div>

            <p style="margin-top: 30px;">Stay tuned for exciting things ahead — from exclusive job posts to upcoming articles and events!</p>

            <div style="margin-top: 40px;">
                <p>Warm regards,</p>
                <p><strong>The Lintaskode Team</strong></p>
                <p><em>Helping you go remote 🌐</em></p>
            </div>
        </div>
    </div>
</body>
</html>
`;

module.exports = generateWelcomeEmail;