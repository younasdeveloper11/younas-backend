import Contact from '../models/contact_model.js';

const contactForm = async (req, res) => {
    try {
        const { username, email, message } = req.body;
        
        // Validate required fields
        if (!username || !email || !message) {
            return res.status(400).json({ 
                message: 'Please provide all required fields: username, email, message' 
            });
        }

        // Create new contact document in MongoDB
        const newContact = new Contact({
            username: username.trim(),
            email: email.trim(),
            message: message.trim(),
            status: 'new'
        });

        // Save to MongoDB
        const savedContact = await newContact.save();

        res.status(201).json({ 
            message: 'Contact form submitted successfully',
            data: savedContact
        });
    } catch (error) {
        console.error('Contact form error:', error);
        
        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors)
                .map(err => err.message)
                .join(', ');
            return res.status(400).json({ 
                message: 'Validation error',
                error: messages
            });
        }
        
        return res.status(500).json({ 
            message: 'Error submitting contact form', 
            error: error.message 
        });
    }
}

export default contactForm;