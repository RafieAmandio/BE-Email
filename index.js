const express = require('express');
const { sendWelcomeEmail } = require('./emailService');
require('dotenv').config();

const app = express();
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

// Welcome email endpoint
app.post('/api/send-welcome-email', async (req, res) => {
    try {
        const { email } = req.body;
        
        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email address is required'
            });
        }

        const result = await sendWelcomeEmail(email);
        res.json({
            success: true,
            message: 'Welcome email sent successfully',
            messageId: result.messageId
        });
    } catch (error) {
        console.error('Error in welcome email endpoint:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to send welcome email',
            error: error.message
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});