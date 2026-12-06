Image to PDF Converter – Backend

A backend application built with Node.js and Express.js that allows users to upload multiple images and convert them into a single PDF document.

The application validates uploaded images, processes them using Sharp, converts them into JPEG format, and generates a PDF using pdf-lib.

Features

- Multiple Image Upload: Upload multiple images in a single request.
- File Validation: Validate image MIME types and file sizes.
- Image Processing: Extract image metadata using Sharp.
- Image Conversion: Convert supported images into JPEG format.
- Image Resizing: Resize images to A4-compatible dimensions while maintaining their aspect ratio.
- PDF Generation: Combine multiple processed images into a single PDF document.
- Error Handling: Handle invalid uploads and processing errors.

Technologies Used

- Node.js – JavaScript runtime.
- Express.js – Backend web framework.
- Multer – Multipart/form-data file upload handling.
- Sharp – Image processing and format conversion.
- pdf-lib – PDF creation and manipulation.

Application Workflow

1. User uploads multiple images through an API endpoint.
2. Multer handles the uploaded files.
3. The backend validates file formats and sizes.
4. Sharp extracts image metadata.
5. Images are converted into JPEG format.
6. Processed images are prepared for A4 PDF pages.
7. pdf-lib generates a single PDF containing all uploaded images.
8. The generated PDF is returned to the client.

Project Structure

image-to-pdf-backend/
│
├── Controllers/
│   └── imageUpload.controller.js
│
├── Middlewares/
│   └── UploadImage.middleware.js
│
├── Services/
│   ├── imageProcessing.services.js
│   └── imageFormatConversion.services.js
│
├── Routes/
│   └── image.routes.js
│
├── Utils/
│   ├── appError.js
│   └── appResponse.js
│
├── images/
│
├── app.js
├── server.js
├── package.json
└── README.md

Note: Adjust the folder and file names above to match your actual repository structure.

Installation

1. Clone the repository

git clone YOUR_REPOSITORY_URL

2. Navigate to the project directory

cd image-to-pdf-backend

3. Install dependencies

npm install

4. Start the development server

npm run dev

API Endpoint

Upload Images

Method| Endpoint
POST| "/api/image/upload"

Request type: "multipart/form-data"

Request field:

images

Upload multiple image files using the "images" field.

Image Processing

The application uses Sharp to:

- Read image metadata.
- Automatically correct image orientation using EXIF information.
- Resize images to A4-compatible dimensions.
- Convert images into JPEG format.
- Prepare image buffers for PDF generation.

Future Improvements

- Download the generated PDF directly in the user's browser.
- Replace disk-based uploads with in-memory processing.
- Add image reordering.
- Add image cropping and rotation options.
- Add PDF customization options.
- Improve upload and processing performance.

Privacy & Storage

The planned final architecture aims to process uploaded images and generate PDFs without permanently storing original images, converted images, generated PDFs, or user history on the server.

Author

Siddhant Sharma

GitHub: YOUR_GITHUB_PROFILE_URL

---

If you find this project useful, consider giving it a ⭐ on GitHub.
