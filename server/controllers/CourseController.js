const CourseModel = require('../models/course');
const cloudinary = require('cloudinary').v2;

// Configuration
    cloudinary.config({ 
        cloud_name: 'duhy1eypo', 
        api_key: '455146937771352', 
        api_secret: 'fqe0Xm67nJLvfYppnkUhjhHNLYk' // Click 'View API Keys' above to copy your API secret
    });

class CourseController {

    // Get all courses
    static display = async (req, res) => {
        try {
            const data = await CourseModel.find();
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Server error' });
        }
    }

    // Create course
    static create = async (req, res) => {
        try {
            const { title, description, price, duration } = req.body;

            if (!req.files || !req.files.image) {
                return res.status(400).json({ error: 'Image file is required' });
            }

            const file = req.files.image;

            // Upload to Cloudinary
            const imageupload = await cloudinary.uploader.upload(file.tempFilePath, {
                folder: 'PnInfosys_slider'
            });

            // Save to DB
            const data = await CourseModel.create({
                title,
                description,
                price,
                duration,
                image: {
                    public_id: imageupload.public_id,
                    url: imageupload.secure_url
                }
            });

            res.status(201).json(data);

        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Server error' });
        }
    }

    // View single course
    static view = async (req, res) => {
        try {
            const data = await CourseModel.findById(req.params.id);
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Server error' });
        }
    }

    // Update course
    static update = async (req, res) => {
        try {
            const { title, description, price, duration } = req.body;
            const data = await CourseModel.findByIdAndUpdate(req.params.id, {
                title,
                description,
                price,
                duration
            }, { new: true });
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Server error' });
        }
    }

    // Delete course
    static delete = async (req, res) => {
        try {
            await CourseModel.findByIdAndDelete(req.params.id);
            res.json({ msg: "Delete success" });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Server error' });
        }
    }
}

module.exports = CourseController;
