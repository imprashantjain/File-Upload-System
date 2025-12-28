const File = require("../models/file.model");
const cloudinary = require("cloudinary").v2; 

// --- HELPER FUNCTIONS ---

function isFileTypeSupported(type, supportedTypes) {
    return supportedTypes.includes(type);
}

async function uploadFileToCloudinary(file, folder, quality) {
    const options = { folder };
    options.resource_type = "auto"; 


    if (quality) {
        options.quality = quality;
    }

    return await cloudinary.uploader.upload(file.tempFilePath, options);
}

// 1. Local File Upload
exports.localFileUpload = async (req, res) => {
    try {
        const file = req.files.file;
        console.log("File received ->", file);

        let path = __dirname + "/files/" + Date.now() + `.${file.name.split('.').pop()}`;
        console.log("Path ->", path);

        file.mv(path, (err) => {
            if (err) {
                console.log(err);
                return res.status(500).json({
                    success: false,
                    message: "Error in moving file"
                });
            }
            res.json({
                success: true,
                message: "Local file uploaded successfully"
            });
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// 2. Normal Image Upload
exports.imageUpload = async (req, res) => {
    try {
        const { name, tags, email } = req.body;
        console.log(name, tags, email);

        const file = req.files.imageFile; 
        console.log(file);

        const supportedTypes = ["jpg", "jpeg", "png"]; 
        const fileType = file.name.split('.').pop().toLowerCase(); 

        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: "File format not supported"
            });
        }

        console.log("Uploading to Cloudinary...");
        const response = await uploadFileToCloudinary(file, "codehelp"); 
        console.log("Cloudinary Response ->", response);

        const fileData = await File.create({
            name,
            tag: tags, 
            email,
            imageUrl: response.secure_url,
        });

        res.json({
            success: true,
            imageUrl: response.secure_url,
            message: "Image uploaded successfully",
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Something went wrong during image upload"
        });
    }
};

// 3. Video Upload
exports.videoUpload = async (req, res) => {
    try {
        const { name, tags, email } = req.body;
        console.log(name, tags, email);

        const file = req.files.videoFile;
        console.log(file);

        const supportedTypes = ["mp4", "mov"];
        const fileType = file.name.split('.').pop().toLowerCase(); 

        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: "File format not supported",
            });
        }
        
        // Size Limit: 40MB
        const limit = 40 * 1024 * 1024; 
        if (file.size > limit) {
            return res.status(400).json({
                success: false,
                message: "File is too large! Please upload a video less than 40MB.",
            });
        }

        console.log("Uploading Video to Cloudinary...");
        const response = await uploadFileToCloudinary(file, "codehelp");
        console.log("Cloudinary Response ->", response);

        const newFile = await File.create({
            name,
            tag: tags,
            email,
            imageUrl: response.secure_url, 
        });

        res.json({
            success: true,
            videoUrl: response.secure_url,
            message: "Video uploaded successfully",
        });

    } catch (error) {
        console.error(error); 
        return res.status(500).json({
            success: false,
            message: "Something went wrong during video upload"
        });
    }
};

// 4. Reduced Image Upload (Compressed)
exports.reduceImageUpload = async (req, res) => {
    try {
        const { name, tags, email } = req.body;
        console.log(name, tags, email);

        const file = req.files.imageFile; 
        console.log(file);

        const supportedTypes = ["jpg", "jpeg", "png"]; 
        const fileType = file.name.split('.').pop().toLowerCase(); 

        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: "File format not supported"
            });
        }

        console.log("Uploading to Cloudinary (Compressed)...");
        
        
        const response = await uploadFileToCloudinary(file, "codehelp", 30); 
        
        console.log("Cloudinary Response ->", response);

        const fileData = await File.create({
            name,
            tag: tags, 
            email,
            imageUrl: response.secure_url,
        });

        res.json({
            success: true,
            imageUrl: response.secure_url,
            message: "Compressed Image uploaded successfully",
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Something went wrong during upload"
        });
    }
};